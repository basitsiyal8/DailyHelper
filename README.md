# Daily Helper

A small, offline web app that solves everyday problems. No account, no build step, no
internet connection required — everything is calculated in your browser and saved on your
device.

## Quick start

**Windows:** double-click `start.bat`. It starts a tiny local server and opens the app at
<http://localhost:8080>.

**Any OS with Node.js:**

```bash
node serve.js
# then open http://localhost:8080
```

**No Node.js:** open `index.html` directly in a browser. It works, but some browsers
(including Chromium builds with a temporary profile) refuse to keep `localStorage` for
`file://` pages, so your data may not survive a reload. The local server avoids that.

## What's inside

### Money & bills
- **Bills this month** — recurring bills with an amount and a due day. Each bill shows how
  many days are left, flags overdue ones, and totals what is still to pay. A "Paid" mark
  resets automatically when a new month begins; due days past the end of a short month
  (e.g. the 31st in February) are clamped to the last real day.
- **Split the bill** — divides a total plus tip between any number of people and
  distributes the leftover cents exactly (no money lost to rounding).

### Home & chores
- **Chore rotation** — add chores and people; the app assigns chores round-robin and rotates
  the whole list every Monday, with a preview of next week. Over a full cycle everybody does
  every chore once.
- **Shopping list** — check items off, see how many are left, and clear the checked ones.
- **What's for dinner?** — save your go-to meals and let the app pick one, never repeating
  the previous pick back-to-back.

### Decisions & planning
- **What should I do first?** — score each task's urgency and importance from 1–5. Tasks are
  sorted into four buckets (Do now / Schedule / Batch it / Drop or delegate) and the app
  names the single most important next task.
- **Decision maker** — compare options against weighted criteria. Each option gets a 1–5
  score per criterion, and the ranked list shows a weighted score and match percentage.
  Ties are called out.
- **Is it worth buying?** — turns a price into a cost per use and compares it with what one
  use is worth to you, including how many uses you would need to break even.

## Where the data lives

All state is kept in one `localStorage` key (`daily-helper:v1`) in your browser. Nothing is
sent anywhere. "Delete all saved data" in the footer wipes it. Use the currency picker in
the header to change how amounts are formatted (USD, EUR, GBP, INR, BDT, PKR, NGN).

## Tests

The calculation layer (`js/logic.js`) is plain JavaScript with no DOM dependency, so it runs
under Node:

```bash
node tests/logic.test.js
```

20 tests cover bill due dates/overdue/paid resets, cent-exact splitting, chore rotation,
task prioritisation, weighted decisions and the cost-per-use calculator.

## Project layout

```
daily-helper/
├─ index.html          markup for the three sections and eight tools
├─ styles.css          light/dark theme, responsive card layout
├─ js/
│  ├─ logic.js         pure functions (bills, splitting, rotation, scoring) + UMD export
│  └─ app.js           DOM wiring, rendering, localStorage persistence
├─ tests/logic.test.js Node test runner (no dependencies)
├─ serve.js            zero-dependency static server
└─ start.bat           Windows launcher
```

## Ideas for later

- Recurring income and a simple monthly budget view
- Reminders/notifications (needs a service worker and permission)
- Export/import of saved data as JSON
- Multiple shopping lists or meal plans per weekday
- Optional sync between devices
