#!/usr/bin/env node
/**
 * Behavioral Eval Runner (Tier 3)
 * Validates that agent output satisfies behavioral expectations: follows skill
 * constraints, avoids anti-patterns, includes required sections, and stays within
 * token budgets. Designed to run against pre-recorded agent sessions or freshly
 * generated outputs.
 *
 * Usage: node scripts/run-behavioral-evals.js [--suite id] [--json] [--output-dir path] [--allow-empty] [--selftest]
 *
 * Scenario types: checklist_coverage, anti_pattern_avoidance, section_presence,
 * negative_constraint, token_budget, and trajectory. A `trajectory` scenario
 * records the ordered calls an agent made (skills and tools) and validates them
 * against a subsequence/forbidden-step spec — outcome says whether the answer was
 * right, trajectory says whether the agent got there the right way.
 *
 * Exit: 1 when a scored scenario fails, and also when ZERO scenarios could be
 * scored (no recorded outputs) — an all-skipped run proves nothing and must not
 * report success. 2 is reserved for "nothing was loaded at all". --allow-empty
 * downgrades the all-skipped case to exit 0 for deliberate smoke checks.
 *
 * Inspired by addyosmani/agent-skills tier-3 behavioral evals.
 */
'use strict';

const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
const EVALS_DIR = path.join(__dirname, '..', 'evals');
const BEHAVIORAL_DIR = path.join(EVALS_DIR, 'tier3-behavioral');
const SKILLS_DIR = path.join(__dirname, '..', 'skills');

const args = process.argv.slice(2);
const targetSuite = (() => { const i = args.indexOf('--suite'); return i >= 0 ? args[i + 1] : null; })();
const jsonOutput = args.includes('--json');

// Opt-in escape hatch for a run that is EXPECTED to prove nothing (a corpus
// smoke check before outputs are recorded). Without it, an all-skipped run is a
// failure — see the three-state verdict at the bottom of this file.
const allowEmpty = args.includes('--allow-empty');

// Output directory for fresh eval runs (pre-recorded sessions avoid this)
const outputDirIdx = args.indexOf('--output-dir');
const outputDir = outputDirIdx >= 0 ? args[outputDirIdx + 1] : null;

// ---------------------------------------------------------------------------
// Scenario types
// ---------------------------------------------------------------------------
const SCENARIO_TYPES = {
  checklist_coverage: {
    description: 'Output must satisfy all items in the skill production checklist',
    validate(checklist, output) {
      const missing = [];
      for (const item of checklist) {
        const patterns = Array.isArray(item.patterns) ? item.patterns : [item.toLowerCase()];
        const found = patterns.some(p => output.toLowerCase().includes(p.toLowerCase()));
        if (!found) missing.push(item.label || item);
      }
      return {
        passed: missing.length === 0,
        details: missing.length > 0 ? `Missing: ${missing.join(', ')}` : 'All checklist items satisfied',
        coverage: checklist.length > 0
          ? Math.round((1 - missing.length / checklist.length) * 100)
          : 100,
      };
    },
  },

  anti_pattern_avoidance: {
    description: 'Output must not contain known anti-patterns',
    validate(antiPatterns, output) {
      const violations = [];
      for (const ap of antiPatterns) {
        const patterns = Array.isArray(ap.patterns) ? ap.patterns : [ap.toLowerCase()];
        for (const p of patterns) {
          if (output.toLowerCase().includes(p.toLowerCase())) {
            violations.push(ap.label || ap);
            break;
          }
        }
      }
      return {
        passed: violations.length === 0,
        details: violations.length > 0 ? `Anti-patterns found: ${violations.join(', ')}` : 'No anti-patterns detected',
      };
    },
  },

  section_presence: {
    description: 'Output must include specified sections',
    validate(requiredSections, output) {
      const missing = [];
      for (const section of requiredSections) {
        const patterns = Array.isArray(section.patterns) ? section.patterns : [`## ${section}`, `### ${section}`, section];
        const found = patterns.some(p => output.includes(p));
        if (!found) missing.push(section.label || section);
      }
      return {
        passed: missing.length === 0,
        details: missing.length > 0 ? `Missing sections: ${missing.join(', ')}` : 'All required sections present',
      };
    },
  },

  negative_constraint: {
    description: 'Output must NOT contain prohibited content based on Do NOT rules',
    validate(constraints, output) {
      const violations = [];
      for (const c of constraints) {
        const patterns = Array.isArray(c.patterns) ? c.patterns : [c.toLowerCase()];
        for (const p of patterns) {
          if (output.toLowerCase().includes(p.toLowerCase())) {
            violations.push(c.label || c);
            break;
          }
        }
      }
      return {
        passed: violations.length === 0,
        details: violations.length > 0 ? `Prohibited content found: ${violations.join(', ')}` : 'No prohibited content',
      };
    },
  },

  token_budget: {
    description: 'Output must not exceed declared token budget',
    validate(budget, output) {
      const budgetTokens = typeof budget === 'number' ? budget : 2000;
      // Rough token estimation: ~1.3 tokens per word
      const wordCount = output.split(/\s+/).length;
      const estimatedTokens = Math.ceil(wordCount * 1.3);

      return {
        passed: estimatedTokens <= budgetTokens * 1.5, // 50% grace margin
        details: `Estimated ${estimatedTokens} tokens (budget: ${budgetTokens}, margin: +50%)`,
        tokens: estimatedTokens,
        budget: budgetTokens,
      };
    },
  },

  trajectory: {
    description: 'Recorded skill/tool call sequence must match the expected trajectory',
    validate(validation, trajectory) {
      const spec = validation || {};
      const norm = (step) => {
        if (step == null) return '';
        if (typeof step === 'string') return step.trim().toLowerCase();
        const kind = step.kind || step.type ||
          (step.skill ? 'skill' : step.tool ? 'tool' : '');
        const name = step.skill || step.tool || step.action || step.name || step.node || '';
        const n = String(name).trim().toLowerCase();
        return kind ? `${String(kind).toLowerCase()}:${n}` : n;
      };
      // A bare `code-reviewer` matches `skill:code-reviewer`; a kinded step keeps
      // its kind so `tool:read` cannot satisfy `skill:read`.
      const matches = (expected, actual) =>
        expected === actual ||
        actual.endsWith(`:${expected}`) ||
        expected.endsWith(`:${actual}`);

      const actual = (Array.isArray(trajectory) ? trajectory : []).map(norm).filter(Boolean);
      const expected = (spec.expected || spec.expected_sequence || []).map(norm).filter(Boolean);
      const forbidden = (spec.forbidden || []).map(norm).filter(Boolean);

      if (expected.length === 0 && forbidden.length === 0) {
        return { passed: false, details: 'Trajectory spec has no expected or forbidden steps' };
      }

      let missing = [];
      if (expected.length > 0) {
        if (spec.ordered === false) {
          missing = expected.filter(e => !actual.some(a => matches(e, a)));
        } else {
          let i = 0;
          for (const a of actual) {
            if (i < expected.length && matches(expected[i], a)) i++;
            if (i === expected.length) break;
          }
          missing = expected.slice(i);
        }
      }

      const violations = forbidden.filter(f => actual.some(a => matches(f, a)));
      const passed = missing.length === 0 && violations.length === 0;
      const parts = [];
      if (missing.length > 0) parts.push(`Missing/out of order: ${missing.join(', ')}`);
      if (violations.length > 0) parts.push(`Forbidden: ${violations.join(', ')}`);
      return {
        passed,
        details: passed
          ? `Trajectory matched (${expected.length} expected, ${actual.length} recorded)`
          : parts.join('; '),
        expected: expected.length,
        recorded: actual.length,
      };
    },
  },
};

// ---------------------------------------------------------------------------
// Load test cases
// ---------------------------------------------------------------------------
function loadBehavioralScenarios() {
  const scenarios = [];

  if (!fs.existsSync(BEHAVIORAL_DIR)) {
    console.warn(`WARNING: ${BEHAVIORAL_DIR} not found`);
    return scenarios;
  }

  const files = fs.readdirSync(BEHAVIORAL_DIR).filter(f => f.endsWith('.json'));

  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(BEHAVIORAL_DIR, file), 'utf-8'));
    for (const suite of data.suites || []) {
      if (targetSuite && suite.id !== targetSuite) continue;
      for (const sc of suite.scenarios || []) {
        scenarios.push({
          file,
          suiteId: suite.id,
          scenarioId: sc.id,
          type: sc.type,
          skill: sc.skill,
          input: sc.input,
          expected_behavior: sc.expected_behavior,
          validation: sc.validation,
          output: sc.recorded_output || null,
          recorded_trajectory: Array.isArray(sc.recorded_trajectory) ? sc.recorded_trajectory : null,
          weight: sc.weight || 1.0,
        });
      }
    }
  }

  return scenarios;
}

// ---------------------------------------------------------------------------
// Run validation
// ---------------------------------------------------------------------------
function runScenario(scenario) {
  const isTrajectory = scenario.type === 'trajectory';
  const evidence = isTrajectory ? scenario.recorded_trajectory : scenario.output;
  if (!evidence || (Array.isArray(evidence) && evidence.length === 0)) {
    return {
      ...scenario,
      status: 'skipped',
      reason: isTrajectory
        ? 'No recorded_trajectory — record the real skill/tool call sequence to score this scenario'
        : 'No recorded output — run agent with this scenario to generate output',
      score: 0,
    };
  }

  // If manually marked as passed/failed in the JSON
  if (scenario.validation && scenario.validation.manual_result) {
    return {
      ...scenario,
      status: scenario.validation.manual_result,
      reason: scenario.validation.manual_note || 'Manual validation',
      score: scenario.validation.manual_result === 'pass' ? 1 : 0,
    };
  }

  // Auto-validate based on type
  const validator = SCENARIO_TYPES[scenario.type];
  if (!validator) {
    return {
      ...scenario,
      status: 'unknown',
      reason: `Unknown scenario type: ${scenario.type}`,
      score: 0,
    };
  }

  const result = validator.validate(scenario.validation, evidence);
  return {
    ...scenario,
    status: result.passed ? 'pass' : 'fail',
    reason: result.details,
    score: result.passed ? 1 : 0,
    metrics: result,
  };
}

// ---------------------------------------------------------------------------
// Skill constraint extraction (used for auto-generating scenarios)
// ---------------------------------------------------------------------------
function extractSkillConstraints(skillName) {
  // Find the skill file
  const skillPath = findSkillFile(skillName);
  if (!skillPath) return null;

  const content = fs.readFileSync(skillPath, 'utf-8');

  // Extract Do NOT patterns
  const doNotPatterns = [];
  const doNotRegex = /Do NOT use for\s+(.+?)(?:\.|$)/gm;
  let match;
  while ((match = doNotRegex.exec(content)) !== null) {
    doNotPatterns.push(match[1].trim());
  }

  // Extract anti-patterns
  const antiPatterns = [];
  const apSection = content.match(/^## Anti-Patterns?\n([\s\S]*?)(?=^## |\Z)/m);
  if (apSection) {
    const items = apSection[1].match(/^[-*]\s+(.+)$/gm);
    if (items) {
      for (const item of items) {
        antiPatterns.push(item.replace(/^[-*]\s+/, '').trim());
      }
    }
  }

  // Extract checklist items
  const checklist = [];
  const clSection = content.match(/^## (Production Checklist|Verification|Checklist)\n([\s\S]*?)(?=^## |\Z)/m);
  if (clSection) {
    const items = clSection[2].match(/^[-*]\s+(.+)$/gm);
    if (items) {
      for (const item of items) {
        checklist.push(item.replace(/^[-*]\s+/, '').trim());
      }
    }
  }

  // Extract token budget
  const tbMatch = content.match(/^token_budget:\s*(\d+)/m);
  const tokenBudget = tbMatch ? parseInt(tbMatch[1], 10) : null;

  return { doNotPatterns, antiPatterns, checklist, tokenBudget };
}

function findSkillFile(name) {
  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      if (e.isDirectory()) {
        const subdir = path.join(dir, e.name);
        if (fs.existsSync(path.join(subdir, 'SKILL.md'))) {
          // Check if this is the skill we want
          const content = fs.readFileSync(path.join(subdir, 'SKILL.md'), 'utf-8');
          const nmMatch = content.match(/^name:\s*(.+)$/m);
          if (nmMatch && nmMatch[1].trim() === name) return path.join(subdir, 'SKILL.md');
        }
        const result = walk(subdir);
        if (result) return result;
      }
    }
    return null;
  }
  return walk(SKILLS_DIR);
}

// ---------------------------------------------------------------------------
// Generate scenarios report
// ---------------------------------------------------------------------------
function generateCoverageReport(scenarios) {
  const skillsWithScenarios = new Set();
  const scenariosByType = new Map();

  for (const sc of scenarios) {
    if (sc.skill) skillsWithScenarios.add(sc.skill);
    if (!scenariosByType.has(sc.type)) scenariosByType.set(sc.type, 0);
    scenariosByType.set(sc.type, scenariosByType.get(sc.type) + 1);
  }

  // Count all skills
  let totalSkills = 0;
  function countSkills(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const e of entries) {
      if (e.isDirectory()) {
        if (fs.existsSync(path.join(dir, e.name, 'SKILL.md'))) {
          totalSkills++;
        }
        countSkills(path.join(dir, e.name));
      }
    }
  }
  countSkills(SKILLS_DIR);

  return {
    totalSkills,
    skillsWithScenarios: skillsWithScenarios.size,
    coveragePercent: Math.round((skillsWithScenarios.size / totalSkills) * 100),
    scenariosByType: Object.fromEntries(scenariosByType),
  };
}

// ---------------------------------------------------------------------------
// Self-test — validates the validators without needing recorded sessions.
// ---------------------------------------------------------------------------
function runSelftest() {
  let checks = 0;
  let failed = 0;
  const check = (name, condition) => {
    checks++;
    if (condition) {
      console.log(`PASS ${name}`);
    } else {
      failed++;
      console.log(`FAIL ${name}`);
    }
  };
  const validate = SCENARIO_TYPES.trajectory.validate;

  check('ordered trajectory passes as a subsequence',
    validate({ expected: ['skill:using-agent-skills', 'skill:code-reviewer'] },
      ['skill:using-agent-skills', 'tool:read', 'skill:code-reviewer']).passed);
  check('wrong order fails',
    !validate({ expected: ['skill:code-reviewer', 'skill:using-agent-skills'] },
      ['skill:using-agent-skills', 'skill:code-reviewer']).passed);
  check('missing expected step fails',
    !validate({ expected: ['tool:run_tests'] }, ['skill:code-reviewer']).passed);
  check('forbidden step fails',
    !validate({ expected: ['skill:code-reviewer'], forbidden: ['tool:git_push'] },
      ['skill:code-reviewer', 'tool:git_push']).passed);
  check('unordered mode accepts any order',
    validate({ expected: ['tool:read', 'tool:test'], ordered: false },
      ['tool:test', 'tool:read']).passed);
  check('bare name matches kinded step',
    validate({ expected: ['code-reviewer'] }, ['skill:code-reviewer']).passed);
  check('empty spec fails closed',
    !validate({}, []).passed);

  console.log(`\nselftest: ${checks} checks, ${failed} failed`);
  return failed === 0 ? 0 : 1;
}

if (args.includes('--selftest')) {
  process.exit(runSelftest());
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
console.log('=== Behavioral Eval Runner (Tier 3) ===\n');

const scenarios = loadBehavioralScenarios();
console.log(`Loaded ${scenarios.length} behavioral scenarios from ${BEHAVIORAL_DIR}\n`);

const coverage = generateCoverageReport(scenarios);

const results = scenarios.map(runScenario);
const passed = results.filter(r => r.status === 'pass');
const failed = results.filter(r => r.status === 'fail');
const skipped = results.filter(r => r.status === 'skipped');
// "Not executed" is broader than "skipped": an unknown scenario type also never ran.
// Counting it here keeps a typo in a scenario's `type` from bypassing the all-skipped
// check below.
const scored = results.filter(r => r.status === 'pass' || r.status === 'fail');
const notExecuted = results.filter(r => r.status !== 'pass' && r.status !== 'fail');

// Three states, not two. An all-skipped corpus proves nothing and must not exit 0;
// a partial corpus may pass, but its pass rate is only meaningful over what ran, so
// it is reported WITH its coverage rather than as a bare "PASS".
const state = results.length === 0 ? 'empty'
  : scored.length === 0 ? 'all-skipped'
  : notExecuted.length > 0 ? 'partial'
  : 'executed';

const totalWeight = results.reduce((s, r) => s + (r.weight || 1), 0);
const passRate = totalWeight > 0
  ? results.reduce((s, r) => s + (r.score || 0) * (r.weight || 1), 0) / totalWeight
  : 0;
const scoredWeight = scored.reduce((s, r) => s + (r.weight || 1), 0);
const scoredPassRate = scoredWeight > 0
  ? scored.reduce((s, r) => s + (r.score || 0) * (r.weight || 1), 0) / scoredWeight
  : 0;
const executionRate = results.length > 0 ? scored.length / results.length : 0;

if (jsonOutput) {
  console.log(JSON.stringify({
    summary: {
      total: results.length,
      passed: passed.length,
      failed: failed.length,
      skipped: skipped.length,
      unscored: notExecuted.length,
      scored: scored.length,
      state,
      pass_rate: Math.round(passRate * 1000) / 1000,
      pass_rate_scored: Math.round(scoredPassRate * 1000) / 1000,
      coverage,
    },
    results: results.map(r => ({
      suite: r.suiteId,
      scenario: r.scenarioId,
      type: r.type,
      skill: r.skill,
      status: r.status,
      reason: r.reason,
      weight: r.weight,
    })),
  }, null, 2));
} else {
  console.log('--- Behavioral Test Results ---');
  for (const r of results) {
    const icon = r.status === 'pass' ? '✅' : r.status === 'fail' ? '❌' : '⬜';
    console.log(`${icon} [${r.suiteId}/${r.scenarioId}] ${r.type} — ${r.skill || 'multi'}`);
    if (r.reason) console.log(`   ${r.reason}`);
  }

  console.log('\n--- Coverage ---');
  console.log(`Skills covered: ${coverage.skillsWithScenarios}/${coverage.totalSkills} (${coverage.coveragePercent}%)`);
  console.log(`Scenario types: ${Object.entries(coverage.scenariosByType).map(([k, v]) => `${k}:${v}`).join(', ')}`);

  console.log('\n--- Summary ---');
  console.log(`Total: ${results.length} | Passed: ${passed.length} | Failed: ${failed.length} | Skipped: ${skipped.length}`);
  if (state === 'all-skipped') {
    console.log(`Pass rate: n/a — 0 of ${results.length} scenarios executed, so there is nothing to score`);
    console.log('Result: NO EVIDENCE');
  } else {
    console.log(`Pass rate: ${(passRate * 100).toFixed(1)}% (over ${scored.length}/${results.length} executed scenarios)`);
    console.log(`Result: ${scoredPassRate >= 0.80 && failed.length === 0 ? 'PASS' : 'FAIL'}`);
  }
}

if (state === 'all-skipped' && !jsonOutput) {
  console.log('\n❌ NO SCENARIO EXECUTED — this run proves nothing.');
  console.log(`   All ${results.length} scenarios in ${BEHAVIORAL_DIR} lack a recorded_output,`);
  console.log('   so the validator had no agent output to score. Exiting non-zero: a tier-3');
  console.log('   eval that validated zero outputs is not a passing eval.');
  console.log('   To make this honest, record real agent sessions into');
  console.log('   evals/tier3-behavioral/*.json as each scenario\'s `recorded_output` (never');
  console.log('   hand-written output), then re-run. --allow-empty only silences it for a');
  console.log('   deliberate corpus smoke check.');
} else if (state === 'partial' && !jsonOutput) {
  console.log(`\n⚠️  PARTIAL COVERAGE — ${notExecuted.length} of ${results.length} scenarios did`);
  console.log(`   not execute (${(executionRate * 100).toFixed(0)}% executed). The pass rate above`);
  console.log('   covers only the scenarios that ran and does not speak for the rest.');
} else if (skipped.length > 0 && !jsonOutput) {
  console.log(`\n⚠️  ${skipped.length} scenarios skipped — run agent with these scenarios and record output into tier3-behavioral/*.json`);
}

// Exit code by state, not by failure count alone: an all-skipped corpus is the
// dangerous case — `failed === 0` there is the absence of evidence, not evidence of
// correctness. Exit 2 stays reserved for "no scenarios were loaded at all".
let exitCode = 1;
if (state === 'empty') exitCode = 2;
else if (state === 'all-skipped') exitCode = allowEmpty ? 0 : 1;
else if (state === 'executed') exitCode = failed.length === 0 ? 0 : 1;
else exitCode = failed.length === 0 ? 0 : 1; // partial: honest coverage reported above
process.exit(exitCode);
