/* EEEB4113 learning path content, topics 1-4. Levels: b = Basic, i = Intermediate, e = Expert. */
window.T = window.T || [];
T.push(
{id:'t1',n:1,title:'Conceptual introduction to data science',co:'CO1',pre:['f4'],
 goal:'Explain what data science is, frame an engineering problem as a data problem, and reason about bias, privacy and reproducibility.',
 nb:['Topic 1 - Conceptual Introduction to Data Science-v2.ipynb'],
 lessons:[
  {id:'l1a',lv:'b',title:'What is data science?',c:'t1-def',blocks:[
   {t:'html',v:`<p><b>Data science</b> turns raw data into decisions. It sits where three areas overlap: <b>mathematics and statistics</b> (to reason about uncertainty), <b>computing</b> (to store, process and model data at scale) and <b>domain expertise</b> (to ask the right question and judge whether the answer makes physical sense).</p>
    <p>For engineers the domain part matters most. A model that predicts negative solar output at night or a 300% efficiency is wrong, and only someone who understands the system will notice.</p>`},
   {t:'ex',title:'An energy example',v:['A utility wants to avoid buying expensive peak power tomorrow afternoon.','Statistics: how uncertain is tomorrow’s demand?','Computing: combine millions of smart-meter readings with weather forecasts.','Domain: air-conditioning load in Malaysia rises with temperature and humidity; public holidays look like Sundays.','Decision: schedule a battery to discharge from 2 pm to 5 pm.']},
   {t:'html',v:`<p><b>What a data scientist needs:</b> programming (Python), statistics, data wrangling, visualisation, machine learning, communication and storytelling, and curiosity about the domain. The course assesses all of these, with communication explicitly in CO4.</p>`},
   {t:'q',v:{q:'An analyst’s model says a 5 kW rooftop PV system produced 9 kW at noon. Which part of data science should catch this?',o:['Computing','Domain expertise','Data storage'],a:1,why:'Knowing the inverter rating limits output is domain knowledge. The code ran fine; the physics did not.'}},
   {t:'q',v:{q:'Which description fits data science best?',o:['Writing reports about past sales','Extracting knowledge and decisions from data using statistics, computing and domain knowledge','Building databases only'],a:1,why:'Data science is integrative. Reporting and databases are parts of it, not the whole.'}}]},
  {id:'l1b',lv:'b',title:'The data science life cycle',c:'t1-cycle',blocks:[
   {t:'html',v:`<p>The course notebooks use a five-stage pipeline. Real projects loop back: what you see in EDA often sends you back to collect or clean more data.</p>
    <ol><li><b>Data acquisition</b>: collect data from sensors, files, databases or the web.</li><li><b>Data preparation</b>: clean, fix missing values and outliers, reshape.</li><li><b>Exploratory data analysis (EDA)</b>: summarise and plot to understand structure.</li><li><b>Modelling and evaluation</b>: train machine learning models and measure how well they work.</li><li><b>Interpretation and reporting</b>: turn results into a decision that others understand.</li></ol>`},
   {t:'order',title:'Put the steps for a campus PV forecasting project in order',txt:true,items:['Download inverter logs and weather station data for 2 years','Remove night-time readings logged as negative and fill sensor gaps','Plot output against irradiance and look at seasonal patterns','Train a regression model and test it on the last 3 months','Present the forecast accuracy and battery schedule to the facilities manager']},
   {t:'html',v:`<p><b>Types of data</b> you will meet:</p><ul><li><b>Structured</b>: rows and columns with a fixed schema, such as a SCADA table of timestamps and MW.</li><li><b>Unstructured</b>: no fixed schema, such as thermal drone images of solar panels or maintenance notes typed by technicians.</li><li><b>Semi-structured</b>: tagged but flexible, such as JSON messages from IoT meters or XML.</li></ul>`},
   {t:'classify',title:'Classify each data source',cats:['Structured','Semi-structured','Unstructured'],items:[['CSV of 15-minute substation feeder loads',0],['Infrared images of a transformer',2],['JSON payload from a smart plug: {"id":7,"kW":0.31}',1],['Free-text fault reports from field engineers',2],['Billing database table: account, month, kWh, amount',0],['XML file of a weather API response',1]]},
   {t:'q',v:{q:'You find many missing readings while plotting. Which stage do you return to?',o:['Interpretation','Data preparation','Modelling'],a:1,why:'Gaps are fixed in preparation. The life cycle is iterative.'}}]},
  {id:'l1c',lv:'i',title:'Computational thinking',c:'t1-ct',blocks:[
   {t:'html',v:`<p>Computational thinking is a way to solve problems systematically, before touching code. Four parts:</p>
    <ul><li><b>Decomposition</b>: break the problem into smaller ones.</li><li><b>Pattern recognition</b>: spot similarities and trends.</li><li><b>Abstraction</b>: keep what matters, ignore detail that does not.</li><li><b>Algorithm design</b>: write precise steps that solve it.</li></ul>`},
   {t:'ex',title:'Why does a building’s bill jump every March?',v:['Decomposition: split the bill into HVAC, lighting, plug loads; split the year into months.','Pattern recognition: HVAC kWh rises with outdoor temperature; March to May are the hottest months in Peninsular Malaysia.','Abstraction: model HVAC energy as a function of temperature only; ignore paint colour and furniture.','Algorithm: for each month, compute mean temperature and HVAC kWh; fit a line; compare March to the prediction.']},
   {t:'classify',title:'Which computational thinking step is this?',cats:['Decomposition','Pattern recognition','Abstraction','Algorithm design'],items:[['Representing a wind turbine as a power curve (wind speed → kW), ignoring blade colour',2],['Splitting “reduce campus energy” into lighting, HVAC and labs',0],['Noticing every Friday afternoon has a dip in load',1],['Writing: for each hour, if load > limit, log an alarm',3]]},
   {t:'q',v:{q:'Ignoring the brand of each meter and treating all readings as kWh per 15 minutes is an example of…',o:['Decomposition','Abstraction','Pattern recognition'],a:1,why:'Abstraction removes details that do not affect the analysis.'}}]},
  {id:'l1d',lv:'i',title:'Framing problems: CRISP-DM and the four kinds of analytics',c:'t1-frame',blocks:[
   {t:'html',v:`<p>Industry uses <b>CRISP-DM</b> (Cross-Industry Standard Process for Data Mining), which adds two steps engineers often skip: <b>business understanding</b> at the start and <b>deployment</b> at the end. Its six phases are business understanding, data understanding, data preparation, modelling, evaluation and deployment, with arrows back to earlier phases.</p>
    <p>Frame every project as <b>decision → metric → data</b>. “Use machine learning on our meters” is not a problem. “Cut the maximum-demand charge by shaving the monthly peak, measured in kW avoided, using 15-minute meter data and weather forecasts” is.</p>
    <table class="stack"><thead><tr><th>Analytics</th><th>Question</th><th>Energy example</th></tr></thead><tbody>
    <tr><td>Descriptive</td><td>What happened?</td><td>Monthly kWh by building</td></tr><tr><td>Diagnostic</td><td>Why?</td><td>March spike explained by temperature and exam-hall use</td></tr>
    <tr><td>Predictive</td><td>What will happen?</td><td>Tomorrow’s peak demand</td></tr><tr><td>Prescriptive</td><td>What should we do?</td><td>Pre-cool from 12 pm to 1 pm, then let temperature drift</td></tr></tbody></table>
    <p><b>Always define a baseline first</b>: the simplest thing that could work (yesterday’s value, a linear fit). A model is only useful if it beats the baseline by enough to matter.</p>`},
   {t:'order',title:'Order the CRISP-DM phases',txt:true,items:['Business understanding','Data understanding','Data preparation','Modelling','Evaluation','Deployment']},
   {t:'q',v:{q:'Which is the best-framed project?',o:['Apply deep learning to our SCADA data','Reduce transformer failures','Flag transformers likely to fail within 6 months, so inspections catch at least 80% of failures while visiting under 20% of the fleet'],a:2,why:'It names the decision (who to inspect), the metric (recall at a budget) and implies the data.'}},
   {t:'q',v:{q:'In CRISP-DM, where does checking that a model meets the business goal belong?',o:['Data understanding','Evaluation','Deployment'],a:1,why:'Evaluation checks the model against the business objective, not just a statistical score.'}}]},
  {id:'l1e',lv:'e',title:'Bias, privacy and reproducibility',c:'t1-ethics',blocks:[
   {t:'html',v:`<p>Expert practitioners worry less about algorithms and more about whether the data can be trusted and used responsibly.</p>
    <p><b>Sources of bias in engineering data</b></p><ul>
    <li><b>Selection bias</b>: a smart-meter pilot installed only in newer housing estates will not represent older homes.</li>
    <li><b>Survivorship bias</b>: failure studies built only from transformers still in service miss the ones already replaced.</li>
    <li><b>Measurement bias</b>: a saturated current transformer clips high currents; a sensor in direct sun reads hot.</li>
    <li><b>Label bias</b>: “fault” recorded only when a crew attended, so remote sites look healthier than they are.</li>
    <li><b>Leakage</b>: a feature that would not be known at prediction time, such as “repair cost”, used to predict failure.</li></ul>
    <p><b>Privacy.</b> 15-minute household load reveals when people wake, sleep and travel. In Malaysia the <b>Personal Data Protection Act 2010</b> governs commercial processing of personal data; good practice is to collect the minimum, aggregate or anonymise before sharing, and control access.</p>
    <p><b>Reproducibility.</b> Another engineer must get your numbers: fix random seeds (<code>random_state=0</code>), keep raw data read-only, record library versions, and make the notebook run top to bottom (“Restart and Run All”).</p>`},
   {t:'classify',title:'Name the problem',cats:['Selection bias','Survivorship bias','Measurement bias','Leakage'],items:[['Wind speeds from an anemometer mounted behind the nacelle, in the rotor wake',2],['Predicting cable failure using “number of repair visits after failure”',3],['Estimating national household demand from volunteers who joined an energy-saving app',0],['Studying inverter lifetime using only inverters still running today',1]]},
   {t:'code',run:true,v:`import numpy as np
# Reproducibility: the same seed gives the same "random" sample every time
rng = np.random.default_rng(0)
print(rng.integers(0, 100, 5))
rng = np.random.default_rng(0)
print(rng.integers(0, 100, 5))   # identical`},
   {t:'q',v:{q:'Your model predicts feeder overload with 99% accuracy. One input is “load-shedding event logged that hour”. What is wrong?',o:['Nothing','Leakage: load shedding is a consequence of the overload you are trying to predict','Selection bias'],a:1,why:'The feature is only known after the event, so the model is cheating.'}},
   {t:'q',v:{q:'Which practice most improves reproducibility of a notebook?',o:['Running cells in whatever order works','Fixing random seeds and checking it runs top to bottom after a restart','Saving only the final plot'],a:1,why:'Hidden state from out-of-order cells is the most common reason results cannot be reproduced.'}}]}
 ],
 quiz:[
  {lv:'b',q:'Which three areas overlap in data science?',o:['Statistics, computing, domain expertise','Hardware, networking, security','Physics, chemistry, biology'],a:0,c:'t1-def',l:'l1a'},
  {lv:'b',q:'A model predicts negative wind power. The best first response is to…',o:['Report the result as is','Check the data and model against physical limits','Collect a new data set from scratch'],a:1,c:'t1-def',l:'l1a'},
  {lv:'b',q:'Which stage comes directly after data preparation?',o:['Data acquisition','Exploratory data analysis','Reporting'],a:1,c:'t1-cycle',l:'l1b'},
  {lv:'b',q:'Maintenance logs written in free text are…',o:['Structured','Semi-structured','Unstructured'],a:2,c:'t1-cycle',l:'l1b'},
  {lv:'b',q:'Data from an IoT gateway in JSON format is…',o:['Structured','Semi-structured','Unstructured'],a:1,c:'t1-cycle',l:'l1b'},
  {lv:'b',q:'Which skill does CO4 of this course focus on?',o:['Database design','Communicating results effectively','Hardware maintenance'],a:1,c:'t1-def',l:'l1a'},
  {lv:'i',q:'Breaking “forecast national demand” into residential, commercial and industrial forecasts is…',o:['Decomposition','Abstraction','Algorithm design'],a:0,c:'t1-ct',l:'l1c'},
  {lv:'i',q:'Noticing that demand peaks around 3 pm on hot weekdays is…',o:['Pattern recognition','Decomposition','Abstraction'],a:0,c:'t1-ct',l:'l1c'},
  {lv:'i',q:'CRISP-DM adds which phase at the very start?',o:['Business understanding','Modelling','Deployment'],a:0,c:'t1-frame',l:'l1d'},
  {lv:'i',q:'“Recommend the battery dispatch schedule that minimises the bill” is…',o:['Descriptive','Predictive','Prescriptive'],a:2,c:'t1-frame',l:'l1d'},
  {lv:'i',q:'Before building a complex forecast model you should first…',o:['Collect more features','Set a simple baseline to beat','Tune hyperparameters'],a:1,c:'t1-frame',l:'l1d'},
  {lv:'e',q:'Studying failure rates using only assets still in service is…',o:['Survivorship bias','Measurement bias','Leakage'],a:0,c:'t1-ethics',l:'l1e'},
  {lv:'e',q:'A feature that is only known after the outcome happens causes…',o:['Leakage','Underfitting','Selection bias'],a:0,c:'t1-ethics',l:'l1e'},
  {lv:'e',q:'Which law governs commercial processing of personal data in Malaysia?',o:['PDPA 2010','GDPR','Electricity Supply Act only'],a:0,c:'t1-ethics',l:'l1e'},
  {lv:'e',q:'High-resolution household load data is sensitive mainly because it reveals…',o:['Tariff codes','Occupancy and daily routines','Transformer ratings'],a:1,c:'t1-ethics',l:'l1e'},
  {lv:'e',q:'A pilot meter rollout only in new estates risks…',o:['Selection bias','Survivorship bias','Overfitting only'],a:0,c:'t1-ethics',l:'l1e'}
 ],
 act:{title:'Mini case: plan a data project',v:`<p>Pick one: (a) predicting your hostel’s monthly electricity bill, (b) detecting faulty PV strings on a rooftop, (c) forecasting EV charger demand in a car park. In one page: state the decision, metric and baseline; list each CRISP-DM phase; name two possible biases and one privacy risk and how you would handle them.</p>`}},

{id:'t2',n:2,title:'Introduction to Python programming',co:'CO1',pre:['f4'],
 goal:'Write correct, vectorised and robust Python for engineering data, from first variables to tested functions and classes.',
 nb:['1 Python_Language_Basics (Student Copy).ipynb','Sample Exercises.ipynb','Notes: Python Language Basics (PDF)'],
 lessons:[
  {id:'l2a',lv:'b',title:'Jupyter and the data science libraries',c:'t2-lib',blocks:[
   {t:'html',v:`<p>Install <b>Anaconda</b> (Python, Jupyter and the libraries below) or use <b>Google Colab</b>. A notebook is a list of <b>cells</b>: code cells run Python (Shift + Enter), markdown cells hold text. Variables persist between cells in the order you run them, which is the most common beginner trap. <b>This page also runs real Python</b>: press Run on any code block below, edit it, and run again. The first run downloads Python into your browser (about 20 seconds).</p>
   <table class="stack"><thead><tr><th>Library</th><th>Used for</th><th>Energy example</th></tr></thead><tbody>
   <tr><td>NumPy</td><td>Fast arrays and maths</td><td>Convert 96 readings of kW to kWh in one line</td></tr>
   <tr><td>pandas</td><td>Tables (DataFrames), time series</td><td>Load a year of meter CSVs, resample to daily</td></tr>
   <tr><td>Matplotlib / Seaborn</td><td>Plots</td><td>Daily load profile, heat map of hourly demand</td></tr>
   <tr><td>scikit-learn</td><td>Machine learning</td><td>Predict tomorrow’s peak from weather</td></tr>
   <tr><td>SciPy / statsmodels</td><td>Statistics, signal processing</td><td>Normality tests, harmonic analysis</td></tr></tbody></table>`},
   {t:'code',run:true,v:`import numpy as np
kw = np.array([0.4, 0.5, 3.2, 0.6])   # hourly kW
print(kw.sum(), "kWh over", len(kw), "hours")
print("peak", kw.max(), "kW at hour", kw.argmax())`},
   {t:'q',v:{q:'Which library would you use to read a CSV of meter readings into a table?',o:['Matplotlib','pandas','scikit-learn'],a:1,why:'pandas.read_csv returns a DataFrame.'}},
   {t:'q',v:{q:'You restart the kernel and run only the last cell. It fails with NameError. Why?',o:['Python is broken','The variables were defined in earlier cells that have not run yet','The CSV is missing'],a:1,why:'A restart clears memory. Run cells top to bottom (Kernel › Restart & Run All).'}}]},
  {id:'l2b',lv:'b',title:'Numbers, strings, conditions and loops',c:'t2-basic',blocks:[
   {t:'html',v:`<p>Operators: <code>+ - * /</code>, floor division <code>//</code>, remainder <code>%</code>, power <code>**</code>. Comparisons return <code>True</code>/<code>False</code>; combine with <code>and</code>, <code>or</code>, <code>not</code>. Strings index from 0 and slice with <code>s[start:stop:step]</code>, stop excluded. <b>Predict each output first, then press Run to check.</b></p>`},
   {t:'code',run:true,v:`kwh = 420
if kwh <= 200:
    tier = "A"
elif kwh <= 300:
    tier = "B"
else:
    tier = "C"
print(tier)

meter_id = "TNB-0042-KL"
print(meter_id[4:8])

for h in range(0, 24, 6):
    print(h, end=" ")`},
   {t:'q',v:{q:'What does the first print show?',o:['A','B','C'],a:2,why:'420 is not ≤ 200 and not ≤ 300, so else runs.'}},
   {t:'q',v:{q:'What does meter_id[4:8] print?',o:['-004','0042','0042-'],a:1,why:'Index 4 is the 0 after the dash; slicing stops before index 8.'}},
   {t:'q',v:{q:'What does 17 // 5 and 17 % 5 give?',o:['3.4 and 2','3 and 2','3 and 3'],a:1,why:'// is floor division (3); % is the remainder (2). Useful for turning minutes into hours and minutes.'}},
   {t:'py',id:'p2b',title:'Classify voltage readings',task:`<p>Malaysian low-voltage supply is 230 V with a tolerance of +10% / −6% (216.2 V to 253 V). Write a function <code>classify(v)</code> that returns <code>"under"</code>, <code>"normal"</code> or <code>"over"</code>. Boundary values count as normal.</p>`,
    starter:`def classify(v):
    # your code here
    return "normal"

print(classify(212), classify(230), classify(255))`,
    check:`assert classify(212) == "under", "212 V should be under"
assert classify(216.2) == "normal", "216.2 V is on the boundary: normal"
assert classify(253) == "normal", "253 V is on the boundary: normal"
assert classify(253.1) == "over", "253.1 V should be over"
assert classify(230) == "normal"`,
    hint:'Use if v < 216.2 … elif v > 253 … else.',
    solution:`def classify(v):
    if v < 216.2:
        return "under"
    elif v > 253:
        return "over"
    return "normal"`}]},
  {id:'l2c',lv:'i',title:'Lists, dictionaries and functions',c:'t2-ds',blocks:[
   {t:'html',v:`<ul><li><b>List</b> <code>[ ]</code>: ordered, changeable. Hourly readings.</li><li><b>Tuple</b> <code>( )</code>: ordered, unchangeable. A fixed (lat, lon) of a substation.</li><li><b>Set</b> <code>{ }</code>: unique items. Distinct fault codes seen today.</li><li><b>Dictionary</b> <code>{key: value}</code>: look-up by name. Rated power of each machine.</li></ul>
    <p>A <b>function</b> packages steps you reuse: <code>def name(inputs): ... return result</code>.</p>`},
   {t:'code',run:true,v:`rating = {"chiller": 350, "AHU": 45, "lighting": 120}   # kW
rating["pump"] = 30
print(len(rating), rating["AHU"])

codes = {"E01", "E07", "E01", "E12"}
print(len(codes), sorted(codes))

total = sum(rating.values())
for name, kw in rating.items():
    print(f"{name:10s}{kw:6d} kW {kw/total:6.1%}")`},
   {t:'q',v:{q:'What does print(len(rating), rating["AHU"]) show?',o:['3 45','4 45','4 30'],a:1,why:'Adding "pump" makes 4 keys; the AHU value is 45.'}},
   {t:'parsons',title:'Build a function that returns daily energy and the peak hour from 24 hourly kW readings',lines:['def daily_summary(kw):','    total = 0','    peak_hour = 0','    for h in range(len(kw)):','        total = total + kw[h]','        if kw[h] > kw[peak_hour]:','            peak_hour = h','    return total, peak_hour']},
   {t:'py',id:'p2c',title:'Load factor of a feeder',task:`<p><b>Load factor</b> = average load ÷ peak load. It tells a utility how well its assets are used (1.0 means flat). Write <code>load_factor(readings)</code> for a list of hourly kW values, using a loop (no NumPy yet). Return a float.</p>`,
    starter:`def load_factor(readings):
    # your code here
    pass

day = [310, 290, 280, 300, 360, 480, 620, 700, 720, 690, 640, 600,
       610, 650, 700, 760, 820, 880, 840, 760, 620, 500, 420, 350]
print(round(load_factor(day), 3))`,
    check:`assert load_factor([1, 1, 1]) == 1, "Flat load must give 1.0"
assert abs(load_factor([1, 3]) - 2/3) < 1e-9, "[1, 3]: average 2, peak 3"
assert abs(load_factor(day) - (sum(day)/24)/880) < 1e-9`,
    hint:'Average = sum ÷ count. Track the maximum as you loop, or use max().',
    solution:`def load_factor(readings):
    total, peak = 0, readings[0]
    for r in readings:
        total += r
        if r > peak:
            peak = r
    return (total / len(readings)) / peak`}]},
  {id:'l2d',lv:'i',title:'NumPy: thinking in arrays',c:'t2-numpy',blocks:[
   {t:'html',v:`<p>Loops over millions of readings are slow in Python. <b>NumPy</b> applies an operation to a whole array at once (<b>vectorisation</b>), running in compiled code. Key ideas: arrays have a <code>shape</code>; arithmetic is element-wise; <b>boolean masks</b> select elements (<code>kw[kw &gt; 2]</code>); <code>axis=</code> chooses the direction of a reduction; <b>broadcasting</b> stretches a smaller array across a bigger one.</p>`},
   {t:'code',run:true,v:`import numpy as np
rng = np.random.default_rng(1)
week = 0.4 + rng.random((7, 24)) * 1.5      # 7 days x 24 hours of kW
print(week.shape)
print("daily kWh :", week.sum(axis=1).round(1))     # one value per day
print("hourly avg:", week.mean(axis=0).round(2)[:6], "...")
print("hours above 1.5 kW:", (week > 1.5).sum())
tariff = np.where(np.arange(24) >= 8, 0.365, 0.224)  # peak / off-peak RM per kWh (sample)
print("weekly cost RM", (week * tariff).sum().round(2))   # broadcasting (7,24) * (24,)`},
   {t:'q',v:{q:'week has shape (7, 24). What shape does week.max(axis=0) have?',o:['(7,)','(24,)','(7, 24)'],a:1,why:'axis=0 collapses the 7 days, leaving one value per hour.'}},
   {t:'py',id:'p2d',title:'Vectorised energy report',task:`<p>The array <code>kw</code> holds one day of 15-minute readings (96 values). Using NumPy only (no loops), compute:</p><ul><li><code>energy</code>: daily energy in kWh (each reading lasts 0.25 h)</li><li><code>peak_time</code>: the time of the peak as a string like <code>"20:15"</code></li><li><code>above</code>: number of minutes the load is above 2 kW</li></ul>`,
    starter:`import numpy as np
rng = np.random.default_rng(5)
t = np.arange(96) / 4
kw = 0.4 + 1.8 * np.exp(-((t - 20.25) ** 2) / 3) + rng.normal(0, 0.05, 96)

energy = 0
peak_time = ""
above = 0
print(energy, peak_time, above)`,
    check:`import numpy as np
assert abs(energy - kw.sum() * 0.25) < 1e-6, "energy should be the sum of kW x 0.25 h"
i = int(kw.argmax())
assert peak_time == f"{i//4:02d}:{(i%4)*15:02d}", "peak_time should look like HH:MM, e.g. 20:15"
assert above == int((kw > 2).sum()) * 15, "above should be in minutes (count x 15)"`,
    hint:'kw.argmax() gives the index; hour = i // 4, minute = (i % 4) * 15. Use an f-string with :02d.',
    solution:`energy = kw.sum() * 0.25
i = kw.argmax()
peak_time = f"{i // 4:02d}:{(i % 4) * 15:02d}"
above = int((kw > 2).sum()) * 15`}]},
  {id:'l2e',lv:'e',title:'Robust, testable analysis code',c:'t2-robust',blocks:[
   {t:'html',v:`<p>Professional analysis code must survive bad input and be checked automatically. Tools:</p><ul>
    <li><b>Comprehensions</b>: <code>[x * 0.25 for x in kw if x is not None]</code> build lists concisely.</li>
    <li><b>Exceptions</b>: <code>try / except ValueError</code> handles a corrupt reading without crashing the whole job; <code>raise</code> signals misuse.</li>
    <li><b>Classes</b>: bundle data and behaviour, for example a <code>Meter</code> that knows its ID, CT ratio and how to convert raw counts.</li>
    <li><b>Tests</b>: <code>assert</code> statements (or pytest) prove a function works on known cases, including edge cases (empty list, all missing).</li>
    <li><b>Type hints and docstrings</b> make intent clear to the next engineer.</li></ul>`},
   {t:'code',run:true,v:`class Meter:
    """A CT-connected meter. Raw readings are secondary amps; kW = V * I * ratio * pf / 1000."""
    def __init__(self, meter_id: str, ct_ratio: float, volts: float = 415, pf: float = 0.9):
        if ct_ratio <= 0:
            raise ValueError("CT ratio must be positive")
        self.meter_id, self.ct_ratio, self.volts, self.pf = meter_id, ct_ratio, volts, pf

    def to_kw(self, amps_secondary: float) -> float:
        return 3 ** 0.5 * self.volts * amps_secondary * self.ct_ratio * self.pf / 1000

m = Meter("MSB-1", ct_ratio=400 / 5)
print(round(m.to_kw(2.5), 1), "kW")

raw = ["2.1", "2.4", "ERR", "", "2.9"]
clean = []
for r in raw:
    try:
        clean.append(float(r))
    except ValueError:
        print("skipped bad reading:", repr(r))
print([round(m.to_kw(a)) for a in clean])`},
   {t:'q',v:{q:'Why catch ValueError around float(r) instead of letting the program crash?',o:['It makes code faster','One corrupt reading should not stop processing of millions of good ones, but should be logged','Python requires it'],a:1,why:'Handle the expected failure locally, record it, and continue.'}},
   {t:'py',id:'p2e',title:'Parse a meter log safely',task:`<p>Write <code>parse_log(lines)</code>. Each line looks like <code>"2025-03-03 14:15,1.82"</code> (timestamp, kW). Return a tuple <code>(readings, bad)</code>: <code>readings</code> is a dict mapping timestamp string → float kW for valid lines; <code>bad</code> is the number of lines skipped because the kW part is missing, not a number, or negative.</p>`,
    starter:`def parse_log(lines):
    readings, bad = {}, 0
    # your code here
    return readings, bad

log = ["2025-03-03 14:00,1.75", "2025-03-03 14:15,1.82", "2025-03-03 14:30,", "2025-03-03 14:45,abc",
       "2025-03-03 15:00,-3", "2025-03-03 15:15,2.01"]
print(parse_log(log))`,
    check:`r, b = parse_log(log)
assert b == 3, f"expected 3 bad lines, got {b}"
assert r == {"2025-03-03 14:00": 1.75, "2025-03-03 14:15": 1.82, "2025-03-03 15:15": 2.01}, "valid readings are wrong"
assert parse_log([]) == ({}, 0), "an empty log should return ({}, 0)"`,
    hint:'Split each line on "," with line.split(",", 1). Wrap float() in try/except ValueError, and treat negative values as bad.',
    solution:`def parse_log(lines):
    readings, bad = {}, 0
    for line in lines:
        ts, _, val = line.partition(",")
        try:
            kw = float(val)
        except ValueError:
            bad += 1
            continue
        if kw < 0:
            bad += 1
            continue
        readings[ts] = kw
    return readings, bad`}]}
 ],
 quiz:[
  {lv:'b',q:'What is printed by print(2 ** 3 + 10 % 4)?',o:['10','14','12'],a:0,c:'t2-basic',l:'l2b'},
  {lv:'b',q:'s = "SOLAR". What is s[-1]?',o:['S','R','A'],a:1,c:'t2-basic',l:'l2b'},
  {lv:'b',q:'Which library is mainly for machine learning?',o:['scikit-learn','Matplotlib','NumPy'],a:0,c:'t2-lib',l:'l2a'},
  {lv:'b',q:'total = 0; for x in [1.5, 2.0, 0.5]: total += x. Then total is…',n:4,tol:.001,c:'t2-basic',l:'l2b'},
  {lv:'b',q:'In Jupyter, which key combination runs the current cell?',o:['Ctrl + S','Shift + Enter','Alt + F4'],a:1,c:'t2-lib',l:'l2a'},
  {lv:'i',q:'Which structure suits “rated kW for each named machine”?',o:['List','Dictionary','Tuple'],a:1,c:'t2-ds',l:'l2c'},
  {lv:'i',q:'loads = [5, 8, 6]. After loads.append(9), what is loads[3]?',o:['6','9','Error'],a:1,c:'t2-ds',l:'l2c'},
  {lv:'i',q:'a = np.array([1, 4, 2]). What is (a > 1).sum()?',n:2,tol:0,c:'t2-numpy',l:'l2d'},
  {lv:'i',q:'An array of shape (365, 24). Which call gives daily totals?',o:['x.sum(axis=0)','x.sum(axis=1)','x.sum()'],a:1,c:'t2-numpy',l:'l2d'},
  {lv:'i',q:'Why is NumPy faster than a Python loop for 1 million readings?',o:['It uses less memory only','Operations run in compiled code over the whole array','It skips readings'],a:1,c:'t2-numpy',l:'l2d'},
  {lv:'e',q:'[x * 2 for x in [1, 2, 3] if x != 2] gives…',o:['[2, 4, 6]','[2, 6]','[1, 3]'],a:1,c:'t2-robust',l:'l2e'},
  {lv:'e',q:'Which statement signals that a function was called with an impossible CT ratio?',o:['print("bad")','raise ValueError("...")','return None silently'],a:1,c:'t2-robust',l:'l2e'},
  {lv:'e',q:'In a class, what does __init__ do?',o:['Deletes the object','Sets up a new object’s attributes','Prints the object'],a:1,c:'t2-robust',l:'l2e'},
  {lv:'e',q:'A good unit test for a load-factor function should include…',o:['Only a typical day','Typical and edge cases such as a flat load','No inputs'],a:1,c:'t2-robust',l:'l2e'},
  {lv:'e',q:'float("1.2.3") raises…',o:['TypeError','ValueError','KeyError'],a:1,c:'t2-robust',l:'l2e'}
 ],
 act:{title:'Hands-on: tariff calculator',v:`<p>Write <code>bill(kwh)</code> that charges by blocks (sample rates for practice, not an official tariff): 21.8 sen/kWh for the first 200 kWh, 33.4 sen for the next 100 and 51.6 sen beyond. Test it with 150, 280 and 600 kWh, then vectorise it with <code>np.minimum</code> so it bills 10,000 customers at once. Run it below, then try it in Jupyter.</p>`,
  code:`import numpy as np
def bill(kwh):
    blocks = [(200, 0.218), (100, 0.334), (float("inf"), 0.516)]
    cost, left = 0, kwh
    for size, rate in blocks:
        use = min(left, size)
        cost += use * rate
        left -= use
        if left <= 0:
            break
    return round(cost, 2)

for k in [150, 280, 600]:
    print(k, "kWh ->", bill(k), "RM")`}},

{id:'t3',n:3,title:'Data acquisition and pre-processing',co:'CO1, CO2',pre:['f1','f3'],
 goal:'Load data from files and databases, clean and reshape it with pandas and SQL, and handle time-series meter data like a professional.',
 nb:['2 Data_Acquisition (Student Copy).ipynb','3 Data_Preparation_(Preprocessing).ipynb','Data Cleaning 1.ipynb'],
 lessons:[
  {id:'l3a',lv:'b',title:'Types of data, sampling and reading files',c:'t3-acq',blocks:[
   {t:'html',v:`<p><b>Numerical</b> data is continuous (voltage, 229.7 V) or discrete (number of trips per month). <b>Categorical</b> data is nominal (feeder name) or ordinal (transformer condition: good &lt; fair &lt; poor). <b>Time series</b> are values indexed by time, the most common form in energy.</p>
   <p><b>Sampling</b> picks a subset when the whole is too big. <b>Random</b>: every reading equally likely. <b>Systematic</b>: every k-th reading. <b>Stratified</b>: sample within groups (for example equal numbers of residential, commercial and industrial customers) so small groups are not missed.</p>
   <p>The files used on this page already exist in your browser’s Python: <code>meter_15min.csv</code>, <code>building_daily.csv</code>, <code>building_hourly.csv</code>, <code>weather_hourly.csv</code>, <code>pv_hourly.csv</code>, <code>transformers.csv</code>, <code>profiles.csv</code>, <code>campus_hourly.csv</code> and the SQLite database <code>scada.db</code>.</p>`},
   {t:'code',run:true,v:`import pandas as pd
df = pd.read_csv("meter_15min.csv", parse_dates=["timestamp"])
print(df.shape)
print(df.head())
print(df.dtypes)
sample = df.sample(frac=0.1, random_state=42)   # 10% random sample
print(len(sample), "rows in the sample")`},
   {t:'classify',title:'What type is each variable?',cats:['Continuous','Discrete','Nominal','Ordinal'],items:[['Transformer oil temperature (°C)',0],['Number of outages last year',1],['Substation name',2],['Insulation condition rated A, B, C, D',3],['Hourly PV output (kW)',0],['Tariff category: domestic, commercial, industrial',2]]},
   {t:'q',v:{q:'You survey households about AC usage and need fair representation from terraced, condo and bungalow homes. Which sampling?',o:['Systematic','Stratified','Convenience'],a:1,why:'Stratified sampling guarantees each housing type is represented.'}}]},
  {id:'l3b',lv:'i',title:'pandas: Series, DataFrames and combining data',c:'t3-pandas',blocks:[
   {t:'html',v:`<p>A <b>Series</b> is one labelled column; a <b>DataFrame</b> is a table of Series sharing an index. Key tools: <code>pd.concat</code> stacks tables, <code>pd.merge</code> joins on a key column like SQL, <code>.map()</code> recodes values, <code>pd.cut</code> bins numbers into categories, <code>.groupby().agg()</code> summarises.</p>`},
   {t:'code',run:true,v:`import pandas as pd
meter = pd.read_csv("building_hourly.csv", parse_dates=["timestamp"])
weather = pd.read_csv("weather_hourly.csv", parse_dates=["timestamp"])
print(len(meter), "meter rows,", len(weather), "weather rows")

both = pd.merge(meter, weather, on="timestamp", how="left")   # keep every meter hour
print(both.temp_C.isna().sum(), "hours with no weather")
both["band"] = pd.cut(both.temp_C, [0, 27, 30, 40], labels=["mild", "warm", "hot"])
both["day"] = both.timestamp.dt.day_name()
print(both.groupby("band", observed=True).kWh.agg(["mean", "max", "count"]).round(1))`},
   {t:'q',v:{q:'Two tables share a “meter_id” column. You want customer details next to each reading. Use…',o:['pd.concat','pd.merge','df.sample'],a:1,why:'merge joins rows on a key; concat only stacks.'}},
   {t:'q',v:{q:'pd.cut(temp, [0,27,30,40]) puts 28.5 °C into which bin?',o:['(0, 27]','(27, 30]','(30, 40]'],a:1,why:'Bins are right-inclusive by default: 27 < 28.5 ≤ 30.'}},
   {t:'py',id:'p3b',title:'Weekday vs weekend consumption',task:`<p>Using <code>building_daily.csv</code>, create a DataFrame <code>summary</code> indexed by <code>is_workday</code> (0 or 1) with columns <code>mean</code> and <code>max</code> of <code>load_kWh</code>. Then set <code>ratio</code> to mean workday load ÷ mean non-workday load.</p>`,
    starter:`import pandas as pd
bd = pd.read_csv("building_daily.csv", parse_dates=["date"])
summary = None
ratio = None
print(summary)
print(ratio)`,
    check:`import pandas as pd
_bd = pd.read_csv("building_daily.csv")
_g = _bd.groupby("is_workday").load_kWh.agg(["mean", "max"])
assert summary is not None, "summary is still None"
assert list(summary.columns) == ["mean", "max"], "columns must be mean and max, in that order"
assert abs(summary.loc[1, "mean"] - _g.loc[1, "mean"]) < 1e-6, "workday mean is wrong"
assert abs(ratio - _g.loc[1, "mean"] / _g.loc[0, "mean"]) < 1e-6, "ratio is wrong"`,
    hint:'bd.groupby("is_workday").load_kWh.agg(["mean", "max"]), then summary.loc[1, "mean"] / summary.loc[0, "mean"].',
    solution:`summary = bd.groupby("is_workday").load_kWh.agg(["mean", "max"])
ratio = summary.loc[1, "mean"] / summary.loc[0, "mean"]`}]},
  {id:'l3c',lv:'i',title:'Cleaning lab: missing values and outliers',c:'t3-clean',blocks:[
   {t:'html',v:`<p>Real meter data has <b>gaps</b> (communication drop-outs) and <b>outliers</b> (spikes from faulty CTs, or genuine events). The choice you make changes the answer. Missing data strategies: drop, fill with a constant, fill with the mean, forward-fill, or interpolate. Outliers are often found with the <b>IQR rule</b>: values above Q3 + 1.5·IQR or below Q1 − 1.5·IQR, where IQR = Q3 − Q1.</p>`},
   {t:'w',v:'clean'},
   {t:'html',v:`<p>Things to notice: dropping gaps makes daily energy too low, because the missing quarter-hours count as zero energy. Interpolation works well for single missing points but cuts the corner across the 75-minute evening gap. The 25 kW spike is physically impossible for a house with a 63 A single-phase supply (≈ 14.5 kW), so a physical limit removes it safely. Now switch to an IQR rule: the fence sits near 1.1 kW, so it also deletes the genuine evening peak. Statistical outlier rules need engineering judgement; on load data with a daily cycle, apply them per hour of day or use physical limits.</p>`},
   {t:'code',run:true,v:`import pandas as pd, numpy as np
df = pd.read_csv("meter_15min.csv", parse_dates=["timestamp"], index_col="timestamp")
print(df.kW.isna().sum(), "missing,", (df.kW > 14.5).sum(), "physically impossible")
df.loc[df.kW > 14.5, "kW"] = np.nan          # physical limit for a 63 A single-phase supply
df["kW"] = df.kW.interpolate(method="time")
print((df.kW * 0.25).resample("D").sum().round(2))`},
   {t:'q',v:{q:'A meter stops reporting for 75 minutes during the evening peak. Which fill is most defensible?',o:['Fill with 0','Interpolate between neighbours','Drop the rows'],a:1,why:'Zero and dropping both under-count energy. Interpolation keeps a plausible shape for a short gap. For long gaps, use a similar day instead.'}},
   {t:'q',v:{q:'Q1 = 0.4 kW, Q3 = 1.2 kW. Above what value is a reading an outlier by the IQR rule?',n:2.4,tol:.01,unit:'kW',why:'IQR = 0.8; upper fence = 1.2 + 1.5 × 0.8 = 2.4 kW.'}}]},
  {id:'l3d',lv:'i',title:'Handling time-series data',c:'t3-ts',blocks:[
   {t:'html',v:`<p>Give pandas a <b>DatetimeIndex</b> and time becomes easy: <code>df.resample("h").mean()</code> changes 15-minute readings to hourly, <code>.rolling(4).mean()</code> smooths, <code>df.loc["2025-03-04"]</code> selects a day, <code>.index.hour</code> extracts the hour. Watch two traps:</p>
   <ul><li><b>Power vs energy when resampling.</b> Mean of kW over an hour = average power. To get kWh from 15-minute kW, multiply each reading by 0.25 h then <code>sum()</code>.</li><li><b>Time zones.</b> Malaysia is UTC+8 with no daylight saving, but data imported from other systems may be in UTC or carry DST shifts.</li></ul>`},
   {t:'code',run:true,v:`import pandas as pd
df = pd.read_csv("meter_15min.csv", parse_dates=["timestamp"], index_col="timestamp")
df["kW"] = df.kW.where(df.kW < 14.5).interpolate()
hourly_kw = df.kW.resample("h").mean()           # average power each hour
daily_kwh = (df.kW * 0.25).resample("D").sum()  # energy each day
profile = hourly_kw.groupby(hourly_kw.index.hour).mean()
print(daily_kwh.round(2))
print("typical peak hour:", profile.idxmax())`},
   {t:'q',v:{q:'Four 15-minute readings in one hour are 2, 2, 4, 4 kW. Energy in that hour?',n:3,tol:.01,unit:'kWh',why:'(2+2+4+4) × 0.25 h = 3 kWh, the same as the mean power (3 kW) × 1 h.'}},
   {t:'q',v:{q:'Which call converts 1-minute data into daily maximum demand?',o:['df.resample("D").max()','df.rolling("D").sum()','df.groupby("D").mean()'],a:0,why:'resample groups by calendar period; max() keeps the peak of each day.'}},
   {t:'py',id:'p3d',title:'Evening peak report',task:`<p>Load <code>meter_15min.csv</code>. Treat values above 14.5 kW as missing, interpolate in time, then compute <code>evening</code>: a Series with one value per day, the <b>mean kW between 18:00 and 21:45 inclusive</b>.</p>`,
    starter:`import pandas as pd
df = pd.read_csv("meter_15min.csv", parse_dates=["timestamp"], index_col="timestamp")
evening = None
print(evening)`,
    check:`import pandas as pd
_d = pd.read_csv("meter_15min.csv", parse_dates=["timestamp"], index_col="timestamp")
_d["kW"] = _d.kW.where(_d.kW <= 14.5).interpolate(method="time")
_e = _d.between_time("18:00", "21:45").kW.resample("D").mean()
assert evening is not None, "evening is still None"
assert len(evening) == 7, "expected one value per day (7 days)"
assert abs(float(evening.iloc[0]) - float(_e.iloc[0])) < 0.01, "day 1 value differs: did you clean spikes and use 18:00-21:45?"
assert abs(float(evening.mean()) - float(_e.mean())) < 0.01`,
    hint:'df.kW.where(df.kW <= 14.5).interpolate(method="time"), then .between_time("18:00", "21:45") and .resample("D").mean().',
    solution:`df["kW"] = df.kW.where(df.kW <= 14.5).interpolate(method="time")
evening = df.between_time("18:00", "21:45").kW.resample("D").mean()`}]},
  {id:'l3e',lv:'e',title:'SQL and reshaping data',c:'t3-sql',blocks:[
   {t:'html',v:`<p>Most utility data lives in relational databases. <b>SQL</b> pushes filtering and aggregation to the database so you move less data: <code>SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY</code>, and <b>JOIN</b> to combine tables on a key. <b>Window functions</b> (<code>AVG(mw) OVER (PARTITION BY feeder ORDER BY ts ROWS 3 PRECEDING)</code>) compute rolling values without collapsing rows.</p>
   <p>Data also comes in two shapes. <b>Long</b> (tidy) has one row per observation: ts, feeder, mw. <b>Wide</b> has one column per feeder. Plotting libraries and groupby prefer long; models and correlation matrices prefer wide. <code>pivot_table</code> goes long → wide, <code>melt</code> goes wide → long.</p>`},
   {t:'code',run:true,v:`import sqlite3, pandas as pd
con = sqlite3.connect("scada.db")
q = """
SELECT f.substation, r.feeder, f.rating_mw,
       MAX(r.mw) AS peak_mw,
       ROUND(100.0 * MAX(r.mw) / f.rating_mw, 1) AS peak_util_pct
FROM readings r JOIN feeders f ON r.feeder = f.feeder
GROUP BY r.feeder
ORDER BY peak_util_pct DESC
"""
print(pd.read_sql(q, con))

long = pd.read_sql("SELECT ts, feeder, mw FROM readings", con, parse_dates=["ts"])
wide = long.pivot_table(index="ts", columns="feeder", values="mw")
print(wide.head(3))
print(wide.corr().round(2))`},
   {t:'q',v:{q:'Which SQL clause filters groups after aggregation (for example feeders whose peak exceeds 8 MW)?',o:['WHERE','HAVING','ORDER BY'],a:1,why:'WHERE filters rows before grouping; HAVING filters the aggregated groups.'}},
   {t:'py',id:'p3e',title:'Substation demand by SQL',task:`<p>Write a SQL query (string <code>q</code>) on <code>scada.db</code> that joins readings to feeders and returns columns <code>substation</code> and <code>avg_mw</code>, where <code>avg_mw</code> is the average of all readings of all feeders in that substation, ordered by substation name. Store the result DataFrame in <code>res</code>.</p>`,
    starter:`import sqlite3, pandas as pd
con = sqlite3.connect("scada.db")
q = """
SELECT ...
"""
res = pd.read_sql(q, con)
print(res)`,
    check:`import sqlite3, pandas as pd
_c = sqlite3.connect("scada.db")
_r = pd.read_sql("SELECT r.mw, f.substation FROM readings r JOIN feeders f USING(feeder)", _c).groupby("substation").mw.mean()
assert list(res.columns) == ["substation", "avg_mw"], "columns must be substation, avg_mw"
assert list(res.substation) == ["Bangi", "Kajang"], "order by substation name"
assert abs(res.avg_mw.iloc[0] - _r["Bangi"]) < 1e-6, "Bangi average is wrong"`,
    hint:'SELECT f.substation, AVG(r.mw) AS avg_mw FROM readings r JOIN feeders f ON r.feeder = f.feeder GROUP BY f.substation ORDER BY f.substation',
    solution:`q = """
SELECT f.substation, AVG(r.mw) AS avg_mw
FROM readings r JOIN feeders f ON r.feeder = f.feeder
GROUP BY f.substation
ORDER BY f.substation
"""
res = pd.read_sql(q, con)`}]},
  {id:'l3f',lv:'e',title:'Production-grade preprocessing',c:'t3-prod',blocks:[
   {t:'html',v:`<p>Four issues separate coursework from production:</p><ol>
   <li><b>Time zones and clocks.</b> Store timestamps in UTC with an explicit zone (<code>tz_localize("UTC").tz_convert("Asia/Kuala_Lumpur")</code>). Imported European or Australian data has DST: one 23-hour and one 25-hour day each year.</li>
   <li><b>Irregular sampling.</b> Event-driven sensors report on change, not on a grid. Use <code>resample().last().ffill()</code> for states, and time-weighted averages for power.</li>
   <li><b>Long gaps.</b> Interpolation fails beyond about an hour of load data. <b>Similar-day imputation</b> fills a gap with the same hours from the most similar day (same weekday, similar temperature), scaled to match the edges.</li>
   <li><b>Data leakage in preprocessing.</b> Statistics used to clean or scale (means, IQR fences, scalers) must be computed on the <b>training data only</b>, then applied to test data. Computing them on all data leaks the future into the past. scikit-learn <code>Pipeline</code> enforces this.</li></ol>`},
   {t:'code',run:true,v:`import pandas as pd
idx = pd.date_range("2025-03-29 22:00", periods=6, freq="h", tz="UTC")
s = pd.Series(range(6), index=idx)
print(s.tz_convert("Europe/London"))        # note the clock jump on 30 March
print(s.tz_convert("Asia/Kuala_Lumpur"))    # UTC+8, no DST

# Similar-day imputation: fill a 7-hour gap on Thursday with Wednesday's shape
h = pd.read_csv("building_hourly.csv", parse_dates=["timestamp"], index_col="timestamp").kWh
gap = h.loc["2024-03-07 07:00":"2024-03-07 13:00"].index
truth = h.loc[gap].copy()
h.loc[gap] = None
donor = h.shift(24).loc[gap]          # same hours, previous day
print(pd.DataFrame({"true": truth, "similar_day": donor, "linear": h.interpolate().loc[gap]}).round(1))`},
   {t:'q',v:{q:'You standardise features using the mean and std of the full data set, then split train/test. What is the problem?',o:['None','Test-set information leaks into training, inflating test scores','The model cannot be trained'],a:1,why:'Fit preprocessing on training data only, e.g. inside a Pipeline.'}},
   {t:'q',v:{q:'A 6-hour daytime gap in office load data. Best fill?',o:['Linear interpolation','Similar-day imputation','Fill with 0'],a:1,why:'Interpolation draws a straight line through the working-day plateau; a similar day keeps its shape.'}}]}
 ],
 quiz:[
  {lv:'b',q:'Transformer condition rated Good / Fair / Poor is…',o:['Nominal','Ordinal','Continuous'],a:1,c:'t3-acq',l:'l3a'},
  {lv:'b',q:'Which pandas function reads from an SQL database?',o:['pd.read_sql','pd.read_html','pd.to_sql'],a:0,c:'t3-acq',l:'l3a'},
  {lv:'b',q:'Sampling every 10th reading is…',o:['Random','Systematic','Stratified'],a:1,c:'t3-acq',l:'l3a'},
  {lv:'b',q:'The number of outages per month is…',o:['Continuous','Discrete','Ordinal'],a:1,c:'t3-acq',l:'l3a'},
  {lv:'b',q:'df.head() shows…',o:['The first rows','Summary statistics','Column types only'],a:0,c:'t3-acq',l:'l3a'},
  {lv:'i',q:'Stacking January and February meter tables (same columns) into one table uses…',o:['pd.concat','pd.merge','pd.cut'],a:0,c:'t3-pandas',l:'l3b'},
  {lv:'i',q:'df.groupby("feeder").kWh.sum() returns…',o:['Total kWh for each feeder','The number of feeders','Each reading sorted by feeder'],a:0,c:'t3-pandas',l:'l3b'},
  {lv:'i',q:'Dropping rows with missing 15-minute readings before summing daily energy will usually…',o:['Overestimate energy','Underestimate energy','Have no effect'],a:1,c:'t3-clean',l:'l3c'},
  {lv:'i',q:'Q1 = 10 MW, Q3 = 16 MW. Lower outlier fence (MW)?',n:1,tol:.01,c:'t3-clean',l:'l3c'},
  {lv:'i',q:'15-minute readings: 1, 1, 1, 5 kW. Energy in the hour (kWh)?',n:2,tol:.01,c:'t3-ts',l:'l3d'},
  {lv:'i',q:'Which gives the average power per hour from 15-minute kW?',o:['df.kW.resample("h").mean()','df.kW.resample("h").sum()','df.kW.rolling(4).max()'],a:0,c:'t3-ts',l:'l3d'},
  {lv:'e',q:'Which SQL keyword combines rows from two tables on a key?',o:['UNION','JOIN','GROUP BY'],a:1,c:'t3-sql',l:'l3e'},
  {lv:'e',q:'Turning a wide table (one column per feeder) into ts, feeder, mw rows uses…',o:['pivot_table','melt','merge'],a:1,c:'t3-sql',l:'l3e'},
  {lv:'e',q:'Which clause filters groups after aggregation?',o:['WHERE','HAVING','LIMIT'],a:1,c:'t3-sql',l:'l3e'},
  {lv:'e',q:'Fitting a StandardScaler on all data before the train/test split causes…',o:['Leakage','Underfitting','Nothing'],a:0,c:'t3-prod',l:'l3f'},
  {lv:'e',q:'In a European data set, one day each spring has how many hours?',n:23,tol:0,c:'t3-prod',l:'l3f'},
  {lv:'e',q:'Best fill for a 6-hour gap in office load?',o:['Similar-day imputation','Linear interpolation','Mean of the whole year'],a:0,c:'t3-prod',l:'l3f'}
 ],
 act:{title:'Hands-on: clean a week of smart-meter data',v:`<p>Use <code>meter_15min.csv</code>. Find the gaps, remove impossible spikes, interpolate, then report daily kWh and the average evening peak (6 pm to 10 pm). Compare daily kWh if you had simply dropped the gaps, and write two sentences on which number you would give the customer and why.</p>`,
  code:`import pandas as pd
df = pd.read_csv("meter_15min.csv", parse_dates=["timestamp"], index_col="timestamp")
dropped = (df.kW.dropna() * 0.25).resample("D").sum()
clean = df.kW.where(df.kW <= 14.5).interpolate(method="time")
fixed = (clean * 0.25).resample("D").sum()
print(pd.DataFrame({"dropped": dropped, "cleaned": fixed, "difference_%": (dropped / fixed - 1) * 100}).round(2))`}},

{id:'t4',n:4,title:'Exploratory data analysis',co:'CO2',pre:['f1','f2','f3'],
 goal:'Reveal structure, choose the right plot, test assumptions and hypotheses, and analyse time-series patterns.',
 nb:['4–6 Exploratory_Data_Analysis parts 1–3 (Student Copy).ipynb','Exploratory_Data_Analysis_Exercise.ipynb','Project 1 (EDA) brief'],
 lessons:[
  {id:'l4a',lv:'b',title:'Revealing the structure of data',c:'t4-struct',blocks:[
   {t:'html',v:`<p>Before any model, ask: how many rows and columns, what types, how much is missing, what are the ranges, are there duplicates? In pandas: <code>df.shape</code>, <code>df.info()</code>, <code>df.describe()</code>, <code>df.isna().sum()</code>, <code>df.duplicated().sum()</code>, <code>df["col"].value_counts()</code>, <code>pd.crosstab(a, b)</code>.</p>`},
   {t:'code',run:true,v:`import pandas as pd
bd = pd.read_csv("building_daily.csv", parse_dates=["date"])
print(bd.shape)
bd.info()
print(bd.describe().round(1))
print(bd.isna().sum())
print(pd.crosstab(bd.weekday, bd.after_retrofit))`},
   {t:'q',v:{q:'describe() shows mean load below the median. What does this suggest?',o:['A tail of low values pulls the mean down','A tail of high values','Perfectly normal data'],a:0,why:'Here the low tail is weekends and holidays.'}},
   {t:'q',v:{q:'Which command counts how many readings fall in each fault category?',o:['df.fault.value_counts()','df.fault.describe(percentiles=[])','df.fault.sum()'],a:0,why:'value_counts tallies each distinct value.'}}]},
  {id:'l4b',lv:'b',title:'Plots and charts: which one when',c:'t4-plots',blocks:[
   {t:'html',v:`<table class="stack"><thead><tr><th>Plot</th><th>Shows</th><th>Energy use</th></tr></thead><tbody>
   <tr><td>Line</td><td>Change over time</td><td>Daily load profile, PV output through the day</td></tr>
   <tr><td>Scatter</td><td>Relationship of two numbers</td><td>Load vs temperature, power vs wind speed</td></tr>
   <tr><td>Histogram</td><td>Distribution of one number</td><td>Spread of daily kWh, voltage deviations</td></tr>
   <tr><td>Box plot</td><td>Distribution by group, outliers</td><td>Load by weekday, harmonics by feeder</td></tr>
   <tr><td>Bar</td><td>Compare categories</td><td>Energy by end use, outages by cause</td></tr>
   <tr><td>Pie</td><td>Share of a whole (few parts)</td><td>Generation mix</td></tr></tbody></table>`},
   {t:'w',v:'eda'},
   {t:'code',run:true,v:`import pandas as pd, matplotlib.pyplot as plt
pv = pd.read_csv("pv_hourly.csv", parse_dates=["timestamp"])
fig, ax = plt.subplots(1, 2, figsize=(10, 3.5))
ax[0].scatter(pv.irradiance_Wm2, pv.pv_kW, s=4, alpha=.4)
ax[0].set(xlabel="Irradiance (W/m²)", ylabel="PV output (kW)", title="Output follows irradiance")
pv[pv.pv_kW > 0].pv_kW.hist(bins=30, ax=ax[1])
ax[1].set(xlabel="PV output (kW)", title="Daytime output distribution")
plt.tight_layout(); plt.show()`},
   {t:'q',v:{q:'You want to see whether Saturdays and Sundays use less energy and spot unusual days. Best plot?',o:['Pie chart','Box plot by day of week','Line plot of one day'],a:1,why:'A box plot compares the distribution of each group and marks outliers.'}}]},
  {id:'l4c',lv:'i',title:'Testing assumptions and selecting features',c:'t4-feat',blocks:[
   {t:'html',v:`<p><b>Normality.</b> Many statistical methods assume roughly normal data. Check with a histogram, a Q-Q plot, or the Shapiro–Wilk test (<code>scipy.stats.shapiro</code>; p &lt; 0.05 suggests not normal).</p>
   <p><b>Correlation.</b> Pearson’s <b>r</b> measures straight-line association from −1 to +1. <b>Spearman’s ρ</b> uses ranks, so it catches any monotonic relationship and resists outliers (wind power vs wind speed is monotonic but cubic). Correlation is not causation: ice-cream sales and AC load both follow temperature.</p>
   <p><b>Feature selection.</b> Keep variables that relate to the target, drop ones that duplicate each other (two inputs with r ≈ 0.95 add little), and drop identifiers like meter serial numbers.</p>`},
   {t:'code',run:true,v:`import pandas as pd
from scipy import stats
bd = pd.read_csv("building_daily.csv").dropna()
work = bd[bd.is_workday == 1]
print("Shapiro p (all days):", stats.shapiro(bd.load_kWh).pvalue)
print("Shapiro p (workdays):", stats.shapiro(work.load_kWh).pvalue)
num = bd[["temp_C", "occupancy", "humidity", "dew_point_C", "load_kWh"]]
print(num.corr().round(2))
print(num.corr(method="spearman").round(2)["load_kWh"])`},
   {t:'q',v:{q:'Load vs temperature r = 0.82; temperature vs dew point r = 0.96. Which pair is redundant as inputs?',o:['Load and temperature','Temperature and dew point','Neither'],a:1,why:'Two inputs with r = 0.96 carry almost the same information; keep one.'}},
   {t:'q',v:{q:'Wind power rises with the cube of wind speed up to rated output. Which coefficient captures this monotonic relationship better?',o:['Pearson','Spearman','Neither'],a:1,why:'Spearman works on ranks, so any monotonic curve scores near 1.'}}]},
  {id:'l4d',lv:'e',title:'Statistical inference: did the retrofit save energy?',c:'t4-infer',blocks:[
   {t:'html',v:`<p>The building in <code>building_daily.csv</code> had a chiller retrofit on 1 July 2024. Did it save energy, and how sure are we? Expert EDA answers with <b>inference</b>, not just plots.</p>
   <ul><li><b>Sampling distribution.</b> A mean from n days varies from sample to sample with standard error SE = s ÷ √n.</li>
   <li><b>95% confidence interval</b>: mean ± t<sub>0.975, n−1</sub> × SE. It is the range of effects consistent with the data.</li>
   <li><b>Welch’s t-test</b> compares two means without assuming equal variances. p is the probability of seeing a difference this large if the true difference were zero. A small p is not a large effect.</li>
   <li><b>Bootstrap</b>: resample the data with replacement thousands of times and recompute the statistic. Works for medians and other statistics without formulas.</li>
   <li><b>Confounding</b>: the second half of the year is also hotter or cooler and has different holidays. A fair comparison adjusts for temperature and workdays, for example with regression (the IPMVP Option C approach used in energy performance contracts).</li></ul>`},
   {t:'w',v:'boot'},
   {t:'code',run:true,v:`import pandas as pd, numpy as np
from scipy import stats
bd = pd.read_csv("building_daily.csv").dropna()
w = bd[bd.is_workday == 1]
before, after = w[w.after_retrofit == 0].load_kWh, w[w.after_retrofit == 1].load_kWh
t, p = stats.ttest_ind(after, before, equal_var=False)
print(f"naive saving {before.mean() - after.mean():.0f} kWh/day, Welch p = {p:.2g}")

# adjust for temperature and occupancy with a regression baseline fitted BEFORE the retrofit
from sklearn.linear_model import LinearRegression
X = ["temp_C", "occupancy"]
base = LinearRegression().fit(w[w.after_retrofit == 0][X], before)
expected = base.predict(w[w.after_retrofit == 1][X])
saving = expected - after.values
boot = [np.random.default_rng(i).choice(saving, len(saving)).mean() for i in range(2000)]
print(f"adjusted saving {saving.mean():.0f} kWh/day, 95% bootstrap CI {np.percentile(boot, 2.5):.0f} to {np.percentile(boot, 97.5):.0f}")
print(f"that is {saving.mean() / expected.mean():.1%} of expected consumption")`},
   {t:'q',v:{q:'A t-test gives p = 0.0001 for a saving of 0.3 kWh/day on a 1,000 kWh/day building. What should the report say?',o:['A large, important saving','A statistically detectable but practically negligible saving','No saving'],a:1,why:'With lots of data tiny effects become “significant”. Always report the effect size and its interval.'}},
   {t:'q',v:{q:'Why fit the baseline model only on pre-retrofit data?',o:['To save time','So the model represents what the building would have used without the retrofit','Because post-retrofit data has errors'],a:1,why:'The counterfactual baseline must not see the effect you are measuring.'}},
   {t:'py',id:'p4d',title:'Confidence interval by formula',task:`<p>For workdays in <code>building_daily.csv</code> <b>before</b> the retrofit, compute the 95% confidence interval for the mean daily load using the t distribution. Store <code>lo</code> and <code>hi</code>.</p>`,
    starter:`import pandas as pd, numpy as np
from scipy import stats
bd = pd.read_csv("building_daily.csv")
x = bd[(bd.is_workday == 1) & (bd.after_retrofit == 0)].load_kWh
lo, hi = None, None
print(lo, hi)`,
    check:`import numpy as np
from scipy import stats
_n = len(x); _se = x.std(ddof=1) / np.sqrt(_n); _t = stats.t.ppf(0.975, _n - 1)
assert lo is not None and hi is not None, "set lo and hi"
assert abs(lo - (x.mean() - _t * _se)) < 0.5 and abs(hi - (x.mean() + _t * _se)) < 0.5, "use mean ± t(0.975, n-1) × s/√n"`,
    hint:'se = x.std(ddof=1) / np.sqrt(len(x)); t = stats.t.ppf(0.975, len(x) - 1).',
    solution:`se = x.std(ddof=1) / np.sqrt(len(x))
t = stats.t.ppf(0.975, len(x) - 1)
lo, hi = x.mean() - t * se, x.mean() + t * se`}]},
  {id:'l4e',lv:'e',title:'Time-series EDA: carpet plots, autocorrelation and decomposition',c:'t4-tsda',blocks:[
   {t:'html',v:`<p>Energy data has structure in time that ordinary plots hide:</p><ul>
   <li>A <b>carpet plot</b> (heat map of hour × day) shows daily and weekly patterns, holidays and faults at a glance.</li>
   <li><b>Autocorrelation</b> (ACF) at lag k is the correlation of the series with itself k steps earlier. Peaks at lag 24 and 168 hours reveal daily and weekly cycles, and tell you which lag features to use in forecasting.</li>
   <li><b>Decomposition</b> splits a series into trend + seasonal + residual (classical or STL). Large residuals are anomalies.</li></ul>`},
   {t:'w',v:'carpet'},
   {t:'code',run:true,v:`import pandas as pd, numpy as np, matplotlib.pyplot as plt
c = pd.read_csv("campus_hourly.csv", parse_dates=["timestamp"], index_col="timestamp").kW
acf = [c.autocorr(lag) for lag in range(1, 24 * 8)]
plt.figure(figsize=(9, 3))
plt.bar(range(1, 24 * 8), acf, width=1)
plt.xlabel("lag (hours)"); plt.ylabel("autocorrelation"); plt.title("Peaks at 24 h and 168 h: daily and weekly cycles")
plt.show()
trend = c.rolling(168, center=True).mean()
season = (c - trend).groupby([c.index.dayofweek, c.index.hour]).transform("mean")
resid = c - trend - season
print("largest residuals:")
print(resid.abs().sort_values(ascending=False).head(3).round(1))`},
   {t:'q',v:{q:'The ACF of hourly campus load has its highest peak at lag 168. What does that mean?',o:['A weekly cycle: this hour resembles the same hour last week','Random noise','A yearly trend'],a:0,why:'168 hours = 7 days.'}},
   {t:'py',id:'p4e',title:'Build the carpet-plot matrix',task:`<p>From <code>building_hourly.csv</code>, build <code>carpet</code>: a DataFrame with one row per <b>date</b> and 24 columns (hours 0–23) holding kWh. Then set <code>busiest_hour</code> to the hour (int) with the highest mean across all days.</p>`,
    starter:`import pandas as pd
h = pd.read_csv("building_hourly.csv", parse_dates=["timestamp"])
carpet = None
busiest_hour = None
print(carpet.shape if carpet is not None else None, busiest_hour)`,
    check:`assert carpet is not None, "carpet is None"
assert carpet.shape == (28, 24), f"expected shape (28, 24), got {carpet.shape}"
assert int(busiest_hour) == int(carpet.mean().idxmax()), "busiest_hour should be the column with the largest mean"`,
    hint:'h["date"] = h.timestamp.dt.date; h["hour"] = h.timestamp.dt.hour; carpet = h.pivot_table(index="date", columns="hour", values="kWh").',
    solution:`h["date"] = h.timestamp.dt.date
h["hour"] = h.timestamp.dt.hour
carpet = h.pivot_table(index="date", columns="hour", values="kWh")
busiest_hour = int(carpet.mean().idxmax())`}]}
 ],
 quiz:[
  {lv:'b',q:'Which command reports column types and non-null counts?',o:['df.info()','df.head()','df.plot()'],a:0,c:'t4-struct',l:'l4a'},
  {lv:'b',q:'Which plot is best for the distribution of daily kWh?',o:['Histogram','Pie chart','Line plot'],a:0,c:'t4-plots',l:'l4b'},
  {lv:'b',q:'Which plot shows energy share by end use with 4 categories?',o:['Bar or pie chart','Scatter plot','Q-Q plot'],a:0,c:'t4-plots',l:'l4b'},
  {lv:'b',q:'In a box plot, points beyond the whiskers usually mark…',o:['Mean values','Possible outliers','Missing values'],a:1,c:'t4-plots',l:'l4b'},
  {lv:'b',q:'df.isna().sum() tells you…',o:['Missing values per column','Duplicate rows','Column means'],a:0,c:'t4-struct',l:'l4a'},
  {lv:'i',q:'r = −0.9 between two variables means…',o:['No relationship','Strong negative linear relationship','Weak positive relationship'],a:1,c:'t4-feat',l:'l4c'},
  {lv:'i',q:'Which variable should you drop before modelling building load?',o:['Outdoor temperature','Meter serial number','Occupancy'],a:1,c:'t4-feat',l:'l4c'},
  {lv:'i',q:'Strong correlation between AC load and ice-cream sales proves…',o:['AC causes ice-cream sales','Nothing about causation; both may follow temperature','Ice cream causes AC use'],a:1,c:'t4-feat',l:'l4c'},
  {lv:'i',q:'Shapiro–Wilk gives p = 0.001. Conclusion?',o:['Data are likely normal','Data are unlikely to be normal','The test failed'],a:1,c:'t4-feat',l:'l4c'},
  {lv:'i',q:'Spearman correlation is computed on…',o:['Raw values','Ranks','Logarithms'],a:1,c:'t4-feat',l:'l4c'},
  {lv:'e',q:'Standard error of a mean from n = 100 days with s = 50 kWh?',n:5,tol:.01,c:'t4-infer',l:'l4d'},
  {lv:'e',q:'Which test compares two means without assuming equal variances?',o:['Welch’s t-test','Chi-square test','Shapiro–Wilk'],a:0,c:'t4-infer',l:'l4d'},
  {lv:'e',q:'Comparing consumption before and after a retrofit without adjusting for weather risks…',o:['Confounding','Overfitting','Leakage'],a:0,c:'t4-infer',l:'l4d'},
  {lv:'e',q:'The bootstrap estimates uncertainty by…',o:['Resampling the data with replacement','Adding Gaussian noise','Dropping outliers'],a:0,c:'t4-infer',l:'l4d'},
  {lv:'e',q:'An ACF peak at lag 24 in hourly data indicates…',o:['A daily cycle','A weekly cycle','No pattern'],a:0,c:'t4-tsda',l:'l4e'},
  {lv:'e',q:'In a decomposition, large residuals usually flag…',o:['Anomalies','The trend','The seasonal pattern'],a:0,c:'t4-tsda',l:'l4e'}
 ],
 act:{title:'Project 1 warm-up: EDA on building energy',v:`<p>Use <code>building_daily.csv</code> and <code>building_hourly.csv</code>. Produce: shape and types, missing values, describe(), a histogram, a box plot by weekday, a scatter against temperature, a correlation heat map, a carpet plot, and a retrofit savings estimate with a confidence interval. Finish with three sentences on what drives consumption. This mirrors and extends the Project 1 rubric.</p>`,
  code:`import pandas as pd, matplotlib.pyplot as plt
bd = pd.read_csv("building_daily.csv", parse_dates=["date"])
order = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"]
data = [bd[bd.weekday == d].load_kWh for d in order]
plt.figure(figsize=(8, 3.5)); plt.boxplot(data); plt.xticks(range(1, 8), [d[:3] for d in order])
plt.ylabel("kWh/day"); plt.title("Weekends use about half of a working day"); plt.show()`}}
);
