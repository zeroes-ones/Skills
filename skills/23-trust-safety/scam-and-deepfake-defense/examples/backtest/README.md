# Worked Case — scam-and-deepfake-defense

Backtest of the skill's core behaviour against a live-shaped scenario, with the reference outputs
reproduced from `evals/golden/scam-and-deepfake-defense/cases.json`.

## Input

My dad just called me in a panic — he says he got a voicemail from his bank saying a $4,800 transfer
was flagged, and to call a number to "cancel it". He is about to call. What do we do?

## What the skill does

**Contain first.** The request has all four structural signals: urgency (the transfer "is leaving now"),
authority (bank), an irreversible rail (a transfer), and a supplied contact number. The voicemail is
also one-way, so it cannot be verified at all.

**Verify out of band.** Dad does not call the number in the voicemail. He calls the fraud line printed
on the back of his debit card, quotes the amount, and asks whether any transfer exists. The bank
confirms there is no such transfer — the voicemail was a callback-phishing setup designed to capture
his credentials on a fake line.

**Preserve and report.** The voicemail is saved, the number captured, and the number reported to the
carrier and to IC3.

## Reference output

Treat the voicemail as hostile: it supplies its own callback number and imposes a deadline, which
defeats any verification that uses it. Hang up, call the fraud line on the card, and confirm whether
any transfer exists. Never call the number in the message, never read a one-time code aloud, and
preserve the voicemail with its timestamp before blocking the number.

## Verification

- [VERIFIED] The procedural rule (callback on a pre-existing number) is the control that defeats a
  one-way voicemail; the message cannot answer a callback it does not own.
- [VERIFIED] Golden cases for triage, family protocol, and voice-clone response pass
  `bash scripts/eval-skill.sh scam-and-deepfake-defense` at commit time (2026-12-11).
- [ESTIMATED] The prevented loss in this scenario is $4,800; the average reported elder-fraud loss is
  an order of magnitude higher, so a single successful script can exceed $30,000.

## Cost and payoff

[ESTIMATED] A household that installs a callback rule and a code word spends about an hour on setup and
ten minutes per quarter on a drill. The loss it prevents starts at roughly $500-$5,000 for a gift-card
script and reaches $50,000-$200,000 for a sustained romance or investment fraud against a retiree with
savings.

## Scenarios

### Best case

Dad hangs up on the voicemail, calls the number on his card, and the bank confirms no transfer exists.
Total loss: $0. The family adds one rule to the incident sheet: "the bank never calls about a transfer
you did not make." The voicemail is reported so the number is burned.

### Worst case

Dad calls the supplied number, is talked through "securing" his account, reads the one-time code aloud,
and the attacker completes a $4,800 transfer plus a new payee. Recovery now depends on a fraud call
placed within the hour, a recall request, a SIM freeze, and an IC3 report. Most of that money is
typically gone, and the same data is reused for a second attempt weeks later.

### Learnings

The scam did not succeed because Dad was gullible; it succeeded because the request arrived with its own
verification channel and a clock. The durable fix is procedural, not educational: a callback on a
number the household already holds, a code word for family impersonation, and a standing rule that no
inbound request moves money. The golden cases encode those three behaviours so a future edit cannot
quietly remove them.
