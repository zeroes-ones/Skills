# Verification Rituals

Verification is not a feeling of confidence. It is a fixed sequence that reaches the real party through
a channel the requester does not control. If any step uses a detail the requester supplied, the ritual
is void.

## The universal ritual (60 seconds)

1. **Stop.** End the call or stop replying. Say: "I need to check something; I'll call you back."
2. **Freeze the request.** Write down the exact ask: amount, rail, deadline, claimed identity.
3. **Pick the trusted channel.** A number on a card, statement, official site, or already in contacts.
4. **Reach the real party.** Not a representative, not a "case manager" — the person or institution.
5. **Record the result.** Who confirmed what, at what time, on which number.

The ritual only works if it is rehearsed before the pressure arrives. A rule invented mid-call loses to
a script written by a professional.

## Callback codes

Used when an institution calls you and you want to continue the conversation on a verified line.

- Ask for a **reference number** and the agent's name or ID.
- Hang up. Call the number on the back of your card, your statement, or the official site.
- Quote the reference number and ask to be connected to that case.
- If the original caller cannot be reached that way, the call was not from the institution.

## Family code word

Design rules:

- Choose it **in person**, never in a text, email, or chat.
- It must be a phrase you would not naturally say, e.g. "blue lantern" — not "mom".
- Store it in a password manager or memorise it; do not write it on a note by the phone.
- Use it in the **question form** the family agreed: the caller must supply the word unprompted when
  asked "what's the word?".
- Change it if it appears in any message thread, social post, or voicemail.
- Every household member over ~10 years old holds it, including the person most likely to be impersonated.

## Knowledge challenges

When a code word is unavailable, ask a question whose answer is **not** discoverable online.

| Weak challenge | Strong challenge |
|---|---|
| Date of birth | The name of the street where you broke down together |
| Mother's maiden name | What we called the car that always stalled |
| Pet's name (on social media) | The name of the pet that died before social media |
| "What's my middle name?" | "What did we argue about at the lake house?" |

Voice clones can repeat anything they have heard; they cannot answer a fact they were never told.
A challenge the attacker can research is a formality, not a control.

## Institution callbacks

- Banks, utilities, tax authorities, and police all have published numbers and accept callbacks.
- A refusal to accept a callback — "this line cannot receive calls", "the case will close" — is
  disqualifying. Real institutions do not lose the case because you called the published number.
- Never use a number from the message, a search-ad result, or a "support" pop-up. Search ads are a
  standard impersonation surface; type the domain yourself.

## Vendor and payment-detail changes

Business email compromise follows a fixed pattern: a real thread, a real signature, changed bank
details, and urgency. The control is procedural:

1. Treat any change of bank details as a new vendor, regardless of the thread history.
2. Call a contact number held in your own records (contract, CRM, prior invoice) — never the one in the
   email and never a number the email supplies.
3. Confirm with two people at the vendor for payments above a defined threshold.
4. Verify the account name matches the legal entity, not just the sort code and account number.
5. Hold the first payment after a change until the vendor confirms receipt by a separate channel.

## Marketplace and peer-to-peer

- Keep payment and messaging inside the platform until funds clear.
- Refuse overpayment refunds; refuse "agents" collecting goods.
- For high-value items, meet in person at a safe location and verify the payment has settled in your
  own app, not in a screenshot.

## Verification anti-patterns

- Replying "is this really you?" in the same thread — the attacker answers yes.
- Calling the number in the message and asking whether they are legitimate.
- Accepting a video call as identity proof; real-time face swap is commodity software.
- Accepting a screenshot of a balance or a transfer as proof of payment.
- Letting the requester stay on the line during the callback, or asking you to "keep this confidential
  from the person you are calling".

## Recording the result

Log four fields for every verification: `identity`, `channel used`, `reference / code word result`,
`timestamp`. A verification without a recorded channel is indistinguishable from a hope.
