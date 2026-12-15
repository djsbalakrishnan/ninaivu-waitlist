# Ninaivu · Arivu Illam

**Arivu Illam** (அறிவு இல்லம், "a home for knowledge"; *AI, but ours*) is part of Ninaivu. It is a weekly page for the Scaler AI-for-beginners class: this week's AI news, each story linked to the class concept behind it, plus spaced-repetition revision cards.

Plain static site: no build step, no backend, no login. Progress is saved in each student's browser (localStorage).

## Layout

```
frontend/
  index.html     # the page; screens are switched by the URL hash
  css/style.css  # brand tokens, light and dark themes
  js/data.js     # weekly issues (edit this each week)
  js/app.js      # rendering, routing and the review logic
  vercel.json    # tells Vercel to serve the folder as-is
```

Screens: `#/` latest issue, `#/issues` all issues by week, `#/issue/<id>` one past issue, `#/revise` counters and review.

## Publishing a new week

1. Open `frontend/js/data.js`.
2. Copy the newest issue object, put the copy at the top of `window.ARIVU_ISSUES`, and give it a new `id` (for example `2026-w51`) and `number`.
3. Update `week`, `classes`, `intro`, the `news` items and the `cards`. Keep card `id`s unique within an issue. Give each card a short `label` (2 to 4 words): it names the idea on the mind map and on the "Revise" chips, so no two cards in a topic should share one.
4. Commit and push. Vercel deploys on push.

## Hosting

Vercel project with **Root Directory** set to `frontend`. `frontend/vercel.json` turns off the framework preset and build, so Vercel serves the files directly.

## Run locally

```
cd frontend && python3 -m http.server 8000
```
