# Deepfake and Voice-Clone Checks

Synthetic media changes the cost of impersonation, not the logic of verification. A cloned voice makes
a familiar identity claim cheap; it does not make it true. The defense is procedural: challenge
knowledge and channels, and treat perception as unreliable by design.

## What synthesis can fake

| Capability | Current state | Implication |
|---|---|---|
| Voice cloning | A few seconds of public audio produces a convincing clone of a known voice; real-time cloning exists | Voice is no longer an authenticator |
| Face swap (live) | Commodity software runs on a laptop; quality depends on lighting and pose | Video is not an authenticator either |
| Lip-sync to new audio | Convincing at conversational resolution | "Their mouth moved with the words" proves nothing |
| Cloned voicemail | Trivial — a recorded message is one-way and unverifiable | Never treat a voicemail as proof |
| Full interactive impersonation | Harder; latency, turn-taking, and unexpected questions still break it | The best countermeasure is an unexpected question |

What synthesis still struggles with: answering a fact it was never trained on, reacting to a challenge
outside the script, and sustaining a live conversation when the target asks for a callback.

## The procedural defense (in order)

1. **Do not authenticate by voice or face.** Say plainly: "I can't verify identity from a call."
2. **Hang up and call back** on the number you already hold. A real person answers; a cloned voice does
   not have the phone.
3. **Ask the code word**, or a knowledge challenge the attacker cannot have scraped.
4. **Ask for a specific live action**: "Text me from your own phone right now", "send a photo holding
   today's newspaper" — weak alone, useful stacked with a callback.
5. **Bring in a second person** who can call the claimed person independently.

A callback defeats nearly every voice-clone script because the attacker must answer a phone they do not
control. Everything else is evidence, not proof.

## Perceptual tells (low reliability — use only as supporting signals)

Audio:

- Flat or missing breath sounds, no room tone, unnatural pauses at clause boundaries.
- Prosody that is right in tone but wrong in emphasis — stress on the wrong word in a familiar phrase.
- Background noise that never changes, or no noise at all.
- The speaker avoids saying your name, or repeats it unnaturally (scripts insert it for realism).

Video:

- Lighting on the face does not match the room; edges shimmer around hair, ears, glasses, or the jaw.
- Teeth render as a blurred block; ear shape and asymmetry drift between frames.
- Head movement and shoulder movement are decoupled; the head "floats".
- Accessories (earrings, glasses) change or disappear between frames.
- Blink rate and eye focus are no longer reliable tells — modern models handle them.

Because these tells are unreliable and improving, **never let a perceptual judgment substitute for a
callback**. Record it as supporting evidence only.

## Scripts the attacker uses

- **Grandparent scam:** "Grandma, I'm in trouble, don't tell Mom and Dad." The clone needs one public
  clip; the secrecy request prevents the callback.
- **Executive impersonation:** a cloned voice of a manager authorising an urgent payment. The control is
  a call-back to the manager's known number and a second approver.
- **Kidnapping / virtual abduction:** a screaming voice and a demand for ransom, with instructions to
  stay on the line. The countermeasure is a callback to the person's phone and to a second household
  member, plus a police call on a published number.
- **Romance fraud video:** short, low-quality clips explained away as "bad connection"; refusal of a
  live, unscripted conversation is the tell.

## If your own voice or likeness is being used

1. **Preserve**: record the call, save the voicemail, screenshot the messages with timestamps.
2. **Warn the likely targets**: family, employer, bank — tell them a clone exists and agree a code word
   on a channel that is not voice.
3. **Report to platforms** using impersonation or synthetic-media policies, and to the bank if payments
   are being requested in your name.
4. **File with IC3/FTC** and keep the reference; repeated impersonation is a pattern enforcers track.
5. **Reduce the training surface**: make social audio/video private, remove public voice clips, and ask
   family not to post voice messages publicly.
6. **Do not try to "prove" identity by posting more audio** — that adds training data.

## Limits of this guidance

Detection tools are an arms race and produce false positives on compressed, low-bandwidth calls. Treat
any detector output as one input, never as a verdict. Policies and platform reporting flows change; the
procedural rules above do not depend on them and remain valid.
