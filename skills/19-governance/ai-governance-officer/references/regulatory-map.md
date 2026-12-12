# Regulatory Map — Obligations, Functions, Controls, Timeline

Three frameworks dominate organizational AI governance: the EU AI Act (law), the NIST AI Risk
Management Framework (voluntary guidance), and ISO/IEC 42001 (certifiable management system). They
are not alternatives. The Act sets obligations, the RMF gives an operating rhythm, and 42001 gives
an auditable management system. Build one control set against the strictest obligation and
crosswalk the other two onto it.

> Article numbers and dates below follow Regulation (EU) 2024/1689 and the published NIST and ISO
> documents as of this skill's authoring. Re-confirm against the consolidated text and implementing
> guidance before certifying compliance; secondary summaries drift, the Official Journal does not.

## EU AI Act — phase-in timeline

| Date | What applies | Governance action |
|---|---|---|
| 1 Aug 2024 | Regulation enters into force | Scope the inventory; identify providers vs deployers |
| 2 Feb 2025 | Prohibited practices (Art. 5); AI literacy duty (Art. 4) | Screen every use; record refusals; start literacy programme |
| 2 Aug 2025 | General-purpose AI obligations (Chapter V); notified bodies; penalties; governance | Vendor GPAI diligence; systemic-risk checks for large models |
| 2 Aug 2026 | High-risk obligations for Annex III systems; Art. 50 transparency in full | Gates, documentation, conformity, registration live |
| 2 Aug 2027 | High-risk obligations for Annex I products; legacy model transition | Product conformity files complete |

Penalties scale with the breach: prohibited practices carry the highest band (tens of millions of
euros or a percentage of worldwide turnover, whichever is higher), other obligation breaches a
middle band, and misleading information to authorities a lower band. SMEs and startups face
proportionate caps. Confirm the current figures with counsel before quoting them externally.

## Obligation matrix — control crosswalk

| Obligation (EU AI Act) | NIST AI RMF function | ISO/IEC 42001 clause / Annex A | Evidence artefact |
|---|---|---|---|
| Risk management system (Art. 9) | MAP + MEASURE | 6.1 risk and opportunity; A.5 impact assessment | Risk register, assessment report |
| Data governance (Art. 10) | MAP 2.3, MEASURE 2.5 | A.7 data for AI systems | Dataset documentation, bias test results |
| Technical documentation (Art. 11, Annex IV) | GOVERN, MAP | A.6 AI system lifecycle | System documentation pack |
| Record-keeping / logging (Art. 12) | MEASURE, MANAGE | A.6.2, A.8 operation and monitoring | Log retention config, sample logs |
| Transparency and instructions for use (Art. 13) | GOVERN, MAP | A.8 information for interested parties | Instructions-for-use document, UI copy |
| Human oversight (Art. 14) | GOVERN, MANAGE | A.9 use of AI systems | Oversight design, staffing, override metrics |
| Accuracy, robustness, cybersecurity (Art. 15) | MEASURE | A.6.2, A.7 | Eval results, red-team report, resilience test |
| Quality management system (Art. 17) | GOVERN | 4-10 (whole AIMS) | QMS manual, procedures, internal audit |
| Conformity assessment (Art. 43) | MEASURE, MANAGE | 9.2 internal audit, 10 improvement | Assessment record, declaration |
| Registration (Art. 49) | GOVERN | A.8 | EU database entry reference |
| Post-market monitoring (Art. 72) | MEASURE, MANAGE | A.8, A.10 third-party | Monitoring plan, periodic reports |
| Serious incident reporting (Art. 73) | MANAGE | A.8, A.10 | Incident record, report timestamps |
| Deployer duties (Art. 26) | GOVERN, MANAGE | A.9 | Oversight assignment, logs, notices |
| GPAI model obligations (Art. 53, 55) | GOVERN, MAP | A.10 supplier relationships | Model card, training-data summary, policy |

## NIST AI RMF — operating rhythm

| Function | The question it answers | Minimum artefact |
|---|---|---|
| GOVERN | Who decides, under what policy, with what accountability? | AI policy, roles, inventory, risk tolerance |
| MAP | What is this system, who does it affect, what could go wrong? | Context and impact mapping, tier |
| MEASURE | How do we know how it behaves? | Metrics, evals, bias and drift tests |
| MANAGE | What do we do about what we found? | Treatment plan, monitoring, incident response |

The Generative AI Profile (NIST AI 600-1) adds risk categories specific to generative systems —
confabulation, information integrity, information security, harmful bias, human-AI configuration.
Use it as a checklist when the system generates content; do not treat it as a separate programme.

## ISO/IEC 42001 — what certification actually requires

- **Scope and context (4):** the AI management system boundary, interested parties, and the
  organization's role in the AI value chain.
- **Leadership (5):** an accountable AI policy and named responsibilities — not a committee alone.
- **Planning (6):** AI risk assessment, impact assessment, objectives, and a statement of
  applicability for Annex A controls.
- **Support (7):** competence, awareness, documented information, and the AI-specific resources
  the system needs.
- **Operation (8):** lifecycle controls, data management, third-party relationships, incident
  handling.
- **Performance evaluation (9):** monitoring, internal audit, management review.
- **Improvement (10):** nonconformity handling and corrective action.

Annex A controls cluster around: policies (A.2), internal organization (A.3), resources (A.4),
impact assessment (A.5), lifecycle (A.6), data (A.7), information for interested parties (A.8),
use (A.9), and third parties (A.10). Map each Annex A control to one owner and one artefact; a
control with two owners has none.

## Other jurisdictions — orientation only

| Jurisdiction | Instrument | Practical effect |
|---|---|---|
| EU | AI Act | Strictest baseline; extraterritorial where output is used in the EU |
| US federal | Sector regulators + NIST guidance | No omnibus AI statute; FTC, EEOC, FDA, financial regulators act |
| US states | Automated-decision and disclosure laws | Consequential-decision notices and impact assessments in several states |
| UK | Principles-based, regulator-led | No single AI statute; sector regulators apply existing law |
| Canada | Proposed AI and data legislation | Track status; do not assume enactment |
| China | Algorithm recommendation and generative AI rules | Filing and content obligations for public-facing services |

Do not quote a non-EU regime from memory in a regulator letter. Name the instrument, the section,
and the date you verified it, or escalate to counsel.

## Crosswalk discipline

1. Build the control set against the obligations, not against a framework's numbering.
2. Give every control one identifier, one owner, one evidence artefact, one test.
3. Map framework references to that identifier in a single table; never maintain three parallel
   control libraries.
4. Re-baseline the map when an implementing act, harmonised standard, or guidance note lands.
