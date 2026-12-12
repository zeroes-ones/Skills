# Storyboard and Shot Design

Generation is a sampling process. A storyboard's job is to make the sample space small enough
that four takes produce a usable shot instead of forty.

## Shot list template

| # | Dur | Shot size | Subject + action | Camera | Lens | Location | Audio | Path | Acceptance |
|---|---|---|---|---|---|---|---|---|---|
| 01 | 5s | Medium | Founder turns from window to lens | Slow push in | 50mm | Corner office, dusk | Room tone | Avatar | Lip-sync <80ms drift |
| 02 | 4s | Close | Hand places device on desk | Static | 85mm | Same desk | Foley | Live-action | Sharp, no motion blur |
| 03 | 6s | Wide | City skyline, traffic streaks | Drone rise | 24mm | Downtown | Ambience | Fast T2V | No warped buildings |

Every row must be generatable as written: one action, one camera move, one location, one light
direction. If a row needs two of anything, split it.

## The shot bible

Four pages that never change during a project:

- **Character sheet** — 3 reference stills (front, 3/4, profile), fixed descriptors (age range,
  hair, wardrobe, distinguishing features), and what the model must never add (glasses, beard).
- **Location sheet** — 3 stills, time of day, light direction, key props, floor/wall materials.
- **Lens and grade** — one sentence per project: "35mm, shallow depth of field, warm practicals,
  teal shadows, fine grain." Paste it verbatim into every prompt.
- **Motion vocabulary** — the five camera moves you will actually use (push in, pull out, orbit
  left, handheld follow, static) so shots cut together instead of fighting.

## Prompt formula

`[shot size] + [subject with fixed descriptors] + [one action] + [camera move] + [environment] +
[light] + [lens and grade] + [motion quality] + negatives`

Example (green):
"Medium close-up, woman late 30s, short dark hair, charcoal blazer, turns from a window to camera
and speaks, slow push in, corner office at dusk, warm practical lamps, 50mm shallow depth of
field, natural motion, no text, no logo, no extra fingers."

Example (red, do not send):
"A team of five diverse professionals collaborating around a laptop in a bright modern office,
laughing, camera orbits, text on the wall reads 'Q4 GROWTH'."
Five subjects, a complex action, on-screen text, and a legible brand message in one prompt is a
guaranteed burn of 20+ takes.

## Generability scoring

- **Green** — one subject, one action, static or one simple move, natural light, no text.
- **Amber** — two subjects interacting, fast motion, reflections, fabric, weather, or a specific
  product shape.
- **Red** — hands in close-up, legible text, children, crowds, animals, food, liquids, precise
  brand assets, or anything that must match a real person.

Reds get a non-generative plan (live-action, stock, motion graphics) before any credits are spent.

## Continuity rules that survive generation

1. **Screen direction** — if the subject exits frame right, the next shot enters frame left.
2. **Eyeline** — keep the look direction consistent; a flipped eyeline reads as a different scene.
3. **Light direction** — the key light stays on the same side across a sequence.
4. **Wardrobe and props** — name them in every prompt; models re-invent unspecified clothing.
5. **One change per cut** — change shot size or angle, not both, unless you want a jump.
6. **Cut on motion** — a whip pan, a passing foreground object, or a flare hides the seam between
   two independently generated clips.

## Animatic before generation

Build a 30-60 second animatic from stills, temp VO and a music bed. It costs minutes and settles
the three questions that otherwise get answered with money: does the story work, is the runtime
right, and which shots are load-bearing. Delete every shot the animatic does not miss.

## Coverage

- 3 shots per story beat: a wide, a medium, a detail. The edit will use one and a half.
- 20% of runtime as pure b-roll so pickups and fixes have somewhere to go.
- One real (non-generated) shot per 20-30 seconds as an authenticity anchor.

## Acceptance criteria per shot

Write them before generating: duration, subject count, action, camera move, absence of text and
logos, lip-sync tolerance, and the artifact that would force a re-roll. A shot that cannot be
accepted or rejected in one viewing is under-specified.
