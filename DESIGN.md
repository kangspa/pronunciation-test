---
name: 잰말놀이 발음 테스트
description: A dark practice booth where your voice is the only thing lit, and every score says exactly where it went wrong.
colors:
  canvas: "#101012"
  surface: "#19191b"
  surface-raised: "#252529"
  hairline: "#2e2e31"
  ink: "#f7f4ef"
  ink-bright: "#fcfbf9"
  ink-soft: "#c2c2c1"
  ink-muted: "#a3a3a3"
  on-ivory: "#101012"
  signal-pink: "#fd429c"
  signal-pink-wash: "#35172a"
  ember: "#f0763a"
  ember-wash: "#3d2416"
  record-pink: "#e64468"
  record-orange: "#e66121"
  late-ice: "#7cc4ff"
typography:
  score:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "3.25rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "1.9rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 500
    lineHeight: 1.4
  caption:
    fontFamily: "Pretendard Variable, Pretendard, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.3
  score-ring:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "2.6rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "-0.02em"
rounded:
  tag: "6px"
  control: "12px"
  panel: "20px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ivory}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-ghost:
    textColor: "{colors.ink-bright}"
    rounded: "{rounded.pill}"
    padding: "10px 20px"
    height: "44px"
  button-record:
    textColor: "{colors.ink-bright}"
    rounded: "{rounded.pill}"
    size: "76px"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "24px"
  tag:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.tag}"
    padding: "2px 8px"
---

<!--
Direction drawn from a third-party analysis of Suno's design language
(getdesign.md, VoltAgent), adapted into this project's own system; not
affiliated with Suno. The source file is kept locally in .design-ref/ and
is not committed (its license forbids republishing it in a public repo).
-->

# Design System: 잰말놀이 발음 테스트

## Overview

**Creative North Star: "The Practice Booth"**

Lights down, voice up. The page is a near-black room (#101012) and the interface steps back so the only lit things are the phrase to say, the line being sung and the score that comes back. Text is warm ivory, never pure white. The one thing that glows is the record button, a pink-to-orange ember, and the same warmth bleeds faintly behind each page's opening as a soft aura.

Results are where the room gets precise. A score is a large light serif figure, and everything below it points at a place: a syllable, a note, a moment early or late. Verdicts are told by luminance and one warm signal, not by a traffic light: what went well stays bright ivory, what needs another try turns signal pink.

The tone is play, not homework, but the play is quiet: no mascots, no confetti, no emoji as illustration. The feedback is the reward.

**Key Characteristics:**
- Near-black canvas, ivory ink, hairline outlines in place of shadows
- One ivory pill per section for the main action; the record button is the only warm-filled control
- Score figures in a light serif; everything else in Pretendard
- Pass/attention coded as ivory vs signal pink (with ember in between), never green/amber/red
- Faint ember aura behind page openings; no drop shadows anywhere

## Colors

A dark, nearly colourless room where warmth means "act here" or "look here".

### Primary
- **Ivory** (#f7f4ef): body text, headings, and the fill of every primary pill.
- **On-Ivory Night** (#101012): text on ivory pills.

### Secondary
- **Signal Pink** (#fd429c): attention. Mistaken syllables, low scores, "differs from the original", active chips and tabs, focus rings, links. On **Signal Wash** (#35172a) for tag and highlight fills.
- **Ember** (#f0763a): the middle verdict ("almost"), and pitch frames that drift. On **Ember Wash** (#3d2416).

### Tertiary
- **Record Gradient** (#e64468 → #e66121): only the record button and the page-opening aura.
- **Late Ice** (#7cc4ff): "sung later than the original" in timing marks. Its pair, "earlier", is Record Pink (#e64468).

### Neutral
- **Canvas** (#101012): the page.
- **Booth** (#19191b): panels.
- **Raised** (#252529): tags, inactive controls, chart plot area.
- **Hairline** (#2e2e31): outlines and dividers.
- **Bright Ivory** (#fcfbf9): score figures, active labels.
- **Silver** (#c2c2c1): secondary text, "good" verdicts.
- **Muted** (#a3a3a3): captions and help text (still ≥ 7:1 on canvas).

### Named Rules

**The No Traffic Light Rule.** Verdicts use ivory (great), silver (good), ember (almost) and signal pink (try again). Green, amber and red as a pass/fail set are not used.

**The One Ember Rule.** The record gradient belongs to the record button and the page aura only; nothing else is filled with it.

**The Red Early, Blue Late Rule.** Timing marks are the one place a blue appears: record pink for early, late ice for late, as the owner asked.

## Typography

**Body and UI:** Pretendard Variable (Korean and Latin), 400 for copy, 500 for labels, 600 for titles and buttons.
**Score figures:** Instrument Serif 400, large and tight, for numbers only (it has no Hangul).

### Hierarchy
- **Score** (400, 3.25rem, 1.0, -0.02em): the big result figure in score rings and summaries.
- **Headline** (600, 1.9rem on desktop / 1.5rem on phones, 1.25): page titles.
- **Title** (600, 1.1rem, 1.4): panel headings, phrase titles.
- **Body** (400, 1rem, 1.6): copy and lyrics.
- **Label** (500, 0.85rem, 1.4): tags, legends, help text.
- **Caption** (600, 0.75rem, 1.3): dense data only: per-character percentages in tiles, chart axes, timestamps.
- **Score Ring** (400, 2.6rem, 1.0): the figure inside a score ring, where Score would not fit.

Every font size in CSS comes from these roles (`--text-*` tokens); fluid headings clamp between two of them. The serif never appears in buttons, labels or Korean text, and never below 2rem.

## Layout

A single 960px column with 20px side gutters (16px under 520px). Panels stack with 16px between them; inside a panel the rhythm is 8/12/16/24px. Tabs move to their own full-width row under 520px. Long button labels wrap rather than widen the page (checked at 375px and 1280px).

## Elevation & Depth

No shadows. Depth comes from tone (canvas → booth → raised) and a 1px hairline. The only glow is the ember aura behind page openings: two large blurred radial fields (record pink and record orange) at about 18% opacity, fading to canvas.

## Shapes

- **Pill** (9999px): buttons, the record button, nav tabs, filter chips.
- **Panel** (20px): result and settings panels.
- **Control** (12px): tiles, inputs, selects, the chart frame.
- **Tag** (6px): small labels (level, language, "best"). Tags are never pills.

## Components

- **Primary button:** ivory pill, night text, 600 weight, 44px tall. One per section.
- **Ghost button:** transparent pill with a hairline outline and ivory text; hover raises the fill to Raised.
- **Record button:** 76px circle filled with the record gradient, ivory icon; while recording it shows the stop square and a soft pulse of the same gradient.
- **Panel:** Booth fill, hairline outline, 20px radius, 24px padding (16px on phones).
- **Tag:** Raised fill, silver text, 6px radius; signal and ember variants use their wash fills with full-strength text.
- **Character tile:** Raised fill, 12px radius; the heard character below the target, mistakes in signal pink on Signal Wash; timing bar along the bottom edge.
- **Score ring:** conic ring in the verdict colour around a Score-serif figure.
- **Pitch chart:** Raised plot on Booth, original line in translucent ivory, the user's line by verdict colour, timing strip underneath, ivory playhead.
- **Tabs and chips:** pills; inactive are ghost, active is Signal Wash with signal pink text.

## Do's and Don'ts

### Do:
- **Do** keep every page on Canvas (#101012) and let the phrase, the lyrics and the scores carry the attention.
- **Do** use one ivory pill for the main action in each section.
- **Do** say where something went wrong (the syllable, the note, early or late) next to every score.
- **Do** keep tags small (6px radius, Label size) and pills for actions only.
- **Do** keep contrast at WCAG AA or better for all text, including tag and verdict text on their washes.

### Don't:
- **Don't** use pure white text, drop shadows, or green/amber/red verdict sets.
- **Don't** fill anything but the record button and the page aura with the record gradient.
- **Don't** use the serif for Korean text, buttons or anything under 2rem.
- **Don't** add mascots, confetti, emoji illustration or decorative blobs beyond the single aura.
- **Don't** put gradients on text.
