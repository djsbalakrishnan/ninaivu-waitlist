# Ninaivu · Arivu Illam v2: PRD (draft)

Status: v2 scope approved 15 Dec 2026: mind map only. Login and class view move to v3. No code on this branch until it is approved. The editable copy lives in Claude Docs; this file is the record in the repo.

## Problem
1. Concepts feel isolated: students can't see how the 24 classes connect.
2. Progress is stuck on one device and is lost when browser data is cleared.
3. Dhiraj can't see which concepts the class is still learning.

## Success criteria (by mid-Feb 2027)
- Mind map covers every class taught so far, each concept opens its cards and news, loads in under 2 s on a mid-range phone.
- At least 20 of 26 students sign in within 2 weeks of launch; progress matches across devices.
- Before each Wednesday class, Dhiraj sees the 3 concepts with the most students still learning them.
- Upkeep stays within 2 to 3 hours a week; the map grows from js/data.js.

## Scope
1. Mind map (first): AI for beginners → Class 1…24 → concepts. Tap a concept: definition, Revise these cards, In the news. Nodes coloured by your status. Works without login.
2. Login: email link or Google; progress syncs; guest mode stays and merges on first sign-in; class allowlist only.
3. Class view (Dhiraj only): per-concept counts, weekly active students, class totals by default.

Out of scope: leaderboards, comments, AI-generated cards, native app, payments, open sign-up.

## Build vs buy
- Mind map: built in plain JS/SVG with no outside library (chosen 15 Dec: no CDN dependency, testable, fits the site) · Markmap (first recommendation) · Cytoscape.js / D3 (more work) · Miro / Whimsical embed (rejected).
- Login + storage: Supabase (recommended) · Firebase · Clerk + Neon · Django on Render (not recommended).

## Constraints
Free tiers only; 2 to 3 h/week; phone-first; store only email + card progress, delete accounts at course end unless students opt in; Scaler copyright check still open.

## Execution plan
1. Phase 1 Mind map (~1 week) · 2. Phase 2 Login with Supabase (~2 weeks) · 3. Phase 3 Class view (~1 week). Each phase: branch → Vercel preview → sign-off → merge.

## Decision log
- 15 Dec 2026: v2 = mind map; v3 = login + class view.
- v1's "no login" decision is reversed by this PRD: login is optional, guest mode stays, v1 progress carries over.

## Open questions
1. Why login now: cross-device progress, seeing the class, or both?
2. Sign-in only for the 26 students, or anyone?
3. Email link, Google, or both?
4. Map all 24 classes up front, or grow weekly?
5. Class view: totals only, or per-student names?
6. Scaler copyright: any answer yet?
7. Turn on Vercel Web Analytics to measure usage?
