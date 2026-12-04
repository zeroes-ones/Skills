#!/usr/bin/env bash
# Skills Validation Suite — Blocking CI/CD Governance Gate
# Validates all skills against the agentskills.io spec + internal quality standards.
# Exit code 0 = all checks pass. Non-zero = violations found.
set -euo pipefail

SKILLS_DIR="$(cd "$(dirname "$0")/../skills" && pwd)"
SCRIPTS_DIR="$(cd "$(dirname "$0")" && pwd)"
PASS=0
FAIL=0
ERRORS=""

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

check() {
    local name="$1"; shift
    if "$@"; then
        echo -e "  ${GREEN}PASS${NC} $name"
        PASS=$((PASS + 1))
    else
        echo -e "  ${RED}FAIL${NC} $name"
        FAIL=$((FAIL + 1))
        ERRORS="${ERRORS}\n  FAIL: $name"
    fi
}

echo "=== Skills Validation Suite ==="
echo ""

# --- 1. FRONTMATTER VALIDATION ---
echo "[1] Frontmatter validation..."

check "All SKILL.md files have valid YAML frontmatter" python3 -c "
import os, re, sys
sys.path.insert(0, '$SCRIPTS_DIR')
try:
    import yaml
except ImportError:
    import yaml_shim as yaml
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                print(f'  MISSING FRONTMATTER: {path}', file=sys.stderr)
                errors += 1
                continue
            try:
                fm = yaml.safe_load(parts[1])
                if not isinstance(fm, dict):
                    print(f'  INVALID YAML (not dict): {path}', file=sys.stderr)
                    errors += 1
                    continue
                if 'name' not in fm:
                    print(f'  MISSING name field: {path}', file=sys.stderr)
                    errors += 1
                if 'description' not in fm:
                    print(f'  MISSING description field: {path}', file=sys.stderr)
                    errors += 1
                if 'license' not in fm:
                    print(f'  MISSING license field: {path}', file=sys.stderr)
                    errors += 1
            except yaml.YAMLError as e:
                print(f'  YAML PARSE ERROR in {path}: {e}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 2. DESCRIPTION FORMAT ---
echo "[2] Description trigger format..."

check "All descriptions use 'Use when... Handles... Do NOT use for...' trigger format" python3 -c "
import os, re, sys
sys.path.insert(0, '$SCRIPTS_DIR')
try:
    import yaml
except ImportError:
    import yaml_shim as yaml
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            try:
                fm = yaml.safe_load(parts[1])
            except:
                continue
            if not isinstance(fm, dict):
                continue
            desc = fm.get('description', '')
            if 'Use when' not in desc:
                print(f'  MISSING \"Use when\" in description: {path}', file=sys.stderr)
                errors += 1
            if 'Handles' not in desc:
                print(f'  MISSING \"Handles\" in description: {path}', file=sys.stderr)
                errors += 1
            if 'Do NOT use' not in desc:
                print(f'  MISSING \"Do NOT use\" negative trigger: {path}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 3. REQUIRED SECTIONS ---
echo "[3] Required core sections..."

check "All skills have the 12 required core sections" python3 -c "
import os, re, sys

REQUIRED = {
    'Route the Request', 'Ground Rules — Read Before Anything Else',
    'The Expert\\'s Mindset', 'Operating at Different Levels',
    'When to Use', 'Decision Trees', 'Core Workflow',
    'Cross-Skill Coordination', 'Proactive Triggers',
    'What Good Looks Like', 'Deliberate Practice', 'References'
}

errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            # Skip framework skill
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            found = {re.sub(r'\s*\*\*\((?:QUICK|STANDARD|DEEP)\)\*\*\s*', '', m.group(1)).strip() for m in re.finditer(r'^## (.+)$', body, re.MULTILINE)}
            missing = REQUIRED - found
            if missing:
                print(f'  MISSING SECTIONS {missing}: {path}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 4. BROKEN REFERENCE LINKS ---
echo "[4] Reference link integrity..."

check "No broken reference links" python3 -c "
import os, re, sys
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            for m in re.finditer(r'\(references/([^)]+)\)', content):
                ref_file = os.path.join(root, 'references', m.group(1))
                if not os.path.exists(ref_file):
                    print(f'  BROKEN LINK {m.group(1)} in {path}', file=sys.stderr)
                    errors += 1
sys.exit(errors)
"

# --- 5. TOKEN BUDGET (SPEC: 500 lines) ---
echo "[5] Token budget enforcement (500 lines)..."
python3 -c "
import os, re, sys
MAX_LINES = 500
warnings = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            lines = parts[2].count('\n') + 1
            if lines > MAX_LINES:
                print(f'  WARN: {lines} lines in {path} (budget: {MAX_LINES})', file=sys.stderr)
                warnings += 1
if warnings > 0:
    print(f'  {warnings} skills over line budget (advisory)', file=sys.stderr)
" && echo -e "  ${GREEN}PASS${NC} Token budget check (500 lines)" || echo -e "  ${YELLOW}ADVISORY${NC} Token budget check"
echo "  ${YELLOW}INFO${NC} Per agentskills.io spec: <500 lines recommended"

# --- 6. PORTABILITY TARGET ---
echo "[6] Portability target declaration..."

check "All skills have portability target after title" python3 -c "
import os, re, sys
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            if 'Portability target' not in content:
                print(f'  MISSING portability target: {path}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 7. ANTIPATTERN GREP VALIDITY (ADVISORY) ---
echo -n "[7] Anti-pattern grep pattern validity... "
python3 -c "
import os, re, sys
notes = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    if 'references' not in root:
        continue
    for f in files:
        if f == 'anti-patterns.md':
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            for m in re.finditer(r'\`grep\s+(.+?)\`', content):
                cmd = m.group(1).strip()
                sq = 0
                in_dq = False
                for i, ch in enumerate(cmd):
                    if ch == '\"' and (i == 0 or cmd[i-1] != '\\\\'):
                        in_dq = not in_dq
                    elif ch == \"'\" and not in_dq:
                        sq += 1
                if sq % 2 != 0:
                    notes += 1
print(f'{notes} grep pattern notes (advisory - patterns may be valid shell quoting)', file=sys.stderr)
"
echo -e "  INFO Non-blocking advisory check"

# --- 8. ALLOWED-TOOLS FOR READ-ONLY SKILLS ---
echo "[8] Allowed-tools for read-only skills..."

READONLY_SKILLS=(
    "code-reviewer" "security-reviewer" "accessibility-auditor" "security-engineer"
    "compliance-officer" "regulatory-specialist" "legal-advisor" "gdpr-privacy"
    "incident-responder" "observability-engineer" "performance-engineer"
    "site-reliability-engineer" "chaos-engineer" "database-reliability-engineer"
    "finops-engineer" "monorepo-manager" "ai-safety-health-reviewer"
    "medical-content-reviewer"
)

check "Read-only skills have allowed-tools restriction" python3 -c "
import os, re, sys
sys.path.insert(0, '$SCRIPTS_DIR')
try:
    import yaml
except ImportError:
    import yaml_shim as yaml

READONLY = {
    'code-reviewer', 'security-reviewer', 'accessibility-auditor', 'security-engineer',
    'compliance-officer', 'regulatory-specialist', 'legal-advisor', 'gdpr-privacy',
    'incident-responder', 'observability-engineer', 'performance-engineer',
    'site-reliability-engineer', 'chaos-engineer', 'database-reliability-engineer',
    'finops-engineer', 'monorepo-manager', 'ai-safety-health-reviewer',
    'medical-content-reviewer'
}

errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            try:
                fm = yaml.safe_load(parts[1])
            except:
                continue
            if not isinstance(fm, dict):
                continue
            name = fm.get('name', '')
            if name in READONLY:
                if 'allowed-tools' not in fm:
                    print(f'  MISSING allowed-tools on read-only skill: {path}', file=sys.stderr)
                    errors += 1
sys.exit(errors)
"

# --- 9. ANTI-HALLUCINATION GROUND RULES ---
echo "[9] Anti-hallucination ground rules..."

check "All skills have anti-hallucination guardrails" python3 -c "
import os, re, sys
errors = 0
required_phrases = ['Admit uncertainty', 'Flag your knowledge cutoff', 'Never guess security', 'VERIFIED']
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            missing = [p for p in required_phrases if p not in content]
            if missing:
                print(f'  MISSING anti-hallucination phrases {missing}: {path}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 10. STATE LOG SECTION ---
echo "[10] State Log section..."

check "All skills have State Log decision ledger" python3 -c "
import os, re, sys
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            found = {re.sub(r'\s*\*\*\((?:QUICK|STANDARD|DEEP)\)\*\*\s*', '', m.group(1)).strip() for m in re.finditer(r'^## (.+)$', body, re.MULTILINE)}
            if 'State Log' not in found:
                print(f'  MISSING State Log section: {path}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 11. CHAIN CONNECTIVITY ---
echo "[11] Chain connectivity (consumes_from + feeds_into)..."

check "All skills have at least one upstream and downstream connection" python3 -c "
import os, re, sys
sys.path.insert(0, '$SCRIPTS_DIR')
try:
    import yaml
except ImportError:
    import yaml_shim as yaml
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            try:
                fm = yaml.safe_load(parts[1])
            except:
                continue
            if not isinstance(fm, dict):
                continue
            chain = fm.get('chain', {})
            consumes = chain.get('consumes_from', [])
            feeds = chain.get('feeds_into', [])
            name = fm.get('name', os.path.basename(os.path.dirname(path)))
            if not consumes:
                print(f'  MISSING consumes_from (no upstream): {path}', file=sys.stderr)
                errors += 1
            if not feeds:
                print(f'  MISSING feeds_into (no downstream): {path}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 12. TOKEN BUDGET FRONTMATTER FIELD ---
echo "[12] Token budget frontmatter field..."

check "All skills have token_budget in frontmatter" python3 -c "
import os, re, sys
sys.path.insert(0, '$SCRIPTS_DIR')
try:
    import yaml
except ImportError:
    import yaml_shim as yaml
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            try:
                fm = yaml.safe_load(parts[1])
            except:
                continue
            if not isinstance(fm, dict):
                continue
            if 'token_budget' not in fm:
                print(f'  MISSING token_budget field: {path}', file=sys.stderr)
                errors += 1
            else:
                tb = fm['token_budget']
                if not isinstance(tb, (int, float)) or tb < 1000:
                    print(f'  INVALID token_budget ({tb}): {path} (must be integer >= 1000)', file=sys.stderr)
                    errors += 1
sys.exit(errors)
"

# --- 13. ERROR DECODER SECTION (ADVISORY — non-blocking for existing library) ---
echo "[13] Error Decoder section..."
python3 -c "
import os, re, sys
missing = 0
total = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            total += 1
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            if '## Error Decoder' not in body:
                if not re.search(r'^## .*Error.*\n.*\|.*\|.*\|', body, re.MULTILINE) and \
                   not re.search(r'^## .*(?:Negative Constraint|Routing|Decision Matrix).*', body, re.MULTILINE):
                    missing += 1
if missing > 0:
    print(f'  {missing}/{total} skills missing Error Decoder (advisory — domain-adapted formats accepted, see SKILL-QUALITY-STANDARDS.md)')
else:
    print(f'  All {total} skills have Error Decoder or domain-adapted format')
" && echo -e "  ${GREEN}PASS${NC} Error Decoder check" || echo -e "  ${YELLOW}ADVISORY${NC} Error Decoder check"

# --- 14. BEST PRACTICES SECTION (ADVISORY) ---
echo "[14] Best Practices section..."
python3 -c "
import os, re, sys

EXEMPT = {
    'using-agent-skills', 'writing-great-skills', 'agent-persona-orchestrator',
    'skill-levels', 'community-operations-manager', 'crisis-response-manager',
    'medical-content-reviewer', 'patient-health-educator', 'patient-experience-researcher'
}

missing = 0
total = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            total += 1
            path = os.path.join(root, f)
            skill_name = os.path.basename(os.path.dirname(path))
            if skill_name in EXEMPT:
                continue
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            if '## Best Practices' not in body:
                missing += 1
if missing > 0:
    print(f'  {missing} skills missing Best Practices (advisory — framework/health exempt, see SKILL-QUALITY-STANDARDS.md)')
else:
    print(f'  All non-exempt skills have Best Practices')
" && echo -e "  ${GREEN}PASS${NC} Best Practices check" || echo -e "  ${YELLOW}ADVISORY${NC} Best Practices check"

# --- 15. PRODUCTION CHECKLIST SECTION (ADVISORY) ---
echo "[15] Production Checklist section..."
python3 -c "
import os, re, sys

EXEMPT = {
    'using-agent-skills', 'writing-great-skills', 'agent-persona-orchestrator',
    'skill-levels', 'community-operations-manager', 'crisis-response-manager',
    'medical-content-reviewer', 'patient-health-educator', 'patient-experience-researcher'
}

missing = 0
total = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            total += 1
            path = os.path.join(root, f)
            skill_name = os.path.basename(os.path.dirname(path))
            if skill_name in EXEMPT:
                continue
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            if '## Production Checklist' not in body:
                missing += 1
if missing > 0:
    print(f'  {missing} skills missing Production Checklist (advisory — framework/health exempt)')
else:
    print(f'  All non-exempt skills have Production Checklist')
" && echo -e "  ${GREEN}PASS${NC} Production Checklist check" || echo -e "  ${YELLOW}ADVISORY${NC} Production Checklist check"

# --- 16. ANTI-PATTERNS SECTION (ADVISORY) ---
echo "[16] Anti-Patterns section..."
python3 -c "
import os, re, sys
missing = 0
total = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            total += 1
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            if '## Anti-Patterns' not in body and '## Gotchas' not in body:
                missing += 1
if missing > 0:
    print(f'  {missing}/{total} skills missing Anti-Patterns/Gotchas (advisory)')
else:
    print(f'  All {total} skills have Anti-Patterns or Gotchas')
" && echo -e "  ${GREEN}PASS${NC} Anti-Patterns check" || echo -e "  ${YELLOW}ADVISORY${NC} Anti-Patterns check"

# --- 17. PROGRESSIVE DISCLOSURE MARKERS (ADVISORY) ---
echo "[17] Progressive disclosure markers (QUICK/STANDARD/DEEP)..."
python3 -c "
import os, re, sys
low_quick = 0
total = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            total += 1
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            quick_count = len(re.findall(r'\*\*\(QUICK', body))
            if quick_count < 3:
                low_quick += 1
if low_quick > 0:
    print(f'  {low_quick}/{total} skills have fewer than 3 QUICK markers (advisory)')
else:
    print(f'  All {total} skills have >=3 QUICK markers')
" && echo -e "  ${GREEN}PASS${NC} Progressive disclosure check" || echo -e "  ${YELLOW}ADVISORY${NC} Progressive disclosure check"

# --- 18. BIDIRECTIONAL CHAIN SYMMETRY (ADVISORY) ---
echo "[18] Bidirectional chain symmetry..."
python3 "$(dirname "$0")/validate_chains.py" --json 2>/dev/null | python3 -c "
import sys, json
try:
    data = json.load(sys.stdin)
    errors = data.get('errors', 0)
    warnings = data.get('warnings', 0)
    if errors > 0:
        print(f'  {errors} asymmetric chain references found (advisory — fix incrementally)')
    else:
        print(f'  All chain references are symmetric')
except:
    print(f'  Chain validator could not run (non-blocking)')
" && echo -e "  ${GREEN}PASS${NC} Chain symmetry check" || echo -e "  ${YELLOW}ADVISORY${NC} Chain symmetry check (non-blocking)"

# --- 19. ERROR RECOVERY ---
check "All skills have Error Recovery section" python3 -c "
import os, re, sys
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            if '## Error Recovery' not in body:
                print(f'  MISSING Error Recovery: {path}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 20. VERIFICATION GUARDRAILS ---
check "All skills have Verification Guardrails section" python3 -c "
import os, re, sys
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            # Accept any Verification section: ## Verification, ## Verification Guardrails, ## Verification Checklist
            if not re.search(r'^## Verification', body, re.MULTILINE):
                print(f'  MISSING Verification section: {path}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 21. UPSTREAM TABLE QUALITY ---
check "All skills have meaningful upstream table in Cross-Skill Coordination" python3 -c "
import os, re, sys
errors = 0
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            with open(path) as fh:
                content = fh.read()
            parts = re.split(r'^---\s*$', content, maxsplit=2, flags=re.MULTILINE)
            if len(parts) < 3:
                continue
            body = parts[2]
            # Check for upstream table with at least 1 entry
            if '| Upstream Skill' not in body:
                print(f'  MISSING upstream table (Cross-Skill Coordination): {path}', file=sys.stderr)
                errors += 1
sys.exit(errors)
"

# --- 22. LINE BUDGET ENFORCEMENT (ADVISORY — non-blocking) ---
echo -n "[22] Line budget check (advisory)... "
python3 -c "
import os, sys
over = []
for root, dirs, files in os.walk('$SKILLS_DIR'):
    for f in files:
        if f == 'SKILL.md':
            if '00-framework' in root:
                continue
            path = os.path.join(root, f)
            lines = sum(1 for _ in open(path))
            if lines > 500:
                over.append((path, lines))
over.sort(key=lambda x: -x[1])
if over:
    print(f'{len(over)} skills exceed 500-line advisory budget (top 5):')
    for path, lines in over[:5]:
        name = os.path.basename(os.path.dirname(path))
        print(f'  {name}: {lines} lines')
else:
    print('All skills within 500-line budget')
" || true

# --- [22] AGENT DISCOVERY LAYER (skills-flat) ---
echo "[22] Agent discovery layer (skills-flat)..."
FLAT_CHECK="$(cd "$(dirname "$0")/.." && pwd)/scripts/check-flat-index.py"
check "Flat discovery layer resolves all skills with no collisions" python3 "$FLAT_CHECK"

# --- [23] CONTENT DUPLICATION (cross-skill verbatim blocks) ---
# Structural gates cannot see this: they check a heading exists, not that its content is
# about this skill. Advisory here because 110 pre-existing blocks are grandfathered; the
# strict gate exists for CI and for reviewing new skills.
echo "[23] Content duplication (cross-skill verbatim blocks)..."
DUP_CHECK="$(cd "$(dirname "$0")/.." && pwd)/scripts/check-content-duplication.py"
DUP_JSON="$(python3 "$DUP_CHECK" --json 2>/dev/null || echo '{}')"
DUP_N="$(printf '%s' "$DUP_JSON" | python3 -c "import sys,json;print(json.load(sys.stdin).get('non_generic_shared_blocks',0))" 2>/dev/null || echo 0)"
if [ "${DUP_N:-0}" = "0" ]; then
    echo -e "  ${GREEN}PASS${NC} No non-allowlisted shared blocks"
else
    echo -e "  ${YELLOW}ADVISORY${NC} $DUP_N shared block(s) — pre-existing; no NEW block may be introduced"
fi

# --- [24] DOMAIN COHERENCE (cross-domain vocabulary) ---
echo "[24] Domain coherence (cross-domain vocabulary)..."
COH_CHECK="$(cd "$(dirname "$0")/.." && pwd)/scripts/check-domain-coherence.py"
COH_JSON="$(python3 "$COH_CHECK" --json 2>/dev/null || echo '{}')"
COH_N="$(printf '%s' "$COH_JSON" | python3 -c "import sys,json;print(json.load(sys.stdin).get('violations',0))" 2>/dev/null || echo 0)"
if [ "${COH_N:-0}" = "0" ]; then
    echo -e "  ${GREEN}PASS${NC} No cross-domain vocabulary"
else
    echo -e "  ${YELLOW}ADVISORY${NC} $COH_N cross-domain phrase(s) across pre-existing skills"
fi

# --- [25] FRESHNESS / ROT (updated: dates vs corpus) ---
# Every skill must carry a valid updated: date (blocking — a skill without one
# cannot be scheduled for review), and skills older than the corpus maximum by
# more than the rot threshold are reported so a reviewer can refresh or retire
# them. Advisory on age; blocking on missing dates.
echo "[25] Freshness / rot gate..."
FRESH_JSON="$(python3 - "$SKILLS_DIR" <<'PYFRESH'
import datetime, json, os, pathlib, re, sys
root = pathlib.Path(sys.argv[1])
now = datetime.date.today()
missing, ages = [], []
for p in root.glob("*/**/SKILL.md"):
    c = p.read_text()
    m = re.search(r"^updated:\s*[\"']?(\d{4}-\d{2}-\d{2})", c, re.M)
    if not m:
        missing.append(p.parent.name)
        continue
    d = datetime.date.fromisoformat(m.group(1))
    ages.append((p.parent.name, (now - d).days))
ages.sort(key=lambda t: -t[1])
print(json.dumps({"missing": missing, "oldest": [{"skill": n, "age_days": a} for n, a in ages[:5]]}))
PYFRESH
)"
FRESH_MISSING="$(printf '%s' "$FRESH_JSON" | python3 -c "import sys,json;print(len(json.load(sys.stdin)['missing']))" 2>/dev/null || echo 0)"
FRESH_OLD="$(printf '%s' "$FRESH_JSON" | python3 -c "import sys,json;d=json.load(sys.stdin)['oldest'];print('; '.join(f\"{o['skill']} ({o['age_days']}d)\" for o in d))" 2>/dev/null || echo '')"
if [ "${FRESH_MISSING:-1}" = "0" ]; then
    echo -e "  ${GREEN}PASS${NC} All skills carry a valid updated: date"
else
    echo -e "  ${RED}FAIL${NC} $FRESH_MISSING skill(s) missing updated: date — add one before merging"
    FAIL=$((FAIL + 1))
    ERRORS="${ERRORS}\n  FAIL: All skills carry a valid updated: date"
fi
if [ -n "$FRESH_OLD" ]; then
    echo -e "  ${YELLOW}ADVISORY${NC} Oldest skills: $FRESH_OLD (review or refresh)"
fi

# --- [26] SKILL OPERATIONS TOOLING SELF-TESTS ---
# The operating loop (trajectory evals, ablation, papercuts, cost SLIs) is only
# trustworthy if its tools are. A broken self-test blocks the same way a broken
# skill does; the behavioral validator self-test runs under run-evals.sh, where
# Node is already a hard dependency.
echo "[26] Skill operations tooling self-tests..."
OPS_OUT=""
if OPS_OUT=$(python3 "$SCRIPTS_DIR/ablate-skill.py" --selftest 2>&1 \
    && python3 "$SCRIPTS_DIR/papercuts.py" --selftest 2>&1 \
    && python3 "$SCRIPTS_DIR/skill-health.py" --selftest 2>&1); then
    echo -e "  ${GREEN}PASS${NC} ablation + papercuts + skill-health self-tests"
else
    echo -e "  ${RED}FAIL${NC} skill operations tooling self-test failed"
    echo "$OPS_OUT" | tail -20 | sed 's/^/    /'
    FAIL=$((FAIL + 1))
    ERRORS="${ERRORS}\n  FAIL: Skill operations tooling self-tests"
fi

# --- [27] SKILL CONTENT-SECURITY SCAN (CRITICAL threshold) ---
# The structural linters prove a skill is well-formed, not that it is safe.
# This deterministic scan covers the measured attack channels (invisible
# Unicode, literal secrets, pipe-to-shell, shell pre-approval, network
# instructions, doc-embedded payloads, path traversal). Findings above the
# threshold block; reviewed-benign exceptions live in
# scripts/references/security-scan-allowlist.json with written reasons.
echo "[27] Skill content-security scan..."
SEC_OUT=""
if SEC_OUT=$(python3 "$SCRIPTS_DIR/check-skills-security.py" 2>&1); then
    SEC_SUMMARY="$(printf '%s' "$SEC_OUT" | tail -1)"
    echo -e "  ${GREEN}PASS${NC} no blocking findings ($SEC_SUMMARY)"
else
    echo -e "  ${RED}FAIL${NC} skill content-security findings at or above CRITICAL"
    printf '%s\n' "$SEC_OUT" | tail -20 | sed 's/^/    /'
    FAIL=$((FAIL + 1))
    ERRORS="${ERRORS}\n  FAIL: Skill content-security scan"
fi

# --- SUMMARY ---
echo ""
echo "========================================"
echo -e "  ${GREEN}PASS: $PASS${NC}"
if [ $FAIL -gt 0 ]; then
    echo -e "  ${RED}FAIL: $FAIL${NC}"
    echo -e "Errors:${ERRORS}"
    exit 1
else
    echo -e "  ${RED}FAIL: 0${NC}"
fi
echo "========================================"
echo -e "${GREEN}All governance checks passed.${NC}"
