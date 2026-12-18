Unslop profile for playful pronunciation and singing practice web apps.

These are the defaults this domain falls into almost every time. Treat each item as banned unless the brief explicitly demands it.

## Recycled page "modes" to avoid

Do not produce any of these three templates, in whole or in recognizable part:

- **Kid-playful mode**: Fredoka/Baloo/Nunito, pastel or sky gradient, chunky pill buttons with a hard bottom shadow, blush-cheeked SVG mascot, emoji in the title.
- **Editorial-document mode**: warm paper background, Inter or Fraunces, white hairline cards, uppercase eyebrow over the H1, muted lead paragraph, left-border callouts, muted footnote at the bottom.
- **Bare utility-tool mode**: one card, a `<select>`, a range slider, one primary button, and an empty viewport below it.

## Layout structures to avoid

- A single `max-width` column centered with `margin: 0 auto` as the whole page. Especially 720 to 820px wide.
- 440px phone-sized card floating centered on a full-bleed gradient or illustrated scene.
- Wrapper classes named `.wrap` or `.app` with `32px 16px 64px`-style padding (big top, 16px gutter, bigger bottom).
- Header row with `h1` left and tiny muted stats right (`Score 0 · Streak 0`, `Round 0 · 0★ · avg –`, `Score 0 Streak 0 Best 0`).
- "Game screen" = header + one tall rounded stage card + a centered empty-state sentence + buttons underneath.
- Idle state where content ends at 300 to 600px and the rest of the viewport is blank until Start is pressed.
- Document skeleton: eyebrow → H1 → muted lead capped at ~60ch → H2 → card grid → callout → one-line muted footnote.
- 3-up or 4-up grids of equal short text cards.
- `repeat(auto-fill|auto-fit, minmax(200–260px, 1fr))` grids that leave one orphan card alone on the last row.
- Numbered section labels: `01 · COLOR`, `01 Overview`, `#1 · biggest win`, `1 · The trick`, card numbers `01`…`15`.
- Center-aligned title, subtitle, card copy and CTA all stacked in one axis.
- Stacked cards separated by a uniform 12 to 16px gap, each padded 16 to 24px.

## Color defaults to stop using

- Warm off-white "paper" backgrounds: `#f6f5f1`, `#f6f4ef`, `#f7f6f3`, `#f7f4ee`, `#f7f3ee`, `#f7f7f5`, `#faf6f0`, `#fbf7f0`, `#fbf7f2`, `#fbf6ef`, `#fff8ec`, `#fff8f1`, `#FFF7EC`, or anything in that band.
- Near-black "ink" text that is tinted just off black: `#1d1d1f`, `#1d1b22`, `#2b2140`, `#1f1a24`, `#1f2a33`, `#1f2a44`, `#22201c`, `#2a2420`, `#1d2330`, `#1f1a17`, `#2b2d42`, `#1E1538`.
- Dark-mode backgrounds in the `#121214`–`#1b1816` range with a 1 to 2 step hue tint (`#121117`, `#121a20`, `#141218`, `#14161b`, `#17131f`, `#1b1628`, etc.).
- Dark navy `#090b14` or dark purple `#1b1530` with a radial purple glow as the "night mode game" look.
- White surface card + `1px solid` beige/grey hairline around `#e4e2dc`.
- A neutral page with exactly one saturated CTA hue. Specifically: coral/red `#ef4444`, indigo/violet `#7c5cff` / `#5b4bdb` / periwinkle, blue `#2f6fed`, amber/orange, forest green.
- A `--*-soft` pastel twin of every accent (`--accent-soft`, `--l-soft`, `--r-soft`) used for pill tags, callouts and level chips.
- Pastel lavender "For grown-ups" boxes, pink risk cards, cream "Say:" notes, pink banners.
- Green = on pitch / good, red = wrong, amber = in between. Also the inverse trope of announcing "no red for mistakes".
- Sky-to-grass vertical gradient (`#bfe8fb` → `#d4f5b0`), sky-blue-to-pale gradient, mint-to-cream diagonal wash.
- Coral → purple square app-icon gradient.
- Rainbow mini bar as decoration.

## Typography defaults to stop using

- Fredoka as the "playful" face. Also Baloo 2 and Nunito for the same job.
- Inter as the "serious" face.
- Fraunces (or Source Serif 4) display + sans body as the "editorial" face.
- JetBrains Mono as the "this is technical" signal.
- Pairings: Fredoka+Nunito, Baloo 2+Nunito, Fredoka+DM Sans, Fraunces+DM Sans, Fraunces+Atkinson Hyperlegible, Fraunces+Inter, Source Serif 4+Atkinson, Bricolage Grotesque+Inter, Inter+JetBrains Mono.
- Space Grotesk, DM Sans, Atkinson Hyperlegible as reflex picks.
- Google Fonts `<link>` with `&display=swap` as an unexamined first line.
- `font-size: clamp(1.6rem, 4vw, 2.4rem)`-style fluid H1.
- `letter-spacing: -0.01em` to `-0.03em` on every heading.
- Tiny 11 to 12px UPPERCASE labels with `letter-spacing: .06em–.12em` in a muted color. Specifically: TARGET, YOU, OFF BY, ACCURACY, STREAK, BEST, HIT RATE, AVG ERROR, RAW DETECTOR, INTERVALS, RECENT, PROS, CONS, FOR GROWN-UPS.
- A small colored uppercase eyebrow above the H1: `BRAND KIT · V1`, `WEEKEND BUILD PLAN`, `PRODUCT SPEC · DRAFT`, `01 · TITLE`.
- Two-tone wordmarks with one word or one character in the accent color: "Tone **Echo**", "Stress **Drum**", "Le Ronron **rrr**", "Cadence**.**" with a colored period, italic accent phrase in the headline.
- A one- or two-line grey subtitle directly under the title, capped at `44ch`–`62ch`.
- The fixed 4-step scale: H1 2 to 2.6rem, H2 1.2 to 1.5rem, body 15 to 16px, labels 11 to 13px, line-height 1.5 to 1.6.
- `.muted`, `.sub`, `.hint`, `.lede` classes as the main way to create hierarchy.

## Components to avoid

- Rounded cards as the container for every block. Especially radius 14px, and the 12 / 16 / 18 / 20 / 24 / 28px band.
- `border-radius: 999px` pills on buttons, chips, tags, tabs, toggles, progress dots and level dots.
- A row of outline filter pills where the active one flips to `background: var(--ink); color: var(--bg)` via `[aria-pressed="true"]`.
- Segmented pill toggles like "For Kids / For Grown-ups".
- Chunky "3D" buttons: `box-shadow: 0 4px 0 <darker shade>` (or `0 5px 0`, `0 6px 0`, `0 2px 0`) with `:active { transform: translateY(…) }`.
- Hard offset bottom ledges on cards.
- One saturated filled button beside 1 or 2 pale ghost buttons of equal height (Play note | Replay | Skip, Start | Replay root | Hear answer, Copy name | Surprise me).
- Buttons 40 to 48px tall with a 600 to 700 weight label as the only button style.
- Stat tiles: big bold number over a tiny uppercase label in an equal-width row of 3 or 4. TARGET / YOU / OFF BY, TARGET / YOU / HINT / ACCURACY, STREAK / BEST / HIT RATE / AVG ERROR.
- En dash "–" as the empty placeholder value in stat tiles.
- "0.0 seconds", "0.0s / No personal best yet", "0 RPM / Best trill: 0.0s" zero-state readouts.
- Inline settings row: `Label <select> · Label <range> value · ☑ checkbox label`.
- The exact settings "Voice [Tenor (C3–G4)]", "Tolerance ±25¢", "Any octave counts", "Descending too", "Speed 0.9", "Auto-play comparison", "Margin 6 dB".
- Native `type="range"` sliders with the default blue Chrome thumb sitting inside a custom palette.
- Pitch meter as a horizontal or vertical strip with a translucent green "in tune" band and a center line, labeled "-100¢ flat / target / sharp +100¢".
- Scrolling bars that "turn green" when on target.
- Callouts with `border-left: 3–4px solid <accent>`, a tinted background and a bold lead word ("Risk:", "Gotcha:", "Chrome catch:", "Trade-offs:", "Hard parts:").
- Filled numbered circles (1, 2, 3…) beside bold step titles.
- `.pill / .chip / .tag / .badge` labels like "TOP PICK", "WORDPLAY / COZY / PUNCHY", "Easy to build", "Fastest start", "Most accurate".
- "🔊 Hear it" / "🔊 Hear 'word'" speaker-emoji buttons.
- Copy-to-clipboard buttons on names, hex swatches, JSON or code blocks.
- Code blocks or JSON dumps rendered as page content.
- `<details>` disclosures for "All 12 … as a list", "Sentences", "Scoring tests: 12/12 passed".
- Progress dots with the active dot stretched into a pill.

## Decorative clichés to avoid

- Round-bodied inline SVG mascot with big white eyes, a pupil highlight, pink blush ovals on the cheeks and an arc smile.
- Rounded speech bubble with a tail attached to the mascot ("Ribbit! Say it fast!", "ready when you are ♪").
- Mascot state sets: Idle / Celebrate / Encourage.
- Frog, jellybean, bird or balloon as the character.
- Puffy clouds built from overlapping circles.
- Sun with a halo, two layered rolling green hills.
- "Steer a floating thing up and down with your voice" (balloon, bird) as the game.
- Confetti dots.
- Emoji as icons or illustration. Emoji prefixed to the title (🐸, 🎈). A 🎵🎤🎶 row above the H1. Emoji in square icon tiles beside list items (🎤 🏠 🗑️ 🤝). Emoji as the entire illustration system.
- Soft diffuse card shadow `0 8–20px 20–50px rgba(<ink>, .1–.3)`.
- Border-only, shadowless cards as the editorial default.
- Yellow highlighter-marker swipe or tilted yellow pill behind one emphasized phrase.
- Cheer-o-meter style segmented progress bars.

## Copy and phrases to never use

- Idle prompts: "Press Start, then sing along", "Press 'Play note' to start", "Press start, allow the mic, then sing.", "Ready?", "Ready when you are.", "ready when you are ♪", "Engine off".
- Privacy reassurance filler: "Detection runs entirely in your browser", "no audio leaves the page", "Everything stays in this browser", "Audio never leaves your device", "Your songs never leave your device", "Nothing is uploaded or stored on a server".
- Disclaimers under the CTA: "Headphones help", "Use a quiet room", generic mic-permission notes.
- The gentle/not-judgy tone: "never judgy", "No red for mistakes", "Weird noises are the whole point", "Saying no is totally okay too", "Nobody likes being 47th", "so nobody feels judged", "a guide, not a grade", "more practice, not a higher grade".
- Pun "-o-meter" coinages: Cheer-o-meter, Purr-o-meter, Rev Meter, and any new X-o-meter.
- Score / Streak / Best as the default gamification trio. "Personal best" saved to `localStorage` as the reflex reward.
- Doc-mode devices: bold "Bottom line:" opener, "Done when:" acceptance lines, sections titled "Leave these out", "Cut from v1, on purpose", "Non-goals", "Open questions", "Risks to plan around".
- Ranked fixes with effort tags: "#1 · biggest win, zero code", "Easy to build".
- CTA labels: "Start talking!", "Start practicing", "Start engine", "Start + calibrate", "Surprise me".
- Title formulas: "[Animal] + [Sound/Action]" (Twister Frog, Hum Bird), "[Thing] Pitch Match", "Tone Echo", "Repeat After Me", "Gentle Warm-Up Games", "Your Voice Stays Home".
- Product names with a playful foreign or musical word: "Le Ronron", "Encore", "Cadence".
- Brand-kit swatch names like "Cream Stage", "Grape Soda", "Sky Fizz".

## Code patterns to avoid

- The `:root` token block opening `--bg`, `--surface` / `--card` / `--paper`, `--ink` / `--text`, `--muted`, `--line`, then accents with `-soft` twins. Example to never reproduce: `:root { --bg:#f6f5f1; --surface:#ffffff; --ink:#1d1d1f; --muted:#6b6b70; --line:#e4e2dc; }`.
- The dark-mode triple block: `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) {…} }` followed by a verbatim copy in `:root[data-theme="dark"] {…}`, with no control on the page that ever sets `data-theme`.
- Reflex reset: `* { box-sizing: border-box; }` + `body { margin:0; background:var(--bg); color:var(--ink); font-family:…; line-height:1.5; }` + buttons with `font: inherit; cursor: pointer;` pasted in without thought.
- Class vocabulary: `.card`, `.wrap`, `.app`, `.grid`, `.row`, `.bar`, `.stage`, `.stats` / `.stat`, `.btn` / `.primary` / `.ghost`, `.eyebrow` / `.label` / `.meta`.
- The copy-pasted Web Audio recipe: `getUserMedia` with `{ echoCancellation:false, noiseSuppression:false, autoGainControl:false }`, `analyser.fftSize = 2048` (or 4096), a hand-rolled `autoCorrelate` / `detectPitch` with an RMS gate, `12 * Math.log2(f / 440) + 69` cents math, a `['C','C#','D',…]` note array, all driven by one `requestAnimationFrame` loop. Don't paste it as boilerplate.
- `speechSynthesis` TTS as the only "hear the correct version" mechanism.
- Loading React + ReactDOM + Babel standalone, Vue + in-browser TypeScript, or `cdn.tailwindcss.com` just to render the same card-and-pill look.
- Animating with `requestAnimationFrame` while skipping `prefers-reduced-motion`.
- Token-level accessibility sprinkles (`aria-live`, `role="status"`, `aria-pressed`) added as decoration rather than thought through.

## Before you ship

Instead of reaching for any of these defaults, be creative. Vary your approach from one build to the next. If you catch yourself about to use any of the patterns listed above, stop and do something different.
