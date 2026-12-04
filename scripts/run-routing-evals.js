#!/usr/bin/env node
/**
 * TF-IDF Routing Evaluator (Tier 2)
 * Builds a TF-IDF index from all skill descriptions and tests routing precision
 * against realistic user prompts. Measures rank-1 hit rate, MRR, description
 * collisions, and false-positive routing.
 *
 * Usage: node scripts/run-routing-evals.js [--suite id] [--json] [--threshold 0.1] [--ratchet]
 * Exit: default mode 0 only if rank-1 hit rate >= 80% (aspirational target).
 *       --ratchet mode gates on evals/routing-baseline.json instead (regression only),
 *       so 0 while the floor holds even though the target is unmet.
 *
 * Inspired by addyosmani/agent-skills TF-IDF routing evals.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------
const SKILLS_DIR = path.join(__dirname, '..', 'skills');
const EVALS_DIR = path.join(__dirname, '..', 'evals');
const TIER2_FILE = path.join(EVALS_DIR, 'tier2-routing-evals.json');
const TARGET_RANK1_RATE = 0.80; // 80% rank-1 hit rate target
const TARGET_MRR = 0.90;        // 90% MRR target

// ---------------------------------------------------------------------------
// Regression ratchet baseline — the RECORDED measurement, in a file so a change
// that lowers it is visible in the diff instead of hidden in a constant.
// ---------------------------------------------------------------------------
// Default mode still gates on the aspirational targets (80% / 90% / 0 violations),
// which are NOT met, so default mode exits 1 every run. --ratchet gates on the
// recorded baseline instead: it fails only on a regression below the last measured
// floor, and reports the gap to the targets without failing on it. That is the mode
// CI and run-ci-locally.sh wire in, because a gate that is red from day one is a
// gate everyone learns to ignore.
// See docs/B6-ROUTING-SCOPE.md — the rule is monotone improvement over the floor.
const BASELINE_FILE = path.join(EVALS_DIR, 'routing-baseline.json');

// Used when the baseline file is missing. Deliberately equal to the recorded
// baseline so a missing file cannot loosen the gate.
const FALLBACK_FLOOR = { rank1_rate: 0.72, mrr: 0.79, must_not_violations: 4 };

// ---------------------------------------------------------------------------
// CLI args
// ---------------------------------------------------------------------------
const args = process.argv.slice(2);
const targetSuite = (() => {
  const idx = args.indexOf('--suite');
  return idx >= 0 ? args[idx + 1] : null;
})();
const jsonOutput = args.includes('--json');
const ratchetMode = args.includes('--ratchet');
const threshold = (() => {
  const idx = args.indexOf('--threshold');
  return idx >= 0 ? parseFloat(args[idx + 1]) : 0.15;
})();

// Load the recorded baseline. Missing or malformed => fall back to the last known
// floor (never to zero) and say so, so the gate can never be loosened by deleting
// the file.
function loadBaseline() {
  if (!fs.existsSync(BASELINE_FILE)) {
    console.warn(`WARNING: ${BASELINE_FILE} not found — using built-in floor ${JSON.stringify(FALLBACK_FLOOR)}`);
    return { floor: FALLBACK_FLOOR, recorded: null };
  }
  try {
    const data = JSON.parse(fs.readFileSync(BASELINE_FILE, 'utf-8'));
    if (typeof data.rank1_rate !== 'number' || typeof data.mrr !== 'number') {
      throw new Error('rank1_rate / mrr must be numbers');
    }
    return {
      floor: {
        rank1_rate: data.rank1_rate,
        mrr: data.mrr,
        must_not_violations: typeof data.must_not_violations === 'number'
          ? data.must_not_violations
          : FALLBACK_FLOOR.must_not_violations,
      },
      recorded: data,
    };
  } catch (e) {
    console.warn(`WARNING: ${BASELINE_FILE} unreadable (${e.message}) — using built-in floor`);
    return { floor: FALLBACK_FLOOR, recorded: null };
  }
}

const baseline = loadBaseline();

// ---------------------------------------------------------------------------
// 1. Collect all skills and their descriptions
// ---------------------------------------------------------------------------
// Parse a multi-line YAML value that starts after a key like "description: >"
// Returns the folded string content (indented continuation lines unwrapped)
function parseYamlMultiline(fm, key) {
  const lines = fm.split('\n');
  let inValue = false;
  let result = '';
  let baseIndent = null;

  for (const line of lines) {
    if (inValue) {
      // Check if we've hit another top-level key (no indent) or end
      if (/^[a-zA-Z]/.test(line) && !line.startsWith(' ') && !line.startsWith('\t')) {
        break;
      }
      // Skip empty lines, collect indented content
      const trimmed = line.trim();
      if (trimmed) {
        result += (result ? ' ' : '') + trimmed;
      }
    } else {
      // Match "key: >" or "key: >-" or "key: value" patterns
      const re = new RegExp('^' + key + ':\\s*(.+)$');
      const m = line.match(re);
      if (m) {
        const val = m[1].trim();
        if (val === '>' || val === '>-' || val === '|' || val === '|-') {
          inValue = true;
        } else if (val) {
          // Single-line value
          return val;
        }
      }
    }
  }
  return result.trim();
}

function collectSkills(dir) {
  const skills = [];

  // Walk ALL subdirectories recursively to find SKILL.md files
  function walk(currentDir) {
    const entries = fs.readdirSync(currentDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      const subdir = path.join(currentDir, entry.name);
      const skillPath = path.join(subdir, 'SKILL.md');

      if (fs.existsSync(skillPath)) {
        const content = fs.readFileSync(skillPath, 'utf-8');
        // Tolerate CRLF frontmatter. On a Windows checkout with core.autocrlf=true the
        // delimiters are `---\r\n`, so an LF-only pattern silently indexes only the handful
        // of LF files. The frontmatter is then normalised to LF so every downstream parser
        // sees the same bytes it would on an LF checkout.
        const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
        if (fmMatch) {
          const fm = fmMatch[1].replace(/\r\n/g, '\n');
          const nameMatch = fm.match(/^name:\s*(.+)$/m);
          const desc = parseYamlMultiline(fm, 'description');

          const name = nameMatch ? nameMatch[1].trim() : entry.name;
          const tagsMatch = fm.match(/^tags:\s*\n((?:\s*-\s*.+\n?)*)/m);
          let tags = [];
          if (tagsMatch) {
            tags = tagsMatch[1].split('\n')
              .filter(l => l.trim().startsWith('-'))
              .map(l => l.replace(/^\s*-\s*/, '').trim());
          }

          if (desc) {
            // Body = everything after the frontmatter close. Used to harvest the
            // "When to Use" section as a lightweight auxiliary routing field.
            const body = content.slice(fmMatch[0].length);
            skills.push({ name, desc, tags, domain: path.relative(SKILLS_DIR, subdir), body });
          }
        }
      }

      // Recurse
      walk(subdir);
    }
  }

  walk(dir);
  return skills;
}

// ---------------------------------------------------------------------------
// 2. TF-IDF computation
// ---------------------------------------------------------------------------
// Light suffix normalization mirroring scripts/eval-routing.py stem().
// Keeps routing vocabulary aligned across inflected forms ('minimizing'/'minimize'
// -> 'minimiz'). Conservative: only transforms words longer than 4 chars.
function stem(word) {
  const w = word;
  if (w.length <= 4) return w;
  if (w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.endsWith('ing')) {
    let s = w.slice(0, -3);
    if (s.length >= 3) {
      if (s.endsWith('e') && !/(ee|oe|ye)$/.test(s)) s = s.slice(0, -1);
      if (s.length > 3 && s[s.length - 1] === s[s.length - 2] && !'aeiou'.includes(s[s.length - 1])) {
        s = s.slice(0, -1);
      }
      return s;
    }
  }
  if (w.endsWith('ed')) {
    let s = w.slice(0, -2);
    if (s.endsWith('e') && !/(ee|oe|ye)$/.test(s)) s = s.slice(0, -1);
    if (s.length > 3 && s[s.length - 1] === s[s.length - 2] && !'aeiou'.includes(s[s.length - 1])) {
      s = s.slice(0, -1);
    }
    return s;
  }
  if (w.endsWith('sses')) return w.slice(0, -2); // losses -> loss, classes -> class
  if (w.endsWith('s') && !/(ss|us|is)$/.test(w)) return w.slice(0, -1);
  return w;
}

function tokenize(text) {
  return text.toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .map(stem)
    .filter(w => w.length > 1)
    .filter(w => !STOP_WORDS.has(w));
}

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'not', 'use', 'when', 'with', 'that', 'this', 'are',
  'from', 'can', 'has', 'was', 'all', 'but', 'its', 'may', 'than', 'into',
  'also', 'does', 'some', 'each', 'over', 'such', 'will', 'just', 'only',
  'been', 'more', 'new', 'any', 'very', 'our', 'about', 'should', 'used',
  'which', 'other', 'being', 'using', 'don', 'because', 'there', 'their',
]);

// Negative-routing weight: strong enough to reorder a near-tie between two adjacent
// skills, never strong enough to override a genuine topical match.
const NEG_WEIGHT = 0.5;

function computeTF(docTokens) {
  const tf = new Map();
  for (const t of docTokens) tf.set(t, (tf.get(t) || 0) + 1);
  const maxFreq = Math.max(...tf.values());
  for (const [t, v] of tf) tf.set(t, 0.5 + 0.5 * (v / maxFreq)); // augmented TF
  return tf;
}

function computeIDF(docs, totalDocs) {
  const idf = new Map();
  for (const doc of docs) {
    const seen = new Set();
    for (const t of doc) {
      if (!seen.has(t)) {
        idf.set(t, (idf.get(t) || 0) + 1);
        seen.add(t);
      }
    }
  }
  for (const [t, v] of idf) {
    idf.set(t, Math.log(1 + totalDocs / v));
  }
  return idf;
}

// Extract the body's "When to Use" section (mirrors eval-routing.py section_text).
function whenToUseText(body) {
  const lines = String(body || '').split('\n');
  const out = [];
  let collect = false;
  for (const line of lines) {
    const hm = line.match(/^#{1,4}\s+(.*)$/);
    if (hm) {
      collect = hm[1].toLowerCase().indexOf('when to use') !== -1;
      continue;
    }
    if (collect && line.trim()) out.push(line.trim());
  }
  return out.join(' ');
}

// Extract the description's "Do NOT use ..." clause. Skills already declare what they are
// NOT for, and the router was ignoring it entirely — which is why semantically-adjacent
// skills (code-reviewer on a Core Web Vitals prompt) score highly. This clause is the
// skill's own negative routing signal, so the scorer should see it.
function doNotUseText(desc) {
  const d = String(desc || '');
  const m = d.match(/Do NOT use[^.]*(?:\.[^.]*){0,3}/i);
  return m ? m[0] : '';
}

// ---------------------------------------------------------------------------
// 3. Build the routing index
// ---------------------------------------------------------------------------
function buildIndex(skills) {
  // Head field: skill name + description + tags (weight 1.0). Auxiliary field:
  // the body's "When to Use" section (weight 0.15). Each field has its own IDF.
  // Negative field: the description's "Do NOT use" clause, used only to DISCOUNT a
  // skill whose own declared out-of-scope matches the query (see route()).
  const headDocs = skills.map(s =>
    tokenize([s.name, s.desc, (s.tags || []).join(' ')].join(' ')));
  const whenDocs = skills.map(s => Array.from(new Set(tokenize(whenToUseText(s.body)))));
  const negDocs = skills.map(s => Array.from(new Set(tokenize(doNotUseText(s.desc)))));
  const idfHead = computeIDF(headDocs, skills.length);
  const idfWhen = computeIDF(whenDocs, skills.length);
  const WHEN_WEIGHT = 0.15;

  const vectors = headDocs.map((tokens, i) => {
    const tf = computeTF(tokens);
    const vec = new Map();
    for (const [t, tfVal] of tf) {
      vec.set(t, tfVal * (idfHead.get(t) || 0));
    }
    const tfWhen = computeTF(whenDocs[i]);
    for (const [t, tfVal] of tfWhen) {
      vec.set(t, (vec.get(t) || 0) + WHEN_WEIGHT * tfVal * (idfWhen.get(t) || 0));
    }
    return { name: skills[i].name, vector: vec, doc: tokens, neg: new Set(negDocs[i]) };
  });

  return { vectors, idf: idfHead, skills };
}

function cosineSimilarity(queryVec, docVec) {
  let dot = 0, queryMag = 0, docMag = 0;

  for (const [t, qVal] of queryVec) {
    queryMag += qVal * qVal;
    dot += qVal * (docVec.get(t) || 0);
  }

  for (const [, val] of docVec) {
    docMag += val * val;
  }

  if (queryMag === 0 || docMag === 0) return 0;
  return dot / (Math.sqrt(queryMag) * Math.sqrt(docMag));
}

function route(index, prompt) {
  const queryTokens = tokenize(prompt);
  // Build IDF-weighted query vector (same weighting as doc vectors)
  const queryTf = computeTF(queryTokens);
  const queryVec = new Map();
  for (const [t, tfVal] of queryTf) {
    queryVec.set(t, tfVal * (index.idf.get(t) || 0));
  }

  const scored = index.vectors.map(v => {
    const base = cosineSimilarity(queryVec, v.vector);
    // Negative routing: discount a skill to the extent the query matches the things the
    // skill itself declares it is NOT for. Measured as an IDF-weighted share of the
    // query's own mass, so a long negative clause cannot dominate by length and common
    // domain words (which appear in every sibling skill) carry little weight.
    let num = 0, den = 0;
    for (const [t, qVal] of queryVec) {
      den += qVal;
      if (v.neg && v.neg.has(t)) num += qVal;
    }
    const share = den > 0 ? num / den : 0;
    const penalty = NEG_WEIGHT * share;
    return { name: v.name, score: Math.max(0, base * (1 - penalty)), base, penalty };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored;
}

// ---------------------------------------------------------------------------
// 4. Load test cases
// ---------------------------------------------------------------------------
function loadTestCases() {
  if (!fs.existsSync(TIER2_FILE)) {
    console.warn(`WARNING: ${TIER2_FILE} not found. Using built-in test cases.`);
    return DEFAULT_TEST_CASES;
  }

  const data = JSON.parse(fs.readFileSync(TIER2_FILE, 'utf-8'));
  const cases = [];

  for (const suite of data.suites) {
    if (targetSuite && suite.id !== targetSuite) continue;
    for (const sc of suite.scenarios) {
      cases.push({
        suiteId: suite.id,
        scenarioId: sc.id,
        prompt: sc.input,
        expected: sc.expected,    // expected skill name
        mustNotRoute: sc.must_not_route || [],
        allowTopN: sc.allow_top_n || 1,
        weight: sc.weight || 1.0,
      });
    }
  }

  return cases;
}

// Default test cases if no tier2-routing-evals.json exists
const DEFAULT_TEST_CASES = [
  { suiteId: 'routing-precision', scenarioId: 'default-1', prompt: 'Build me a REST API with authentication', expected: 'backend-developer', mustNotRoute: [], allowTopN: 3, weight: 1.0 },
  { suiteId: 'routing-precision', scenarioId: 'default-2', prompt: 'Design a database schema for an e-commerce platform', expected: 'database-designer', mustNotRoute: [], allowTopN: 3, weight: 1.0 },
  { suiteId: 'routing-precision', scenarioId: 'default-3', prompt: 'Review my pull request for bugs and security issues', expected: 'code-reviewer', mustNotRoute: [], allowTopN: 3, weight: 1.0 },
];

// ---------------------------------------------------------------------------
// 5. Run evaluations
// ---------------------------------------------------------------------------
function runEval(index, testCase) {
  const results = route(index, testCase.prompt);
  const topN = testCase.allowTopN || 1;

  // Rank-1 hit
  const rank1Hit = results.length > 0 && results[0].name === testCase.expected;

  // Top-N hit
  const topNNames = results.slice(0, topN).map(r => r.name);
  const topNHit = topNNames.includes(testCase.expected);

  // MRR (Mean Reciprocal Rank)
  const expectedRank = results.findIndex(r => r.name === testCase.expected);
  const rr = expectedRank >= 0 ? 1 / (expectedRank + 1) : 0;

  // Must-not-route check. A banned skill only violates when it is genuinely
  // competing: its score must be at least half the top score. Below that, top-N
  // membership is lexical noise from 353-document TF-IDF ties, and failing on
  // noise would push authors to delete real coverage instead of fixing routing.
  const MUST_NOT_SCORE_FLOOR = 0.5;
  let mustNotViolation = null;
  if (testCase.mustNotRoute && testCase.mustNotRoute.length > 0) {
    const topScore = results.length > 0 ? results[0].score : 0;
    for (const banned of testCase.mustNotRoute) {
      const bannedIdx = topNNames.indexOf(banned);
      const bannedEntry = results.find(r => r.name === banned);
      if (bannedIdx >= 0 && bannedIdx < topN &&
          bannedEntry && bannedEntry.score >= topScore * MUST_NOT_SCORE_FLOOR) {
        mustNotViolation = `${banned} in top-${topN} at position ${bannedIdx + 1}`;
      }
    }
  }

  return {
    ...testCase,
    results: results.slice(0, 5),
    rank1Hit,
    topNHit,
    rr,
    mustNotViolation,
  };
}

// ---------------------------------------------------------------------------
// 6. Collision detection
// ---------------------------------------------------------------------------
function detectCollisions(skills, threshold) {
  const collisions = [];
  const descs = skills.map(s => ({ name: s.name, tokens: new Set(tokenize(s.desc)) }));

  for (let i = 0; i < descs.length; i++) {
    for (let j = i + 1; j < descs.length; j++) {
      const setA = descs[i].tokens;
      const setB = descs[j].tokens;

      const intersection = new Set([...setA].filter(x => setB.has(x)));
      const union = new Set([...setA, ...setB]);
      const jaccard = intersection.size / union.size;

      if (jaccard > threshold) {
        collisions.push({
          skillA: descs[i].name,
          skillB: descs[j].name,
          jaccard: Math.round(jaccard * 1000) / 1000,
          shared: [...intersection].sort().slice(0, 10),
        });
      }
    }
  }

  collisions.sort((a, b) => b.jaccard - a.jaccard);
  return collisions;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
console.log('=== TF-IDF Routing Evaluator (Tier 2) ===\n');

// Collect skills
const skills = collectSkills(SKILLS_DIR);
console.log(`Collected ${skills.length} skills with descriptions`);

// Build index
const index = buildIndex(skills);
console.log(`Built TF-IDF index with ${index.vectors.length} vectors\n`);

// Load test cases
const testCases = loadTestCases();
console.log(`Loaded ${testCases.length} test cases from ${targetSuite ? targetSuite : 'all suites'}\n`);

// Run evals
const evalResults = testCases.map(tc => runEval(index, tc));

// Compute metrics
const totalWeight = evalResults.reduce((s, r) => s + (r.weight || 1), 0);
const rank1Hits = evalResults.filter(r => r.rank1Hit);
const rank1Rate = rank1Hits.reduce((s, r) => s + (r.weight || 1), 0) / totalWeight;
const mrr = evalResults.reduce((s, r) => s + r.rr * (r.weight || 1), 0) / totalWeight;
const mustNotViolations = evalResults.filter(r => r.mustNotViolation);

// Detect collisions
const collisions = detectCollisions(skills, threshold);

// ---------------------------------------------------------------------------
// Output
// ---------------------------------------------------------------------------
if (jsonOutput) {
  const output = {
    summary: {
      total_cases: evalResults.length,
      rank1_hits: rank1Hits.length,
      rank1_rate: Math.round(rank1Rate * 1000) / 1000,
      mrr: Math.round(mrr * 1000) / 1000,
      must_not_violations: mustNotViolations.length,
      description_collisions: collisions.length,
      skills_indexed: skills.length,
    },
    failures: evalResults.filter(r => !r.rank1Hit).map(r => ({
      suite: r.suiteId,
      scenario: r.scenarioId,
      prompt: r.prompt,
      expected: r.expected,
      top_result: r.results[0]?.name || 'none',
      top_score: r.results[0]?.score || 0,
      rank: r.results.findIndex(x => x.name === r.expected) + 1 || 'not found',
    })),
    collisions: collisions.slice(0, 20),
  };
  console.log(JSON.stringify(output, null, 2));
} else {
  // Text report
  console.log('--- Routing Test Results ---');
  for (const r of evalResults) {
    const icon = r.rank1Hit ? '✅' : '❌';
    const topSkill = r.results[0]?.name || 'none';
    console.log(`${icon} [${r.suiteId}/${r.scenarioId}] "${r.prompt}"`);
    if (!r.rank1Hit) {
      console.log(`   Expected: ${r.expected} | Got: ${topSkill} (rank-${r.results.findIndex(x => x.name === r.expected) + 1 || 'N/A'})`);
      console.log(`   Top-3: ${r.results.slice(0, 3).map(x => `${x.name}(${x.score.toFixed(3)})`).join(', ')}`);
    }
    if (r.mustNotViolation) {
      console.log(`   ⚠️  Must-not-route violation: ${r.mustNotViolation}`);
    }
  }

  // Collision report
  if (collisions.length > 0) {
    console.log(`\n--- Description Collisions (Jaccard > ${threshold}) ---`);
    for (const c of collisions.slice(0, 15)) {
      console.log(`  ${c.skillA} ↔ ${c.skillB}: Jaccard=${c.jaccard} shared=[${c.shared.join(', ')}]`);
    }
    if (collisions.length > 15) {
      console.log(`  ... and ${collisions.length - 15} more collisions`);
    }
  }

  // Summary
  console.log('\n--- Summary ---');
  console.log(`Skills indexed:        ${skills.length}`);
  console.log(`Test cases:            ${evalResults.length}`);
  console.log(`Rank-1 hit rate:       ${(rank1Rate * 100).toFixed(1)}% (target: ${TARGET_RANK1_RATE * 100}%)`);
  console.log(`MRR:                   ${(mrr * 100).toFixed(1)}% (target: ${TARGET_MRR * 100}%)`);
  console.log(`Must-not-route fails:  ${mustNotViolations.length}`);
  console.log(`Description collisions: ${collisions.length}`);
  console.log(`Result: ${rank1Rate >= TARGET_RANK1_RATE ? 'PASS' : 'FAIL'}`);

  // Regression ratchet. The aspirational targets (80% / 90% / 0 violations) are not yet
  // met, so gating on them would fail every run and teach everyone to ignore the gate.
  // The floors come from evals/routing-baseline.json — the last RECORDED measurement, so
  // lowering one shows up in a diff rather than hiding in this file. A change below them
  // is a real regression and must block; raising them as the router improves is expected.
  // See docs/B6-ROUTING-SCOPE.md — the rule is monotone improvement over the floor.
  console.log('\n--- Regression ratchet (floor, not target) ---');
  console.log(`Rank-1 floor:          ${(baseline.floor.rank1_rate * 100).toFixed(1)}%   ${rank1Rate >= baseline.floor.rank1_rate ? 'OK' : 'BELOW FLOOR'}`);
  console.log(`MRR floor:             ${(baseline.floor.mrr * 100).toFixed(1)}%   ${mrr >= baseline.floor.mrr ? 'OK' : 'BELOW FLOOR'}`);
  console.log(`Must-not ceiling:      ${baseline.floor.must_not_violations}     ${mustNotViolations.length <= baseline.floor.must_not_violations ? 'OK' : 'ABOVE CEILING'}`);
  console.log(`Gap to target:         rank-1 ${((TARGET_RANK1_RATE - rank1Rate) * 100).toFixed(1)}pp, MRR ${((TARGET_MRR - mrr) * 100).toFixed(1)}pp (reported, not gated)`);
  console.log(`Mode:                  ${ratchetMode ? 'RATCHET (gate on the floor above)' : 'TARGET (gate on 80% / 90%)'}`);
}

// Exit code. --ratchet gates ONLY on the recorded floor, and reports the gap to the
// aspirational target without failing on it. Default mode keeps the original
// absolute-target behaviour, so it stays available for when the target is reachable.
const ratchetOk = rank1Rate >= baseline.floor.rank1_rate
  && mrr >= baseline.floor.mrr
  && mustNotViolations.length <= baseline.floor.must_not_violations;
const targetOk = rank1Rate >= TARGET_RANK1_RATE && mustNotViolations.length === 0;
if (ratchetMode) {
  if (!ratchetOk) {
    if (!jsonOutput) {
      console.log('\n❌ REGRESSION — a metric fell below the recorded baseline.');
      console.log(`   Fix the router, or raise the floor in ${BASELINE_FILE} if the drop is intended (and say so).`);
    }
  } else if (!jsonOutput) {
    console.log('\n✅ No regression. (Absolute target still unmet — see the gap line above.)');
  }
  process.exit(ratchetOk ? 0 : 1);
}
process.exit(ratchetOk && targetOk ? 0 : 1);
