# Incident and Recovery

Recovery is ordered by **reversibility**, not by severity. Money first (windows close), then identity
(the email is the reset key for everything), then devices, then reputation. A perfect report filed
tomorrow is worth less than a messy call made now.

## The first hour

| Minute | Action | Why this order |
|---|---|---|
| 0-5 | Call the bank's fraud line from the card. Say: "I authorised a transfer under duress; I am requesting a recall." | Wire and ACH recall is time-boxed; the first call starts the clock |
| 5-10 | Ask for a case number and the exact status: pending, sent, settled | Pending transfers can sometimes be stopped; settled ones need recall |
| 10-20 | Preserve evidence: screenshots with timestamps, headers, numbers, handles, transaction IDs | Reports and disputes need artefacts, not recollection |
| 20-30 | Call the carrier; set a port freeze and account PIN if there is any sign of SIM compromise | SIM control resets email, which resets everything |
| 30-45 | Reset email from a clean device: password, MFA, sessions, forwarding, recovery contacts | Attackers leave forwarding rules and recovery addresses as back doors |
| 45-60 | File IC3 (and FTC where relevant); record reference numbers | Enforcers and banks ask for the IC3 number |
| 60+ | Credit freeze or fraud alert at all three bureaus; platform reports; password rotation | Limits secondary damage |

## Recovery order by asset

1. **Money.** Bank fraud line, recall request, case number, dispute any card charges.
2. **Email.** The master key. New unique password, app-based MFA, revoke all sessions, inspect forwarding
   and filter rules, replace recovery contacts.
3. **Phone number.** Carrier port freeze, account PIN, SIM lock; move MFA off SMS.
4. **Financial accounts.** Rotate passwords, enable app-based MFA, review linked payees and scheduled
   transfers.
5. **Social and marketplace accounts.** Report impersonation, recover accounts, warn contacts about
   messages from the cloned profile.
6. **Credit.** Freeze with all three bureaus; review the report for new accounts.
7. **Devices.** If remote access was granted or software installed, disconnect, scan, and rebuild if
   there is any doubt.

## Report channels (confirm current URLs and numbers on official sites)

- **FBI IC3** — internet crime complaint; the reference number is requested by banks and insurers.
- **FTC ReportFraud** — consumer fraud, identity theft, and recovery plans.
- **Bank and card issuer** — fraud case, chargeback, recall.
- **Carrier** — SIM swap, port freeze, account takeover.
- **Platforms** — impersonation, hacked account, synthetic media.
- **Local police** — where a crime number is needed for insurance or a formal complaint.
- **Adult protective services** — where a vulnerable adult is being exploited.

Never publish a hotline number from memory as authoritative; the user should confirm it on the
institution's own site.

## Evidence capture checklist

- Screenshots of every message, with the sender's number or handle visible and a timestamp.
- Email: full headers (`Authentication-Results`, `Received`, `Return-Path`), not just the body.
- Call: number, time, duration, and the agent's claimed name and reference number.
- Payments: transaction IDs, amounts, rails, beneficiary details exactly as shown.
- URLs: the full link, not the display text; do not click it to "check".
- A written timeline: what happened, in order, with times — one page is enough.

Do not delete, do not block until captured, and do not "clean up" the thread. Blocking is the last step.

## If the loss is not recoverable

- Tell the truth early: most irreversible-rail losses are not recovered, and pretending otherwise
  delays the practical steps.
- Dispute what is disputable; insurers and banks require the report references.
- Close the exposure: the same data will be reused, so rotate identifiers that were exposed.
- Watch for **secondary fraud**: "recovery agents" who contact victims and demand a fee to retrieve
  funds are a second scam targeting the same person.

## Post-incident

- Name the control that failed: no callback? no code word? irreversible rail? late report?
- Change exactly one rule and rehearse it. A protocol with ten new rules will not be followed.
- Set a 90-day monitoring window: credit report, account alerts, unusual contact attempts.
- Check in on the person, not just the accounts. Isolation is both a cause and a consequence.

## Hard boundaries

- Do not confront the scammer or attempt to "scam them back"; it escalates, exposes more data, and can
  create legal exposure.
- Do not pay a recovery fee to an unsolicited "agent".
- Do not delay the bank call to gather a perfect evidence pack.
- Do not promise recovery you cannot deliver; say what is known and what remains uncertain.
