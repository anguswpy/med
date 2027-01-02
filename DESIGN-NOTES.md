# Design notes

Short rules for anyone editing the lecture pages, so choices do not need to be worked out again.

## Content
- Lecture slides come first. Anything else is marked as general knowledge.
- One idea per bullet. The first highlighted words in a bullet are its key words, and they also fill the right panel.
- Key words are bold and coloured, so they still stand out in black and white print.
- Section intros are one or two quiet sentences that link to the previous section. No highlights in them.
- Each section ends with one recall question (`data/recall.js`). Each lecture opens with one guess (`shared/js/hooks.js`) that a named section answers.
- Keep a figure only if using it teaches something the text cannot. Otherwise use a slide picture or nothing.

## Layout
- Contents on the left edge, text in the middle, reading panel on the right from 1280 px. Below 1080 px the contents are a drawer.
- Plain article look: headings, rules and text. Avoid boxes around text.
- Each lecture ends its notes with one mind map (`shared/js/mindmaps.js`, drawn by `shared/js/mindmap.js`): about 6 branches, 2–6 points each, written only from the notes. Each point carries its section number.
- Colours and spacing come from `shared/css/tokens.css`. Green means recalled, ochre means revisit.

## Motivation
- The path on the course overview suggests the next lecture and locks nothing.
- Rewards stay small: a brief XP note, no sounds, no pop-ups, no lost lives.
- All motion stops under reduced motion.

## Technical
- No build step. In one-section mode other sections are hidden on screen only, so print and PDF always hold the whole lecture.
- To jump to a section use `goTo` in `shared/js/article.js`; it reveals the section first.
- After any change, raise the cache version in `sw.js` and list new files there.
- The strip above a lecture shows one block per section. It fills while reading and turns green or ochre after the section question is answered.
- 3D views start as a still picture and load the model only when opened, so lectures stay fast on a phone.

## Lesson files (MEDF1012, MEDU1131)
- Lessons are plain text in `<course>/data/lessons/`, read by `shared/js/lesson-format.js` (format listed at the top of that file) and shown by `shared/js/lesson-view.js`.
- Interactive models live in `<course>/js/models.js` and share the drawing helpers in `shared/js/model-kit.js`.
- After adding a picture run `scripts/build-figure-sizes.py`. Free pictures need a credit and a link to their source page.
- Anything that is not on the slides is marked as background.

## Lesson figures added in v26
- `~scene id`: guided 3D stage for things with no body model (membrane, synapse, skin, sarcomere, osteon). Engine `shared/js/scene3d.js`, content `<course>/js/scenes.js`, still pictures `<course>/assets/3d/`.
- `~model find_*` (MEDU1131): one or more real slides on the microscope (`js/find-slide.js`, viewer `js/microscope.js`). Sets, parts and outlines are in `data/find-slides.js`.
- Histology Lab: Microscope (34 slides), Spot test (`data/stations.js`), Look-alikes and Stains (`data/lookalikes.js`). Spot test rules follow the course exam: one arrow, one short typed answer, no abbreviations, "be specific".
- A new slide needs `assets/slides/<id>.webp` (1280 px), `hi/<id>.webp` (up to 2600 px) and `t/<id>.webp` (208 x 130), plus author and license. Check every outline by eye.
- `play: ['sliderId', seconds, 'label']` on a model adds a Play/Pause button that moves that slider.
- `beat` and `tags` on a body view open the cut heart and loop one phase (`medu1110/js/heart-steps.js`).
- Model colors: use `--bg-sheet` as the ground. Keep a figure only if it teaches something the text cannot.

## Lecture extras added in v27
- "From IB / DSE Bio": text in `shared/js/bio-bridge.js` (one line per idea: school, what is new, note section number). Update the number if sections are reordered.
- "Slides" button: `shared/js/slides.js`. It appears when `slides/index.js` has a deck for the lecture. Build decks with `scripts/build-slides.py <course>`.
- The key notes and lecture slides set the syllabus. Leave out material found only in older notes.
- Bullets: capital first letter, no closing full stop. `tidy()` in `shared/js/split-note.js` applies this when drawing.

## Route and loop drawings added in v28
- `shared/js/pathways.js` holds step-through drawings shared by courses: `bicarb`, `baro`, `cori`, `b12`, `hairs`. Place with `~model id` in a lesson file, or in the `EXPLORE` map of `medf1010/js/study-view.js`.
- Use one only for a loop, a route or a comparison of shapes. Plain lists and definitions stay as text.

## Simulators, word parts and wide screens added in v29
- Simulators: `medu1110/js/sims.js` (`SIMS`). Each one is a cause and effect question: change one thing (cut a nerve, block a duct, make a valve leak) and see what is lost. Do not add one that only plays an animation. Open with `#anatomy/sim:heart`.
- 3D labels stand in two columns beside the model with leader lines (`renderPinsOverlay` in `medu1110/js/tools-host.js`). Never place a name over the part it names.
- Word parts: `shared/js/roots.js`. Each lecture section shows up to three parts used in it, once per lecture. Check the matches after adding one: a loose pattern teaches something wrong (coronal is not heart). Latin and Greek twins share a row.
- "Today" on the overview (`shared/js/path.js`) lists at most three jobs in order: recall due, mistakes, next section. It hides when there is only one.
- From 1180 px, Practice uses three columns: filters, question, session. From 1280 px, "Today" moves to the left of the lecture path.

## Routes, ligaments and edge panels added in v31
- Routes: content in `medu1110/data/routes.js` (one line per step, format explained at the top), player in `medu1110/js/journeys.js`. Open with `#anatomy/route:ID`. Each wrong choice needs a reason and a real part to light up. Check that every part name exists in `data/anatomy-catalog.json`. `leaveAt` stops a signal from running on down the cord.
- Ligaments and lymph organs: `joints.glb` and `lymph.glb`, built from the Z-Anatomy FBX files with `scripts/z-anatomy/`. They line up with the skeleton without any shift.
- From 1180 px the Practice side panels sit flat at the screen edges, without a box. The question stays at most 760 px wide.
