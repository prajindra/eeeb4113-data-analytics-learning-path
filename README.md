# EEEB4113 Data Analytics for Engineers: interactive learning path

A self-contained, static website for an adaptive learning path. It has 7 topics, each at Basic, Intermediate and Expert level, with checkpoints, energy-engineering examples, infographics and a tap-to-explain glossary. Python runs in the browser through Pyodide, with a line-by-line explanation of every line of code. The site has no server, no build step and no student database.

## Put it on GitHub Pages (about 10 minutes)

1. Sign in to GitHub and create a new repository, for example `eeeb4113-learning-path`. Make it **Public**: GitHub Pages is free for public repos. Private repos need a paid plan.
2. In the new repo, click **Add file → Upload files**.
3. Drag in **everything inside this folder**, including the `py` and `source` folders and the hidden `.nojekyll` file.
   - Every file is under GitHub's 25 MB limit for browser uploads, and there are fewer than 100 files.
   - If your file manager hides `.nojekyll`, create it on GitHub instead: **Add file → Create new file**, name it `.nojekyll`, and leave it empty.
4. Click **Commit changes**.
5. Go to **Settings → Pages**. Under *Build and deployment*, set *Source* to **Deploy from a branch**, the branch to **main**, and the folder to **/ (root)**. Click **Save**.
6. Wait 1–2 minutes and refresh the page. The site's address appears at the top, in the form:
   `https://<your-github-username>.github.io/<repo-name>/`

Share that link with your students, or link it from your LMS (e.g. Moodle).

### Using git instead of the web upload

```bash
git clone https://github.com/<you>/<repo-name>.git
cp -r eeeb4113-learning-path/. <repo-name>/
cd <repo-name>
git add -A
git commit -m "Add EEEB4113 learning path"
git push
```

## What is in the folder

| File / folder | What it does |
|---|---|
| `index.html` | The page shell: layout, styles, navigation |
| `app.js` | The engine: adaptive routing, checkpoints, labs, Python runner, line explainer, progress report |
| `content-a.js`, `content-b.js` | Lesson content: topics 1–4 and topics 5–7 |
| `glossary.js` | 75 abbreviations and terms (SCADA, SAIDI, SAIFI, PMU…), each with a pictogram |
| `figures.js` | 28 infographics (inline SVG) and the extra activities placed into lessons |
| `data-py.js` | Builds the synthetic energy datasets inside the browser |
| `py/` | A local copy of Pyodide 0.29.3 and its packages (numpy, pandas, matplotlib, scipy, scikit-learn). It is used only if the jsDelivr CDN can't be reached, e.g. on a campus network that blocks it. The `.b64.txt` files are packages encoded as text; `app.js` decodes them. |
| `source/data.py` | The readable Python source of the datasets in `data-py.js` |
| `.nojekyll` | Tells GitHub Pages to serve the files exactly as they are |

## How progress is stored

Progress (levels passed, scores, glossary use, name and student ID) is kept **only in the student's own browser** (localStorage). Nothing is sent to a server. Students get their report from the **Progress** page, which needs a name and student ID, and send it to you as CSV or JSON, for example through a Moodle assignment.

A student who clears browser data or changes device starts again. Reports already submitted are not affected.

## Editing the content

- Lesson text and quizzes: `content-a.js` / `content-b.js`.
- Glossary terms: `glossary.js`.
- Commit the change, and GitHub Pages republishes the site within a minute or two.
- Students may need to refresh (Ctrl+F5) to see the update.

## Test it on your own computer

Python must be served over http; opening `index.html` by double-click won't run code. From this folder run:

```bash
python -m http.server 8000
```

Then open http://localhost:8000.

## Third-party software

The `py/` folder redistributes, unmodified:

- Pyodide (MPL-2.0)
- NumPy, pandas, SciPy, scikit-learn, joblib, threadpoolctl, contourpy, kiwisolver (BSD)
- Matplotlib (PSF-based Matplotlib licence)
- Pillow (HPND / MIT-CMU)
- fonttools, pyparsing, six, pytz, cycler (MIT, or compatible)
- packaging (Apache-2.0 / BSD)
- python-dateutil (Apache-2.0 / BSD)
- OpenBLAS (BSD)
- the CPython standard library (PSF)

Each project's licence applies to its own files. Source code for all of them is at https://github.com/pyodide/pyodide and each project's own repository.

All datasets in the site are synthetic, generated for teaching. The site contains no student data.
