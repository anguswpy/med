# Instructions for AI coding tools

Study site for CUHK MBChB year 1. Plain HTML, CSS and JavaScript modules. No build step, no framework.
This repository is public: never add personal details, keys or lecturers' files.

## Read first
- `DESIGN-NOTES.md`: rules for content, layout and figures. Read it before changing a lecture.
- `README.md`: what each course contains and how the PDFs, slides and 3D pictures are made.

## Run
`python3 server.py 8100`, then open `http://127.0.0.1:8100/`.

## Where things are
| To change | Look in |
|---|---|
| MEDF1012, MEDU1131, MEDF1041, UGEA1881 lessons | `<course>/data/lessons/` (format at the top of `shared/js/lesson-format.js`) |
| MEDF1010 lectures | `medf1010/data/lecture-notes.js` |
| MEDU1110 lectures, 3D body and tours | `medu1110/data/`, `medu1110/js/` |
| Interactive models | `<course>/js/models.js`, `shared/js/explorables*.js`, `shared/js/pathways.js` |
| Colors, spacing, fonts | `shared/css/tokens.css` |

## Rules
1. The key notes and lecture slides set the syllabus. Keep the slide citation on each fact. Mark anything else as background, and do not invent citations.
2. Write short, plain bullets in American spelling, one idea each.
3. Add a visual only if it teaches something the text cannot.
4. Everything must work on a phone (390 px), in light and dark, and with reduced motion.
5. Keep the existing look. Use the color tokens, not new colors.

## Before finishing
1. Run `node --check` on each changed JavaScript file.
2. Run `node scripts/build-question-index.mjs --check`.
3. Look at the changed page on a phone width and a desktop width.
4. Raise the cache version in `sw.js` and list any new file there.
5. If lecture notes changed, rebuild that course's PDFs (see `README.md`).

Pushing to `main` publishes the live site.
