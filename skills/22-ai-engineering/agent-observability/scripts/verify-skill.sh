#!/usr/bin/env bash
# Verification harness for agent-observability
# Run: bash scripts/verify-skill.sh
set -euo pipefail

echo "=== Verifying agent-observability ==="
echo ""

PASS=0
FAIL=0

check() {
    local name="$1"; shift
    if "$@"; then
        echo "  PASS $name"
        PASS=$((PASS + 1))
    else
        echo "  FAIL $name"
        FAIL=$((FAIL + 1))
    fi
}

SKILL_DIR="$(cd "$(dirname "$0")/.." && pwd)"
SKILL="$SKILL_DIR/SKILL.md"

# Structure
check "SKILL.md exists" test -f "$SKILL"
check "references/ directory exists" test -d "$SKILL_DIR/references"
check "examples/backtest/README.md exists" test -f "$SKILL_DIR/examples/backtest/README.md"
check "golden cases exist" test -f "$SKILL_DIR/../../../evals/golden/agent-observability/cases.json"

# Frontmatter contract
check "name matches directory" grep -q "^name: agent-observability$" "$SKILL"
check "status is draft" grep -q "^status: draft$" "$SKILL"
check "token_budget is 3500" grep -q "^token_budget: 3500$" "$SKILL"
check "chain declares upstream" grep -q "consumes_from: \[agent-eval-pipeline, observability-engineer\]" "$SKILL"
check "chain declares downstream" grep -q "feeds_into: \[cost-accounting, verification-independence-engineer\]" "$SKILL"

# The eight observability artefacts this skill must not omit
check "event ids rule present" grep -q "parent_span_id" "$SKILL"
check "redaction at emitter rule present" grep -q "Redaction happens at the emitter" "$SKILL"
check "terminal status rule present" grep -q "terminal status" "$SKILL"
check "unmeasured cost rule present" grep -q "never \`0\`" "$SKILL"
check "failure retention rule present" grep -q "retained at 100%" "$SKILL"
check "cardinality rule present" grep -q "carry no ids" "$SKILL"
check "failure taxonomy referenced" test -f "$SKILL_DIR/references/failure-taxonomy.md"
check "eval loop referenced" test -f "$SKILL_DIR/references/eval-linked-review.md"

# Section completeness
for section in "Route the Request" "Anti-Rationalization" "Ground Rules" "Anti-Hallucination" \
               "The Expert's Mindset" "Operating at Different Levels" "When to Use" \
               "When NOT to Use" "Decision Trees" "Core Workflow" "Best Practices" \
               "Error Decoder" "Error Recovery" "Cross-Skill Coordination" \
               "Proactive Triggers" "Anti-Patterns" "State Log" "Production Checklist" \
               "What Good Looks Like" "Verification Guardrails" "Deliberate Practice" \
               "References" "Gotchas"; do
    check "Has section: $section" grep -q "^## $section" "$SKILL"
done

# Reference integrity
for ref in event-schema trace-capture-and-privacy metrics-and-alerting failure-taxonomy eval-linked-review; do
    check "Reference exists: $ref.md" test -f "$SKILL_DIR/references/$ref.md"
    check "Reference linked: $ref.md" grep -q "references/$ref.md" "$SKILL"
done

echo ""
echo "========================================"
echo "  PASS: $PASS"
echo "  FAIL: $FAIL"
echo "========================================"

if [ $FAIL -gt 0 ]; then
    exit 1
fi
