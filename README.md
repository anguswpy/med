# CUHK MED Study Hub

Unified, lecture-notes-first & exam-oriented medical study platform for **CUHK MBChB** courses, combining structured study sheets, FSRS-4.5 active recall, past-paper & SAQ studios, interactive 3D anatomy/molecular models, and physiological simulators.

## Courses
- **`/medu1110/` — MEDU1110 Systemic Anatomy**: 8 units (00–07), Exam Radar & Cut Watch, 138 exam-authentic MCQs, 25 SAQs, 24 Pathway Sequencers, Practical Checklists, Z-Anatomy 3D Atlas with clipping slicer & CT slab, 8 Organ Simulators, and 3D Recall.
- **`/medf1010/` — MEDF1010 Health Sciences I**: 12 lectures (L01–L12), Exam Breakdown (L01–L05 Pre-Midterm Core vs L06–L12 High-Yield SAQ Pool), Tutorial Cases, 509 practice items (76 MCQs, 433 recall & SAQ), 16 procedural 3D molecular/cellular scenes, 4 interactive 2D labs, and 12 Chapter Mastery Studios.
- **`/medf1041/` — MEDF1041 Interprofessional Healthcare I**: 8 modules, 7 clinical labs, 146 MCQs, 38 flashcards.
- **`/medu1140/` — MEDU1140 Bioethics I**: bioethics modules and 7 cases.
- **`/medf1012/` — MEDF1012**: 12 lectures written from the 2025–26 slides with interactive models and free OpenStax pictures (credits under each picture), 63 MCQs, 10 SAQs.
- **`/medu1131/` — MEDU1131**: 8 illustrated lectures with 9 interactive models, 32 MCQs, 6 SAQs, a 19-picture spot test and 17 look-alike pairs.
- **`/ugea1881/` — UGEA1881 Everyday Chinese Medicine**: 70 past-paper MCQs and 8 mocks.
- **`/medf1042/` — MEDF1042**: course outline.

## Launch Locally
Double-click `Launch MED Hub.command` or run:
```bash
python3 server.py 8100
```
Open `http://127.0.0.1:8100/`.

## Vercel Deployment
`vercel.json` enables `trailingSlash: true` and `.wasm` MIME headers so `/medu1110/` and `/medf1010/` resolve relative imports cleanly with zero build step.

## How to Add a Future Course
1. **Register the course** in `shared/js/registry.js` under `COURSES` (set `id`, `code`, `title`, `term`, `path`, `accent`, `status: 'active'`, `examSummary`) and add any Macro ↔ Micro links in `CROSS_LINKS`.
2. **Create the course folder** (`/<course-id>/`) with `index.html`, `data/` (ES modules for `blueprint.js`, `lectures.js`, `search-index.js`, and question banks), and `js/` importing `../shared/js/shell.js`, `../shared/js/fsrs.js`, and `../shared/css/tokens.css`.
3. **Add `data/search-index.js`** exporting `SEARCH_ITEMS` so the global `⌘K` Command Palette indexes the new course automatically.

## Updating MEDU1110 or MEDF1010 Questions
After adding or removing questions, run `node scripts/build-question-index.mjs` so the overview counts stay right. Add `--check` to test without writing. The same script checks that each lecture section has one recall question in `data/recall.js`, in section order.

## Lecture pages

Lectures in every course (MEDF1042 has only an outline so far) read like an encyclopedia article. `shared/js/article.js` draws the contents list (left side on a computer, slide-in panel on a phone), `shared/css/article.css` holds the layout, and `shared/js/explorables.js` holds the interactive figures. Each course's `js/study-view.js` says which section a figure, model or diagram sits in. A section can have an `intro` sentence and `heads` (subheadings keyed by the bullet they come before). `shared/js/lecture-bridges.js` holds the sentence that links each lecture to the next.

`shared/js/reader.js` adds the opening question (`shared/js/hooks.js`), the one-section-at-a-time mode and the reading panel on the right. `shared/js/path.js` draws the lecture path on the course overview. `shared/js/mindmap.js` draws the mind maps from the plain-text data in `shared/js/mindmaps.js`. The content and design rules are in `DESIGN-NOTES.md`.

## PDFs, slides and 3D pictures

- `node scripts/build-pdfs.mjs` rebuilds the ready-made lecture PDFs in each course's `pdf/` folder. Run it after changing notes, then `python scripts/shrink-pdfs.py` (needs PyMuPDF and Pillow) to make the files small.
- `scripts/build-slides.py` turns lecture decks into the encrypted pages in `slides/`. Citations such as "S01 p.17" open them through `shared/js/slides.js`. The pages need a key because the slides belong to the lecturers. Never commit the key.
- `medu1110/js/section-3d.js` says which lecture section shows which 3D view. `node scripts/build-3d-stills.mjs` redraws the still pictures, or pass ids to redraw a few.

## Guided 3D tours

The stops and sentences are in `medu1110/data/tours.js`, the player is `medu1110/js/tour.js`. Open `medu1110/#anatomy/tour`. After editing a stop, play it once: every named part must be visible from its camera.

## 3D body credits
The body model is [Z-Anatomy](https://github.com/LluisV/Z-Anatomy) (Gauthier Kervyn, Lluís Vinent Juanico), based on BodyParts3D, licensed [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). `medu1110/assets/models/joints.glb` (ligaments, discs, capsules) and `lymph.glb` (spleen, thymus, tonsils, lymph nodes) were made from it by selecting, simplifying and compressing parts, and are shared under the same license.
