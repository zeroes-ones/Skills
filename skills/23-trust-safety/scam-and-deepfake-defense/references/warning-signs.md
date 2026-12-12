# Warning Signs by Channel

A scam message is a request wrapped in a control. Score the request's **structure** — urgency, secrecy,
channel switch, irreversible payment — and treat surface polish as irrelevant. A message can pass every
cosmetic check and still be an attack; it cannot pass a callback.

## The four structural signals

| Signal | What it sounds like | Why it exists in the script |
|---|---|---|
| Urgency | "Your account closes in 20 minutes", "the hearing is tonight" | A clock prevents verification |
| Secrecy | "Don't tell your family", "the teller will ask — say it's a gift" | Isolation removes the second opinion |
| Channel switch | Email → WhatsApp, bank app → phone call, marketplace → bank transfer | Each hop sheds a platform control |
| Irreversible rail | Gift cards, crypto, wire, cash courier | Recovery is the attacker's biggest risk |

Two signals = hostile until proven otherwise. Four signals = confirmed script; stop and run recovery if
value already moved.

## Phone calls

- Caller ID is trivially spoofed; a displayed bank name proves nothing.
- "Press 1 to speak to an agent" on an inbound call is a funnel, not a menu.
- Any request to stay on the line while you "verify" is the control itself — hang up.
- Remote-access requests (AnyDesk, TeamViewer, "screen share") are account takeover in progress.
- A caller who knows your address, last four digits, or recent purchase is quoting breach data, not
  proving identity. Knowledge is cheap.
- Government, police, and tax agencies do not demand payment by gift card, crypto, or transfer, and do
  not threaten immediate arrest over the phone.
- A "wrong number" that turns into a friendly conversation is a long-con opening (pig-butchering,
  romance fraud); the relationship is the delivery mechanism.

## SMS and messaging apps

- A message that lands in the same thread as your bank is either spoofed sender ID or an infected
  device — never trust the thread; trust the app's official number.
- Shortened links (`bit.ly`, random domains) and lookalike domains (`bank-secure-login.co`) are the
  standard delivery vehicle.
- "Your parcel is held — pay $2.99" is a card-detail harvest, not a delivery problem.
- A one-time code you did not request means someone has your password and is trying to complete a
  login. Never read it aloud, never forward it. Change the password immediately.
- Group-chat "investment" invitations with screenshots of profits are staged; the platform is the scam.
- Messaging-app account takeover: a "friend" asks for a code to "recover their account" — the code
  recovers yours to them.

## Email

- Check the actual address, not the display name. `support@bank.com.secure-mail.co` is not the bank.
- Hover the link and read the registrable domain; mismatch between link text and target is decisive.
- Attachment formats that execute (`.html`, `.htm`, `.zip` with an executable, macro-enabled Office
  files) are payloads, not documents.
- "Payment details have changed" from a known vendor is business email compromise; verify by callback
  to a previously known number, never the one in the email.
- A reply-chain hijack looks perfectly legitimate because it is — the attacker is inside a real
  mailbox and replies to a real thread. The tell is the changed bank details, nothing else.
- Invoice PDFs with a new account number and a sense of urgency are the highest-loss email pattern for
  small organisations.

## Social media and dating apps

- Refusal to video call, or video that always fails, is the single strongest romance-fraud signal.
- A profile that reverses-image-searches to a stock model or another name is fabricated.
- Moving the conversation off-platform within days is standard; the platform's reporting is a control
  the attacker wants gone.
- Introductions to an "uncle who trades" or a "platform my family uses" are the pig-butchering pattern:
  small withdrawal succeeds, then a large deposit is frozen behind "taxes" or "fees".
- Investment "mentors" who show dashboards and guarantee returns are running a fake interface; the
  numbers are rendered, not earned.

## Marketplaces and peer-to-peer sales

- Overpayment with a request to refund the difference is a reversal fraud.
- "My agent will collect it" or "the courier will bring cash" is a setup for a fake payment notice.
- Off-platform payment requests remove buyer protection; decline and stay in-platform.
- Sellers asked to pay a "verification fee" to receive money are being scammed, not verified.
- Rental listings below market with a landlord who is "out of the country" and wants a deposit before
  viewing are the oldest listing fraud still operating.

## Scoring sheet

| # | Question | Yes = 1 point |
|---|---|---|
| 1 | Does it impose a deadline shorter than a callback? | |
| 2 | Does it ask for secrecy from family, colleagues, or staff? | |
| 3 | Did the channel change from the normal one? | |
| 4 | Is the payment rail irreversible (gift card, crypto, wire, cash)? | |
| 5 | Does it ask for a code, PIN, password, or screen share? | |
| 6 | Is the contact detail one the message supplied? | |

Score 0-1: still verify by callback if money is involved. Score 2-3: hostile until a callback succeeds.
Score 4+: stop, do not reply, preserve, report.

## What is *not* a signal

Spelling and grammar errors (modern scripts are clean), a real logo, a correct name, a professional
website, a plausible reference number, and a polite tone. All of these are cheap. Only an out-of-band
check is expensive for the attacker.
