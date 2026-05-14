# Early Retirement Readiness Assessment

A 2-minute, 5-question web assessment that scores a user's readiness for early retirement across five dimensions and returns personalized feedback. No build step, no install — open `index.html` in any modern browser.

## How to run it

Double-click `index.html` (or right-click → Open with → your preferred browser). The app runs entirely in the browser; nothing is sent over the network.

## How it works

- **5 questions, one per dimension** — Physical Health, Financial Readiness, Emotional Readiness, Mindset & Purpose, Lifestyle Adaptability.
- **Scoring** — each answer is worth 0, 25, 50, 75, or 100 points for its dimension. The overall score is the average of the five.
- **Bands** — 0–39 *Not Ready*, 40–59 *Building*, 60–79 *Approaching*, 80–100 *Ready*.
- **Personalization** — the results screen shows an overall verdict for the band, plus a tailored paragraph per dimension (drawn from a 20-paragraph lookup in `app.js`), plus your highest-scoring dimension and lowest-scoring dimension called out by name.

## File layout

| File | What it does |
|---|---|
| `index.html` | Markup for the three screens (start / quiz / results) and the social footer. |
| `styles.css` | All styling — calm earth-tone palette, responsive down to ~375px. |
| `app.js` | Question data, scoring logic, screen navigation, results rendering. |
| `README.md` | This file. |

## Customizing

### Swap the social links

Open `index.html` and find the `<footer class="social-footer">` block near the bottom. It currently links to the four Tyke & Tina Adventures channels — Substack, YouTube, Instagram, and Facebook. To change a destination, just update the `href` on the relevant `<a>` tag:

```html
<a href="https://www.youtube.com/@TykeandTinaAdventures" class="social-link" ...>
```

To remove a platform, delete its entire `<a>` element. To add another (TikTok, Threads, etc.), copy one of the existing `<a>` blocks and swap the `<svg>` for the new platform's icon.

### Reword the questions or answers

Edit the `QUESTIONS` array at the top of `app.js`. Keep five entries (one per dimension) and five options per question for the scoring math to work without further changes.

### Reword the personalized feedback

Edit the `FEEDBACK` object in `app.js`. Each dimension key (`physical`, `financial`, `emotional`, `purpose`, `lifestyle`) maps to a 4-entry array — one paragraph per band, in order: Not Ready, Building, Approaching, Ready.

### Reword the overall verdicts

Edit the `BANDS` array in `app.js`. Each entry has a `name` (shown as a pill) and a `verdict` (the paragraph under the score circle).

## Verification checklist

1. Landing screen renders on open.
2. Begin → answer 5 questions → progress bar advances 1/5 → 5/5.
3. Back button works on questions 2–5; Next is disabled until you pick an answer.
4. Results screen shows: overall score, band, per-dimension cards with bars, strength callout, opportunity callout.
5. Retake clears all answers and returns to start.
6. Layout still works at ~375px wide (mobile).
