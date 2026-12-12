# Label Schema and Guidelines

> Loaded when designing the label set, resolving overlapping labels, or writing the instruction an annotator will actually follow.

## 1. Schema patterns

| Pattern | Shape | Use when | Failure it prevents |
|---|---|---|---|
| Single-label, closed set | One value from N | Exactly one category is true | Two labels applied to one item |
| Single-label with `other` | N + `other` | Long tail exists and is not the target | Forcing rare items into a wrong class |
| Multi-label | Set of independent booleans | Categories co-occur (symptoms, topics, flags) | Arbitrary arbitration between true labels |
| Hierarchical | Parent → child | Taxonomy matters to the consumer | Inconsistent granularity across annotators |
| Ordinal scale | 1-5 with anchored definitions | Severity or quality judgment | Adjacent-value drift ("4" vs "5") |
| Span / sequence | Character offsets + type | Extraction, NER, redaction | Boundary disagreement on the same entity |
| Pairwise / preference | A > B > tie | Ranking, RLHF, A/B judgment | Scale saturation and rater leniency |

Choose the simplest pattern the downstream decision supports. Multi-label triples adjudication cost; single-label triples boundary disputes.

## 2. Mutual exclusivity and collective exhaustiveness

- **Exclusivity test:** write one item that plausibly fits two labels. If annotators must guess, the schema lacks a precedence rule.
- **Exhaustiveness test:** label 50 real items. Every item that fits nothing means the schema is missing a class (often `other` or `unclear`).
- **`other` discipline:** cap its rate. Above 10% it is usually hiding two missing classes; inspect 30 samples and split it.
- **`unclear` discipline:** allowed only when the *item* is genuinely unreadable, not when the annotator is unsure. Distinguish "cannot tell from the item" from "do not know the domain".

## 3. Precedence rules (write these as ordered sentences)

```
1. If any safety-critical label applies, choose it (self-harm > harassment > toxicity).
2. If the item contains a request for action, choose `request` over `statement`.
3. If two topic labels apply, choose the one matching the item's first clause.
4. If the item is not in the target language, choose `out_of_scope`, not `other`.
5. Otherwise choose the single best fit; ties are not permitted in single-label mode.
```

Order matters. Numeric ordering lets an annotator resolve a case without a second opinion, and it makes disagreement traceable to a specific rule.

## 4. Guideline template (copy and fill)

```markdown
# <Task> Labeling Guideline vX.Y
Owner: <name>            Effective: <date>       Change log: <link>

## 1. What this label is for
The downstream decision: <decision>. Cost of a wrong label: <$ or harm>.

## 2. Definitions
| Label | One-sentence definition | Positive example | Negative example |

## 3. Precedence
<ordered rules>

## 4. Boundary cases (>=10, each with the call and the reason)
Case 1: <item description> -> <label>. Why: <rule applied>.

## 5. Explicitly out of scope
<what not to label and what to do instead>

## 6. QA expectations
Double-label rate, gold rate, adjudication path, expected alpha.

## 7. Change log
vX.Y - <what changed> - <why> - <who approved>
```

## 5. Edge-case taxonomy to cover before the pilot

- **Boundary:** item sits between two labels (partial visibility, mixed intent).
- **Sarcasm and negation:** sentiment flips without lexical cues.
- **Quote vs use:** the item mentions a term without endorsing it.
- **Truncation:** the decisive content is cut off; label must be `unclear`, not guessed.
- **Language and code-switching:** mixed-language items break monolingual rules.
- **Metadata leakage:** the item's source correlates with the label and teaches a shortcut.
- **Duplicates and near-duplicates:** the same item twice with different labels destroys trust in the store.

## 6. Writing rules that actually get followed

- One rule per sentence; no nested conditions in prose.
- Every rule has a worked example directly beneath it.
- Use the annotator's vocabulary for the item, the model's vocabulary nowhere.
- State what to do when unsure (escalate, mark `unclear`, skip) explicitly.
- Keep the top-level guideline under two pages; push rationale into an appendix.

## 7. Sign-off checklist

- [ ] Every label has a one-sentence definition and two examples.
- [ ] Precedence rules are ordered and cover the overlap pairs found in data.
- [ ] At least 10 boundary cases are documented with the reasoning.
- [ ] `other` and `unclear` have usage caps and inspection rules.
- [ ] Two people labeled 50 items from the guideline alone and agreement was computed.
- [ ] The guideline has a version, an owner, and a change log.
