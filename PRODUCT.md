# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite + React + TypeScript + Tailwind CSS + Motion (local-first web app; browser IndexedDB persistence with one-click JSON backup/restore; optional static deployment later)

## Users

Single primary user: an individual learner who completed Jim Kwik's Mindvalley *Superbrain* course roughly 6–12 months ago and wants a private, daily web workspace to refresh all 30 days of techniques and continue practicing them long term.

## Product Purpose

Transform passive memory-course knowledge into an active daily cognitive training and refresher studio. Success means returning for 10–20 minutes daily to progress through the 30-Day Superbrain Refresher, lock in daily brain-health habits, and master real-world memorization targets (such as the Periodic Table of Elements, Multiplication Table, speeches, numbers, vocabulary, and names) through animated visual and spatial drills.

## Positioning

Unlike video courses that fade once watched or generic text flashcards, every module implements the actual vivid, unusual, spatial, and multi-sensory mnemonic mechanics taught in *Superbrain* and *Limitless*—mind locations (Memory Palaces), body-folder anchors, Sun List pegs, animated Chain Linking story chains, phonetic number codes, facial name hooks, and speed-reading pacers—connected directly to the 30-day refresher curriculum.

## Operating Context

Private personal web application running locally on a Windows workstation (16 GB RAM, integrated GPU). Must stay lightweight with zero local database daemons, start fast, work offline, and preserve streaks, custom stories, decks, and Memory Palaces in local browser storage (IndexedDB) with manual JSON export/import backup.

## Capabilities and Constraints

- **Primary Hub:** 30-Day Superbrain Refresher spanning all 8 parts of the quest, integrated with a daily 10 Keys brain-habit tracker.
- **Interactive Modules (accessible inside relevant quest days and standalone in the Practice Gym):**
  - **Animated Story Mode:** Guided visual story campaigns and active recall for real-world knowledge decks—starting with the Periodic Table of Elements, Multiplication Table & Mental Math, and custom user decks.
  - **Body Folders & Sun List Trainers:** Interactive visual peg and body-station anchoring drills.
  - **Chain Linking Theater:** Step-by-step vivid story chain builder and timed sequence recall.
  - **Memory Palace (Method of Loci) Studio:** Spatial room/landmark builder and walkthrough recall mode for speeches and structured texts.
  - **Names & Faces Gym:** B.E. S.U.A.V.E. guided introduction and spaced recall practice.
  - **Major System Number Lab:** 0–9 phonetic consonant mapping reference, word encoder, and digit sequence drills.
  - **Vocabulary Keyword Deck:** Keyword substitution builder paired with spaced repetition scheduling.
  - **Speed Reading Studio:** Visual pacer, WPM tracker, and 4-3-2-1 pacing drill.
- **Constraints:** Private personal training app (not public distribution). Source PDFs/books remain local in the gitignored `reference/` directory and must never be committed or stuffed wholesale into AI context.
- **Decoded curriculum status:** Both personal Jim Kwik PDFs have been locally extracted and fused with the 30-day Superbrain curriculum.

## Evidence on Hand

- Verified structural frameworks from Mindvalley *Superbrain* (8 parts / 30 days: F.A.S.T., M.O.M., 10 Keys, Sun List, Body Folders, Chain Linking, Peg Method, B.E. S.U.A.V.E., Keyword Substitution, Method of Loci, Phonetic Major System) and Jim Kwik's *Limitless* (3 Ms: Mindset, Motivation, Methods).
- **Decoded source books (local in gitignored `reference/extracted/`):**
  - *Limitless: Upgrade Your Brain (Expanded Edition)* (482 pages, 122,788 words) — F.A.S.T.E.R., 4 Digital Supervillains, 7 Lies of Learning, 10 Keys & Top 10 Brain Foods, Morning Routine (`R.E.A.`), Flow State, H.E.A.R., T.I.P., M.O.M., Fire Hydrant 10-word chain story, Method of Loci, B.E. S.U.A.V.E., Word Substitution, 4-3-2-1 Speed Reading protocol, full 20-question Brain Animal C.O.D.E. assessment + profiles, and 13-Day Kwik Start Plan.
  - *Jim Kwik Decoded* (40 pages, 4,857 words) — core learning, reading, habit, and daily focus principles.
- **Absent:** Verbatim Mindvalley video transcripts and proprietary course worksheets are not present; lesson refreshers will be authored as crisp, original coaching summaries and interactive drills rather than fabricated verbatim quotes.

## Product Principles

1. **Refresher as the Spine, Gym for Life:** The 30-Day Refresher drives daily focus while every lesson launches directly into repeatable practice drills that remain useful after Day 30.
2. **Spatial, Vivid, and Unusual Over Flat Flashcards:** Each technique must express its distinct mental model—places, body stations, kinetic story links, visual pegs, phonetic conversions—so imagery actually sticks.
3. **Active Construction Over Passive Reading:** Guided stories teach the pattern, and learners can customize or author their own absurd links, landmarks, and decks to trigger active memory encoding.
4. **Lightweight Local-First Craft:** Instant load, offline IndexedDB persistence with transparent backup/restore, purposeful GPU-composited motion, and full reduced-motion support.
