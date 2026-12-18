# pronunciation-test (잰말놀이 발음 테스트)

<!--
Frontend design and development project, set up from the vibe-frontend template.
General coding principles come from ~/.claude/CLAUDE.md; this file adds the stack, design sources and frontend rules.
-->

## About

- What it is: a browser-only Korean/English/Japanese pronunciation and singing practice site. Tongue twisters, 30 s song segments and whole-song tests are scored for pronunciation (Whisper), pitch (SwiftF0) and timing, all on the user's device. See `README.md` for how each score works.
- Users: see `PRODUCT.md` (written by `/impeccable init`).
- Not in scope: any backend or server-side processing, accounts or login, uploading audio anywhere. Audio and records stay in the browser (IndexedDB, Cache Storage).

## Stack

- Vite + React + TypeScript, npm. Models run in a Web Worker through transformers.js and onnxruntime-web (WASM, multi-threaded when cross-origin isolated).
- Styling: plain CSS with CSS variables (`src/index.css` holds the tokens, `src/App.css` the components). Use what the project already uses; do not add another styling system.
- Lint: oxlint with `@cloudflare/oxlint-config` (`oxlint.config.ts`; type-aware through `tsrs`). Rules that failed at adoption are listed off in the config; each is enabled with its fixes or stays off with a reason. Do not turn rules off to make lint pass.
- Hosting: Firebase Hosting, static `dist/` with COOP/COEP headers (`firebase.json`); `npm run deploy`.

## Design sources (read before any UI work)

| File | What it holds |
|---|---|
| `PRODUCT.md` | Who the product is for, what it must do, constraints |
| `DESIGN.md` | The visual system: colors, type, spacing, components |
| `DESIGN-AVOID.md` | Patterns this model tends to repeat and we avoid (unslop output) |

When they conflict: the user's explicit request > `DESIGN.md` > `DESIGN-AVOID.md` > impeccable defaults.
Tokens in `src/index.css` mirror `DESIGN.md` (colors, `--radius-*`, `--text-*`). `.design-ref/` holds third-party references used to write `DESIGN.md`; it is gitignored because their license forbids republishing them, so never commit or quote it at length.

## Design workflow

- New screen or section: `/impeccable shape` first, then build.
- After building: `/impeccable critique` on the narrowest target that changed (a section beats a whole page).
- Before shipping: `/impeccable polish`; for error, empty, loading and overflow states use `/impeccable harden`.
- To compare variants of one element in the browser, use `/impeccable live` with the dev server running.

## Code rules

- Reuse components in `src/components/` before creating new ones. A new component goes there only if it is used in more than one place.
- Colors, spacing, radii and fonts come from design tokens (CSS variables) that mirror `DESIGN.md`. No hard-coded hex values or magic pixel numbers inside components.
- No new UI kit, component library, animation library or state library unless asked.
- Keep state local; lift it only as far as the components that share it.
- TypeScript stays strict. No `any` without a one-line reason.
- Never cut accessibility: semantic HTML, a label for every input, `alt` on images, visible focus, everything reachable by keyboard, text contrast at least WCAG AA.
- Responsive by default: check layouts at 375px and 1280px wide. Long labels must wrap rather than widen the page on a phone.
- UI copy is Korean; code comments, commit messages and docs are English.
- Analysis time budget: a full-song test should take about the song's length and never more than twice it (excluding first-time model downloads). Measure changes to the audio pipeline against that.

## Checks before claiming done

Run all of these and quote the result:

```bash
npm run lint
npm run build
npx impeccable detect src/
```

- If a `test` script exists in `package.json`, run `npm test` too.
- For visual changes, also check the page in a browser (gstack `/qa` or `/impeccable critique`) and say which screens and widths you looked at.
- For audio-pipeline changes, run it on real audio in a browser and give the processing time against the song length.
