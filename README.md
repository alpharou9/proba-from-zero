# Proba from zero — Probability I revision kit (ESPRIT 4DAS / DS / INFINI)

[![License: CC BY-NC 4.0](https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg)](LICENSE)

*Vibecoded by **Alpharou9** with the help of Claude.*

A complete, beginner-friendly kit to prepare the **Probability I** final exam: a summary of the whole course, 41 exercises with step-by-step solutions, a mock exam, and **the 5 real past finals (2018–2021) translated into English with full solutions**.

Everything is in English and written for someone starting from zero: every solution shows the tool to use, every step, the answer, and the classic trap.

## How to use

**How long?** About **45 hours** from zero to exam-ready: 4 h prerequisites, 5 h summary, 20 h for the 41 exercises, 15 h for the mock and the 5 finals. That's about 3 weeks at 2 hours a day (about 30 hours if you already have the basics).

**Online (easiest):** open **https://alpharou9.github.io/proba-from-zero/**. Nothing to install, and it works on a phone.

**Offline:**
1. On this page, click the green **Code** button, then **Download ZIP**.
2. Unzip it (right-click → **Extract All**). Don't open the files from inside the ZIP.
3. Open the `interactive` folder and double-click **`index.html`**. It opens in your browser and works without internet.

**To print:** the PDFs are in the [`pdf/`](pdf) folder (also in the **PDFs** tab of the site).

On the site: try each exercise on paper, then reveal the solution one step at a time and rate yourself (**Got it / Shaky / Missed**). The **Exams** tab has the mock and the 5 real finals with a 1 h 30 timer. Your ratings and scores stay in your browser, on that device only.

## Screenshots

**Guide** (the first page): how to use the kit, and keyboard shortcuts.

![Guide page](screenshots/guide.png)

**Exercises**: reveal the solution one step at a time, then rate yourself.

![Exercises page](screenshots/exercises.png)

**Exams**: the mock and the 5 real finals.

![Exams list](screenshots/exams.png)

**An exam**: 1 h 30 timer, your score, and the correction exercise by exercise.

![An exam with its timer](screenshots/exam.png)

**PDFs**: everything to print.

![PDFs page](screenshots/pdfs.png)


---

## What's inside

| # | PDF | Pages | Use it for |
|---|---|---:|---|
| 1 | [Prerequisites from zero](pdf/1-prerequisites-from-zero.pdf) | 5 | Sets, counting, series, derivatives, integrals, double integrals, complex numbers, matrices. Start here if your basics are shaky. |
| 2 | [Summary — color](pdf/2-summary-color.pdf) · [black & white](pdf/2-summary-bw.pdf) | 10 | Every definition, theorem and formula of Chapters 1–5, each with a **"use when"** cue. Ends with a one-page **decision card** ("the question says… → do this") and the list of errors found in the official material. |
| 3 | [Exercises](pdf/3-exercises.pdf) | 26 | 41 exercises from warm-up (★) to exam level (★★★), solutions at the end. |
| 4 | [Exam patterns](pdf/4-exam-patterns.pdf) | 6 | What the real finals and the DS ask, ranked by how often, with a recipe for each pattern. |
| 5 | [Mock exam](pdf/5-mock-exam.pdf) · [solutions](pdf/5-mock-exam-solutions.pdf) | 2 + 8 | A 1 h 30 practice final with marking. |
| 6 | [Real finals 2018–2021](pdf/6-real-finals.pdf) · [solutions](pdf/6-real-finals-solutions.pdf) | 6 + 17 | The 5 real ESPRIT finals (Jan 2021, Mar 2019, Jan 2018 ×2, Jun 2018), translated, one per page, with step-by-step solutions checked numerically. |

**Printing:** A4, one-sided. The summary is worth printing in color; the rest prints fine in black and white. Print the solution files separately so you don't see them while practising.

## How to study with it (about 35–40 h from scratch)

| Step | What | Hours |
|---|---|---:|
| 1 | Prerequisites sheet: read it and redo every small example | 5–6 |
| 2 | Chapter 1 (events → usual laws, densities): summary §1 + exercises 1–14 | 6 |
| 3 | Chapter 2 (generating & characteristic functions): summary §2 + exercises 15–21 | 6–7 |
| 4 | Exam patterns + redo the 4 DS papers from Blackboard without the correction | 4 |
| 5 | Chapter 3 (random pairs, change of variables) — **the biggest exercise of every final**: exercises 22–25, 41 | 5 |
| 6 | Chapter 4 (Gaussian vectors): exercises 26–29 | 2–3 |
| 7 | Chapter 5 (convergence, LLN, CLT) — **in 4 of the 5 finals**: exercises 30–38 | 4 |
| 8 | Mock exam, timed | 2–3 |
| 9 | The 5 real finals, timed (1 h 30, no notes, no calculator): Jan 2021 first | 5–6 |

Learn **one chapter at a time**: read its section of the summary, then do its exercises. Don't read the whole summary first.

## What the real finals look like

1 h 30, no documents, no calculator, 20 points, 3–4 exercises. Almost always:

- a **random pair** (often a density on the triangle $0<x<y$ with an exponential) and a **change of variables** — the biggest exercise (up to 7 pts);
- a **Gaussian vector** or a **discrete law with a generating function**;
- a short **Chapter 5** exercise (Chebyshev or the CLT, about 3 pts).

Details and frequencies: [exam patterns](pdf/4-exam-patterns.pdf).

## Errors in the official material

Several official corrections contain mistakes (for example a wrong density in the January 2021 correction, and "$S_n\to\mathcal N(1,\frac1{\sqrt n})$" in two corrections, which is wrong because a limit cannot depend on $n$). They are all listed at the end of the summary, and the solutions here point them out as "traps".

## Repository layout

```
├── README.md
├── LICENSE                 → CC BY-NC 4.0
├── index.html              → redirects to interactive/ (for GitHub Pages)
├── pdf/                    → the printable PDFs
├── screenshots/            → images used in this README
├── interactive/            → the interactive page (index.html, app.js, style.css, data.js, KaTeX)
├── content/                → Markdown sources of every PDF (edit these)
└── tools/                  → build scripts (Node.js + headless Chrome)
```

### Rebuilding after an edit

Requires Node.js 18+ and Chrome (or Edge).

```bash
cd tools && npm install && cd ..
node tools/build-all.js            # PDFs + interactive page
node tools/build-all.js pdf        # PDFs only
node tools/build-all.js interactive
```

If Chrome is not found, set `CHROME=/path/to/chrome`.

### Putting the interactive page online

On GitHub: **Settings → Pages → Deploy from a branch → `main` / root**. The page is then at `https://<user>.github.io/<repo>/`.

## Credits, license and disclaimer

- **Found a mistake?** Email [nakkach.farouk@esprit.tn](mailto:nakkach.farouk@esprit.tn?subject=Proba%20from%20zero%3A%20mistake%20report) with the exercise or exam number and what looks wrong.
- **Made by** Alpharou9, vibecoded with the help of Claude (Anthropic).
- **License:** [CC BY-NC 4.0](LICENSE). You may share and adapt this kit for non-commercial use, as long as you credit it and say what you changed.
- **Not covered by the license:** the past exam statements, which belong to their authors and are shared here, translated, for revision only; and KaTeX (MIT License, in `interactive/assets/katex/`).
- Not an official ESPRIT document. The summaries, exercises and solutions were written for this kit; if you find a mistake, open an issue or a pull request.
