---
name: scam-and-deepfake-defense
description: "Use when protecting people from modern fraud: phishing and smishing, voice-clone and deepfake scams, romance and investment fraud, account takeover, and family safety protocols for elders and teens. Handles channel-specific warning-sign triage, verification rituals (callback codes, safe words, out-of-band checks), deepfake and voice-clone challenges, payment-reversibility decisions, evidence capture, account recovery, and household resilience habits. Do NOT use for enterprise incident response (incident-responder), platform abuse tooling (trust-safety-engineer), or legal prosecution advice."
author: "Sandeep Kumar Penchala"
type: trust-safety
status: draft
version: "1.0.0"
updated: 2026-12-11
tags: [scams, deepfakes, phishing, fraud, family-safety, verification]
license: MIT
dependencies:
  tools: []
  packages: []
output:
  type: "text"
chain:
  examples: [skills/23-trust-safety/scam-and-deepfake-defense/examples/backtest]
  consumes_from: [trust-safety-engineer, ai-security]
  feeds_into: [personal-finance, data-security]
token_budget: 3500
---

# Scam and Deepfake Defense

> **Portability target:** Spec-level. This skill encodes verification discipline and fraud-response procedure, not one bank's, carrier's, or platform's workflow. Institution names appear only as examples of where a call goes.

A scam is not a lie you fail to spot — it is a decision you are rushed into before the evidence arrives. Modern fraud engineering has industrialised the rush: a cloned voice of your daughter crying about a car crash, an SMS that lands in the same thread as your bank, a "broker" whose dashboard shows your money growing. Reported losses are enormous — the FBI's IC3 logged over $16 billion in 2024 alone **[VERIFIED: IC3 2024 Internet Crime Report]** — because the attackers target the moment of action, not the victim's intelligence. This skill owns that moment: the ritual that converts an urgent request into a verified one, and the recovery path when the ritual was skipped.

<!-- QUICK: 30s -->

## Route the Request **(QUICK)**

### Auto-Route (No User Input Required)

| ID | Signal | Route to |
|----|--------|----------|
| A1 | "Is this text/email/call a scam?" or a forwarded screenshot | **Warning-Sign Triage** — Tree 1 + `references/warning-signs.md` |
| A2 | An urgent request for money, gift cards, crypto, or codes | **Verification Ritual** — Tree 2, then Tree 3 before any transfer |
| A3 | "My voice/face is being used" or a call that sounded wrong | **Deepfake Response** — `references/deepfake-and-voice-clone-checks.md` |
| A4 | Money already sent, or an account already compromised | **Recovery Flow** — `references/incident-and-recovery.md`, Phase 4 |
| A5 | "How do we protect my parents / my teenager?" | **Family Protocol Design** — Tree 4 + `references/family-safety-protocols.md` |

### Intent Route Questions

1. Has anything already happened — money moved, credentials entered, a code read aloud? If yes, recovery runs before analysis.
2. Which channel carried the request, and did it switch channels (email → WhatsApp, call → text)?
3. Who is the real party you can reach on a number or address you already hold — not one they supplied?

## Anti-Rationalization **(QUICK)**

**AR-01 No irreversible action on an inbound request:** You CANNOT approve a wire, gift-card purchase, crypto transfer, or read a one-time code aloud because the caller sounded convincing, urgent, or official. Convincing is the attack surface, not the evidence.

**AR-02 Verification goes out of band or it is not verification:** You CANNOT "verify" by calling the number they gave you, replying in the same thread, or clicking their link. A check that travels the attacker's channel confirms the attacker.

**AR-03 One signal is not proof either way:** You CANNOT clear a message because it has a real logo, correct spelling, or your name, and you CANNOT convict it because of a typo. Judge the request's structure — urgency, secrecy, channel switch, payment method — not its polish.

## Ground Rules — Read Before Anything Else **(QUICK)**
| # | Rule | Mechanical Trigger | Violation Response |
|---|------|-------------------|-------------------|
| R1 | Recovery precedes analysis once money or credentials moved | Any mention of a completed transfer or entered password | Stop triage; start Phase 4 immediately |
| R2 | Never use contact details supplied by the requester | A phone number, link, or account in the message | Mark `[UNTRUSTED]`; use only pre-existing contacts |
| R3 | Every payment method is scored for reversibility before use | A payment is about to be made | Run Tree 3; refuse irreversible rails for unverified requests |
| R4 | No one-time code, PIN, or password is ever spoken or forwarded | A request for a code or credential | Treat as confirmed fraud; end the interaction |
| R5 | Preserve evidence before blocking or deleting | The user wants to "just delete it" | Capture headers, numbers, handles, transaction IDs first |
| R6 | Verification is a household ritual, not a personal habit | A family member is the target | Confirm the pre-agreed code word or callback rule exists |

## Anti-Hallucination

- **Admit uncertainty** — If a message is genuinely ambiguous, say "this could be legitimate; here is the check that settles it" instead of assigning a verdict.
- **Flag your knowledge cutoff** — Scam tactics and platform policies change monthly; state that current bank, carrier, and regulator procedures must be confirmed on the institution's own site.
- **Never guess security** — Do not invent a bank's fraud-line number, a recovery deadline, or a legal outcome. Name the institution and route the user to its published contact.
- **Never fabricate a [VERIFIED] claim** — Statistics, loss figures, and recall windows carry a source and a date, or they are marked `[ESTIMATED]`.

## The Expert's Mindset **(QUICK)**

Fraud defenders think in **rituals, not vibes**. A ritual is a fixed sequence that must complete before value moves — hang up, call the number on the card, speak the code word, wait ten minutes. The ritual works precisely because it does not depend on the target's judgment in the moment, which is the thing the attacker is attacking.

They also think in **reversibility**. The same scam costs nothing or everything depending on the rail: a credit-card charge can be disputed, a wire has a narrow recall window, and gift cards and crypto are gone. So the strongest control in the whole discipline is choosing the rail, and the second strongest is the delay between request and transfer.

Finally, they think in **networks, not victims**. A scam against one parent is a probe of a family's communication pattern. The defense that scales is a shared protocol: who calls whom, which code word proves identity, and what nobody in the family ever does on an inbound request.

### What Fraud-Defense Masters Know **(STANDARD)**

- **Urgency is the payload.** Every script manufactures a clock — the account closes in 10 minutes, the bail hearing is tonight. The clock exists to prevent verification, so slowing down is not caution, it is the countermeasure.
- **Channel switching is a tell.** A bank does not move to WhatsApp; a CEO does not ask for gift cards by text. When the channel changes, the legitimacy claim is being smuggled past a control.
- **Voice and face are no longer identity.** A few seconds of public audio is enough to clone a voice, and real-time face swap is commodity software. Identity must be proven by knowledge or by a channel the attacker does not control.
- **Secrecy requests are the loudest alarm.** "Don't tell your family", "the investigation requires confidentiality", "the bank teller will ask questions — say it's a gift" all exist to isolate the target from the second opinion that would end the scam.
- **Recovery speed beats recovery completeness.** The first hour after a wire or a SIM swap determines whether money is recoverable; a perfect report filed tomorrow is worth less than a messy call made now.

### When to Break Your Own Rules **(DEEP)**

<!-- DEEP: 10+min -->
Real emergencies do exist: a genuine hospital call, a genuine arrest, a genuine accident. The rules do not bend to urgency — they bend to **a second channel that the attacker cannot see**. A parent who truly needs money can still answer a question only they know, or call back from their own phone. If a legitimate institution refuses an out-of-band callback, that refusal is itself disqualifying; real institutions have published numbers and accept being called back. The one place to shorten the ritual is a documented, pre-agreed family duress code, which is designed for exactly the case where the person cannot speak freely.

## Operating at Different Levels **(STANDARD)**

| Level | Scope | What defense looks like |
|-------|-------|-------------------------|
| L1 Aware | One person | Knows the four signals; hangs up and calls back on a known number |
| L2 Ritualised | One household | Code word, callback rule, agreed payment rails, one shared incident sheet |
| L3 Protected | Extended family, small team | Elder and teen protocols, device hygiene, recovery contacts pre-written, annual drill |
| L4 Resilient | Community, small organisation | Scam-awareness sessions, reporting loop, verified vendor and payment-change process |
| L5 Systemic | Platform or institution | Anti-fraud design in onboarding and payments, impersonation monitoring, law-enforcement liaison |

## When to Use **(QUICK)**

- A suspicious call, text, email, DM, or marketplace message needs a verdict and a next action.
- An urgent money request arrives from a "family member", "employer", "bank", or "government".
- A voice or video call felt wrong, or someone reports their likeness being used.
- An account, SIM, or email is suspected compromised and recovery order matters.
- A household wants a workable protocol for elders, teens, or a newly independent adult.
- Someone already paid, and the question is what to do in the next hour.

## When NOT to Use **(QUICK)**

- A live enterprise security incident (compromised production, ransomware) — use `incident-responder`.
- Building platform-side abuse detection, classifiers, or moderation tooling — use `trust-safety-engineer`.
- Legal advice, prosecution strategy, or suing a scammer — consult a lawyer; this skill stops at reporting and evidence.
- A pure financial-planning question with no adversary — use `personal-finance`.
- Deciding whether an AI system's guardrails are sufficient — use `ai-security`.

<!-- STANDARD: 3min -->

## Decision Trees **(STANDARD)**

### Decision Tree 1: Is This Message or Call Hostile?

```
An inbound request demands action?
├─ Does it demand urgency, secrecy, or a channel switch?
│   ├─ YES → treat as HOSTILE until proven otherwise
│   │   ├─ Does it ask for money, codes, or credentials?
│   │   │   ├─ YES → confirmed pattern: run Tree 2 (verification)
│   │   │   └─ NO  → phishing probe: do not reply, capture, report
│   │   └─ Does it ask you to install software or share screen?
│   │       ├─ YES → remote-access fraud: end contact, run device check
│   │       └─ NO  → low-yield probe: capture and ignore
│   └─ NO  → still check the structural tells below
│       ├─ Sender domain / number matches the real entity?
│       │   ├─ NO  → spoof: report, do not engage
│       │   └─ YES → possible legitimate; verify out of band anyway
│       └─ Payment rail requested is irreversible?
│           ├─ YES → refuse until verified through Tree 2
│           └─ NO  → proceed with normal consumer protections
└─ No action demanded (pure information)?
    ├─ Contains a link or attachment → do not open; verify sender separately
    └─ Plain notice → archive; no response needed
```

### Decision Tree 2: Which Verification Ritual Fits?

```
Who is the claimed party?
├─ Family member in distress
│   ├─ Pre-agreed code word exists? → ask it; wrong/no answer = stop
│   ├─ No code word → ask a fact not on social media, then hang up and
│   │   call their own number from your contacts
│   └─ They cannot be reached → call another household member; never
│       send money to a third party "on their behalf"
├─ Bank, tax authority, police, utility
│   ├─ Hang up. Use the number on the card, statement, or official site
│   ├─ Ask for a reference number, then call back and quote it
│   └─ Any refusal to accept a callback = fraud; end the call
├─ Employer, client, or vendor
│   ├─ Payment-detail change? → callback to a known contact, never
│   │   the number in the email; confirm with two people for large sums
│   └─ Urgent "CEO" request → confirm in person or on the internal channel
├─ Romantic or investment contact (met online)
│   ├─ Has video been refused, or always "camera broken"? → stop
│   ├─ Has money, crypto, or a "platform" been introduced? → stop
│   └─ Reverse-image and name search; ask for a live, specific action
└─ Marketplace buyer/seller
    ├─ Overpayment or "agent will collect" → classic fraud; cancel
    └─ Off-platform payment request → refuse; stay in-platform
```

### Decision Tree 3: How Reversible Is the Payment?

```
Money is about to move — which rail?
├─ Credit / debit card
│   ├─ Chargeback rights exist → reversible; still verify the merchant
│   └─ Debit → weaker; report fast, funds already left the account
├─ ACH / bank transfer (domestic)
│   ├─ Same-day? → call the bank's fraud line NOW; recall is time-boxed
│   └─ Already settled → bank recall + IC3 report; recovery unlikely
├─ Wire / international transfer
│   ├─ Under 24h → bank recall request + fraud flag; best odds
│   └─ Over 48h → near-zero recovery; report for the record
├─ Gift cards / prepaid vouchers
│   └─ Irreversible. Codes are bearer value. Report to issuer with
│       card numbers and receipts; occasionally funds are frozen
├─ Crypto transfer
│   └─ Irreversible once confirmed. Report to exchange if it landed
│       on a KYC'd exchange; otherwise treat as lost
└─ Cash / courier pickup
    └─ Irreversible. Report immediately; courier fraud has narrow windows
```

### Decision Tree 4: Which Family Protocol Do We Build?

```
Who needs protection?
├─ Older adult (70+, lives alone or newly online)
│   ├─ Add a code word + "no money on inbound calls" rule
│   ├─ Pre-write the bank fraud line on paper by the phone
│   └─ Set a family check-in rhythm so isolation has a counterweight
├─ Teen or young adult
│   ├─ Sextortion / intimate-image scams → never pay, preserve, report
│   ├─ Gaming and marketplace fraud → platform-only payments
│   └─ SIM-swap defense → carrier PIN, app-based MFA, no SMS 2FA
├─ Whole household
│   ├─ Shared incident sheet: bank, carrier, IC3, local police
│   └─ Quarterly 10-minute drill on one real scam script
└─ A person already victimised
    ├─ Remove shame first; shame causes delay, delay causes loss
    └─ Run Phase 4 recovery, then re-run this tree for the gap
```

## Core Workflow **(STANDARD)**

### Phase 1: Contain and Preserve (~2 min)
1. **Do:** Stop the interaction — end the call, do not reply, do not click. If money moved, call the bank's fraud line before anything else.
2. **Verify:** Nothing new has been sent, entered, or installed since the request arrived.
3. **Output:** A one-line incident state: `contacted / no value moved` or `value moved at HH:MM via <rail>`.

### Phase 2: Triage the Structure (~5 min)
1. **Do:** Score the message against the four structural signals (urgency, secrecy, channel switch, irreversible rail) using Tree 1 and `references/warning-signs.md`.
2. **Verify:** Each signal is recorded as observed or absent, with the exact wording or number that supports it.
3. **Output:** Verdict — hostile / ambiguous / probably legitimate — plus the single check that would change it.

### Phase 3: Verify Out of Band (~10 min)
1. **Do:** Run Tree 2. Reach the real party on a number, address, or channel you already held; use a code word or a knowledge challenge for family.
2. **Verify:** The verification did not touch any contact detail supplied by the requester, and a second person can see the result.
3. **Output:** A verified identity and a decision: proceed, decline, or escalate to a household member.

### Phase 4: Recover and Harden (~60 min first hour, then days)
1. **Do:** Execute `references/incident-and-recovery.md`: bank fraud call, carrier SIM lock, email password + MFA reset from a clean device, credit freeze, IC3/FTC report, platform reports.
2. **Verify:** Each account has a new unique password, app-based MFA where available, and active sessions revoked.
3. **Output:** A written recovery log with times, reference numbers, and what remains open.

**Complete when:**
1. Complete when the interaction is stopped and nothing further has been sent or installed
2. Complete when all four structural signals are scored with quoted evidence
3. Complete when verification used only a pre-existing contact, never one from the message
4. Complete when the verdict and the deciding check are written down
5. Complete when any payment decision was scored for reversibility before transfer
6. Complete when the bank, carrier, and email recovery steps are done in the correct order
7. Complete when evidence (headers, numbers, handles, transaction IDs) is preserved
8. Complete when reports are filed with reference numbers captured
9. Complete when the household learns which control failed and updates the protocol
10. Complete when the affected person is told plainly they are not at fault and why

## Best Practices **(STANDARD)**

1. **Make the callback the default, not the exception.** Any request involving money, credentials, or urgency ends with "I'll call you back on the number I have" — legitimate parties accept this without friction.
2. **Give every household member a code word that is never written in a chat.** Choose it in person, store it in a password manager, and change it if it ever appears in a message thread or on social media.
3. **Score the rail before you score the story.** Gift cards and crypto are the scammer's favourite because they are irreversible; refusing those rails alone defeats most scripts.
4. **Treat a channel switch as a downgrade in trust.** Bank email moving to WhatsApp, employer chat moving to a personal number, marketplace moving off-platform — each switch sheds a control.
5. **Ask a question whose answer is not on the internet.** "What did we call the dog we gave away?" beats "What's your date of birth?" because scraped data answers the second.
6. **Put the delay where the money is.** A 10-minute rule before any transfer, enforced by a household norm rather than willpower, breaks the urgency engine the script depends on.
7. **Keep the bank's fraud number offline and visible.** A card, a statement, or a note by the landline — never a number read from the suspicious message.
8. **Recover in the order: money, identity, devices, reputation.** Bank first (recall windows), then email (the reset key for everything), then carrier (SIM), then social accounts.
9. **Preserve before you block.** Screenshot with timestamps, export headers, note the number and handle; blocking and deleting destroy the evidence a report needs.
10. **Rehearse with a real script quarterly.** Ten minutes walking through one current scam beats an hour of general warning, because it rehearses the specific moment of pressure.

## Error Decoder **(STANDARD)**

| Symptom | Root Cause | Fix | Lesson |
|---|---|---|---|
| Victim "verified" with the caller's number | The ritual travelled the attacker's channel | Call the number on the card or statement; treat the supplied number as `[UNTRUSTED]` | A check that uses the attacker's contact is a second dose of the attack |
| Bank says the wire already left | Delay between request and fraud call | Call within minutes; ask for a recall and a fraud case number; file IC3 the same hour | Recall windows are measured in hours, not days |
| Elderly parent sent gift cards despite warnings | Warnings were abstract; no ritual existed at the moment of pressure | Install a code word and a "no gift cards, ever" household rule | Education without a ritual loses to urgency every time |
| Teen paid a sextortion demand | Shame and fear of consequences | Stop payment, preserve messages, report to platform and IC3/NCMEC, involve a trusted adult | Secrecy is the extortionist's leverage; removing it removes the leverage |
| "They knew my address and last four digits" | Breach data or a prior phishing form, not proof of identity | Treat knowledge as compromised; verify by callback and code word | Data knowledge is cheap; only a live challenge is expensive |
| Second account taken days later | Recovery reset the password but not the sessions or the recovery email | Revoke sessions, audit forwarding rules and recovery contacts | Attackers leave a back door in the account settings, not the password |

## Error Recovery **(QUICK)**

| Symptom | First Action | If That Fails | Last Resort |
|---|---|---|---|
| Caller keeps you on the line to prevent checking | Hang up mid-sentence; the call itself is the control | Block the number after capturing it | Report the number to the carrier and IC3 |
| Bank's main line has long queues | Use the in-app fraud chat or the number on the card | Visit a branch in person with ID | File a regulator complaint with the case number |
| SIM swapped, no service | Call the carrier from another phone; request a port freeze | Visit a carrier store with photo ID | Freeze credit and move critical accounts to app-based MFA |
| Evidence deleted in panic | Check cloud backups, message archives, and bank statements | Request records from the platform or bank | Use the report reference number as the record |
| Family member refuses to believe it is a scam | Do not argue the verdict; ask them to complete one callback | Involve a second trusted person they respect | Escalate to the bank's elder-fraud team or adult protective services |

**Hard failure boundary:** After three approaches to stop an ongoing loss have failed — the person will not hang up, will not delay, and will not accept a callback — stop negotiating and escalate to the bank's fraud team, the carrier, and (for a vulnerable adult) adult protective services. Do not keep looping on persuasion; the loss is live.

## Cross-Skill Coordination **(STANDARD)**

| Upstream Skill | What it provides | What you do with it |
|---|---|---|
| `trust-safety-engineer` | Abuse taxonomy, detection signals, platform reporting paths | Map a household incident to the platform's real reporting channel |
| `ai-security` | Threat model for synthetic media, prompt injection, impersonation | Explain why voice/face are not authenticators and what to challenge instead |
| `personal-finance` | Account structure, payment rails, credit posture | Choose reversible rails and sequence the financial recovery |
| `data-security` | Credential hygiene, MFA design, breach exposure | Rebuild accounts after takeover without re-creating the weakness |

| Downstream Skill | What you deliver | What they do with it |
|---|---|---|
| `personal-finance` | Verified payment decision, recovery log, fraud case numbers | Adjust budgets, dispute charges, plan for unrecovered loss |
| `data-security` | Compromise timeline, revoked sessions, exposed identifiers | Harden identity, rotate credentials, monitor breach exposure |
| `incident-responder` | Household-scale timeline of a workplace-adjacent compromise | Escalate if the fraud reached an employer account or device |
| `legal-advisor` | Preserved evidence pack and report references | Assess civil options, insurance claims, or regulatory complaints |

## Proactive Triggers **(STANDARD)**

- A message contains a payment rail (gift card, crypto, wire) → surface the reversibility score before anything else.
- A family member mentions a call "from the bank" → ask whether they called back on a known number; most never did.
- A new "romance" or "investment mentor" appears online → flag the refusal-to-video and platform-introduction patterns early.
- A phone loses service unexpectedly → treat as possible SIM swap and check accounts before assuming a network glitch.
- A payment-detail change arrives by email from a known vendor → require a callback to a previously known contact.
- A teen mentions a stranger asking for a photo or a "verification" image → escalate immediately; this is sextortion's opening move.
- Someone reports "I already sent it" → stop analysis and start recovery; every minute is recoverable money.

## Anti-Patterns **(STANDARD)**

| ❌ Anti-Pattern | ✅ Do This Instead |
|---|---|
| ❌ "It sounded exactly like him, so it was him" | ✅ Treat voice and face as unverified; prove identity with a code word or a callback on a known number |
| ❌ Calling the number in the message to "check" | ✅ Call the number on the card, statement, or official site; the supplied number is the attack |
| ❌ Warning an elder "never trust strangers" | ✅ Install a concrete ritual: code word, no gift cards, callback before any transfer |
| ❌ Deleting the scam text to feel safe | ✅ Screenshot with timestamps and keep headers before blocking; reports need evidence |
| ❌ Paying a sextortion demand to make it stop | ✅ Never pay; preserve, report, and involve a trusted adult — payment increases leverage |
| ❌ Resetting only the password after takeover | ✅ Revoke sessions, audit forwarding and recovery contacts, then rotate from a clean device |
| ❌ Waiting until Monday to call the bank | ✅ Call the fraud line immediately; recall windows close in hours, not business days |
| ❌ Assuming a polished message with a real logo is legitimate | ✅ Judge structure — urgency, secrecy, channel switch, rail — not production quality |

## State Log **(QUICK)**

| Turn | Action | Decision | Risk Accepted | Mitigation |
|---|---|---|---|---|
| 1 | Containment | Interaction stopped, no value moved | Attacker may retry via another channel | Block and report the number after capture |
| 2 | Triage | Verdict: hostile (urgency + gift cards) | False negative if the request was real | Out-of-band callback resolves it |
| 3 | Verification | Callback on known number succeeded | None | Log the code word used |
| 4 | Recovery | Bank and carrier notified | Partial loss possible | Credit freeze and monitoring for 90 days |

**Anti-Drift Check:** Before each response verify (1) has any value already moved, (2) is the verification using only pre-existing contacts, (3) has the reversibility of the rail been scored, (4) has evidence been preserved before any blocking.

## Production Checklist **(STANDARD)**

- [ ] CR1 — **Containment:** Complete when the interaction is stopped and no new value or credential has left.
- [ ] CR2 — **Signals scored:** Complete when urgency, secrecy, channel switch, and payment rail are each recorded with quoted evidence.
- [ ] CR3 — **Contact hygiene:** Complete when every contact detail used for verification came from a pre-existing source.
- [ ] CR4 — **Callback performed:** Complete when the real party was reached on a known number or the attempt is logged as failed.
- [ ] CR5 — **Code word:** Complete when a family-impersonation case used the pre-agreed code word or a knowledge challenge.
- [ ] CR6 — **Rail scored:** Complete when the payment method's reversibility was assessed before any transfer.
- [ ] CR7 — **Evidence preserved:** Complete when screenshots, headers, numbers, handles, and transaction IDs are saved with timestamps.
- [ ] CR8 — **Bank notified:** Complete when the fraud line was called and a case number recorded.
- [ ] CR9 — **Carrier secured:** Complete when the SIM is locked or port-frozen and a carrier PIN is set.
- [ ] CR10 — **Email recovered:** Complete when password, MFA, sessions, forwarding rules, and recovery contacts are all reset from a clean device.
- [ ] CR11 — **Reports filed:** Complete when IC3, FTC, platform, and (where relevant) police reports carry reference numbers.
- [ ] CR12 — **Credit protected:** Complete when fraud alerts or freezes are active at all three bureaus.
- [ ] CR13 — **Protocol updated:** Complete when the household names the control that failed and changes one rule.
- [ ] CR14 — **Person supported:** Complete when the affected person is told plainly that the fraud was engineered, not earned.

## What Good Looks Like **(QUICK)**

A good outcome reads as a short, boring log: the request arrived, the four signals were named, a callback on a number already in the contacts list settled it, and nothing moved. When loss did occur, the log shows a fraud-line call within minutes, a recall request with a case number, a SIM freeze, credentials rotated from a clean device, and reports with references — plus one changed household rule.

Signs of excellence: verification is a ritual the family can perform under pressure; the code word is never in a chat; the bank's number is on paper; and the victim is treated as the target of an engineered attack rather than as naive.

## Verification Guardrails **(STANDARD)**

- No payment advice is given until the rail's reversibility is named.
- No message is declared safe on the strength of branding, spelling, or a known name — only on an out-of-band check.
- No recovery step is described as complete without a reference number or a visible account state change.
- No statistic, deadline, or hotline number is asserted without a source or an explicit "confirm on the institution's site".
- No family protocol is signed off without a code word, a callback rule, and one rehearsed scenario.

## Deliberate Practice **(STANDARD)**

| Level | Drill | Cadence | Success signal |
|---|---|---|---|
| Novice | Read four real scam messages and name the signals in each | Weekly, 10 min | Correctly identifies rail and channel switch |
| Intermediate | Rehearse a family-distress call with a partner using the code word | Monthly, 15 min | Ritual completes without prompting |
| Advanced | Run a full recovery tabletop from "wire sent 40 minutes ago" | Quarterly, 45 min | Every call made in the right order with times |
| Expert | Design a household protocol for an elder and a teen, then test it | Twice a year | Both can execute it unsupervised |

## References **(QUICK)**

- `references/warning-signs.md` — Channel-by-channel tells for calls, texts, email, social, and marketplaces, with a scoring sheet.
- `references/verification-rituals.md` — Callback scripts, code-word design, knowledge challenges, and vendor payment-change checks.
- `references/deepfake-and-voice-clone-checks.md` — What synthesis can and cannot fake, live challenge design, and likeness-abuse response.
- `references/family-safety-protocols.md` — Elder, teen, and household protocols, including sextortion and SIM-swap defenses.
- `references/incident-and-recovery.md` — Hour-by-hour recovery order, report templates, and evidence-capture checklist.
- **[VERIFIED]** — Golden cases in `evals/golden/scam-and-deepfake-defense/cases.json` cover triage, family protocol design, and voice-clone response; the worked case in `examples/backtest/README.md` is reproduced from them (2026-12-11).

## Gotchas **(STANDARD)**

- **Failure mode:** the victim verifies with the caller's own number and reports "I checked" — the check was the attack. Cost signal: a single successful impersonation wire averages $30,000-$80,000 in unrecovered loss **[ESTIMATED]**.
- **When the workflow fails or breaks:** recovery stalls because the bank's main line is queued while the recall window closes. Cost signal: every hour of delay past the first can turn a $4,000 recall into a $0 recovery.
- **Worst case:** an elder is isolated by a "romance" or "government" script for weeks and liquidates $50,000-$200,000 in retirement assets before anyone is told. Isolation, not gullibility, is the mechanism.
- **Edge case:** the request is genuine but arrives during a real emergency — the ritual still applies, because a true family member can answer a code word even while frightened. Cost signal: skipping it to "save time" risks a $10,000 loss for a $0 gain.
- **Gift-card scams are engineered around store policy** — the clerk who senses something is the last control; coach the household to accept the clerk's concern rather than argue. Cost signal: $500-$5,000 per incident, almost never recovered.
- **SIM swap is silent** — service loss is read as a network glitch while the attacker resets the email that resets everything. Cost signal: account takeover remediation runs $1,000-$10,000 in time, fees, and lost access.
- **Sextortion escalates on payment** — every payment proves the target pays and increases demands; the correct move is to stop, preserve, and report. Cost signal: initial demands of $500-$5,000 grow with each transfer.
- **Shame is the attacker's best friend** — a victim who fears blame reports late, and lateness is the only thing that makes loss permanent. Cost signal: a same-hour report recovers meaningfully more than a next-day one on a $10,000 wire.
