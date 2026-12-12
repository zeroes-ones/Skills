# Risk Classification — Tiers, Criteria, Worksheet

Classification is the load-bearing decision in AI governance. Everything downstream — evidence,
gates, oversight, monitoring, reporting — is sized by the tier. Classify the **use**, not the
model: the same foundation model can be minimal-risk in a summarizer and high-risk in a hiring
screen.

## Tier definitions

| Tier | Trigger | Core obligations | Typical evidence |
|---|---|---|---|
| Prohibited | Art. 5 practices: social scoring, manipulative or exploitative techniques, untargeted facial-image scraping, emotion recognition at work or school, biometric categorisation of sensitive attributes | Do not place on market or use | Refusal record, legal opinion, decision log |
| High-risk (Annex III) | Use in: biometrics; critical infrastructure; education and vocational training; employment and worker management; essential services (creditworthiness, credit scoring, public benefits, emergency dispatch); law enforcement; migration and border control; administration of justice and democratic processes | Risk management, data governance, technical documentation, record-keeping, transparency, human oversight, accuracy/robustness/cybersecurity, QMS, conformity assessment, registration, post-market monitoring | Full evidence pack per control; Annex IV documentation; conformity assessment record |
| High-risk (Annex I) | Safety component of a product under the listed product-safety legislation (machinery, toys, lifts, medical devices, vehicles, etc.) | As above, via the product's conformity route with a notified body | Product conformity file plus AI-specific annex |
| Limited risk | Direct interaction with people (chatbots), synthetic audio/image/video/text generation, emotion recognition or biometric categorisation outside prohibition, deepfake publication | Transparency: disclose the AI interaction, label synthetic content, mark machine-readable provenance | Disclosure copy, UI proof, labelling test, provenance metadata sample |
| Minimal risk | Everything else (spam filters, internal search, demand forecasting) | No statutory obligation; internal policy applies | Inventory row, owner, one monitoring check |

## Classification worksheet

Answer in order; the first match wins.

1. **Practice screen.** Does the system do any Art. 5 thing, even partially, even as a feature? If
   yes, stop — the remedy is redesign or refusal, not mitigation.
2. **Product screen.** Is the AI a safety component of an Annex I product, or is it itself a
   product covered by that legislation? If yes, Annex I high-risk.
3. **Area screen.** Which Annex III area does the *decision* fall in? Quote the area text, not a
   summary. "HR analytics" is not an area; "recruitment or selection, notably to place targeted job
   advertisements, analyse and filter applications, and evaluate candidates" is.
4. **Exception screen.** Does Art. 6(3) apply? It covers systems that (a) perform a narrow
   procedural task, (b) improve the result of a previously completed human activity, or (c) detect
   decision patterns without replacing human assessment. It does **not** apply where the system
   performs profiling of natural persons. Any exception taken must still be documented and the
   system registered.
5. **Transparency screen.** Does the system interact with people or generate content? Art. 50
   applies regardless of tier.
6. **Rights screen.** Does the use affect access to employment, credit, education, housing,
   healthcare, or public services? If yes, escalate for fundamental-rights impact assessment
   consideration even when the statutory tier is lower.

## Art. 6(3) exception — decision matrix

| Question | If yes | If no |
|---|---|---|
| Does the system make or materially inform the decision about the person? | Exception unavailable — high-risk | Continue |
| Does a human with authority and information re-assess every output? | Supports exception | Exception unavailable |
| Is the task narrow and procedural (format check, duplicate detection)? | Supports exception | Continue |
| Does the system profile individuals or infer sensitive attributes? | Exception unavailable — high-risk | Continue |
| Is the output used to detect patterns only, with no individual consequence? | Supports exception, document it | High-risk |

Record the exception assessment as its own artefact with the criteria quoted. An undocumented
exception is indistinguishable from a missed classification.

## Fundamental-rights impact assessment (FRIA) triggers

Consider a FRIA where the deployer is a public body, a private entity providing public services,
or where the use is in an Annex III area and affects rights. Practical triggers:

- Decisions about access to employment, credit, education, housing, healthcare, or benefits.
- Scoring, ranking, or categorisation of individuals.
- Biometric identification or verification of members of the public.
- Any use where the affected person cannot obtain an explanation or appeal.

The FRIA should state: the process, the period and frequency, the categories of persons affected,
the specific risks of harm, the human-oversight measures, and the mitigation and grievance path.

## Cross-regime mapping (tier labels differ)

| Regime | Its own tiering | Map to your internal tier |
|---|---|---|
| EU AI Act | Prohibited / high / limited / minimal | Authoritative for EU-facing systems |
| NIST AI RMF | No tiers; risk is contextual (MAP function) | Use MAP to justify the tier, not to replace it |
| ISO/IEC 42001 | No tiers; impact assessment per A.5 | Use as the management-system wrapper |
| Sector rules (credit, health, employment) | Separate lawful-treatment tests | Take the stricter of the two |
| US state laws (e.g. automated decision rules) | Often "consequential decision" framing | Treat consequential decisions as high-risk internally |

## Common misclassifications

- **"It only recommends; a human decides."** If the human approves 98% of recommendations without
  independent information, the system decides. Test the override rate before claiming this.
- **"It's internal."** Internal use in employment or worker management is Annex III.
- **"The vendor says it's not high-risk."** The vendor classifies its model; you classify your use.
- **"It's a prototype."** Real users, real decisions, real tier.
- **"We only use it on anonymised data."** The risk attaches to the decision and the person, not
  only to the data category.
