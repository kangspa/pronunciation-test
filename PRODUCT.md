# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: the owner, practising alone.** A playful tool to check one's own pronunciation and singing with AI scores; not a course or a professional assessment.
- **Secondary: anyone who wants to try it.** People checking their Korean, English or Japanese pronunciation with tongue twisters, or singing a song and comparing themselves with the original.

The tone is a game you try a few times, not homework: quick to start, a score worth beating, and a clear picture of what went wrong.

## Product Purpose

Say or sing something, get scored, try again. Three ways to play:

- **발음 (tongue twisters):** read a phrase in Korean, English or Japanese; see per character how it was heard and a 0–100 score.
- **노래 · 30초 구간:** pick up to 30 s of a song, sing along live with a karaoke-style guide, and get pronunciation, pitch (absolute and relative) and timing scores.
- **노래 · 전곡 채점:** upload the original track and one's own recording (over an MR or unaccompanied), optionally with lyrics, and get the whole song scored against the original singer.

Success: a player understands their score at a glance, sees exactly where they were off (which syllable, which note, early or late), and wants another go. Every attempt is kept in 기록 so progress is visible.

## Positioning

Everything runs in the visitor's own browser: speech recognition (Whisper), vocal separation (Spleeter) and pitch tracking (SwiftF0) download once and run on the device. No account, no server, audio never leaves the device. Full-song scoring is measured against the original singer, so syllables even the singer blurs don't count against the player.

## Operating Context

- Phone or laptop browser, microphone, often with earphones (the play-along option needs them).
- Models are large downloads (Whisper 45–568 MB, song models ~53 MB) cached in the browser; the first visit is a download, later visits are instant.
- Analysis takes time on the device: a full-song test should take about the song's length and never more than twice it. Long analyses keep the screen awake and say so.
- Hosted as a static site on Firebase Hosting (free Spark plan).

## Capabilities and Constraints

- Frontend only: no backend, accounts, sync or uploads. Records, songs and models live in the browser (IndexedDB, Cache Storage) and can be wiped by the browser; 로컬 관리 shows and deletes them.
- Scores are ASR-based approximations, not phoneme-level assessment; the UI explains how each score is calculated.
- Multi-threaded WASM needs cross-origin isolation (COOP/COEP headers); iPhone Safari runs single-threaded and slower.
- Optional word-timing Whisper models add per-syllable early/late marks; everything works without them.
- Terminology: 발음 / 음정 (절대·상대) / 타이밍, 잰말놀이, 30초 구간 연습, 전곡 채점, 기록, 로컬 관리, 단어 타이밍 모델.

## Brand Commitments

- Name: 잰말놀이 발음 테스트 (repository `pronunciation-test`). UI copy is Korean, friendly and plain.

## Evidence on Hand

- Built-in content: 27 tongue twisters (Korean, English, Japanese, with Hangul readings for the latter two) in `src/data/twisters.ts`.
- No user testimonials, usage numbers or press; do not invent any.

## Product Principles

1. Play first: one tap to try, a score right away, another try is the obvious next step.
2. Show where, not just how much: every score points at the syllable, note or moment that cost points.
3. Private by construction: nothing leaves the device, and the app says so.
4. Honest about limits: approximations, downloads and slow devices are stated, not hidden.
5. Light enough for a phone: works at 375 px, never widens the page, keeps the guide and the record button on one screen.

## Accessibility & Inclusion

WCAG AA contrast, keyboard reachable, labelled inputs (see CLAUDE.md). Korean UI; English and Japanese phrases carry Hangul pronunciation guides.
