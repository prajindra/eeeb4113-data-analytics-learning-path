<div align="center">

# ⚡ Data Analytics for Engineers: an adaptive learning path

**An interactive, mastery-based online course for EEEB4113 Data Analytics for Engineers.**
Students go from zero to expert-level data analytics on real-world energy-system data, with Python running right in the browser.

**[▶ Open the live site](https://prajindra.github.io/eeeb4113-data-analytics-learning-path/)** · [Teaching philosophy](docs/TEACHING-PHILOSOPHY.md) · [Screenshots](#a-tour-of-the-site)

![7 topics](https://img.shields.io/badge/topics-7-0b4a3c) ![36 lessons](https://img.shields.io/badge/lessons-36-0b4a3c) ![3 levels](https://img.shields.io/badge/levels-Basic%20%E2%86%92%20Intermediate%20%E2%86%92%20Expert-0b4a3c) ![Python in browser](https://img.shields.io/badge/Python-runs%20in%20the%20browser-3776ab) ![No install](https://img.shields.io/badge/install-none-2e7d32)

<img src="docs/screenshots/01-adaptive-route-map.png" alt="The adaptive route map: seven topics, each with Basic, Intermediate and Expert levels, and a personalised 'next stop' card" width="900">

</div>

---

## Why I built this

Data analytics is one of the hardest courses for electrical engineering students. Many of them meet Python, statistics and machine learning **all at once, for the first time**. A typical class mixes students who have never written code with students who already know pandas. A single pace of lectures loses both groups.

I wanted a course that:

- **meets every student where they are.** A readiness check finds gaps in maths and programming, and students who already know a level can test out of it.
- **won't let anyone move on with a gap.** Each level ends in a checkpoint with an 80% pass mark. Missed questions send the student back to the exact lessons that cover them.
- **teaches analytics in the engineer's own world.** Every dataset comes from energy systems: smart meters, SCADA, rooftop PV, transformer dissolved-gas analysis, building HVAC and feeder reliability.
- **reaches overseas-university depth.** The Expert level is benchmarked against data analytics modules at NUS, NTU, SUTD and UCL.
- **frees class time for higher-order work.** Students learn the concepts online, so lectures and labs go to problem solving and projects. This is a flipped, blended design; see [the teaching philosophy](docs/TEACHING-PHILOSOPHY.md).

## At a glance

| | |
|---|---|
| **Curriculum** | 7 topics from the official course outline, 36 lessons (12 Basic, 14 Intermediate, 10 Expert) |
| **Assessment for learning** | 21 mastery checkpoints, 61 concept checks, a readiness check and 7 hands-on capstone activities |
| **Interactivity** | 26 simulators and labs, 21 matching, ordering and classifying activities, and a Parsons code puzzle |
| **Real coding** | 24 runnable Python examples and 14 auto-graded coding exercises, using NumPy, pandas, Matplotlib, SciPy and scikit-learn |
| **Visual learning** | 28 custom infographics; 75 abbreviations (SCADA, SAIDI, SAIFI, PMU…), each explained with a pictogram |
| **For first-time coders** | A plain-English explanation of every line of code, which updates as the student edits |
| **Data** | 8 synthetic energy datasets generated in the browser, including a SCADA SQLite database |
| **Access** | Works on a phone, needs no install or login, and has no running costs |

## A tour of the site

### 1. An adaptive route, not a fixed sequence
The route map shows each student's position and picks their **next stop**: a refresher, the next lesson, a review of a missed concept or a checkpoint. Students choose a *Core* route (Basic and Intermediate) or the *Full* route up to Expert.

*(See the screenshot at the top of this page.)*

### 2. Every abbreviation explained with a picture
Engineering text is full of acronyms. Every one is underlined and can be tapped to show a pictogram, the full name, a plain explanation, the formula and a worked energy example. Each lesson also lists its abbreviations at the top.

<img src="docs/screenshots/02-tap-to-explain-abbreviations.png" alt="Tapping SAIDI shows a card with a stopwatch icon, its definition, the formula and a worked example" width="850">

### 3. Infographics instead of walls of text
There are 28 hand-built SVG infographics, among them the data science life cycle, CRISP-DM, the five Vs of big data, the anatomy of a box plot, the bias–variance trade-off, k-fold cross-validation, the confusion matrix and MapReduce. Each can be enlarged.

<img src="docs/screenshots/03-infographic.png" alt="Infographic: the five Vs of big data in a power utility" width="700">

### 4. Simulators that turn formulas into experiments
Students change inputs and watch the result. Examples:
- a **SAIDI/SAIFI reliability calculator**, with a what-if slider for automatic switching (FLISR)
- a **k-nearest-neighbours** classifier for transformer health
- "guess the correlation", a resampling explorer and a sigmoid fitter
- an error game and a k-fold visualiser

| SAIDI / SAIFI calculator | k-nearest neighbours |
|---|---|
| <img src="docs/screenshots/04-lab-saidi-saifi-calculator.png" alt="Reliability index calculator" width="420"> | <img src="docs/screenshots/05-lab-k-nearest-neighbours.png" alt="KNN transformer classifier" width="420"> |

### 5. Quick activities to check understanding
Matching, ordering and classifying tasks give instant feedback, for example "Which kind of analytics is it?" for descriptive, diagnostic, predictive and prescriptive analytics.

<img src="docs/screenshots/06-activity-classify.png" alt="Classify activity" width="650">

### 6. Real Python, in the browser, with nothing to install
Every code box is real Python 3 running in the browser through [Pyodide](https://pyodide.org), with pandas, Matplotlib and scikit-learn. Students edit the code, run it and see tables and plots at once. There are no lab PCs to set up and no accounts to create.

<img src="docs/screenshots/07-python-in-the-browser.png" alt="A code box that reads PV data and draws a scatter plot and a histogram" width="750">

### 7. Code that explains itself, line by line
Most students write their first Python in this course, so every code box has an **"Explain each line"** panel. A rule-based explainer, which knows about 200 Python, pandas, NumPy, Matplotlib, scikit-learn and SQL functions, describes each line in plain English. It updates live as the student edits.

<img src="docs/screenshots/08-line-by-line-code-explainer.png" alt="Line-by-line explanation table next to the code" width="750">

### 8. A Python playground with ready-made energy datasets
There are eight synthetic datasets: a household smart meter, office building energy, rooftop PV, transformer DGA, load profiles, campus demand, weather and a SCADA SQLite database. Students can explore freely, starting from examples.

<img src="docs/screenshots/09-python-playground.png" alt="Python playground" width="850">

### 9. Mastery checkpoints that route students back
Students need 80% to pass a level. A score of 60–80% gives a targeted review of the lessons behind the missed questions; below 60% the level resets with a refresher. Retakes give more weight to what the student missed.

<img src="docs/screenshots/10-mastery-checkpoint.png" alt="Intermediate checkpoint for exploratory data analysis" width="850">

### 10. A progress report students hand in
Each student sees their route completion, levels passed, coding exercises, study time, mastery by concept and checkpoint history. The report carries their name and student ID and exports as CSV or JSON for the lecturer.

<img src="docs/screenshots/11-progress-report.png" alt="Progress report" width="750">

### 11. Glossary and flashcards
All 75 terms in one searchable place, grouped by area, with a flashcard mode for revision.

<img src="docs/screenshots/12-glossary-flashcards.png" alt="Glossary page" width="850">

### 12. Benchmarked levels, and it works on a phone

| Levels mapped to the course outline and benchmarks | Mobile |
|---|---|
| <img src="docs/screenshots/13-levels-and-benchmarks.png" alt="About the levels" width="560"> | <img src="docs/screenshots/15-mobile-view.png" alt="Mobile view" width="230"> |

## Curriculum

| Topic | Basic | Intermediate | Expert | Course outcome |
|---|---|---|---|---|
| 1. Conceptual introduction to data science | Life cycle, data types | Computational thinking, CRISP-DM, the four kinds of analytics | Bias, leakage, privacy (PDPA 2010), reproducibility | CO1 |
| 2. Introduction to Python programming | Syntax, conditions, loops | Data structures, functions, NumPy vectorisation | Exceptions, classes, testable code | CO1 |
| 3. Data acquisition and pre-processing | Data types, sampling, reading files | pandas merge/groupby, cleaning, resampling | SQL joins and windows, reshaping, time zones, imputation, leakage | CO1–CO2 |
| 4. Exploratory data analysis | Structure, choosing plots | Normality, Pearson vs Spearman, feature selection | Confidence intervals, Welch t-test, bootstrap, power, carpet plots, ACF, decomposition | CO2 |
| 5. Machine learning modelling and evaluation | Terms, overfitting, linear and logistic regression | Trees and Gini, KNN, Naive Bayes, k-means, CV, forecasting baselines | Gradient descent, Ridge/Lasso, pipelines, tuning, ensembles, permutation importance | CO2–CO3 |
| 6. Interpretation and reporting | Confusion matrix, ROC, PR, regression metrics | Communicating to decision makers | Cost-based thresholds, calibration, prediction intervals | CO3–CO4 |
| 7. Business intelligence and big data | KPIs (SAIDI, SAIFI), the Vs of big data | Architecture layers, batch vs stream, Lambda/Kappa | MapReduce, Spark, partitioning, columnar storage, sizing | CO1 |

**Benchmarked against:** NUS EE4211 *Data Science for the Internet of Things*, NTU EE4483 *Artificial Intelligence and Data Mining*, SUTD 40.016 *The Analytics Edge* and UCL BENV0091 *Energy Data Analysis*.

## The teaching design in brief

The site is the online half of a **flipped, blended course**:

| Before class (online) | In class | After class (online) |
|---|---|---|
| Basic lessons, simulators and checkpoint | Teaching aimed at the weak concepts the progress reports show; project work | Intermediate and Expert levels, coding exercises, review of missed concepts |

Each design decision rests on learning research:
- mastery learning (Bloom)
- retrieval practice and spaced review
- worked examples, with scaffolding that fades
- cognitive load theory and multimedia learning (Mayer)
- authentic, situated context

The full write-up, with a 14-week plan, alignment to Bloom's taxonomy and the course outcomes, and references, is in **[docs/TEACHING-PHILOSOPHY.md](docs/TEACHING-PHILOSOPHY.md)**.

## How it is built

- **A static site, with no server, database or build step:** plain HTML, CSS and JavaScript with no frameworks. It runs anywhere that serves files, such as GitHub Pages or a university LMS.
- **Python in the browser.** [Pyodide](https://pyodide.org) 0.29 (CPython compiled to WebAssembly) loads from the jsDelivr CDN. If a campus network blocks the CDN, it falls back to the copy in `py/`.
- **Adaptive engine.** Readiness check → refresher branch → levels → checkpoints, with rules for review and reset and test-out. All of it lives in `app.js`.
- **Privacy by design.** Progress stays in the student's own browser (localStorage). Nothing is sent anywhere until the student copies their report. All datasets are synthetic.
- **Ready for an LMS.** One `Tracker` object holds every progress event, so SCORM or xAPI reporting can be added in one place.

```
index.html            page shell, styles, navigation
app.js                adaptive engine, labs, Python runner, line explainer, progress report
content-a.js / -b.js  lessons, checks and checkpoints for topics 1–4 and 5–7
glossary.js           75 terms with SVG pictograms
figures.js            28 SVG infographics and in-lesson activities
data-py.js            builds the synthetic energy datasets in the browser (readable source: source/data.py)
py/                   offline copy of Pyodide and its packages (fallback)
docs/                 teaching philosophy and screenshots
```

## Run it yourself

**On GitHub Pages:** go to Settings → Pages → *Deploy from a branch* → `main` / `(root)`. The site appears at `https://<username>.github.io/<repo>/`.

**Locally:**
```bash
python -m http.server 8000   # then open http://localhost:8000
```
Python code needs the page to be served over http; opening `index.html` directly will not run it.

## Third-party software

The `py/` folder contains unmodified redistributions of:
- Pyodide (MPL-2.0)
- NumPy, pandas, SciPy, scikit-learn, joblib, threadpoolctl, contourpy and kiwisolver (BSD)
- Matplotlib (Matplotlib licence)
- Pillow (HPND)
- fonttools, pyparsing, six, pytz and cycler (MIT or compatible)
- packaging and python-dateutil (Apache-2.0 / BSD)
- OpenBLAS (BSD)
- the CPython standard library (PSF)

Each keeps its own licence.

## Author

**Ir. Ts. Dr. Prajindra Sankar**, senior lecturer for EEEB4113 Data Analytics for Engineers. I designed this course, its learning path and its teaching approach.

*All datasets are synthetic and generated for teaching. The site holds no student data.*
