# RFP / RFI Template

Use this when a purchase is above the two-quote threshold and the market has more than one credible supplier.
An RFI gathers capability and market shape with **no pricing**; an RFP gathers a priced, comparable proposal.

## 1. Package anatomy (send all of it, to every bidder, on the same day)

| Section | Purpose | Failure if omitted |
|---|---|---|
| 1. Background and context | What the business does, why now | Vendors scope to their template, not your problem |
| 2. Scope and boundaries | In scope, explicitly out of scope | Scope creep priced into year two |
| 3. Requirements (must / should / could) | MoSCoW table with IDs (F-01, I-03, S-07) | Unscoreable answers, incomparable bids |
| 4. Volumes and data | Users, records, transactions, data classes | Overage and tier mispricing |
| 5. Integration surface | Systems, protocols, direction of data flow | Integration cost discovered after signature |
| 6. Security and compliance | Evidence required (SOC 2 Type II, pen test, DPA) | Vendor fails review post-selection |
| 7. Service levels | Uptime, support hours, response targets | SLA negotiated from the vendor's template |
| 8. Pricing template | Mandatory rows, per year, per unit | Sticker-price comparison |
| 9. Implementation | Timeline, methodology, named team, dependencies | Delivery risk unpriced |
| 10. References | Two customers of similar size and use case | References selected for enthusiasm |
| 11. Submission logistics | Format, deadline, clarification channel, contact | Late or partial bids, asymmetric answers |
| 12. Evaluation method | Criteria and weights, disclosed | Appeal risk and vendor distrust |

## 2. Requirement writing rules

- One requirement per row, with an ID and a testable statement: "SAML 2.0 SSO with SCIM provisioning", not "good security".
- Every must-have needs a verification method: demo, document, reference call, or sandbox test.
- Cap must-haves at 15-25. More than that means the requirement list is a wish list and no vendor can meet it.
- Distinguish must (disqualifying), should (weighted), could (bonus) — and say so in the document.

## 3. Pricing template (mandatory rows)

| Row | Unit | Year 1 | Year 2 | Year 3 | Notes |
|---|---|---|---|---|---|
| Platform / subscription | per seat / per record | | | | State the unit and the tier |
| Implementation / onboarding | fixed | | | | Named deliverables |
| Integration work | per integration | | | | List each system |
| Support tier | per year | | | | Include hours and response targets |
| Overage / usage above tier | per unit | | | | Rate card, not "contact us" |
| Training | per session | | | | Onsite vs remote |
| Data export / exit assistance | fixed | | | | Must be a number |
| Other fees (state what) | — | | | | Empty row is a question, not a zero |
| **Total contract value** | — | | | | Must be computable from the rows |

## 4. Demo script (send it, do not let the vendor choose)

1. Ten minutes on the three must-have workflows, using *our* data shape and volume.
2. A live admin task: add a user, change a permission, export an audit log.
3. The integration path for the two named systems, with the actual API or connector.
4. A failure walkthrough: what happens when the upstream system is down.
5. Questions from the panel, scored separately from the scripted section.

## 5. Reference-call questions

- What did implementation actually take versus what was sold, in weeks and internal hours?
- What has broken in the last 12 months, and how did support respond?
- Which part of the product do you avoid using, and why?
- What did you negotiate at renewal, and what moved?
- If you were buying again, what would you test first?

## 6. RFI variant

Ask for: product fit narrative, deployment model, integration methods, security certifications held, reference customers by segment, and pricing *model* (not price). Use it to size the market, then decide whether an RFP is warranted or a two-quote process is proportionate.

## 7. Logistics that prevent disputes

- One clarification channel; answers published to all bidders.
- A single deadline with timezone stated; late bids excluded, no exceptions.
- Disclose weights and the scoring scale up front; keep individual scores confidential.
- Tell bidders the decision date and the debrief offer.
