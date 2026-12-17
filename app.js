{
/* ---------- helpers ---------- */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(x,d=2)=>Number.isFinite(x)?x.toFixed(d):'–';
const rng=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gauss=r=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const sd=a=>{const m=mean(a);return Math.sqrt(a.reduce((s,x)=>s+(x-m)**2,0)/(a.length-1))};
const corr=(a,b)=>{const ma=mean(a),mb=mean(b);let n=0,da=0,db=0;for(let i=0;i<a.length;i++){n+=(a[i]-ma)*(b[i]-mb);da+=(a[i]-ma)**2;db+=(b[i]-mb)**2}return n/Math.sqrt(da*db)};
const quant=(a,q)=>{const s=[...a].sort((x,y)=>x-y),p=(s.length-1)*q,lo=Math.floor(p);return s[lo]+(s[Math.min(lo+1,s.length-1)]-s[lo])*(p-lo)};
const shuffle=(a,r=Math.random)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const T=window.T, LV={b:'Basic',i:'Intermediate',e:'Expert'}, LVS=['b','i','e'];

/* ---------- state (this browser only). Tracker is the single place to swap for SCORM or a database later. ---------- */
const KEY='eeeb4113-lp-v1';
const blank=()=>({v:2,name:'',mode:'full',diag:null,rec:{},done:{},checks:{},quiz:{},mastery:{},time:{},review:[],log:[],code:{},started:Date.now(),last:Date.now()});
let S=blank();
try{const raw=localStorage.getItem(KEY);if(raw){S=Object.assign(blank(),JSON.parse(raw));
  if(S.v<2){for(const t of T){const q=S.quiz[t.id];if(q){S.quiz[t.id+'-b']=q;delete S.quiz[t.id]}}S.v=2}}}catch(e){}
const Tracker={
  save(){S.last=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},
  event(type,detail){S.log.push({t:Date.now(),type,...detail});if(S.log.length>500)S.log.splice(0,S.log.length-500);this.save()},
  answer(id,ok,concept){const c=S.checks[id]||{ok:false,tries:0};c.tries++;if(ok)c.ok=true;S.checks[id]=c;
    if(concept){const m=S.mastery[concept]||{c:0,n:0};m.n++;if(ok)m.c++;S.mastery[concept]=m}
    this.event('answer',{id,ok,concept})},
  lessonDone(id,how){if(!S.done[id]){S.done[id]=Date.now();S.review=S.review.filter(x=>x!==id);this.event('lesson',{id,how})}},
  quiz(key,score,n,missed){const q=S.quiz[key]||{best:0,attempts:[]};q.attempts.push({t:Date.now(),score,n,missed});q.best=Math.max(q.best,score/n);S.quiz[key]=q;this.event('quiz',{key,score,n})}
};

/* ---------- foundations and readiness check ---------- */
const FOUND=[
 {id:'f1',fig:'kwkwh',title:'Numbers, averages and energy units',sub:'Mean, median, percentages, kW versus kWh',
  html:`<p><b>Mean</b> is the sum divided by the count. <b>Median</b> is the middle value once sorted, so one huge spike barely moves it. A <b>percentage change</b> is (new − old) ÷ old × 100.</p>
  <p><b>Power</b> (kW) is a rate: how fast energy is used right now. <b>Energy</b> (kWh) is power × time. A 2 kW air conditioner running 3 hours uses 2 × 3 = 6 kWh. Your bill charges for kWh; the grid must be sized for peak kW.</p>
  <div class="box ex"><h3>Worked example</h3><ol><li>Hourly household loads (kW): 0.4, 0.5, 3.2, 0.6, 0.5.</li><li>Mean = 5.2 ÷ 5 = 1.04 kW. Median = 0.5 kW.</li><li>The kettle spike (3.2) pulls the mean up, which is why engineers often report both.</li><li>Energy over those 5 hours = 5.2 kW × 1 h = 5.2 kWh.</li></ol></div>`,
  checks:[{q:'A 1.5 kW water heater runs for 40 minutes. How many kWh does it use?',n:1,tol:.02,unit:'kWh',why:'40 min = 2/3 h, so 1.5 × 0.667 = 1.0 kWh.'},
          {q:'Daily loads (kWh): 20, 21, 19, 22, 95. Which average better describes a typical day?',o:['Mean','Median','Both are the same'],a:1,why:'The 95 kWh day is an outlier. The median (21) ignores it; the mean (35.4) does not.'}]},
 {id:'f2',title:'Graphs, lines and slopes',sub:'Reading axes, y = mx + c',
  html:`<p>Every chart answers: what is on the x-axis (often time or an input), what is on the y-axis (the quantity measured), and what are the units?</p>
  <p>A straight line is <b>y = m·x + c</b>. The <b>slope m</b> is rise ÷ run: how much y changes when x increases by 1. The <b>intercept c</b> is y when x = 0.</p>
  <div class="box ex"><h3>Worked example</h3><ol><li>A building uses 900 kWh on a 26 °C day and 1,140 kWh on a 32 °C day.</li><li>Slope = (1140 − 900) ÷ (32 − 26) = 40 kWh per °C.</li><li>Intercept: 900 = 40 × 26 + c, so c = −140. Model: load = 40·T − 140.</li><li>Prediction for 30 °C: 40 × 30 − 140 = 1,060 kWh. This is linear regression in miniature (Topic 5).</li></ol></div>`,
  checks:[{q:'A line passes through (0, 2) and (4, 10). What is its slope?',n:2,tol:.01,why:'(10 − 2) ÷ (4 − 0) = 2.'},
          {q:'In load = 40·T − 140, what does 40 represent?',o:['Load at 0 °C','Extra kWh per extra °C','Average daily load'],a:1,why:'The slope is the change in y per unit change in x.'}]},
 {id:'f3',fig:'normal',title:'Spread, probability and the normal curve',sub:'Variance, standard deviation, chance',
  html:`<p><b>Standard deviation</b> (σ) measures how far values typically sit from the mean. Two feeders can have the same mean load but very different σ; the high-σ one is harder to plan for.</p>
  <p><b>Probability</b> runs from 0 (never) to 1 (certain). For independent events, multiply: two independent breakers each failing with p = 0.1 both fail with p = 0.01.</p>
  <p>Many measurement errors follow a bell-shaped <b>normal distribution</b>: about 68% of values fall within 1σ of the mean and 95% within 2σ.</p>
  <div class="box ex"><h3>Worked example</h3><ol><li>Voltage readings have mean 230 V and σ = 2 V.</li><li>95% of readings should sit within 230 ± 4 V, so 226 to 234 V.</li><li>A reading of 241 V is 5.5σ away: very unusual, worth flagging as a power quality event or a sensor fault.</li></ol></div>`,
  checks:[{q:'Which set has the larger standard deviation? A = [10, 10, 10, 10], B = [5, 15, 5, 15]',o:['A','B','They are equal'],a:1,why:'A has no spread at all (σ = 0). B swings 5 either side of 10.'},
          {q:'Mean PV output at noon is 400 kW with σ = 50 kW (roughly normal). About what share of noons fall between 300 and 500 kW?',o:['About 50%','About 68%','About 95%'],a:2,why:'300 to 500 is the mean ± 2σ, which holds about 95% of a normal distribution.'}]},
 {id:'f4',title:'Thinking like a programmer',sub:'Variables, conditions, loops, step-by-step logic',
  html:`<p>A <b>variable</b> is a named box holding a value. A <b>condition</b> chooses a path (if the temperature is above 30, switch the fan on). A <b>loop</b> repeats steps (for each hour of the day, add the energy used).</p>
  <p>Before writing Python, write the steps in plain words. If the steps are right, the code is just translation. Try changing the numbers below and press Run: this is real Python running in your browser.</p>`,
  code:`readings = [0.4, 0.5, 3.2, 0.6, 0.5]
peak, peak_hour = readings[0], 0
for hour, x in enumerate(readings):
    if x > peak:
        peak, peak_hour = x, hour
print("peak", peak, "kW at hour", peak_hour)`,
  checks:[{q:'x = 0. Repeat 3 times: x = x + 2. What is x at the end?',n:6,tol:0,why:'0 → 2 → 4 → 6.'},
          {q:'If temp > 30 then "fan on" else "fan off". temp = 30. Output?',o:['fan on','fan off'],a:1,why:'30 is not greater than 30, so the else branch runs. Boundary values catch many bugs.'}]}
];
const DIAG=[
 {q:'What is the mean of 3, 5 and 10?',n:6,tol:0,f:'f1'},
 {q:'A 2 kW heater runs for 3 hours. How much energy does it use?',o:['2 kWh','5 kWh','6 kWh','6 kW'],a:2,f:'f1'},
 {q:'A line goes through (0, 2) and (4, 10). Its slope is…',o:['2','4','8','2.5'],a:0,f:'f2'},
 {q:'For y = 3x + 5, what is y when x = 2?',n:11,tol:0,f:'f2'},
 {q:'Which data set is more spread out? A = [10, 10, 10, 10] or B = [5, 15, 5, 15]',o:['A','B','Same spread'],a:1,f:'f3'},
 {q:'Two independent relays each trip with probability 0.5. Probability both trip?',o:['1','0.5','0.25','0'],a:2,f:'f3'},
 {q:'x = 0, then repeat 3 times: x = x + 2. Final x?',n:6,tol:0,f:'f4'},
 {q:'If load > 100 then "alarm" else "normal". load = 100. Output?',o:['alarm','normal'],a:1,f:'f4'}
];
FOUND.forEach(f=>f.checks.forEach(q=>q.c=f.id));
const LESSON={},TOPIC_OF={};T.forEach(t=>t.lessons.forEach(l=>{LESSON[l.id]=l;TOPIC_OF[l.id]=t}));
const CONCEPT_NAME={};T.forEach(t=>t.lessons.forEach(l=>CONCEPT_NAME[l.c]=l.title));FOUND.forEach(f=>CONCEPT_NAME[f.id]=f.title);
const levelsOf=t=>LVS.filter(v=>t.lessons.some(l=>l.lv===v));
const lessonsAt=(t,v)=>t.lessons.filter(l=>l.lv===v);
const inRoute=v=>S.mode==='full'||v!=='e';

/* ---------- progress maths ---------- */
const PASS=.8, NEAR=.6;
const lvPassed=(t,v)=>(S.quiz[t.id+'-'+v]?.best||0)>=PASS;
const tStatus=t=>{const need=levelsOf(t).filter(inRoute);if(need.every(v=>lvPassed(t,v)))return'mastered';
  if(t.lessons.some(l=>S.done[l.id])||Object.keys(S.quiz).some(k=>k.startsWith(t.id+'-')))return'started';return'new'};
const pct=()=>{let tot=0,got=0;T.forEach(t=>levelsOf(t).filter(inRoute).forEach(v=>{const ls=lessonsAt(t,v);tot+=ls.length+2;got+=ls.filter(l=>S.done[l.id]).length+(lvPassed(t,v)?2:0)}));return tot?Math.round(got/tot*100):0};
const mastery=c=>{const m=S.mastery[c];return m&&m.n?m.c/m.n:null};
function nextStep(){
  if(!S.diag)return{title:'Take the 3-minute readiness check',why:'Eight quick questions decide which refreshers you need before Topic 1.',go:'#check'};
  const rf=FOUND.find(f=>S.rec[f.id]&&!S.done[f.id]);
  if(rf)return{title:'Refresher: '+rf.title,why:'Your readiness check showed a gap here. It takes about 10 minutes and makes the next topics much easier.',go:'#'+rf.id};
  if(S.review.length){const l=LESSON[S.review[0]];return{title:'Review: '+l.title,why:'You missed checkpoint questions on this in Topic '+TOPIC_OF[l.id].n+'. Revisit it, then retake the checkpoint.',go:'#'+l.id}}
  for(const t of T)for(const v of levelsOf(t).filter(inRoute)){if(lvPassed(t,v))continue;
    const l=lessonsAt(t,v).find(l=>!S.done[l.id]);
    if(l)return{title:`Topic ${t.n} · ${LV[v]}: ${l.title}`,why:t.goal,go:'#'+l.id};
    return{title:`Topic ${t.n} ${LV[v]} checkpoint`,why:`Lessons done. Score 80% to pass the ${LV[v]} level; anything you miss becomes a short review.`,go:`#quiz-${t.id}-${v}`}}
  return{title:'Route complete',why:S.mode==='full'?'Every level of every topic is mastered. Try the Python playground or retake checkpoints to stay sharp.':'Core route done. Switch the route to include Expert levels for the full challenge.',go:'#progress'};
}

/* ---------- Python in the browser (Pyodide) ---------- */
const PYV='0.29.3',PYURL=`https://cdn.jsdelivr.net/pyodide/v${PYV}/full/`,PYLOCAL=new URL('py/',location.href).href;
let pyP=null,pyLast='',pyBase='',dataReady=false;const pyListeners=new Set();
const pyStatus=msg=>{pyLast=msg;pyListeners.forEach(f=>f(msg))};
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>{s.remove();rej(new Error('could not load '+src))};document.head.appendChild(s)})}
const withTimeout=(p,ms,what)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error(what+' took longer than '+Math.round(ms/1000)+' seconds')),ms))]);
/* The page's own copy of Python stores .whl/.zip files as base64 text (the host serves only text types); decode them on the fly. */
{const _f=window.fetch.bind(window);window.fetch=async(u,o)=>{const s=typeof u==='string'?u:u instanceof URL?u.href:u&&u.url;
  if(s&&s.startsWith(PYLOCAL)&&/\.(whl|zip)$/.test(s.split('?')[0])){const opt=Object.assign({},o||{});delete opt.integrity;const r=await _f(s.split('?')[0]+'.b64.txt',opt);if(!r.ok)return r;
    const bin=atob((await r.text()).trim()),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Response(a,{status:200,headers:{'Content-Type':'application/octet-stream'}})}
  return _f(u,o)}}
async function reachable(base){try{const r=await withTimeout(fetch(base+'pyodide-lock.json',{cache:'force-cache'}),12000,'Contacting '+base);return r.ok}catch(e){return false}}
function getPy(){if(!pyP)pyP=(async()=>{const t0=Date.now();let stage='';const tick=setInterval(()=>{if(stage)pyStatus(stage+' '+Math.round((Date.now()-t0)/1000)+' s')},1000);
  const set=s=>{stage=s;pyStatus(s)};let lastErr=null,py=null;
  try{set('Connecting to the Python download…');
    const bases=(await reachable(PYURL))?[PYURL,PYLOCAL]:[PYLOCAL];
    for(const b of bases){try{set(b===PYURL?'Downloading Python (first run only, about 12 MB)…':'Loading the copy of Python stored with this page (about 12 MB)…');
        if(typeof loadPyodide!=='function')await withTimeout(loadScript(b+'pyodide.js'),30000,'Loading pyodide.js');
        py=await withTimeout(loadPyodide({indexURL:b}),180000,'Starting Python');pyBase=b;break}
      catch(e){lastErr=e;console.warn('Pyodide from',b,'failed:',e)}}
    if(!py)throw lastErr||new Error('Python did not start');
    py.runPython(`import os, warnings
os.environ["MPLBACKEND"] = "Agg"
warnings.filterwarnings("ignore", message=".*non-interactive.*")
warnings.filterwarnings("ignore", category=DeprecationWarning)`);
    return py}
  finally{clearInterval(tick);stage='';pyStatus('')}})().catch(e=>{pyP=null;throw e});return pyP}
const DATA_FILES=/meter_15min|building_daily|building_hourly|weather_hourly|pv_hourly|transformers\.csv|profiles\.csv|campus_hourly|scada\.db|os\.listdir/;
async function prepare(py,code){const msg=m=>{if(m&&!/already loaded/i.test(m))pyStatus(m.replace(/^Loading /,'Loading Python libraries: ').slice(0,140))};
  if(!dataReady&&DATA_FILES.test(code)){pyStatus('Creating the course datasets (first time only)…');await py.loadPackagesFromImports(window.DATA_PY,{messageCallback:msg});py.runPython(window.DATA_PY);dataReady=true}
  await py.loadPackagesFromImports(code,{messageCallback:msg});
  if(/matplotlib|plt\./.test(code))py.runPython(`import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as _plt
_plt.show = lambda *a, **k: None
_plt.rcParams.update({"figure.figsize": (8, 3.6), "figure.dpi": 90})`);
  pyStatus('')}
async function runPy(code,{ns,out,check}={}){
  const py=await getPy();let buf='';
  py.setStdout({batched:s=>{buf+=s+'\n'}});py.setStderr({batched:s=>{buf+=s+'\n'}});
  const g=ns||py.runPython('dict()');let err=null,figs=[];
  try{py.setStdout({batched:()=>{}});await prepare(py,code+'\n'+(check||''));py.setStdout({batched:s=>{buf+=s+'\n'}});
    await py.runPythonAsync(code,{globals:g});
    if(check)await py.runPythonAsync(check,{globals:g});
  }catch(e){err=String(e.message||e)}
  try{figs=py.runPython(`import sys
_r = []
if "matplotlib.pyplot" in sys.modules:
    import io, base64
    _p = sys.modules["matplotlib.pyplot"]
    for _n in _p.get_fignums():
        _b = io.BytesIO(); _p.figure(_n).savefig(_b, format="png", bbox_inches="tight"); _r.append(base64.b64encode(_b.getvalue()).decode())
    _p.close("all")
_r`).toJs()}catch(e){}
  return{text:buf,err,figs,ns:g}}
const tidyErr=e=>{const L=e.replace(/\s+$/,'').split('\n');let k=L.length-1;while(k>0&&!/^[A-Za-z_][\w.]*(Error|Exception|Exit|Interrupt|Warning)\b/.test(L[k]))k--;if(k===0&&!/Error|Exception/.test(L[0]))k=L.length-1;const exc=L.slice(k).join('\n');
  const fr=[];L.forEach((l,i)=>{if(l.includes('File "<exec>"')){fr.push(l.trim().replace('File "<exec>", ','Your code, '));if(L[i+1]&&!/^\s*File /.test(L[i+1]))fr.push('    '+L[i+1].trim())}});return (fr.length?fr.join('\n')+'\n':'')+exc};
/* ---------- line-by-line code explainer (plain English, works on edited code too) ---------- */
const XLIB={numpy:'NumPy, the library for fast arrays and maths',pandas:'pandas, the library for tables (DataFrames)','matplotlib.pyplot':'Matplotlib’s plotting tools',matplotlib:'Matplotlib, the plotting library',sqlite3:'sqlite3, which reads and writes small SQL databases',math:'the math module (square roots, logs, pi)',os:'the os module, for files and folders',io:'the io module, for in-memory files',random:'the random module',statistics:'the statistics module',datetime:'the datetime module, for dates and times',scipy:'SciPy, the scientific library','scipy.stats':'SciPy’s statistics tools',sklearn:'scikit-learn, the machine learning library',pyspark:'PySpark, the Python interface to Apache Spark','pyspark.sql':'Spark’s DataFrame tools',json:'the json module, for JSON text',re:'the re module, for text patterns',collections:'the collections module',functools:'the functools module',itertools:'the itertools module',time:'the time module',warnings:'the warnings module'};
const XF={print:'shows values in the output area',len:'counts how many items there are',sum:'adds up all the values',min:'finds the smallest value',max:'finds the largest value',abs:'gives the size of a number without its sign',round:'rounds a number',sorted:'returns the items in order, smallest first',range:'makes the sequence 0, 1, 2, … up to (not including) the number given',enumerate:'pairs each item with its position 0, 1, 2, …',zip:'pairs up items from two lists, side by side',list:'turns something into a list',dict:'makes a dictionary',set:'makes a set (duplicates removed), or, on a plot, sets several labels at once',int:'turns a value into a whole number',float:'turns a value into a decimal number',str:'turns a value into text',bool:'turns a value into True or False',type:'tells you the type of a value',isinstance:'checks whether a value is of a given type',repr:'shows the exact Python form of a value',input:'asks the user to type something',open:'opens a file',
 'read_csv':'reads a CSV file into a DataFrame (a table)','read_sql':'runs an SQL query and returns the result as a DataFrame','read_parquet':'reads a Parquet file into a DataFrame',DataFrame:'builds a table with named columns',Series:'builds a single labelled column of values',head:'shows the first few rows',tail:'shows the last few rows',info:'lists each column, its type and how many values are missing',describe:'summarises each numeric column: count, mean, std, min, quartiles, max',mean:'calculates the average',median:'finds the middle value',std:'calculates the standard deviation (spread)',var:'calculates the variance',count:'counts the non-missing values',mode:'finds the most common value',quantile:'finds a percentile (0.25 = first quartile)',corr:'calculates the correlation',agg:'calculates several summaries at once',idxmax:'gives the label (row) where the maximum occurs',idxmin:'gives the label (row) where the minimum occurs',argmax:'gives the position of the largest value',argmin:'gives the position of the smallest value',
 groupby:'splits the rows into groups that share a value, ready to summarise each group',resample:'regroups time-stamped data into new time steps (for example hourly)',rolling:'makes a moving window over the data (for example the last 24 hours)',shift:'moves values down by some steps, to compare each value with an earlier one',diff:'calculates the change from the previous value',pct_change:'calculates the percentage change from the previous value',cumsum:'keeps a running total',
 dropna:'removes rows (or values) that are missing',fillna:'fills missing values with something you choose',interpolate:'fills gaps by drawing a straight line between the neighbours',isna:'marks each value True if it is missing',notna:'marks each value True if it is present',where:'keeps values where a condition is true and blanks out (or replaces) the rest',clip:'limits values to a minimum and maximum',drop:'removes the rows or columns named',rename:'renames columns',astype:'converts values to another type',copy:'makes an independent copy, so changes do not affect the original',merge:'joins two tables on a shared column, like a database JOIN',concat:'stacks tables on top of each other (or side by side)',pivot_table:'reshapes data into a grid, summarising values for each row/column pair',melt:'reshapes a wide table into a long one',crosstab:'counts combinations of two categories',cut:'puts numbers into labelled bins (ranges)',sample:'picks random rows',sort_values:'sorts the rows by a column',value_counts:'counts how often each value appears',unique:'lists the distinct values',nunique:'counts the distinct values',set_index:'makes a column the row labels (index)',reset_index:'turns the row labels back into an ordinary column',to_datetime:'converts text into real dates and times',date_range:'makes a sequence of regular timestamps',tz_localize:'tells pandas which time zone the timestamps are in',tz_convert:'converts the timestamps to another time zone',between_time:'keeps only rows between two clock times',day_name:'gives the weekday name (Monday…)',apply:'runs a function on each item, row or group',map:'replaces each value using a function or lookup',to_numpy:'converts to a NumPy array',tolist:'converts to a plain Python list',items:'gives (key, value) pairs one at a time',keys:'gives the keys',values:'gives the values',get:'looks up a key, with a default if it is missing',setdefault:'gets a key’s value, creating it with a default if it is missing',append:'adds an item to the end of the list',extend:'adds several items to the end of the list',pop:'removes and returns an item',split:'cuts text into pieces',strip:'removes spaces from both ends of text',upper:'changes text to capitals',lower:'changes text to lower case',replace:'swaps one piece of text (or value) for another',join:'glues pieces of text together',format:'fills values into text',startswith:'checks how text begins',partition:'splits text at the first separator into three parts',
 array:'makes a NumPy array (a fast list of numbers)',arange:'makes evenly spaced numbers, like range but for NumPy',linspace:'makes a set number of evenly spaced values between two ends',zeros:'makes an array of zeros',ones:'makes an array of ones',sqrt:'square root',exp:'e to the power of the value',log:'natural logarithm',percentile:'finds the value below which a given percentage of the data lies',polyfit:'fits a straight line (or polynomial) through points',default_rng:'creates a random number generator; the seed makes results repeatable',normal:'draws random numbers from a normal (bell) curve',integers:'draws random whole numbers',choice:'picks random items',random:'draws random numbers between 0 and 1',reshape:'changes the array’s shape',
 figure:'starts a new figure (picture)',subplots:'creates a figure with one or more plot areas (axes)',plot:'draws a line plot',scatter:'draws a scatter plot (one dot per point)',bar:'draws a bar chart',hist:'draws a histogram (how many values fall in each range)',boxplot:'draws box plots',xlabel:'labels the x-axis',ylabel:'labels the y-axis',title:'adds a title',legend:'adds a key explaining each line',xticks:'sets the x-axis tick labels',tight_layout:'tidies the spacing so labels do not overlap',show:'displays the figure',set_xlabel:'labels the x-axis',set_ylabel:'labels the y-axis',set_title:'adds a title',axhline:'draws a horizontal line across the plot',
 connect:'opens a connection to a database file',execute:'runs an SQL command',fetchall:'collects all result rows',close:'closes it',
 train_test_split:'splits the data into a training set and a test set',fit:'trains the model on the data (learns its parameters)',predict:'uses the trained model to make predictions',predict_proba:'gives the predicted probability of each class',score:'measures how well the model does',transform:'applies a fitted transformation to data',fit_transform:'learns a transformation from the data and applies it',LinearRegression:'a straight-line regression model',LogisticRegression:'a logistic regression model, which predicts the probability of a class',DecisionTreeClassifier:'a decision-tree classifier',RandomForestClassifier:'a random forest: many decision trees voting',KNeighborsClassifier:'a k-nearest-neighbours classifier',KMeans:'the k-means clustering algorithm',StandardScaler:'rescales each feature to mean 0 and standard deviation 1',make_pipeline:'chains steps (for example scaling then a model) into one object',cross_val_score:'scores a model with k-fold cross-validation',StratifiedKFold:'splits data into k folds keeping the same share of each class in every fold',KFold:'splits data into k folds for cross-validation',GridSearchCV:'tries every combination of settings using cross-validation',mean_absolute_error:'calculates MAE, the average size of the errors',mean_squared_error:'calculates MSE, the average squared error',r2_score:'calculates R², the share of variation explained',recall_score:'calculates recall: the share of real positives that were caught',precision_score:'calculates precision: the share of alarms that were real',f1_score:'calculates the F1 score',roc_auc_score:'calculates the area under the ROC curve',confusion_matrix:'counts TP, FP, FN and TN',classification_report:'prints precision, recall and F1 for each class',silhouette_score:'measures how well separated the clusters are',permutation_importance:'measures how much each feature matters by shuffling it',export_text:'prints a decision tree as readable rules',from_predictions:'draws the curve straight from true labels and predictions',
 shapiro:'Shapiro-Wilk test: checks whether data looks normally distributed',ttest_ind:'t-test: checks whether two group means differ more than chance would explain',ppf:'finds the value for a given probability (inverse of the cumulative distribution)',autocorr:'correlation of the series with itself shifted by a lag',
 builder:'starts building a Spark session',appName:'names the Spark job',getOrCreate:'starts Spark (or reuses a running session)',parquet:'reads Parquet files',groupBy:'groups rows in Spark',col:'refers to a column by name',filter:'keeps only rows that meet a condition',withColumn:'adds or replaces a column'};
const XATTR={index:'the row labels',columns:'the column names',shape:'the (rows, columns) size',dtypes:'the type of each column',loc:'selects rows and columns by label',iloc:'selects rows and columns by position',dt:'date-and-time tools for a column of timestamps',str:'text tools for a column of strings',hour:'the hour (0–23)',dayofweek:'the day of the week (Monday = 0)',day_of_week:'the day of the week (Monday = 0)',month:'the month number',date:'the calendar date',T:'the table flipped (rows ↔ columns)',size:'the number of items',coef_:'the learned coefficients (weights)',intercept_:'the learned intercept',feature_importances_:'how much each feature was used',cluster_centers_:'the cluster centres',labels_:'the cluster each point was assigned to',inertia_:'the total squared distance of points to their centres',values:'the values as a plain NumPy array',best_params_:'the best settings found by the search',best_score_:'the best cross-validation score',pvalue:'the p-value (small = unlikely to be chance)'};
const XSQL=[[/^\s*SELECT\b/i,'SELECT chooses which columns (or calculations) the query returns.'],[/^\s*FROM\b/i,'FROM names the table the rows come from.'],[/^\s*(LEFT\s+|INNER\s+)?JOIN\b/i,'JOIN brings in rows from a second table that match on the ON condition.'],[/^\s*ON\b/i,'ON says which columns must match for rows to be joined.'],[/^\s*WHERE\b/i,'WHERE keeps only rows that meet the condition.'],[/^\s*GROUP\s+BY\b/i,'GROUP BY puts rows with the same value together so each group gets one summary row.'],[/^\s*HAVING\b/i,'HAVING filters the groups after they are summarised.'],[/^\s*ORDER\s+BY\b/i,'ORDER BY sorts the result (DESC = largest first).'],[/^\s*LIMIT\b/i,'LIMIT keeps only the first few result rows.'],[/^\s*CREATE\b/i,'CREATE makes a new table.'],[/^\s*INSERT\b/i,'INSERT adds rows to a table.'],[/^\s*UNION\b/i,'UNION stacks the results of two queries.'],[/^\s*WITH\b/i,'WITH defines a named sub-query to use below.']];
const XSQLF=[[/\bAVG\(/i,'AVG = average'],[/\bMAX\(/i,'MAX = largest'],[/\bMIN\(/i,'MIN = smallest'],[/\bSUM\(/i,'SUM = total'],[/\bCOUNT\(/i,'COUNT = number of rows'],[/\bROUND\(/i,'ROUND = round off'],[/\bAS\b/i,'AS gives the result a new name'],[/\bOVER\s*\(/i,'OVER (…) makes a window calculation across neighbouring rows']];
const opsText=s=>s.replace(/\s*==\s*/g,' equals ').replace(/\s*!=\s*/g,' is not ').replace(/\s*>=\s*/g,' is at least ').replace(/\s*<=\s*/g,' is at most ').replace(/\s+>\s+/g,' is greater than ').replace(/\s+<\s+/g,' is less than ').replace(/\bnot in\b/g,'is not in').replace(/\band\b/g,'and').replace(/\bor\b/g,'or');
function topSplit(s,ch){const out=[];let d=0,q=null,cur='';for(let i=0;i<s.length;i++){const c=s[i];if(q){cur+=c;if(c===q&&s[i-1]!=='\\')q=null;continue}if(c==='"'||c==="'"){q=c;cur+=c;continue}if('([{'.includes(c))d++;if(')]}'.includes(c))d--;if(c===ch&&d===0){out.push(cur);cur=''}else cur+=c}out.push(cur);return out.map(x=>x.trim())}
function topAssign(s){let d=0,q=null;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c===q&&s[i-1]!=='\\')q=null;continue}if(c==='"'||c==="'"){q=c;continue}if('([{'.includes(c))d++;else if(')]}'.includes(c))d--;else if(c==='='&&d===0&&s[i+1]!=='='&&!'=!<>'.includes(s[i-1])){const op='+-*/%'.includes(s[i-1])?s[i-1]+'=':s[i-1]==='/'&&s[i-2]==='/'?'//=':'=';return{l:s.slice(0,op==='='?i:i-1).trim(),r:s.slice(i+1).trim(),op}}}return null}
function stripComment(s){let q=null;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c===q&&s[i-1]!=='\\')q=null;continue}if(c==='"'||c==="'"){q=c;continue}if(c==='#')return[s.slice(0,i).trimEnd(),s.slice(i+1).trim()]}return[s,null]}
const callsIn=s=>{const seen=[],re=/(\.?)([A-Za-z_][\w]*)\s*\(/g;let m;while((m=re.exec(s.replace(/(["'])(?:\\.|(?!\1).)*\1/g,'""'))))if(XF[m[2]]&&!seen.includes(m[2])&&!['if','for','while','return'].includes(m[2]))seen.push(m[2]);return seen};
const attrsIn=s=>{const seen=[],re=/\.([A-Za-z_]\w*)\b(?!\s*\()/g;let m;while((m=re.exec(s.replace(/(["'])(?:\\.|(?!\1).)*\1/g,'""'))))if(XATTR[m[1]]&&!seen.includes(m[1]))seen.push(m[1]);return seen};
function fmtSpecs(s){const out=[];const re=/\{[^{}:]*:([^{}]+)\}/g;let m;while((m=re.exec(s))){const sp=m[1];if(/%$/.test(sp))out.push(`:${sp} shows it as a percentage`);else if(/\.\d+f$/.test(sp))out.push(`:${sp} shows ${sp.match(/\.(\d+)f/)[1]} decimal places`);else if(/,/.test(sp))out.push(`:${sp} adds thousands separators`);else if(/^\d+s?$/.test(sp))out.push(`:${sp} pads it to ${parseInt(sp)} characters wide`);else if(/^\d+d$/.test(sp))out.push(`:${sp} shows a whole number ${parseInt(sp)} characters wide`);else out.push(`:${sp} controls how it is formatted`)}return[...new Set(out)]}
let XUSER=new Set();
function descExpr(e){e=e.trim();if(!e)return'nothing';const um=e.match(/^([A-Za-z_]\w*)\((.*)\)$/);if(um&&XUSER.has(um[1])&&/^[A-Z]/.test(um[1]))return`a new ${um[1]} object made from the class above${um[2].trim()?', with '+um[2].trim():''}`;if(um&&XUSER.has(um[1]))return`the result of calling your function ${um[1]}${um[2].trim()?' with '+um[2].trim():''}`;
  if(/\([^()]*[<>]=?[^()]*\)\.sum\(\)/.test(e)&&!/[+*/]/.test(e.replace(/\([^()]*\)/g,'')))return'a count of how many values meet the condition in brackets (each True counts as 1)';
  if(/^[\[{(]/.test(e)&&(e.split(/[\[{(]/).length!==e.split(/[\]})]/).length))return e[0]==='['?'a list of values (it continues on the next lines)':e[0]==='{'?'a dictionary (it continues on the next lines)':'a group of values (continues on the next lines)';
  if(/^f["']/.test(e)){const sp=fmtSpecs(e);return'a formatted text (an f-string): each {…} is replaced by the value inside it'+(sp.length?' ('+sp.join('; ')+')':'')}
  if(/^(np\.nan|float\("nan"\))$/.test(e))return'NaN, the marker for a missing value';
  if(topSplit(e,',').length>1&&!(/^[\[{(]/.test(e)&&topSplit(e.slice(1),',').length===1))return topSplit(e,',').join(' and ');
  if(/^("""|''')/.test(e)&&e.length<4)return'a multi-line text that starts here and ends at the closing '+e+' (here it holds an SQL query)';
  if(/^-?\d[\d_]*(\.\d+)?(e-?\d+)?$/.test(e))return'the number '+e;
  if(/^(["']).*\1$/.test(e))return'the text '+e;
  if(e==='True'||e==='False')return'the value '+e+(e==='True'?' (yes)':' (no)');if(e==='None')return'None (no value yet)';
  if(e.startsWith('[')&&e.endsWith(']'))return / for /.test(e)?'a new list built by looping over items inside the brackets (a list comprehension)':e==='[]'?'an empty list':'a list (an ordered collection) of values';
  if(e.startsWith('{')&&e.endsWith('}'))return e==='{}'?'an empty dictionary':/ for /.test(e)?'a dictionary built by a loop (a dictionary comprehension)':topSplit(e.slice(1,-1),',')[0].includes(':')?'a dictionary: each key (left of the colon) is paired with a value':'a set: a collection that keeps only unique values';
  if(e.startsWith('(')&&e.endsWith(')')&&topSplit(e.slice(1,-1),',').length>1)return'a tuple (a fixed group) of values';
  if(/^lambda\b/.test(e))return'a small unnamed function (a lambda)';
  const c=callsIn(e),a=attrsIn(e);let s='';
  if(c.length)s='the result of '+c.slice(0,3).map(n=>`${n}(), which ${XF[n]}`).join(', then ')+(c.length>3?', and more':'');
  else if(a.length)s=a.slice(0,2).map(n=>`.${n}, ${XATTR[n]}`).join('; ');
  else if(/^[A-Za-z_]\w*$/.test(e))s='the value of '+e;
  else if(/\[[^\]]+\]/.test(e)&&/^[A-Za-z_][\w.]*\[/.test(e))s=`a selection from ${e.split('[')[0]} (the part inside [ ] picks which items, rows or columns)`;
  else if(/[+\-*/%]/.test(e))s='a calculation';
  else s='the expression '+e;
  if(!c.length&&a.length&&/[+\-*/]/.test(e.replace(/\[[^\]]*\]/g,'')))s='a calculation using '+a.map(n=>'.'+n).join(' and ')+' ('+XATTR[a[0]]+')';
  if(c.length&&/[+\-*/]/.test(e.replace(/\([^()]*\)/g,'')))s+=', used in a calculation';
  const ax=e.match(/axis\s*=\s*([01])/);if(ax)s+=ax[1]==='1'?' (axis=1 means across each row)':' (axis=0 means down each column)';
  return s}
function xLine(line,st){const ind=line.match(/^\s*/)[0].length,t=line.trim();
  if(st.tq){const end=t.includes(st.tq);if(end)st.tq=null;const sql=XSQL.find(x=>x[0].test(t));const fn=XSQLF.filter(x=>x[0].test(t)).map(x=>x[1]);
    return (sql?sql[1]:end?'End of the multi-line text.':st.sql?'Part of the SQL query.':'Part of the multi-line text.')+(fn.length?' '+fn.join('; ')+'.':'')}
  if(!t)return null;
  if(/^("""|''').*("""|''')$/.test(t)&&t.length>6)return'A docstring: a short description of this class or function, for people reading the code. Python stores it but does not run it.';
  if(t.startsWith('#'))return'A comment: Python skips it. It is a note for people reading the code.';
  let [code,cm]=stripComment(t);let x='';
  const tqm=code.match(/("""|''')/);if(tqm&&(code.split(tqm[1]).length-1)%2===1){st.tq=tqm[1];st.sql=/sql|query|SELECT/i.test(code)}
  if(st.depth>0){x='Continues the statement from the line above'+(callsIn(code).length?': '+descExpr(code):'')+'.'}
  else if(/^import\s/.test(code)){x=topSplit(code.slice(7),',').map(p=>{const [m,al]=p.split(/\s+as\s+/);return`Loads ${XLIB[m]||'the '+m+' library'}${al?` and gives it the short name ${al}, so later lines can write ${al}.something`:''}`}).join('. ')+'.'}
  else if(/^from\s+\S+\s+import\s/.test(code)){const [,m,names]=code.match(/^from\s+(\S+)\s+import\s+(.+)$/);const ns=names.replace(/[()]/g,'').split(',').map(n=>n.trim().split(/\s+as\s+/)[0]).filter(Boolean);x=`From ${XLIB[m]||XLIB[m.split('.')[0]]||'the '+m+' library'}, brings in ${ns.join(', ')} so they can be used by name.`+(ns.filter(n=>XF[n]).length?' '+ns.filter(n=>XF[n]).slice(0,3).map(n=>`${n}: ${XF[n]}.`).join(' '):'')}
  else if(/^def\s/.test(code)){const m=code.match(/^def\s+(\w+)\s*\((.*)\)\s*(->.*)?:/);if(m)XUSER.add(m[1]);x=m?`Defines a function named ${m[1]}${m[2].trim()?` that takes ${m[2].split(',').length===1?'the input '+m[2].trim():'the inputs '+m[2].trim()}`:' with no inputs'}. The indented lines below are its steps; they run only when the function is called.`:'Defines a function.'}
  else if(/^class\s/.test(code)){XUSER.add(code.match(/^class\s+(\w+)/)[1]);x=`Defines a class named ${code.match(/^class\s+(\w+)/)[1]}: a blueprint for objects that bundle data with the functions (methods) that work on it.`}
  else if(/^return\b/.test(code))x=code==='return'?'Ends the function.':`Ends the function and sends back ${descExpr(code.slice(6))}.`;
  else if(/^for\s/.test(code)){const m=code.match(/^for\s+(.+?)\s+in\s+(.+):$/);if(m){const v=m[1],it=m[2];let r;
      if(/^range\(/.test(it))r=`A loop: repeats the indented lines ${it.replace(/^range\((.*)\)$/,'$1').split(',').length===1?it.slice(6,-1)+' times':'for each number in '+it}, with ${v} counting 0, 1, 2, …`;
      else if(/\.items\(\)$/.test(it))r=`A loop over every key-value pair in ${it.replace('.items()','')}: ${v.split(',')[0].trim()} is the key and ${(v.split(',')[1]||'').trim()} is its value each time round`;
      else if(/^enumerate\(/.test(it))r=`A loop over ${it.slice(10,-1)}: each time round, ${v.split(',')[0].trim()} is the position (0, 1, 2, …) and ${(v.split(',')[1]||'').trim()} is the item`;
      else if(/^zip\(/.test(it))r=`A loop that walks through ${it.slice(4,-1)} side by side, taking one item from each`;
      else r=`A loop: takes each item of ${it} in turn, calls it ${v}, and runs the indented lines below for it`;x=r+'.'}else x='A loop over a sequence.'}
  else if(/^while\s/.test(code))x=`A loop: keeps repeating the indented lines as long as ${opsText(code.slice(6,-1))} is true.`;
  else if(/^if\s/.test(code))x=`Checks whether ${opsText(code.slice(3,-1))}. Only if that is true does Python run the indented lines below.`;
  else if(/^elif\s/.test(code))x=`Otherwise, checks whether ${opsText(code.slice(5,-1))}; if so, runs the indented lines below.`;
  else if(/^else\s*:/.test(code))x='Otherwise (none of the checks above were true), runs the indented lines below.';
  else if(/^try\s*:/.test(code))x='Tries the indented lines below; if one raises an error, Python jumps to the except part instead of stopping.';
  else if(/^except\b/.test(code))x=`If an error${/except\s+(\w+)/.test(code)?' of type '+code.match(/except\s+(\w+)/)[1]:''} happened above, runs these lines instead of crashing.`;
  else if(/^finally\s*:/.test(code))x='Runs the lines below whether or not an error happened.';
  else if(/^with\s/.test(code))x=`Opens ${descExpr(code.slice(5).split(/\s+as\s+/)[0])}${/\sas\s/.test(code)?' and calls it '+code.match(/\sas\s+(\w+)/)[1]:''}; it is closed automatically after the indented lines.`;
  else if(/^assert\s/.test(code)){const p=topSplit(code.slice(7),',');x=`A check: if ${opsText(p[0])} is not true, Python stops with an error${p[1]?' showing the message '+p[1]:''}. Used to test your code.`}
  else if(/^raise\b/.test(code))x='Stops with an error on purpose, because something is wrong (for example an impossible input).';
  else if(code==='pass')x='Does nothing; a placeholder where Python needs a line.';else if(code==='break')x='Leaves the loop immediately.';else if(code==='continue')x='Skips to the next round of the loop.';
  else if(/^print\(/.test(code)&&code.endsWith(')')){const args=topSplit(code.slice(6,-1),',').filter(a=>!/^(sep|end)=/.test(a));x=`Shows ${args.length>1?args.length+' things, separated by spaces: '+args.slice(0,3).map(descExpr).join('; ')+(args.length>3?'; …':''):descExpr(args[0]||'')} in the output below.`}
  else{const as=topAssign(code);if(as){const {l,r,op}=as;
      if(op!=='=')x=`Updates ${l}: ${op==='+='?'adds':op==='-='?'subtracts':op==='*='?'multiplies it by':'divides it by'} ${descExpr(r)}${op==='+='?' to it':op==='-='?' from it':''}.`;
      else if(/^[A-Za-z_]\w*$/.test(l)){x=st.vars.has(l)?`Changes ${l}: it now holds ${descExpr(r)}.`:`Creates a variable called ${l} holding ${descExpr(r)}.`;st.vars.add(l)}
      else if(topSplit(l,',').length>1){topSplit(l,',').forEach(v=>st.vars.add(v));x=`Unpacks: gives ${topSplit(l,',').join(' and ')} their values in one step (first to first, second to second). The values are ${descExpr(r)}.`}
      else if(/\.loc\[.+\]$/.test(l)){const inner=topSplit(l.slice(l.indexOf('.loc[')+5,-1),',');x=`Changes selected cells of ${l.split('.loc')[0]}: rows where ${opsText(inner[0])}${inner[1]?', column '+inner[1]:''}. They are set to ${descExpr(r)}.`}
      else if(/^[\w.]+\[.+\]$/.test(l)){const obj=l.split('[')[0],key=l.slice(l.indexOf('[')+1,-1);x=`Sets ${/df|data|frame|^d$|^w$|^h$|wx|tbl|^m$|rows/i.test(obj)&&/^["']/.test(key)?'the column '+key+' of the table '+obj:'the entry '+key+' of '+obj} to ${descExpr(r)}. If it did not exist, it is created.`}
      else if(/^[\w]+\.\w+$/.test(l))x=`Sets the attribute ${l.split('.')[1]} of ${l.split('.')[0]} to ${descExpr(r)}.`;
      else x=`Stores ${descExpr(r)} in ${l}.`}
    else{const c=callsIn(code);x=c.length?`Calls ${c.slice(0,3).map(n=>`${n}(), which ${XF[n]}`).join('; then ')}.`:'Runs this line.'}}
  for(const ch of code.replace(/(["'])(?:\\.|(?!\1).)*\1/g,'""'))st.depth+='([{'.includes(ch)?1:')]}'.includes(ch)?-1:0;if(st.depth<0)st.depth=0;
  while(st.stack.length&&st.stack.at(-1).ind>=ind)st.stack.pop();const encl=st.stack.at(-1);
  if(encl&&ind>encl.ind&&!/^(Otherwise|If an error|Runs the lines|Continues)/.test(x))x+=' '+encl.lab;
  if(/:\s*$/.test(code)&&!st.depth){const kw=code.split(/[\s:(]/)[0];const lab={def:`(Step inside the function ${(code.match(/^def\s+(\w+)/)||[])[1]}.)`,for:'(Repeated each time round the loop.)',while:'(Repeated while the condition holds.)',if:'(Runs only if the check is true.)',elif:'(Runs only if this check is true.)',else:'(Runs only if no check above was true.)',try:'(Tried first.)',except:'(Runs only if there was an error.)',with:'(Runs while the resource is open.)',class:'(Part of the class.)'}[kw];if(lab)st.stack.push({ind,lab})}
  if(cm)x+=` The note after # is a comment: “${cm}”.`;
  return x}
function explainCode(code){const st={tq:null,sql:false,depth:0,vars:new Set(),stack:[]};XUSER=new Set();return code.split('\n').map((l,i)=>({n:i+1,c:l,x:xLine(l,st)})).filter(r=>r.x!==null)}
const xplHTML=code=>`<div class="xr xh"><span>Line</span><span>Code</span><span>What it does</span></div>`+explainCode(code).map(r=>`<div class="xr"><span class="xn">${r.n}</span><code>${esc(r.c.trim())||' '}</code><span>${esc(r.x)}</span></div>`).join('');
function bindXpl(box,getCode,open){const btn=box.querySelector('.xb'),pan=box.querySelector('.xpl');if(!btn||!pan)return;const draw=()=>{pan.innerHTML=xplHTML(getCode())};
  const set=o=>{pan.hidden=!o;btn.setAttribute('aria-expanded',o);btn.textContent=o?'Hide explanations':'Explain each line';if(o)draw()};
  btn.onclick=()=>{set(pan.hidden);S.xpl=!pan.hidden;Tracker.save()};const ta=box.querySelector('textarea');let tm;if(ta)ta.addEventListener('input',()=>{if(pan.hidden)return;clearTimeout(tm);tm=setTimeout(draw,350)});set(open)}
const xplOpen=()=>S.xpl!==false;

function editor(id,code){const rows=Math.min(30,code.split('\n').length+1);
  return `<textarea class="ed" id="${id}" spellcheck="false" autocapitalize="off" autocomplete="off" rows="${rows}" aria-label="Python code">${esc(code)}</textarea>`}
document.addEventListener('keydown',e=>{if(e.target.classList?.contains('ed')){
  if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();const t=e.target,s=t.selectionStart;t.setRangeText('    ',s,t.selectionEnd,'end')}
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();t_run(e.target)}}});
function t_run(ta){const b=ta.closest('.runner')?.querySelector('button.run,button.chk');if(b)b.click()}
function showOut(el,r,extra=''){el.hidden=false;
  el.innerHTML=(r.text?`<pre class="out">${esc(r.text.replace(/\n+$/,''))}</pre>`:'')+(r.err?`<pre class="out err">${esc(tidyErr(r.err))}</pre>`:'')+r.figs.map(f=>`<img alt="Plot output" src="data:image/png;base64,${f}">`).join('')+extra+(!r.text&&!r.err&&!r.figs.length&&!extra?'<p class="note">Ran with no output. Add print(...) to see values.</p>':'')}
function runnerHTML(id,code,label){return `<div class="runner" data-rid="${id}"><div class="row bar2"><span class="note">${label||'Python · edit and run'}</span><span class="row"><button class="run p">Run ▶</button><button class="rst">Reset</button><button class="cp">Copy</button></span></div>${editor('ed-'+id,S.code[id]??code)}<div class="xbar"><button class="xb" type="button" aria-expanded="false">Explain each line</button></div><div class="xpl" hidden></div><div class="pst note" aria-live="polite"></div><div class="pout" hidden></div></div>`}
function bindRunner(root,id,orig,{ex}={}){const box=root.querySelector(`[data-rid="${id}"]`);if(!box)return;const ta=box.querySelector('textarea'),st=box.querySelector('.pst'),out=box.querySelector('.pout');
  const L=m=>{st.textContent=m};pyListeners.add(L);if(pyLast)L(pyLast);
  bindXpl(box,()=>ta.value,xplOpen());
  box.addEventListener('pointerenter',()=>{if(!pyP)getPy().catch(()=>{})},{once:true});ta.addEventListener('focus',()=>{if(!pyP)getPy().catch(()=>{})},{once:true});
  ta.addEventListener('input',()=>{S.code[id]=ta.value;Tracker.save();ta.rows=Math.min(30,ta.value.split('\n').length+1)});
  box.querySelector('.rst').onclick=()=>{ta.value=orig;ta.dispatchEvent(new Event('input'));delete S.code[id];Tracker.save()};
  const cpb=box.querySelector('.cp');if(cpb)cpb.onclick=async e=>{try{await navigator.clipboard.writeText(ta.value);e.target.textContent='Copied'}catch(err){e.target.textContent='Select to copy'}setTimeout(()=>e.target.textContent='Copy',1500)};
  const go=async(check)=>{const btns=box.querySelectorAll('button');btns.forEach(b=>b.disabled=true);L(pyLast||(pyP?'Running…':'Starting Python…'));
    try{const r=await runPy(ta.value,{check:check||null});L('');
      if(check){const ok=!r.err;const msg=ok?'<div class="fb ok">All checks passed. Well done.</div>':`<div class="fb bad">${esc(/AssertionError/.test(r.err)?'Not yet: '+(r.err.trim().split('\n').pop().replace(/^AssertionError:?\s*/,'')||'a check failed'):'Your code raised an error (see above). Fix it and check again.')}</div>`;
        if(/AssertionError/.test(r.err||''))r.err=null;showOut(out,r,msg);ex.onResult(ok)}
      else showOut(out,r);Tracker.event('run',{id,ok:!r.err})}
    catch(e){L('');out.hidden=false;out.innerHTML=`<div class="fb bad"><b>Python could not start.</b> ${esc(e.message||String(e))}. Press Run to try again. If it keeps failing, copy the code into Jupyter or Google Colab, and tell your lecturer what this message says.</div>`;Tracker.event('pyfail',{msg:String(e.message||e).slice(0,200)})}
    btns.forEach(b=>b.disabled=false)};
  box.querySelector('.run').onclick=()=>go(ex?null:null);
  if(ex)box.querySelector('.chk').onclick=()=>go(ex.check)}
function exerciseHTML(b,id){const done=S.checks[id]?.ok;return `<div class="box ex2" id="x-${id}"><h3>Coding exercise: ${esc(b.title)} ${done?'<span class="tag ok">passed</span>':''}</h3>${b.task}
  <div class="runner" data-rid="${id}"><div class="row bar2"><span class="note">Write your answer, then Check. Ctrl + Enter runs.</span><span class="row"><button class="run">Run ▶</button><button class="chk p">Check ✓</button><button class="rst">Reset</button></span></div>${editor('ed-'+id,S.code[id]??b.starter)}<div class="xbar"><button class="xb" type="button" aria-expanded="false">Explain each line</button></div><div class="xpl" hidden></div><div class="pst note" aria-live="polite"></div><div class="pout" hidden></div></div>
  <div class="row" style="margin-top:8px"><button class="hint">Hint</button><button class="sol" ${S.checks[id]?.tries>=2||done?'':'hidden'}>Show a solution</button></div><div class="hintx fb" hidden></div></div>`}
function bindExercise(root,b,id,concept){const box=root.querySelector('#x-'+id);if(!box)return;
  const ex={check:b.check,onResult:ok=>{Tracker.answer(id,ok,concept);meter();if(S.checks[id].tries>=2||ok)box.querySelector('.sol').hidden=false;if(ok&&!box.querySelector('h3 .tag'))box.querySelector('h3').insertAdjacentHTML('beforeend',' <span class="tag ok">passed</span>')}};
  box.querySelector('.runner').insertAdjacentHTML('afterbegin','');
  bindRunner(box,id,b.starter,{ex});
  box.querySelector('.hint').onclick=()=>{const h=box.querySelector('.hintx');h.hidden=false;h.textContent=b.hint};
  box.querySelector('.sol').onclick=()=>{const h=box.querySelector('.hintx');h.hidden=false;h.innerHTML='<p class="note">One possible solution (try to understand it, then retype it yourself):</p><pre><code>'+esc(b.solution)+'</code></pre>'}}

/* ---------- questions ---------- */
const app=$('#app');
function meter(){const p=pct();$('#mtxt').textContent=p+'% complete';$('#mbar').style.width=p+'%'}
function navOn(v){$$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.v===v))}
const optsHTML=(q,id)=>q.o?`<div class="opts" role="group">${q.o.map((o,i)=>`<button data-q="${id}" data-i="${i}">${esc(o)}</button>`).join('')}</div>`
  :`<div class="row"><label class="sr" for="in-${id}">Answer</label><input type="number" step="any" id="in-${id}" inputmode="decimal" style="max-width:180px"> ${q.unit?esc(q.unit):''}<button data-qn="${id}">Check</button></div>`;
const isRight=(q,v)=>q.o?v===q.a:Math.abs(v-q.n)<=(q.tol||0)+1e-9;
let QREG={};
function qBlock(q,id,concept,opts={}){QREG[id]={q,concept,...opts};const prev=S.checks[id];
  return `<div class="q" id="q-${id}"><div class="stem">${esc(q.q)}</div>${optsHTML(q,id)}<div class="fb" hidden></div>${prev?.ok?'<p class="note">Answered correctly before.</p>':''}</div>`}
function answerCheck(id,v,btn){const R=QREG[id];if(!R)return;const ok=isRight(R.q,v);
  const box=$('#q-'+id),fb=box.querySelector('.fb');
  if(R.q.o){box.querySelectorAll('.opts button').forEach(b=>b.classList.remove('ok','bad'));btn.classList.add(ok?'ok':'bad')}
  Tracker.answer(id,ok,R.concept);
  let msg=ok?'Correct. ':'Not quite. ';if(R.q.why)msg+=R.q.why;else if(!ok&&!R.q.o)msg+='The answer is '+R.q.n+'.';
  fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');fb.innerHTML=esc(msg);
  if(!ok){const t=R.topic&&T.find(x=>x.id===R.topic);const f=t&&t.pre.find(p=>!S.done[p]);
    if(S.checks[id].tries>=2&&f){const F=FOUND.find(x=>x.id===f);fb.innerHTML+=` <br><a href="#${f}">Struggling? Try the refresher “${esc(F.title)}” first.</a>`}}
  if(R.onAns)R.onAns(ok);meter()}
app.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.q&&QREG[b.dataset.q]&&!QREG[b.dataset.q].quiz)answerCheck(b.dataset.q,+b.dataset.i,b);
  if(b.dataset.qn&&QREG[b.dataset.qn]&&!QREG[b.dataset.qn].quiz){const v=parseFloat($('#in-'+b.dataset.qn).value);if(Number.isFinite(v))answerCheck(b.dataset.qn,v,b)}});

/* ---------- SVG charts ---------- */
const DRAW=new Map();
const chartRO=new ResizeObserver(es=>es.forEach(e=>{const f=DRAW.get(e.target);if(f)f()}));
function niceTicks(a,b,n){const span=b-a,step0=span/n,mag=10**Math.floor(Math.log10(step0)),err=step0/mag;const step=(err>=7.5?10:err>=3.5?5:err>=1.5?2:1)*mag;
  const out=[];for(let v=Math.ceil(a/step)*step;v<=b+1e-9;v+=step)out.push(+v.toFixed(10));return out}
const fmtTick=v=>Math.abs(v)>=1000?(v/1000).toFixed(Math.abs(v)%1000?1:0)+'k':(Math.abs(v)<1&&v!==0?v.toFixed(2):String(+v.toFixed(2)));
function chart(svg,spec){const draw=()=>{const W=Math.max(280,svg.clientWidth||600),H=spec.h||Math.round(Math.min(300,Math.max(200,W*.45)));
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);const m={l:50,r:22,t:14,b:36};
  const all=spec.series.flatMap(s=>s.pts);const xs=all.map(p=>p[0]),ys=all.flatMap(p=>p[2]&&typeof p[2]==='object'?[p[2].lo,p[2].hi]:[p[1]]).filter(Number.isFinite);
  const x0=spec.x0??Math.min(...xs),x1=spec.x1??Math.max(...xs);let y0=spec.y0??Math.min(...ys),y1=spec.y1??Math.max(...ys);if(y1===y0)y1=y0+1;
  const pad=(y1-y0)*.06;if(spec.y0===undefined)y0-=pad;if(spec.y1===undefined)y1+=pad;
  const X=v=>m.l+(v-x0)/(x1-x0)*(W-m.l-m.r),Y=v=>H-m.b-(Math.max(y0,Math.min(y1,v))-y0)/(y1-y0)*(H-m.t-m.b);
  svg._sc={X,Y,x0,x1,y0,y1,m,W,H};
  let g='';const ty=niceTicks(y0,y1,5),tx=spec.xticks||niceTicks(x0,x1,Math.max(3,Math.floor(W/90)));
  ty.forEach(v=>{g+=`<line x1="${m.l}" x2="${W-m.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${m.l-6}" y="${Y(v)+4}" text-anchor="end">${fmtTick(v)}</text>`});
  tx.forEach(v=>{const lab=Array.isArray(v)?v[1]:fmtTick(v),xv=Array.isArray(v)?v[0]:v;g+=`<text x="${X(xv)}" y="${H-m.b+16}" text-anchor="middle">${esc(lab)}</text>`});
  if(spec.xl)g+=`<text x="${(W+m.l)/2}" y="${H-3}" text-anchor="middle">${esc(spec.xl)}</text>`;
  if(spec.yl)g+=`<text x="${m.l-6}" y="${m.t-3}" text-anchor="end">${esc(spec.yl)}</text>`;
  spec.series.forEach(s=>{const col=`var(--${s.c||'s1'})`;
    if(s.type==='dot')s.pts.forEach(p=>{if(Number.isFinite(p[1]))g+=`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${s.r||3.2}" fill="${p[2]?`var(--${p[2]})`:col}" fill-opacity="${s.op||.75}"/>`});
    else if(s.type==='bar'){const bw=s.bw?X(x0+s.bw)-X(x0):(W-m.l-m.r)/s.pts.length*.7;s.pts.forEach(p=>g+=`<rect x="${X(p[0])-bw/2}" y="${Y(Math.max(p[1],y0))}" width="${Math.max(1,bw)}" height="${Math.max(0,Y(y0)-Y(p[1]))}" fill="${p[2]?`var(--${p[2]})`:col}"/>`)}
    else if(s.type==='area'){const ok=s.pts.filter(p=>Number.isFinite(p[1]));if(ok.length){g+=`<path d="M${X(ok[0][0])},${Y(y0)}${ok.map(p=>`L${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join('')}L${X(ok.at(-1)[0])},${Y(y0)}z" fill="${col}" fill-opacity="${s.op||.25}"/>`}}
    else if(s.type==='box'){s.pts.forEach(p=>{const b=p[2];const bx=X(p[0]),w=Math.min(40,(W-m.l-m.r)/(s.pts.length*2));
      g+=`<line x1="${bx}" x2="${bx}" y1="${Y(b.lo)}" y2="${Y(b.hi)}" stroke="${col}"/><rect x="${bx-w/2}" y="${Y(b.q3)}" width="${w}" height="${Y(b.q1)-Y(b.q3)}" fill="${col}" fill-opacity=".25" stroke="${col}"/><line x1="${bx-w/2}" x2="${bx+w/2}" y1="${Y(b.med)}" y2="${Y(b.med)}" stroke="${col}" stroke-width="3"/>`;
      b.out.forEach(o=>g+=`<circle cx="${bx}" cy="${Y(o)}" r="3" fill="none" stroke="var(--s2)"/>`)})}
    else{let d='',pen=false;s.pts.forEach(p=>{if(!Number.isFinite(p[1])){pen=false;return}d+=(pen?'L':'M')+X(p[0]).toFixed(1)+','+Y(p[1]).toFixed(1);pen=true});
      g+=`<path d="${d}" fill="none" stroke="${col}" stroke-width="${s.w||2.2}" ${s.dash?'stroke-dasharray="6 4"':''} stroke-opacity="${s.op||1}"/>`}});
  (spec.vlines||(spec.vline!==undefined?[spec.vline]:[])).forEach(v=>g+=`<line x1="${X(v)}" x2="${X(v)}" y1="${m.t}" y2="${H-m.b}" stroke="var(--coral)" stroke-width="2" stroke-dasharray="5 3"/>`);
  if(spec.mark)g+=`<circle cx="${X(spec.mark[0])}" cy="${Y(spec.mark[1])}" r="7" fill="var(--coral)" stroke="var(--bg)" stroke-width="2"/>`;
  svg.innerHTML=g};
  DRAW.set(svg,draw);chartRO.observe(svg);draw()}

/* ---------- synthetic data for the labs (JavaScript side) ---------- */
function homeDay(seed){const r=rng(seed),a=[];for(let i=0;i<96;i++){const h=i/4;a.push(Math.max(.12,.35+.45*Math.exp(-((h-7.5)**2)/2)+1.7*Math.exp(-((h-20.5)**2)/4)+.25*Math.exp(-((h-13)**2)/3)+gauss(r)*.06))}return a}
const BLD=(()=>{const r=rng(11),rows=[];const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  for(let d=0;d<365;d++){const dow=d%7,work=dow<5;const temp=28+2*Math.sin(2*Math.PI*(d-60)/365)+gauss(r)*1.1;const occ=work?600+r()*300:50+r()*100;const hum=70+gauss(r)*7;
   const load=300+45*(temp-24)+.7*occ+gauss(r)*40;rows.push({d,dow,day:days[dow],temp,occ,hum,load,dew:temp-((100-hum)/5)+gauss(r)*.3})}return rows})();
const PROF=(()=>{const r=rng(5),out=[];const shapes=[h=>.4+.3*Math.exp(-((h-7)**2)/2)+1.2*Math.exp(-((h-20.5)**2)/5),h=>.2+1.3/(1+Math.exp(-(h-8)*2))*(1/(1+Math.exp((h-18)*2))),h=>.9+.1*Math.sin(h/24*2*Math.PI)];
  for(let k=0;k<3;k++)for(let i=0;i<20;i++){const sc=.8+r()*.4,sh=(r()-.5)*1.2;out.push({true:k,v:Array.from({length:24},(_,h)=>Math.max(0,shapes[k](h+sh)*sc+gauss(r)*.06))})}return out})();
const FAULT=(()=>{const r=rng(21),a=[];for(let i=0;i<200;i++){const f=i<28;a.push({f,s:1/(1+Math.exp(-((f?1.4:-1.1)+gauss(r)*1.05)))})}return a})();
const HOURLY=(()=>{const r=rng(31),a=[];for(let i=0;i<24*14;i++){const h=i%24,dow=Math.floor(i/24)%7;const base=520+260*Math.exp(-((h-15)**2)/18)+90*Math.exp(-((h-20)**2)/3)-(dow>4?140*Math.exp(-((h-14)**2)/30):0);a.push(base+gauss(r)*22)}return a})();
const DGA=(()=>{const r=rng(77),a=[];for(let i=0;i<160;i++){const age=1+r()*39;const h2=Math.max(5,40*(-Math.log(r()*r()))+3*age+gauss(r)*10);const c2=Math.max(0,-Math.log(r())*1.2+(age>30?-Math.log(r())*2:0));const oil=68+gauss(r)*8+.3*age;
  const z=-7.4+.07*age+.011*h2+.45*c2+.045*(oil-70)+1.6;a.push({age,h2,c2,oil,f:r()<1/(1+Math.exp(-z))})}return a})();

/* ---------- labs ---------- */
const W={};
W.clean=el=>{const truth=homeDay(3);const raw=[...truth];const miss=[72,73,74,75,76,30,51,88];miss.forEach(i=>raw[i]=NaN);raw[40]=25;
  el.innerHTML=`<div class="box lab"><h3>Clean one day of 15-minute smart-meter data</h3><p class="note">Synthetic household, 8 missing readings and one spike.</p>
  <div class="ctl"><div><label for="cm">Missing values</label><select id="cm"><option value="drop">Drop them</option><option value="zero">Fill with 0</option><option value="mean">Fill with the mean</option><option value="ffill">Forward-fill</option><option value="interp" selected>Interpolate</option></select></div>
  <div><label for="co">Outliers</label><select id="co"><option value="keep">Keep everything</option><option value="phys" selected>Physical limit 14.5 kW → missing</option><option value="cap">IQR rule: cap at fence</option><option value="nan">IQR rule: treat as missing</option></select></div>
  <div><label for="cr">View</label><select id="cr"><option value="15">15-minute kW</option><option value="60">Hourly mean kW</option></select></div></div>
  <svg class="ch" id="cs"></svg><div class="legend"><span><i style="background:var(--s1)"></i>Cleaned</span><span><i style="background:var(--s2)"></i>Filled or changed points</span><span><i style="background:var(--mut)"></i>True curve (unknown in real life)</span></div>
  <div class="stat" id="cst"></div></div>`;
  const upd=()=>{const mo=$('#cm').value,oo=$('#co').value,rs=+$('#cr').value;let a=[...raw];const fin=a.filter(Number.isFinite);const q1=quant(fin,.25),q3=quant(fin,.75),fence=q3+1.5*(q3-q1);
    const changed=new Set();a=a.map((v,i)=>{if(oo==='phys'&&v>14.5)return NaN;if(Number.isFinite(v)&&v>fence){if(oo==='cap'){changed.add(i);return fence}if(oo==='nan')return NaN}return v});
    const m=mean(a.filter(Number.isFinite));
    a=a.map((v,i)=>{if(Number.isFinite(v))return v;if(mo==='drop')return NaN;changed.add(i);if(mo==='zero')return 0;if(mo==='mean')return m;
      if(mo==='ffill'){for(let j=i-1;j>=0;j--)if(Number.isFinite(a[j]))return a[j];return m}
      let lo=i-1,hi=i+1;while(lo>=0&&!Number.isFinite(a[lo]))lo--;while(hi<96&&!Number.isFinite(a[hi]))hi++;
      if(lo<0)return a[hi];if(hi>=96)return a[lo];return a[lo]+(a[hi]-a[lo])*(i-lo)/(hi-lo)});
    const E=a.reduce((s,v)=>s+(Number.isFinite(v)?v*.25:0),0),Et=truth.reduce((s,v)=>s+v*.25,0);
    const agg=arr=>rs===15?arr.map((v,i)=>[i/4,v]):Array.from({length:24},(_,h)=>{const s=arr.slice(h*4,h*4+4).filter(Number.isFinite);return[h+.5,s.length?mean(s):NaN]});
    chart($('#cs'),{series:[{pts:agg(truth),c:'mut',w:1.5,dash:1,op:.7},{pts:agg(a)},{type:'dot',pts:rs===15?[...changed].map(i=>[i/4,a[i]]):[],c:'s2',r:4,op:1}],x0:0,x1:24,y0:0,y1:oo==='keep'?26:undefined,xticks:[0,6,12,18,24].map(v=>[v,v+':00']),yl:'kW'});
    const err=(E-Et)/Et*100;$('#cst').innerHTML=`<div>Daily energy<b>${fmt(E,2)} kWh</b></div><div>True energy<b>${fmt(Et,2)} kWh</b></div><div>Error<b style="color:${Math.abs(err)<2?'var(--ok)':'var(--bad)'}">${err>0?'+':''}${fmt(err,1)}%</b></div><div>IQR upper fence<b>${fmt(fence,2)} kW</b></div>`};
  ['cm','co','cr'].forEach(i=>$('#'+i).addEventListener('change',upd));upd()};

W.eda=el=>{el.innerHTML=`<div class="box lab"><h3>Explore a year of daily building energy</h3><p class="note">Synthetic office building, 365 days: outdoor temperature, occupancy, humidity, dew point and load in kWh.</p>
  <div class="ctl"><div><label for="ep">Plot</label><select id="ep"><option value="line">Line: load over the year</option><option value="hist">Histogram: daily load</option><option value="box">Box plot: load by weekday</option><option value="sc" selected>Scatter: load vs a feature</option><option value="bar">Bar: mean load by weekday</option></select></div>
  <div><label for="ef">Feature (scatter)</label><select id="ef"><option value="temp">Temperature (°C)</option><option value="occ">Occupancy (people)</option><option value="hum">Humidity (%)</option><option value="dew">Dew point (°C)</option></select></div>
  <div><label for="ew">Days</label><select id="ew"><option value="all">All days</option><option value="work">Weekdays only</option></select></div></div>
  <svg class="ch" id="es"></svg><p id="eread" class="note"></p>
  <h3 style="margin-top:14px">Correlation with load (|r|)</h3><div class="bars" id="eb"></div></div>`;
  const upd=()=>{const p=$('#ep').value,f=$('#ef').value,rows=$('#ew').value==='work'?BLD.filter(r=>r.dow<5):BLD;const L=rows.map(r=>r.load);
    const dn=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];let spec,read='';
    if(p==='line'){spec={series:[{pts:rows.map(r=>[r.d,r.load]),w:1.2}],xl:'Day of year',yl:'kWh'};read='Weekly saw-tooth from weekends, plus a seasonal hump from temperature.'}
    if(p==='hist'){const lo=Math.min(...L),hi=Math.max(...L),nb=24,bw=(hi-lo)/nb,c=Array(nb).fill(0);L.forEach(v=>c[Math.min(nb-1,Math.floor((v-lo)/bw))]++);
      spec={series:[{type:'bar',pts:c.map((n,i)=>[lo+bw*(i+.5),n]),bw:bw*.9}],y0:0,x0:lo,x1:hi,xl:'Daily load (kWh)',yl:'days'};read=$('#ew').value==='work'?'Weekdays alone form one hump.':'Two humps (bimodal): working days and weekends form separate groups. One mean would hide this.'}
    if(p==='box'||p==='bar'){const g=dn.map((d,i)=>rows.filter(r=>r.dow===i).map(r=>r.load)).map((a,i)=>[i,a]).filter(x=>x[1].length);
      if(p==='box'){spec={series:[{type:'box',pts:g.map(([i,a])=>{const q1=quant(a,.25),q3=quant(a,.75),iq=q3-q1,lo=Math.max(Math.min(...a),q1-1.5*iq),hi=Math.min(Math.max(...a),q3+1.5*iq);return[i,null,{q1,q3,med:quant(a,.5),lo,hi,out:a.filter(v=>v<q1-1.5*iq||v>q3+1.5*iq)}]})}],x0:-.6,x1:g.length-.4,xticks:g.map(([i])=>[i,dn[i]]),yl:'kWh',y0:Math.min(...L)-30,y1:Math.max(...L)+30};
        read='Weekdays sit around 1,000 to 1,200 kWh, weekends near 500. Circles are outliers by the IQR rule.'}
      else{spec={series:[{type:'bar',pts:g.map(([i,a])=>[i,mean(a)])}],x0:-.6,x1:g.length-.4,y0:0,xticks:g.map(([i])=>[i,dn[i]]),yl:'mean kWh'};read='Bars compare one number per category; you lose the spread a box plot shows.'}}
    if(p==='sc'){const X=rows.map(r=>r[f]);const r=corr(X,L);spec={series:[{type:'dot',pts:rows.map(r=>[r[f],r.load]),c:rows===BLD?'s1':'s3'}],xl:$('#ef').selectedOptions[0].text,yl:'kWh'};
      read=`Pearson r = ${fmt(r,2)}. `+(f==='occ'?'Two clouds: weekends at low occupancy, weekdays high.':f==='temp'?($('#ew').value==='work'?'With weekends removed the temperature trend is much clearer.':'The trend is there but weekends add a second band. Try weekdays only.'):'Weak relationship: a poor predictor on its own.')}
    chart($('#es'),spec);$('#eread').textContent=read;
    const feats=[['temp','Temperature'],['occ','Occupancy'],['hum','Humidity'],['dew','Dew point']];
    $('#eb').innerHTML=feats.map(([k,n])=>{const r=corr(rows.map(x=>x[k]),L);return`<div class="r"><span>${n}</span><span class="t"><i style="width:${Math.abs(r)*100}%" class="${Math.abs(r)<.3?'lo':''}"></i></span><span>${fmt(r,2)}</span></div>`}).join('')+`<p class="note">Temperature and dew point correlate with each other at r = ${fmt(corr(rows.map(x=>x.temp),rows.map(x=>x.dew)),2)}: keep one of them as a model input.</p>`};
  ['ep','ef','ew'].forEach(i=>$('#'+i).addEventListener('change',upd));upd()};

function polyfit(xs,ys,deg){const n=deg+1,A=Array.from({length:n},()=>Array(n+1).fill(0));
  xs.forEach((x,k)=>{const p=Array.from({length:2*n},(_,i)=>x**i);for(let i=0;i<n;i++){for(let j=0;j<n;j++)A[i][j]+=p[i+j];A[i][n]+=ys[k]*p[i]}});
  for(let i=0;i<n;i++)A[i][i]+=1e-9;
  for(let i=0;i<n;i++){let mx=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[mx][i]))mx=r;[A[i],A[mx]]=[A[mx],A[i]];for(let r=0;r<n;r++){if(r===i)continue;const f=A[r][i]/A[i][i];for(let c=i;c<=n;c++)A[r][c]-=f*A[i][c]}}
  const c=A.map((row,i)=>row[n]/row[i]);return x=>c.reduce((s,ci,i)=>s+ci*x**i,0)}
W.overfit=el=>{const r=rng(9);const f=x=>Math.max(0,Math.sin(Math.PI*x))*800;const mk=n=>Array.from({length:n},()=>{const x=r();return[x,f(x)+gauss(r)*70]});
  const tr=mk(14),te=mk(40);
  el.innerHTML=`<div class="box lab"><h3>Overfitting: PV output vs time of day</h3><p class="note">Synthetic noisy PV readings. 14 training points (filled), 40 test points (faint). x is the fraction of daylight hours.</p>
  <div class="ctl"><div><label for="od">Model complexity: polynomial degree <b id="odv">3</b></label><input type="range" id="od" min="1" max="12" value="3"></div></div>
  <svg class="ch" id="os"></svg><div class="stat" id="ost"></div><svg class="ch" id="oc"></svg><p class="note">Training (green) and test (blue) RMSE for every degree: the classic U-shaped test curve.</p><p class="note" id="otx"></p></div>`;
  const xs=tr.map(p=>p[0]*2-1),ys=tr.map(p=>p[1]);const fits=Array.from({length:12},(_,i)=>{const m=polyfit(xs,ys,i+1);return x=>m(x*2-1)});
  const rm=(P,a)=>Math.sqrt(mean(a.map(p=>(P(p[0])-p[1])**2)));const curve=fits.map((P,i)=>[i+1,rm(P,tr),Math.min(600,rm(P,te))]);
  const upd=()=>{const d=+$('#od').value;$('#odv').textContent=d;const P=fits[d-1];const a=rm(P,tr),b=rm(P,te);
    chart($('#os'),{series:[{type:'dot',pts:te,c:'s3',op:.3},{type:'dot',pts:tr,c:'s1',r:4.5,op:1},{pts:Array.from({length:200},(_,i)=>[i/199,P(i/199)]),c:'s2'}],x0:0,x1:1,y0:-300,y1:1200,xl:'Fraction of daylight',yl:'kW'});
    chart($('#oc'),{h:170,series:[{pts:curve.map(c=>[c[0],c[1]]),c:'s1'},{pts:curve.map(c=>[c[0],c[2]]),c:'s3'}],x0:1,x1:12,y0:0,xticks:[1,3,5,7,9,11],xl:'Polynomial degree',yl:'RMSE',vline:d});
    $('#ost').innerHTML=`<div>Training RMSE<b>${fmt(a,0)} kW</b></div><div>Test RMSE<b style="color:${b>a*1.6?'var(--bad)':'var(--ok)'}">${fmt(b,0)} kW</b></div>`;
    $('#otx').textContent=d<=2?'Underfitting: too simple to follow the bell shape; both errors are high (high bias).':d<=5?'Good balance: training and test errors are close.':'Overfitting: the curve chases noise between training points; test error climbs (high variance).'};
  $('#od').addEventListener('input',upd);upd()};

W.reg=el=>{const r=rng(4);const pts=Array.from({length:40},()=>{const t=25+r()*8;return[t,-140+40*t+gauss(r)*45]});const sp=shuffle(pts,rng(8));const test=new Set(sp.slice(0,10));
  el.innerHTML=`<div class="box lab"><h3>Fit a line: daily HVAC energy vs outdoor temperature</h3><p class="note">Synthetic building, 40 days. Orange points are held out as a test set.</p>
  <div class="ctl"><div><label for="rm">Slope m (kWh per °C): <b id="rmv"></b></label><input type="range" id="rm" min="0" max="80" step="1" value="20"></div>
  <div><label for="rc">Intercept c (kWh): <b id="rcv"></b></label><input type="range" id="rc" min="-1200" max="800" step="10" value="300"></div></div>
  <div class="row"><button id="rfit" class="p">Least-squares fit</button><button id="rres">Reset</button><label class="row"><input type="checkbox" id="rresid" style="width:22px;height:22px"> Show residuals</label></div>
  <svg class="ch" id="rs"></svg><div class="stat" id="rst"></div></div>`;
  const upd=()=>{const m=+$('#rm').value,c=+$('#rc').value;$('#rmv').textContent=m;$('#rcv').textContent=c;const tr=pts.filter(p=>!test.has(p)),te=pts.filter(p=>test.has(p));
    const mse=a=>mean(a.map(p=>(m*p[0]+c-p[1])**2));const yb=mean(tr.map(p=>p[1]));const r2=1-mse(tr)*tr.length/tr.reduce((s,p)=>s+(p[1]-yb)**2,0);
    const res=$('#rresid').checked?tr.map(p=>({pts:[[p[0],p[1]],[p[0],m*p[0]+c]],c:'mut',w:1})):[];
    chart($('#rs'),{series:[...res,{type:'dot',pts:tr},{type:'dot',pts:te,c:'s2',r:4},{pts:[[24.5,m*24.5+c],[33.5,m*33.5+c]],c:'s3',w:3}],x0:24.5,x1:33.5,y0:700,y1:1300,xl:'Outdoor temperature (°C)',yl:'kWh'});
    $('#rst').innerHTML=`<div>Model<b>ŷ = ${m}·T ${c<0?'−':'+'} ${Math.abs(c)}</b></div><div>Training MSE<b>${fmt(mse(tr),0)}</b></div><div>Test RMSE<b>${fmt(Math.sqrt(mse(te)),1)} kWh</b></div><div>Training R²<b>${fmt(r2,2)}</b></div>`};
  $('#rfit').onclick=()=>{const tr=pts.filter(p=>!test.has(p)),mx=mean(tr.map(p=>p[0])),my=mean(tr.map(p=>p[1]));const b=tr.reduce((s,p)=>s+(p[0]-mx)*(p[1]-my),0)/tr.reduce((s,p)=>s+(p[0]-mx)**2,0);
    $('#rm').value=Math.round(b);$('#rc').value=Math.round((my-Math.round(b)*mx)/10)*10;upd()};
  $('#rres').onclick=()=>{$('#rm').value=20;$('#rc').value=300;upd()};
  ['rm','rc','rresid'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.kmeans=el=>{el.innerHTML=`<div class="box lab"><h3>Cluster 60 customers by daily load shape</h3><p class="note">Synthetic 24-hour profiles (kW), a mix of homes, offices and factories. Labels are hidden from the algorithm.</p>
  <div class="ctl"><div><label for="kk">Number of clusters k: <b id="kkv">3</b></label><input type="range" id="kk" min="1" max="6" value="3"></div></div>
  <svg class="ch" id="ks"></svg><div class="legend" id="kl"></div><p class="note" style="margin-top:12px"><b>Elbow:</b> inertia for k = 1 to 6</p><svg class="ch" id="ke"></svg><p class="note" id="ktx"></p></div>`;
  const X=PROF.map(p=>p.v),d2=(a,b)=>a.reduce((s,v,i)=>s+(v-b[i])**2,0);
  const km=k=>{const r=rng(17+k);let C=[X[Math.floor(r()*X.length)]];while(C.length<k){const ds=X.map(x=>Math.min(...C.map(c=>d2(x,c))));let t=r()*ds.reduce((a,b)=>a+b,0),i=0;while((t-=ds[i])>0)i++;C.push(X[Math.min(i,X.length-1)])}
    let lab=[];for(let it=0;it<30;it++){lab=X.map(x=>{let b=0;C.forEach((c,j)=>{if(d2(x,c)<d2(x,C[b]))b=j});return b});C=C.map((c,j)=>{const mem=X.filter((_,i)=>lab[i]===j);return mem.length?c.map((_,h)=>mean(mem.map(m=>m[h]))):c})}
    return{C,lab,in:X.reduce((s,x,i)=>s+d2(x,C[lab[i]]),0)}};
  const res=[1,2,3,4,5,6].map(km);const cols=['s1','s2','s3','s4','s5','mut'];
  chart($('#ke'),{h:170,series:[{type:'bar',pts:res.map((r,i)=>[i+1,r.in]),c:'s3'}],x0:.4,x1:6.6,y0:0,xticks:[1,2,3,4,5,6],xl:'k',yl:'inertia'});
  const upd=()=>{const k=+$('#kk').value;$('#kkv').textContent=k;const R=res[k-1];
    const ser=[];X.forEach((x,i)=>ser.push({pts:x.map((v,h)=>[h,v]),c:cols[R.lab[i]],w:1,op:.25}));R.C.forEach((c,j)=>ser.push({pts:c.map((v,h)=>[h,v]),c:cols[j],w:4}));
    chart($('#ks'),{series:ser,x0:0,x1:23,y0:0,xticks:[0,6,12,18,23].map(v=>[v,v+':00']),yl:'kW'});
    $('#kl').innerHTML=R.C.map((c,j)=>{const n=R.lab.filter(l=>l===j).length,pk=c.indexOf(Math.max(...c)),mn=mean(c),mx=Math.max(...c);return`<span><i style="background:var(--${cols[j]})"></i>Cluster ${j+1}: ${n} customers, ${mx/mn<1.3?'flat':'peak '+pk+':00'}</span>`}).join('');
    $('#ktx').textContent=k<3?'Too few clusters: different customer types are lumped together.':k===3?'k = 3 recovers evening-peak homes, daytime offices and flat industrial loads. Notice the elbow at 3.':'Extra clusters split real groups into near-duplicates; inertia barely improves.'};
  $('#kk').addEventListener('input',upd);upd()};

const P_=FAULT.filter(x=>x.f).length,N_=FAULT.length-P_;const atT=t=>{let tp=0,fp=0;FAULT.forEach(x=>{if(x.s>=t){x.f?tp++:fp++}});return{tp,fp,fn:P_-tp,tn:N_-fp}};
const cmHTML=c=>`<div></div><div class="note">Predicted fault</div><div class="note">Predicted healthy</div><div class="note">Actually faulty</div><div class="tp"><b>${c.tp}</b>TP</div><div class="fn"><b>${c.fn}</b>FN missed</div><div class="note">Actually healthy</div><div class="fp"><b>${c.fp}</b>FP false alarm</div><div class="tn"><b>${c.tn}</b>TN</div>`;
W.roc=el=>{el.innerHTML=`<div class="box lab"><h3>Choose the alarm threshold for a transformer fault detector</h3><p class="note">Synthetic risk scores for 200 transformers, 28 of them truly faulty.</p>
  <div class="ctl"><div><label for="rt">Threshold: <b id="rtv"></b></label><input type="range" id="rt" min="0.02" max="0.98" step="0.01" value="0.5"></div></div>
  <div class="row" style="align-items:flex-start;gap:24px"><div style="flex:1 1 260px"><div class="cm" id="rcm"></div><div class="stat" id="rms"></div></div>
  <div style="flex:1 1 260px"><svg class="ch" id="rroc"></svg><p class="note">ROC curve; the dot is your threshold.</p></div><div style="flex:1 1 260px"><svg class="ch" id="rpr"></svg><p class="note">Precision-recall curve.</p></div></div></div>`;
  const ts=Array.from({length:101},(_,i)=>i/100);const roc=ts.map(t=>{const c=atT(t);return[c.fp/N_,c.tp/P_]}).reverse();
  let auc=0;for(let i=1;i<roc.length;i++)auc+=(roc[i][0]-roc[i-1][0])*(roc[i][1]+roc[i-1][1])/2;
  const pr=ts.map(t=>{const c=atT(t);return c.tp+c.fp?[c.tp/P_,c.tp/(c.tp+c.fp)]:null}).filter(Boolean).sort((a,b)=>a[0]-b[0]||b[1]-a[1]);
  const upd=()=>{const t=+$('#rt').value;$('#rtv').textContent=t.toFixed(2);const c=atT(t);const prec=c.tp+c.fp?c.tp/(c.tp+c.fp):0,rec=c.tp/P_,f1=prec+rec?2*prec*rec/(prec+rec):0;
    $('#rcm').innerHTML=cmHTML(c);
    $('#rms').innerHTML=`<div>Accuracy<b>${fmt((c.tp+c.tn)/200,2)}</b></div><div>Precision<b>${fmt(prec,2)}</b></div><div>Recall<b>${fmt(rec,2)}</b></div><div>F1<b>${fmt(f1,2)}</b></div><div>AUC<b>${fmt(auc,2)}</b></div>`;
    chart($('#rroc'),{h:230,series:[{pts:[[0,0],[1,1]],c:'mut',dash:1,w:1},{pts:roc,c:'s3'}],x0:0,x1:1,y0:0,y1:1,xl:'False positive rate',yl:'TPR',mark:[c.fp/N_,rec]});
    chart($('#rpr'),{h:230,series:[{pts:pr,c:'s1'}],x0:0,x1:1,y0:0,y1:1,xl:'Recall',yl:'Precision',mark:[rec,prec||0]})};
  $('#rt').addEventListener('input',upd);upd()};

W.cost=el=>{el.innerHTML=`<div class="box lab"><h3>Set the threshold by cost, not by habit</h3><p class="note">Same 200 synthetic transformers. Costs are sample figures in RM.</p>
  <div class="ctl"><div><label for="cfp">Cost of a false alarm (inspection): RM <b id="cfpv"></b></label><input type="range" id="cfp" min="500" max="20000" step="500" value="2000"></div>
  <div><label for="cfn">Cost of a missed fault (failure in service): RM <b id="cfnv"></b></label><input type="range" id="cfn" min="5000" max="300000" step="5000" value="80000"></div></div>
  <svg class="ch" id="cch"></svg><div class="row" style="align-items:flex-start;gap:24px;margin-top:10px"><div class="cm" id="ccm"></div><div class="stat" id="cst2" style="flex:1 1 240px"></div></div></div>`;
  const ts=Array.from({length:97},(_,i)=>.02+i*.01);
  const upd=()=>{const a=+$('#cfp').value,b=+$('#cfn').value;$('#cfpv').textContent=a.toLocaleString();$('#cfnv').textContent=b.toLocaleString();
    const cost=ts.map(t=>{const c=atT(t);return[t,(c.fp*a+c.fn*b)/1000]});const best=cost.reduce((m,x)=>x[1]<m[1]?x:m);const c=atT(best[0]),c5=atT(.5);
    chart($('#cch'),{series:[{pts:cost,c:'s3'}],x0:0,x1:1,y0:0,xl:'Threshold',yl:'total cost (RM thousand)',vlines:[best[0],.5],mark:best});
    $('#ccm').innerHTML=cmHTML(c);
    $('#cst2').innerHTML=`<div>Best threshold<b>${best[0].toFixed(2)}</b></div><div>Total cost there<b>RM ${Math.round(best[1]*1000).toLocaleString()}</b></div><div>Cost at the default 0.5<b>RM ${Math.round((c5.fp*a+c5.fn*b)).toLocaleString()}</b></div><div>Theory for calibrated scores<b>${(a/(a+b)).toFixed(3)}</b></div>`};
  ['cfp','cfn'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.metrics=el=>{const act=[0,35,180,410,560,610,580,430,220,40],base=[0,30,170,430,600,640,560,400,200,30];
  el.innerHTML=`<div class="box lab"><h3>Score a PV forecast</h3><p class="note">Synthetic hourly output of a 700 kW rooftop array, 8 am to 5 pm. Shift the forecast and add one bad hour, and watch each metric react.</p>
  <div class="ctl"><div><label for="mb">Bias (kW): <b id="mbv"></b></label><input type="range" id="mb" min="-120" max="120" step="5" value="0"></div>
  <div><label for="mx">One bad hour at noon (kW error): <b id="mxv"></b></label><input type="range" id="mx" min="0" max="400" step="10" value="0"></div></div>
  <svg class="ch" id="msv"></svg><div class="stat" id="mst"></div><p class="note">MAPE skips hours where actual output is zero, and still balloons at 9 am when output is small. RMSE reacts to the single bad hour far more than MAE.</p></div>`;
  const upd=()=>{const b=+$('#mb').value,x=+$('#mx').value;$('#mbv').textContent=b;$('#mxv').textContent=x;const pr=base.map((v,i)=>Math.max(0,v+b+(i===4?x:0)));
    const e=pr.map((p,i)=>p-act[i]);const mae=mean(e.map(Math.abs)),mse=mean(e.map(v=>v*v)),am=mean(act);const r2=1-e.reduce((s,v)=>s+v*v,0)/act.reduce((s,v)=>s+(v-am)**2,0);
    const mp=act.map((a,i)=>a>0?Math.abs(e[i])/a:null).filter(v=>v!==null);
    chart($('#msv'),{series:[{pts:act.map((v,i)=>[i+8,v]),c:'s1'},{pts:pr.map((v,i)=>[i+8,v]),c:'s2',dash:1}],x0:8,x1:17,y0:0,xticks:[8,10,12,14,16].map(v=>[v,v+':00']),yl:'kW'});
    $('#mst').innerHTML=`<div>MAE<b>${fmt(mae,1)} kW</b></div><div>MSE<b>${fmt(mse,0)} kW²</b></div><div>RMSE<b>${fmt(Math.sqrt(mse),1)} kW</b></div><div>R²<b>${fmt(r2,3)}</b></div><div>MAPE<b>${fmt(mean(mp)*100,1)}%</b></div>`};
  ['mb','mx'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.ts=el=>{el.innerHTML=`<div class="box lab"><h3>Forecast hourly campus demand</h3><p class="note">Synthetic two weeks of hourly kW. Forecasts are one hour ahead over the last 3 days.</p>
  <div class="ctl"><div><label for="tm">Method</label><select id="tm"><option value="naive">Naïve (last value)</option><option value="ma" selected>Moving average</option><option value="snaive">Seasonal naïve (same hour yesterday)</option><option value="ses">Exponential smoothing</option></select></div>
  <div><label for="tw">Window w / smoothing α: <b id="twv"></b></label><input type="range" id="tw" min="1" max="24" value="6"></div></div>
  <svg class="ch" id="tsv"></svg><div class="legend"><span><i style="background:var(--s1)"></i>Actual</span><span><i style="background:var(--s2)"></i>Forecast</span></div><div class="stat" id="tst"></div></div>`;
  const y=HOURLY,start=y.length-72;
  const fc=(m,w)=>{const out=[];let lvl=y[0];const a=w/25;for(let i=1;i<y.length;i++){let f;if(m==='naive')f=y[i-1];else if(m==='ma'){f=mean(y.slice(Math.max(0,i-w),i))}else if(m==='snaive')f=i>=24?y[i-24]:y[i-1];else{f=lvl;lvl=a*y[i]+(1-a)*lvl}out[i]=f}return out};
  const mape=f=>mean(y.slice(start).map((v,j)=>Math.abs(f[start+j]-v)/v))*100;
  const upd=()=>{const m=$('#tm').value,w=+$('#tw').value;$('#twv').textContent=m==='ses'?'α = '+(w/25).toFixed(2):m==='ma'?w+' h':'not used';const f=fc(m,w);
    chart($('#tsv'),{series:[{pts:y.slice(start).map((v,j)=>[j,v]),c:'s1'},{pts:y.slice(start).map((_,j)=>[j,f[start+j]]),c:'s2',dash:1}],x0:0,x1:71,xticks:[0,24,48].map(v=>[v,'Day '+(12+v/24)]),yl:'kW'});
    const all=[['Naïve',mape(fc('naive'))],['Moving avg (w='+w+')',mape(fc('ma',w))],['Seasonal naïve',mape(fc('snaive'))],['Exp. smoothing (α='+(w/25).toFixed(2)+')',mape(fc('ses',w))]];
    $('#tst').innerHTML=all.map(([n,v])=>`<div>${n}<b>${fmt(v,1)}% MAPE</b></div>`).join('')};
  ['tm','tw'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.boot=el=>{el.innerHTML=`<div class="box lab"><h3>How many days do you need to prove a saving?</h3><p class="note">Each “study” measures n days before and n days after a retrofit, with day-to-day noise. We repeat the study 300 times to see how often it detects the saving.</p>
  <div class="ctl"><div><label for="bs">True saving: <b id="bsv"></b> kWh/day</label><input type="range" id="bs" min="0" max="120" step="5" value="40"></div>
  <div><label for="bn">Noise (day-to-day σ): <b id="bnv"></b> kWh</label><input type="range" id="bn" min="20" max="200" step="10" value="90"></div>
  <div><label for="bd">Days measured each side n: <b id="bdv"></b></label><input type="range" id="bd" min="5" max="120" step="5" value="20"></div></div>
  <svg class="ch" id="bch"></svg><div class="stat" id="bst"></div><p class="note" id="btx"></p></div>`;
  const upd=()=>{const s=+$('#bs').value,sg=+$('#bn').value,n=+$('#bd').value;$('#bsv').textContent=s;$('#bnv').textContent=sg;$('#bdv').textContent=n;
    const r=rng(s*1000+sg*7+n);const est=[];let det=0,cover=0;
    for(let k=0;k<300;k++){const a=Array.from({length:n},()=>1000+gauss(r)*sg),b=Array.from({length:n},()=>1000-s+gauss(r)*sg);const d=mean(a)-mean(b),se=Math.sqrt(sd(a)**2/n+sd(b)**2/n);const tq=n<30?2.0+2.2/n:1.98;est.push(d);if(d-tq*se>0)det++;if(d-tq*se<=s&&s<=d+tq*se)cover++}
    const lo=Math.min(...est,-50),hi=Math.max(...est,s+50),nb=30,bw=(hi-lo)/nb,c=Array(nb).fill(0);est.forEach(v=>c[Math.min(nb-1,Math.floor((v-lo)/bw))]++);
    chart($('#bch'),{series:[{type:'bar',pts:c.map((m,i)=>[lo+bw*(i+.5),m,lo+bw*(i+.5)<0?'s2':'s1']),bw:bw*.9}],x0:lo,x1:hi,y0:0,xl:'Estimated saving from one study (kWh/day)',yl:'studies',vlines:[s,0]});
    const se=sg*Math.sqrt(2/n);
    $('#bst').innerHTML=`<div>Standard error<b>${fmt(se,1)} kWh</b></div><div>Studies that detect it (power)<b>${Math.round(det/3)}%</b></div><div>95% CIs containing the truth<b>${Math.round(cover/3)}%</b></div><div>Studies showing a negative “saving”<b>${Math.round(est.filter(v=>v<0).length/3)}%</b></div>`;
    $('#btx').textContent=det/300>=.8?'Well-powered: at least 80% of studies would detect this saving.':'Under-powered: most studies would fail to prove a real saving. Measure more days, reduce noise (adjust for weather), or accept that small savings are hard to prove.'};
  ['bs','bn','bd'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.carpet=el=>{const r=rng(41),days=28;const data=[];for(let d=0;d<days;d++){const dow=(d+4)%7,row=[];for(let h=0;h<24;h++){const work=dow<5&&h>=8&&h<18;let v=120+(work?260:0)+(dow<5?9*Math.max(0,4*Math.sin(2*Math.PI*(h-9)/24)+1):0)+gauss(r)*12;
   if(d===9&&work)v=130+gauss(r)*10;if(d>=17&&d<=19&&(h<7||h>=19))v+=170;row.push(v)}data.push(row)}
  el.innerHTML=`<div class="box lab"><h3>Carpet plot: four weeks of hourly building load</h3><p class="note">Synthetic office building. Each row is a day, each column an hour; colour is kWh. Hover or tap a cell for its value.</p>
  <div class="ctl"><div><label for="cv">Show</label><select id="cv"><option value="raw">Raw kWh</option><option value="dev">Deviation from the typical weekday or weekend hour</option></select></div></div>
  <div class="scroll"><svg id="cpv" class="ch" style="min-width:520px"></svg></div><p class="note" id="cinfo">Find three things: a weekday that behaved like a holiday, a run of nights with equipment left on, and the weekly rhythm.</p></div>`;
  const draw=()=>{const mode=$('#cv').value;const svg=$('#cpv');const Wd=Math.max(520,svg.clientWidth||600),cw=(Wd-60)/24,ch=14,H=days*ch+30;svg.setAttribute('viewBox',`0 0 ${Wd} ${H}`);
    const typ=[0,1].map(we=>Array.from({length:24},(_,h)=>quant(data.filter((_,d)=>((d+4)%7>=5)==!!we).map(row=>row[h]),.5)));
    const val=(d,h)=>mode==='raw'?data[d][h]:data[d][h]-typ[(d+4)%7>=5?1:0][h];
    let g='';const dn=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    for(let d=0;d<days;d++){g+=`<text x="52" y="${d*ch+ch-3}" text-anchor="end" font-size="11">${dn[(d+4)%7]} ${d+1}</text>`;for(let h=0;h<24;h++){const v=val(d,h);let col;
      if(mode==='raw'){const t=Math.min(1,Math.max(0,(v-80)/360));col=`hsl(${200-t*170} ${60+t*30}% ${88-t*45}%)`}else{const t=Math.max(-1,Math.min(1,v/200));col=t>=0?`hsl(10 85% ${95-t*45}%)`:`hsl(205 70% ${95+t*45}%)`}
      g+=`<rect x="${60+h*cw}" y="${d*ch}" width="${cw-1}" height="${ch-1}" fill="${col}"><title>Day ${d+1} ${h}:00, ${v.toFixed(0)} kWh${mode==='dev'?' vs typical':''}</title></rect>`}}
    for(let h=0;h<24;h+=3)g+=`<text x="${60+h*cw+cw/2}" y="${days*ch+16}" text-anchor="middle" font-size="11">${h}:00</text>`;svg.innerHTML=g};
  DRAW.set($('#cpv'),draw);chartRO.observe($('#cpv'));$('#cv').addEventListener('change',draw);draw()};

W.split=el=>{el.innerHTML=`<div class="box lab"><h3>Find the best split for a transformer fault tree</h3><p class="note">160 synthetic transformers. Red dots failed, green did not. Pick a feature and a threshold.</p>
  <div class="ctl"><div><label for="sf">Feature</label><select id="sf"><option value="h2">Hydrogen H₂ (ppm)</option><option value="c2">Acetylene C₂H₂ (ppm)</option><option value="age">Age (years)</option><option value="oil">Oil temperature (°C)</option></select></div>
  <div><label for="st">Threshold: <b id="stv"></b></label><input type="range" id="st" min="0" max="100" value="50"></div></div>
  <div class="row"><button id="sbest" class="p">Find the best split</button></div>
  <svg class="ch" id="ssv"></svg><div class="stat" id="sst"></div><p class="note">Gini = 1 − Σ pₖ². The tree chooses the feature and threshold with the lowest weighted Gini of the two children.</p></div>`;
  const gini=a=>{if(!a.length)return 0;const p=a.filter(x=>x.f).length/a.length;return 1-p*p-(1-p)**2};
  const rangeOf=f=>{const v=DGA.map(d=>d[f]);return[Math.min(...v),Math.max(...v)]};
  const evalT=(f,t)=>{const L=DGA.filter(d=>d[f]<=t),R=DGA.filter(d=>d[f]>t);return{L,R,w:(L.length*gini(L)+R.length*gini(R))/DGA.length}};
  const thr=()=>{const f=$('#sf').value,[a,b]=rangeOf(f);return a+(b-a)*(+$('#st').value)/100};
  const upd=()=>{const f=$('#sf').value,t=thr();$('#stv').textContent=t.toFixed(1);const {L,R,w}=evalT(f,t),g0=gini(DGA);const jr=rng(3);
    chart($('#ssv'),{h:200,series:[{type:'dot',pts:DGA.map(d=>[d[f],jr()*0.8+(d.f?1.1:0),d.f?'s2':'s1']),op:.8}],y0:0,y1:2,xl:$('#sf').selectedOptions[0].text,vline:t,xticks:undefined});
    const lf=L.filter(x=>x.f).length,rf=R.filter(x=>x.f).length;
    $('#sst').innerHTML=`<div>Left (≤ ${t.toFixed(1)})<b>${lf} fail / ${L.length-lf} ok</b></div><div>Right<b>${rf} fail / ${R.length-rf} ok</b></div><div>Gini before split<b>${fmt(g0,3)}</b></div><div>Weighted Gini after<b style="color:${w<g0-.01?'var(--ok)':'var(--ink)'}">${fmt(w,3)}</b></div><div>Gini decrease<b>${fmt(g0-w,3)}</b></div>`};
  $('#sbest').onclick=()=>{let best={w:9};['h2','c2','age','oil'].forEach(f=>{const[a,b]=rangeOf(f);for(let k=1;k<100;k++){const t=a+(b-a)*k/100,e=evalT(f,t);if(e.w<best.w)best={f,k,w:e.w}}});$('#sf').value=best.f;$('#st').value=best.k;upd()};
  $('#sf').addEventListener('change',upd);$('#st').addEventListener('input',upd);upd()};

W.gd=el=>{const r=rng(12);const xs=Array.from({length:40},()=>gauss(r));const ys=xs.map(x=>1050+120*x+gauss(r)*45);
  el.innerHTML=`<div class="box lab"><h3>Gradient descent on a real cost function</h3><p class="note">Synthetic workdays: standardised temperature x, load y (kWh). Start at w = b = 0 and step downhill.</p>
  <div class="ctl"><div><label for="ga">Learning rate α: <b id="gav"></b></label><input type="range" id="ga" min="0" max="100" value="45"></div></div>
  <div class="row"><button id="g1" class="p">Step</button><button id="g10">10 steps</button><button id="g50">50 steps</button><button id="g0">Reset</button></div>
  <div class="row" style="align-items:flex-start;gap:20px"><div style="flex:1 1 280px"><svg class="ch" id="gfit"></svg></div><div style="flex:1 1 280px"><svg class="ch" id="gcost"></svg></div></div><div class="stat" id="gst"></div><p class="note" id="gtx"></p></div>`;
  let w=0,b=0,hist=[];const J=(w,b)=>mean(xs.map((x,i)=>(w*x+b-ys[i])**2));const alpha=()=>{const v=+$('#ga').value;return +(0.001*10**(v/100*3.08)).toPrecision(2)};
  const step=n=>{const a=alpha();for(let k=0;k<n;k++){const e=xs.map((x,i)=>w*x+b-ys[i]);const gw=2*mean(e.map((v,i)=>v*xs[i])),gb=2*mean(e);w-=a*gw;b-=a*gb;hist.push(J(w,b));if(!Number.isFinite(w)||Math.abs(w)>1e9)break}draw()};
  const draw=()=>{$('#gav').textContent=alpha();const j=J(w,b);
    chart($('#gfit'),{h:220,series:[{type:'dot',pts:xs.map((x,i)=>[x,ys[i]])},{pts:[[-2.6,w*-2.6+b],[2.6,w*2.6+b]],c:'s2',w:3}],x0:-2.6,x1:2.6,y0:600,y1:1500,xl:'standardised temperature',yl:'kWh'});
    const hh=hist.length?hist:[J(0,0)];chart($('#gcost'),{h:220,series:[{pts:hh.map((v,i)=>[i,Math.log10(Math.max(1,v))]),c:'s3'}],x0:0,x1:Math.max(10,hh.length-1),xl:'iteration',yl:'log₁₀ cost'});
    $('#gst').innerHTML=`<div>w<b>${Number.isFinite(w)?w.toFixed(1):'∞'}</b></div><div>b<b>${Number.isFinite(b)?b.toFixed(1):'∞'}</b></div><div>Cost J (MSE)<b>${Number.isFinite(j)&&j<1e12?Math.round(j).toLocaleString():'diverged'}</b></div><div>Iterations<b>${hist.length}</b></div>`;
    const a=alpha();$('#gtx').textContent=a>1?'α > 1 here: each step overshoots the minimum by more than it gains, so the cost explodes.':a<.02?'Tiny steps: it will get there, but slowly.':'A good step size: the cost falls fast and settles near the least-squares solution (w ≈ 120, b ≈ 1050).'};
  $('#g1').onclick=()=>step(1);$('#g10').onclick=()=>step(10);$('#g50').onclick=()=>step(50);$('#g0').onclick=()=>{w=0;b=0;hist=[];draw()};$('#ga').addEventListener('input',draw);draw()};

W.mapreduce=el=>{const recs=[['F1','05-05',6.1],['F2','05-05',9.4],['F1','05-06',5.8],['F3','05-05',4.0],['F2','05-06',9.1],['F3','05-06',4.3],['F1','05-05',5.9],['F2','05-05',9.6],['F3','05-05',4.1],['F1','05-06',6.0],['F2','05-06',9.0],['F3','05-06',4.2]];
  el.innerHTML=`<div class="box lab"><h3>Run MapReduce by hand: peak MW per feeder</h3><p class="note">12 SCADA records spread over 3 workers (partitions). Step through the job.</p>
  <div class="row"><button id="mr1" class="p">1. Map</button><button id="mr2">2. Shuffle</button><button id="mr3">3. Reduce</button><label class="row"><input type="checkbox" id="mrc" style="width:22px;height:22px"> Use a combiner (local max first)</label><button id="mr0">Reset</button></div>
  <div class="mrg" id="mrv"></div><div class="stat" id="mrs"></div><p class="note" id="mrt">Each worker holds 4 records: (feeder, date, MW).</p></div>`;
  let stage=0;const parts=[0,1,2].map(p=>recs.slice(p*4,p*4+4));
  const draw=()=>{const comb=$('#mrc').checked;let cols=[],moved=0,txt='';
    const mapped=parts.map(p=>{let kv=p.map(r=>[r[0],r[2]]);if(comb){const m={};kv.forEach(([k,v])=>m[k]=Math.max(m[k]??-1,v));kv=Object.entries(m)}return kv});
    if(stage===0){cols=parts.map((p,i)=>['Worker '+(i+1),p.map(r=>`${r[0]} · ${r[1]} · ${r[2]} MW`)]);txt='Each worker holds 4 records: (feeder, date, MW).'}
    if(stage===1){cols=mapped.map((p,i)=>['Worker '+(i+1)+' map output',p.map(([k,v])=>`(${k}, ${v})`)]);txt=comb?'Map emits (feeder, MW), then the combiner keeps only each feeder’s local max: fewer pairs to send.':'Map turns each record into a (key, value) pair: (feeder, MW).'}
    if(stage>=2){const g={};mapped.forEach((p,i)=>p.forEach(([k,v])=>{(g[k]=g[k]||[]).push(v);if(['F1','F2','F3'].indexOf(k)!==i)moved++}));
      cols=Object.keys(g).sort().map((k,i)=>[`Reducer ${i+1}: key ${k}`,stage===2?g[k].map(v=>v+' MW'):[`max = ${Math.max(...g[k])} MW`]]);
      txt=stage===2?`Shuffle: every value with the same key travels to the same reducer. ${moved} pairs crossed the network.`:'Reduce: each reducer combines its values. Same answer either way; the combiner only cuts network traffic.'}
    $('#mrv').innerHTML=cols.map(([h,items])=>`<div class="box"><b>${esc(h)}</b><ul>${items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('');
    $('#mrt').textContent=txt;const pairs=mapped.flat().length;$('#mrs').innerHTML=`<div>Pairs after map${comb?' + combine':''}<b>${pairs}</b></div><div>Stage<b>${['Input','Map','Shuffle','Reduce'][stage]}</b></div>`};
  $('#mr1').onclick=()=>{stage=1;draw()};$('#mr2').onclick=()=>{stage=Math.max(stage,1)&&2;draw()};$('#mr3').onclick=()=>{stage=3;draw()};$('#mr0').onclick=()=>{stage=0;draw()};$('#mrc').onchange=draw;draw()};

/* generic: order, classify, parsons */
function orderWidget(el,b,id,concept,isCode){const items=b.items||b.lines;const sh=shuffle(items.map((v,i)=>i),rng(id.length*7+items.length));let pick=[];
  el.innerHTML=`<div class="box lab"><h3>${esc(b.title)}</h3><p class="note">Click the pieces in the correct order. Click a placed piece to remove it.</p>
   <div class="ord ${isCode?'':'txt'}" id="${id}-src">${sh.map(i=>`<button data-k="${i}">${esc(items[i])}</button>`).join('')}</div>
   <p class="note" style="margin-top:10px">Your order</p><div class="ord ${isCode?'':'txt'}" id="${id}-dst"></div>
   <div class="row"><button class="p" id="${id}-chk">Check</button><button id="${id}-clr">Clear</button></div><div class="fb" id="${id}-fb" hidden></div></div>`;
  const src=el.querySelector('#'+id+'-src'),dst=el.querySelector('#'+id+'-dst');
  const draw=()=>{dst.innerHTML=pick.map((k,j)=>`<button data-j="${j}">${isCode?'':(j+1)+'. '}${esc(items[k])}</button>`).join('')||'<p class="note">Nothing placed yet.</p>';src.querySelectorAll('button').forEach(b=>b.classList.toggle('used',pick.includes(+b.dataset.k)))};
  src.onclick=e=>{const bt=e.target.closest('button');if(!bt)return;const k=+bt.dataset.k;if(!pick.includes(k)){pick.push(k);draw()}};
  dst.onclick=e=>{const bt=e.target.closest('button');if(!bt)return;pick.splice(+bt.dataset.j,1);draw()};
  el.querySelector('#'+id+'-clr').onclick=()=>{pick=[];draw()};
  el.querySelector('#'+id+'-chk').onclick=()=>{const fb=el.querySelector('#'+id+'-fb');fb.hidden=false;
    if(pick.length<items.length){fb.className='fb';fb.textContent='Place all '+items.length+' pieces first.';return}
    const right=pick.filter((k,j)=>items[k]===items[j]).length,ok=right===items.length;Tracker.answer(id,ok,concept);meter();
    fb.className='fb '+(ok?'ok':'bad');fb.textContent=ok?'Correct order.':right+' of '+items.length+' are in the right place. Pieces in the wrong spot are marked; try again.';
    dst.querySelectorAll('button').forEach((bt,j)=>bt.classList.add(items[pick[j]]===items[j]?'ok':'bad'))};
  draw()}
function classifyWidget(el,b,id,concept){el.innerHTML=`<div class="box lab"><h3>${esc(b.title)}</h3><div class="cls">${b.items.map((it,i)=>`<div class="it" id="${id}-i${i}"><span>${esc(it[0])}</span><label class="sr" for="${id}-s${i}">Category</label><select id="${id}-s${i}"><option value="">Choose…</option>${b.cats.map((c,j)=>`<option value="${j}">${esc(c)}</option>`).join('')}</select></div>`).join('')}</div>
  <div class="row" style="margin-top:10px"><button class="p" id="${id}-chk">Check</button></div><div class="fb" id="${id}-fb" hidden></div></div>`;
  el.querySelector('#'+id+'-chk').onclick=()=>{let r=0;b.items.forEach((it,i)=>{const v=el.querySelector('#'+id+'-s'+i).value,ok=v!==''&&+v===it[1];if(ok)r++;const row=el.querySelector('#'+id+'-i'+i);row.classList.remove('ok','bad');if(v!=='')row.classList.add(ok?'ok':'bad')});
    const ok=r===b.items.length;Tracker.answer(id,ok,concept);meter();const fb=el.querySelector('#'+id+'-fb');fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');
    fb.textContent=ok?'All correct.':r+' of '+b.items.length+' correct. Red rows need another look.'}}

/* ---------- views ---------- */
const pill=(t,v)=>{const k=t.id+'-'+v,q=S.quiz[k],done=lessonsAt(t,v).filter(l=>S.done[l.id]).length,n=lessonsAt(t,v).length;
  const st=lvPassed(t,v)?'ok':q?'warn':done?'go':'';return `<a class="lvp ${st} ${inRoute(v)?'':'off'}" href="#${lessonsAt(t,v)[0].id}" title="${LV[v]}: ${done}/${n} lessons${q?', best '+Math.round(q.best*100)+'%':''}">${LV[v]}${lvPassed(t,v)?' ✓':q?' '+Math.round(q.best*100)+'%':''}</a>`};
function viewMap(){navOn('map');const nx=nextStep();
  const stopHTML=t=>{const st=tStatus(t);const isNx=t.lessons.some(l=>'#'+l.id===nx.go)||nx.go.startsWith('#quiz-'+t.id+'-');
    return `<li class="${st==='mastered'?'dn':''} ${isNx?'nx':''}"><span class="stop">${t.n}</span><a class="rt" href="#${t.lessons[0].id}">${esc(t.title)}</a>
     <small>${t.lessons.length} lessons · ${t.co}</small><div class="lvs">${levelsOf(t).map(v=>pill(t,v)).join('')}</div>
     <div class="dots">${t.lessons.map(l=>`<span class="${S.done[l.id]?'d':''} ${S.review.includes(l.id)?'r':''} lv-${l.lv}" title="${LV[l.lv]}: ${esc(l.title)}"></span>`).join('')}</div></li>`};
  const recF=FOUND.filter(f=>S.rec[f.id]);
  app.innerHTML=`<section class="hero band"><div class="wrap grid">
   <div><h1>Data analytics for engineers, from first principles to expert practice</h1>
    <p>Seven topics from the EEEB4113 course outline, each in three levels: Basic, Intermediate and Expert. Every lesson uses energy data (load profiles, PV output, building energy, transformer health, SCADA) with live labs, real Python that runs in this page, auto-graded coding exercises and checkpoints that adapt to you.</p>
    ${S.diag?`<div class="branch"><b>Refresher branch</b> ${recF.length?'recommended for you: ':'(optional, your readiness check found no gaps): '}${FOUND.map(f=>`<a href="#${f.id}">${esc(f.title)}${S.rec[f.id]&&!S.done[f.id]?' ●':S.done[f.id]?' ✓':''}</a>`).join(' · ')}</div>`:''}
    <ol class="route">${T.map(stopHTML).join('')}</ol></div>
   <aside><div class="next"><span class="tag">Your next stop</span><h3 style="margin-top:10px">${esc(nx.title)}</h3><p>${esc(nx.why)}</p><button id="gonext">Go</button></div>
    <div class="side2"><label for="mode">Route</label><select id="mode"><option value="full" ${S.mode==='full'?'selected':''}>Full: Basic → Intermediate → Expert</option><option value="core" ${S.mode==='core'?'selected':''}>Core: Basic and Intermediate only</option></select>
    <label for="nm" style="margin-top:12px">Your name (kept on this device, shown on your progress report)</label><input type="text" id="nm" value="${esc(S.name)}" placeholder="e.g. Aisyah"><label for="sid" style="margin-top:12px">Student ID</label><input type="text" id="sid" value="${esc(S.sid||'')}" placeholder="e.g. EP0123456" autocomplete="off"></div>
    <p class="side2" style="font-size:14px">How the route adapts: the readiness check flags refreshers; questions you miss twice point to the matching refresher; each level ends in a checkpoint, and misses send you back to the exact lessons; retakes lean on what you missed; and if you already know a level you can test out of it.</p>
    <p class="side2" style="font-size:14px"><a href="#python">Open the Python playground</a> · <a href="#about">About the levels and benchmarks</a></p></aside>
  </div></section>`;
  $('#gonext').onclick=()=>location.hash=nx.go.slice(1);
  $('#nm').addEventListener('change',e=>{S.name=e.target.value.trim().slice(0,60);Tracker.save()});
  $('#sid').addEventListener('change',e=>{S.sid=e.target.value.trim().slice(0,30);Tracker.save()});
  $('#mode').addEventListener('change',e=>{S.mode=e.target.value;Tracker.event('mode',{mode:S.mode});viewMap();meter()})}

function viewCheck(){navOn('check');const ans={};
  app.innerHTML=`<section class="band"><div class="wrap lesson"><h1>Readiness check</h1><p>Eight short questions on the maths, statistics and logic this course assumes. There is no grade: the result only decides which refreshers the route recommends. Choose “I don’t know” rather than guessing.</p>
   ${S.diag?`<div class="box"><b>Last result:</b> ${S.diag.score}/8. ${Object.keys(S.rec).length?'Refreshers recommended: '+FOUND.filter(f=>S.rec[f.id]).map(f=>esc(f.title)).join(', '):'No refreshers needed.'} You can retake it any time.</div>`:''}
   <form id="dform">${DIAG.map((q,i)=>`<div class="q"><div class="stem">${i+1}. ${esc(q.q)}</div>${q.o?`<div class="opts">${[...q.o,'I don’t know'].map((o,j)=>`<button type="button" data-d="${i}" data-j="${j===q.o.length?-1:j}">${esc(o)}</button>`).join('')}</div>`:`<div class="row"><label class="sr" for="d${i}">Answer</label><input type="number" step="any" id="d${i}" style="max-width:180px"><button type="button" data-d="${i}" data-j="-1">I don’t know</button></div>`}</div>`).join('')}
   <button class="p" type="submit">See my route</button></form><div id="dres"></div></div></section>`;
  $('#dform').addEventListener('click',e=>{const b=e.target.closest('button[data-d]');if(!b)return;const i=+b.dataset.d;ans[i]=+b.dataset.j;b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b));const inp=$('#d'+i);if(inp)inp.value=''});
  $('#dform').addEventListener('submit',e=>{e.preventDefault();const res={};let sc=0;DIAG.forEach((q,i)=>{let ok;if(q.o)ok=ans[i]===q.a;else{const v=parseFloat($('#d'+i).value);ok=Number.isFinite(v)&&Math.abs(v-q.n)<=q.tol}
     res[q.f]=(res[q.f]||0)+(ok?1:0);if(ok)sc++});
    S.rec={};FOUND.forEach(f=>{if((res[f.id]||0)<2)S.rec[f.id]=true});S.diag={t:Date.now(),score:sc,res};Tracker.event('diagnostic',{score:sc,rec:Object.keys(S.rec)});
    const recs=FOUND.filter(f=>S.rec[f.id]);
    $('#dres').innerHTML=`<div class="box" style="margin-top:20px"><h2>${sc}/8 correct</h2>${recs.length?`<p>The route now recommends ${recs.length} refresher${recs.length>1?'s':''}:</p><ul>${recs.map(f=>`<li><a href="#${f.id}">${esc(f.title)}</a> (${esc(f.sub)})</li>`).join('')}</ul>`:'<p>You are ready for Topic 1. Refreshers stay available on the route map if you want them later.</p>'}<button class="p" id="dgo">Open my route map</button></div>`;
    $('#dgo').onclick=()=>location.hash='map';meter();$('#dres').scrollIntoView({behavior:'smooth'})})}

function viewFound(f){navOn('map');
  app.innerHTML=`<section class="band"><div class="wrap topic"><aside class="side"><p class="note">Refresher branch</p><ol>${FOUND.map(x=>`<li><a href="#${x.id}" class="${x.id===f.id?'on':''}">${esc(x.title)} ${S.done[x.id]?'<span class="tag ok">done</span>':S.rec[x.id]?'<span class="tag warn">recommended</span>':''}</a></li>`).join('')}</ol><p style="margin-top:14px"><a href="#map">Back to route map</a></p></aside>
   <article class="lesson"><h1>${esc(f.title)}</h1><p class="note">${esc(f.sub)} · about 10 minutes</p>${f.html}${f.fig?figHTML(f.fig):''}${f.code?runnerHTML(f.id+'code',f.code):''}<h3>Check yourself</h3>${f.checks.map((q,i)=>qBlock(q,f.id+'c'+i,f.id)).join('')}<div id="fdone"></div></article></div></section>`;
  if(f.code)bindRunner(app,f.id+'code',f.code);
  const fin=()=>{if(f.checks.every((q,i)=>S.checks[f.id+'c'+i]?.ok)){if(!S.done[f.id])Tracker.lessonDone(f.id);$('#fdone').innerHTML=`<div class="box"><b>Refresher complete.</b> <button class="p" id="fnx">Continue my route</button></div>`;$('#fnx').onclick=()=>location.hash=nextStep().go.slice(1)}};
  f.checks.forEach((q,i)=>QREG[f.id+'c'+i].onAns=fin);fin()}

/* ---------- version 3 labs ---------- */
const erf=x=>{const t=1/(1+.3275911*Math.abs(x)),y=1-(((((1.061405429*t-1.453152027)*t)+1.421413741)*t-0.284496736)*t+0.254829592)*t*Math.exp(-x*x);return x>=0?y:-y};
const Phi=z=>.5*(1+erf(z/Math.SQRT2));
const nf=(v,d=0)=>Number(v).toLocaleString('en',{maximumFractionDigits:d,minimumFractionDigits:d});
const human=b=>b>=1e12?nf(b/1e12,1)+' TB':b>=1e9?nf(b/1e9,1)+' GB':b>=1e6?nf(b/1e6,1)+' MB':nf(b/1e3,1)+' kB';
const yourTurn=(id,label,ans,tol,why,concept)=>`<div class="yt"><label for="${id}">${label}</label><div class="row"><input type="number" step="any" id="${id}" style="max-width:160px"><button class="p" data-yt="${id}">Check</button></div><div class="fb" id="${id}-fb" hidden></div></div>`;
function bindYT(el,id,ans,tol,why,concept){el.querySelector(`[data-yt="${id}"]`).onclick=()=>{const v=parseFloat(el.querySelector('#'+id).value);if(!Number.isFinite(v))return;const a=typeof ans==='function'?ans():ans;const ok=Math.abs(v-a)<=tol;
  Tracker.answer(id,ok,concept);meter();const fb=el.querySelector('#'+id+'-fb');fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');fb.textContent=(ok?'Correct. ':'Not quite. ')+why(a)}}

W.sources=el=>{const SRC={ami:['Smart meter (AMI)','kWh and kW for one customer',900,'meter',100000],rtu:['Substation RTU → SCADA','breaker status, MW, MVAr, kV per feeder',2,'scada',200],pmu:['PMU','voltage and current phasors, frequency',.02,'pmu',50],iot:['IoT room sensor','temperature, humidity, CO₂',60,'wifi',500],wx:['Weather API','temperature, irradiance, rain',3600,'cloud',1]};
  el.innerHTML=`<div class="box lab"><h3>Data source explorer</h3><p class="note">Pick a device and how many you have. See how fast it reports and how much data it makes. Tap any abbreviation for its meaning.</p>
  <div class="ctl"><div><label for="sx">Device</label><select id="sx">${Object.entries(SRC).map(([k,v])=>`<option value="${k}">${v[0]}</option>`).join('')}</select></div><div><label for="sn">How many devices: <b id="snv"></b></label><input type="range" id="sn" min="0" max="6" step=".1" value="5"></div></div>
  <div class="srcrow"><div class="srcic" id="sic"></div><div id="sdesc"></div></div><div class="stat" id="sst"></div><div id="stl" class="tl"></div></div>`;
  const upd=()=>{const v=SRC[$('#sx').value],n=Math.round(10**+$('#sn').value);$('#snv').textContent=nf(n);$('#sic').innerHTML=`<svg viewBox="0 0 64 64" width="64" height="64">${ICON[v[3]]}</svg>`;
    const per=86400/v[2],rows=per*n;$('#sdesc').innerHTML=`<b>${esc(v[0])}</b><br><span class="note">Measures ${esc(v[1])}. One reading every ${v[2]<1?v[2]*1000+' ms':v[2]<60?v[2]+' s':v[2]<3600?v[2]/60+' min':v[2]/3600+' h'}.</span>`;
    $('#sst').innerHTML=`<div>Readings per device per day<b>${nf(per)}</b></div><div>Rows per day, all devices<b>${nf(rows)}</b></div><div>Data per day (40 bytes a row)<b>${human(rows*40)}</b></div><div>Per year<b>${human(rows*40*365)}</b></div>`;
    const ticks=Math.min(60,Math.round(60/v[2]));$('#stl').innerHTML=`<p class="note">${ticks?`Readings from one device during one minute (${ticks>=60?'60 or more, shown as 60':ticks}):`:'Fewer than one reading a minute: this strip of 60 seconds stays empty most of the time.'}</p><div class="tlb">${Array.from({length:60},(_,i)=>`<i class="${i<ticks||(ticks===0&&i===0&&v[2]<=60)?'on':''}"></i>`).join('')}</div>`};
  ['sx','sn'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.sampling=el=>{const r=rng(8);const pop=[];for(let i=0;i<1000;i++){const g=i<700?0:i<950?1:2;const base=[350,3200,28000][g];pop.push({g,k:Math.max(50,base*(1+gauss(r)*.35))})}
  const truth=mean(pop.map(p=>p.k));const groups=[0,1,2].map(g=>pop.filter(p=>p.g===g));let est={rand:[],strat:[]};
  el.innerHTML=`<div class="box lab"><h3>Random versus stratified sampling</h3><p class="note">1,000 customers: 70% homes (about 350 kWh a month), 25% shops (about 3,200) and 5% factories (about 28,000). You can afford to survey n customers. Estimate the average monthly kWh.</p>
  <div class="ctl"><div><label for="smn">Sample size n: <b id="smnv"></b></label><input type="range" id="smn" min="10" max="200" step="10" value="40"></div><div class="row" style="align-self:end"><button class="p" id="smgo">Run 100 surveys of each kind</button><button id="smclr">Clear</button></div></div>
  <svg class="ch" id="smc"></svg><div class="legend"><span><i style="background:var(--s3)"></i>Simple random sample</span><span><i style="background:var(--s1)"></i>Stratified (same share from each group)</span><span><i style="background:var(--coral)"></i>True average</span></div><div class="stat" id="sms"></div><p class="note" id="smr"></p></div>`;
  const draw=()=>{const R=est.rand,St=est.strat;$('#smnv').textContent=$('#smn').value;
    chart($('#smc'),{series:[{type:'dot',pts:R.map((v,i)=>[v,1+((i*37)%20-10)/40]),c:'s3',r:3},{type:'dot',pts:St.map((v,i)=>[v,0+((i*37)%20-10)/40]),c:'s1',r:3}],vline:truth,y0:-.6,y1:1.6,x0:Math.min(truth*.4,...R,...St),x1:Math.max(truth*1.6,...R,...St),xticks:undefined,xl:'Estimated average kWh per customer per month',h:220});
    $('#sms').innerHTML=R.length?`<div>True average<b>${nf(truth)}</b></div><div>Spread of random estimates (σ)<b style="color:var(--s3)">${nf(sd(R))}</b></div><div>Spread of stratified estimates (σ)<b style="color:var(--s1)">${nf(sd(St))}</b></div>`:'';
    $('#smr').textContent=R.length?`Stratified sampling is about ${nf(sd(R)/sd(St),1)} times more precise here. Random samples sometimes catch two factories and sometimes none, which swings the average wildly. Stratifying guarantees each group is represented in its true share.`:'Press the button to run the surveys. Top row: random. Bottom row: stratified.'};
  $('#smgo').onclick=()=>{const n=+$('#smn').value;est={rand:[],strat:[]};for(let k=0;k<100;k++){est.rand.push(mean(shuffle(pop).slice(0,n).map(p=>p.k)));
    est.strat.push(groups.reduce((s,g)=>{const m=Math.max(1,Math.round(n*g.length/1000));return s+mean(shuffle(g).slice(0,m).map(p=>p.k))*g.length/1000},0))}draw()};
  $('#smclr').onclick=()=>{est={rand:[],strat:[]};draw()};$('#smn').addEventListener('input',()=>{$('#smnv').textContent=$('#smn').value});draw()};

W.resample=el=>{const d=[...homeDay(3),...homeDay(4)];
  el.innerHTML=`<div class="box lab"><h3>Resample two days of 15-minute data</h3><p class="note">192 readings in kW. Choose a new time step and how to combine the readings inside each step.</p>
  <div class="ctl"><div><label for="rsr">Time step</label><select id="rsr"><option value="1">15 min (raw)</option><option value="4" selected>1 hour</option><option value="16">4 hours</option><option value="96">1 day</option></select></div><div><label for="rsa">Combine with</label><select id="rsa"><option value="mean" selected>mean</option><option value="sum">sum</option><option value="max">max</option><option value="min">min</option></select></div></div>
  <svg class="ch" id="rsc"></svg><div class="stat" id="rss"></div><div class="fb" id="rsf"></div></div>`;
  const upd=()=>{const k=+$('#rsr').value,ag=$('#rsa').value;const out=[];for(let i=0;i<d.length;i+=k){const s=d.slice(i,i+k);out.push([(i+k/2)/4,ag==='mean'?mean(s):ag==='sum'?s.reduce((a,b)=>a+b,0):ag==='max'?Math.max(...s):Math.min(...s)])}
    chart($('#rsc'),{series:[{pts:d.map((v,i)=>[i/4+.125,v]),c:'mut',w:1,op:.6},k===1?{pts:out}:{type:'bar',pts:out,bw:k/4*.92,c:ag==='sum'?'s2':'s1'}],x0:0,x1:48,y0:0,xticks:[0,12,24,36,48].map(v=>[v,(v%24)+':00']),yl:ag==='sum'?'sum of kW':'kW',xl:'hour'});
    const E=d.reduce((a,b)=>a+b*.25,0),peak=Math.max(...d),shownPeak=Math.max(...out.map(p=>p[1]));
    $('#rss').innerHTML=`<div>Points<b>${out.length}</b></div><div>True energy, 2 days<b>${fmt(E,1)} kWh</b></div><div>True 15-min peak<b>${fmt(peak,2)} kW</b></div><div>Highest value shown<b>${fmt(shownPeak,2)}</b></div>`;
    const f=$('#rsf');f.className='fb '+(ag==='sum'&&k>1?'bad':'ok');
    f.textContent=k===1?'Raw data: every reading is shown.':ag==='sum'?`Summing kW readings gives ${fmt(shownPeak,1)} “kW”, which is not a real power. To get energy multiply the mean kW by the hours in the step (or sum the kW × 0.25 h).`:ag==='mean'?(k>=16?`The mean hides the evening peak: ${fmt(peak,2)} kW became ${fmt(shownPeak,2)} kW. Use max if you care about peak demand.`:`Mean kW × 1 h = kWh for each hour. Good for energy; the peak is slightly smoothed.`):ag==='max'?'max keeps the peak demand in each step: what a cable or tariff demand charge cares about.':'min shows the base load: what is always on (fridge, standby, servers).'};
  ['rsr','rsa'].forEach(i=>$('#'+i).addEventListener('change',upd));upd()};

W.robust=el=>{const base=[38,41,39,44,40,42,37,43,45,40];
  el.innerHTML=`<div class="box lab"><h3>Mean versus median: move one bad reading</h3><p class="note">Ten normal daily loads (kWh) plus one more day. Drag its value and watch which statistics move.</p>
  <label for="rbv">Eleventh day: <b id="rbvv"></b> kWh</label><input type="range" id="rbv" min="0" max="400" value="42">
  <svg class="ch" id="rbc"></svg><div class="stat" id="rbs"></div><p class="note" id="rbn"></p></div>`;
  const upd=()=>{const v=+$('#rbv').value;$('#rbvv').textContent=v;const a=[...base,v],q1=quant(a,.25),q3=quant(a,.75),iq=q3-q1,lo=Math.max(Math.min(...a),q1-1.5*iq),hi=Math.min(Math.max(...a),q3+1.5*iq);
    chart($('#rbc'),{series:[{type:'box',pts:[[1,null,{q1,q3,med:quant(a,.5),lo,hi,out:a.filter(x=>x<q1-1.5*iq||x>q3+1.5*iq)}]]},{type:'dot',pts:base.map((x,i)=>[2+((i%5)-2)*.06,x]),c:'s3',r:4},{type:'dot',pts:[[2,v]],c:'s2',r:6,op:1}],x0:.3,x1:2.7,xticks:[[1,'box plot'],[2,'the 11 days']],yl:'kWh',h:230});
    const m=mean(a),md=quant(a,.5);$('#rbs').innerHTML=`<div>Mean<b style="color:${Math.abs(m-41)>5?'var(--bad)':'var(--ink)'}">${fmt(m,1)}</b></div><div>Median<b>${fmt(md,1)}</b></div><div>Standard deviation<b>${fmt(sd(a),1)}</b></div><div>IQR<b>${fmt(iq,1)}</b></div>`;
    $('#rbn').textContent=v>100||v<10?'The mean and standard deviation jump; the median and IQR barely move. That is why they are called robust. The box plot flags the reading as an outlier.':'With a normal value, mean and median agree.'};
  $('#rbv').addEventListener('input',upd);upd()};

W.guesscorr=(el,o={})=>{let round=0,score=[],cur=null;const R=Math.random;
  el.innerHTML=`<div class="box lab"><h3>Guess the correlation</h3><p class="note">Five rounds. Each scatter shows two energy measurements. Estimate Pearson r, then reveal. Within ±0.15 counts as a hit.</p>
  <p id="gcq" class="note"></p><svg class="ch" id="gcc"></svg><label for="gcg">Your guess: r = <b id="gcgv">0.00</b></label><input type="range" id="gcg" min="-1" max="1" step=".05" value="0">
  <div class="row"><button class="p" id="gcb">Reveal</button><button id="gcn" hidden>Next round</button></div><div class="fb" id="gcf" hidden></div></div>`;
  const pairs=[['Outdoor temperature (°C)','Chiller load (kW)',.85],['Occupancy (people)','Daily building kWh',.7],['Humidity (%)','Lighting load (kW)',0],['Cloud cover (%)','PV output (kW)',-.8],['Transformer age (years)','Insulation resistance (MΩ)',-.5],['Day of month','Daily kWh',.05],['Wind speed (m/s)','Wind farm output (MW)',.9]];
  const newRound=()=>{const p=pairs[Math.floor(R()*pairs.length)],tr=Math.max(-.97,Math.min(.97,p[2]+(R()-.5)*.3));const r0=rng(Math.floor(R()*1e6));const pts=Array.from({length:70},()=>{const a=gauss(r0),b=gauss(r0);return[a,tr*a+Math.sqrt(1-tr*tr)*b]});
    cur={p,r:corr(pts.map(q=>q[0]),pts.map(q=>q[1])),pts};$('#gcq').textContent=`Round ${round+1} of 5: ${p[0]} against ${p[1]} (standardised units)`;
    chart($('#gcc'),{series:[{type:'dot',pts}],xl:p[0],yl:'',h:240});$('#gcf').hidden=true;$('#gcb').hidden=false;$('#gcn').hidden=true};
  $('#gcg').addEventListener('input',()=>$('#gcgv').textContent=(+$('#gcg').value).toFixed(2));
  $('#gcb').onclick=()=>{const g=+$('#gcg').value,err=Math.abs(g-cur.r);score.push(err);const f=$('#gcf');f.hidden=false;f.className='fb '+(err<=.15?'ok':'bad');
    f.textContent=`Actual r = ${cur.r.toFixed(2)}. You were ${err.toFixed(2)} away. `+(err<=.15?'Hit!':'')+(round===4?` Game over: ${score.filter(e=>e<=.15).length} of 5 hits, average miss ${mean(score).toFixed(2)}.`:'');
    $('#gcb').hidden=true;round++;if(round<5)$('#gcn').hidden=false;else{Tracker.answer(o.id||'gc',mean(score)<=.2,o.concept);meter();const b=document.createElement('button');b.textContent='Play again';b.onclick=()=>{round=0;score=[];b.remove();newRound()};$('#gcn').after(b)}};
  $('#gcn').onclick=newRound;newRound()};

W.normal=el=>{el.innerHTML=`<div class="box lab"><h3>Normal distribution explorer: supply voltage</h3><p class="note">Assume readings follow a normal curve. Set the mean and spread, then a limit. What share of readings breaks the limit?</p>
  <div class="ctl"><div><label for="nm">Mean μ: <b id="nmv"></b> V</label><input type="range" id="nm" min="220" max="240" step=".5" value="230"></div><div><label for="ns">Standard deviation σ: <b id="nsv"></b> V</label><input type="range" id="ns" min=".5" max="8" step=".1" value="2"></div><div><label for="nl">Upper limit: <b id="nlv"></b> V</label><input type="range" id="nl" min="225" max="260" step=".5" value="236"></div></div>
  <svg class="ch" id="nc"></svg><div class="stat" id="nst"></div><p class="note" id="nn"></p></div>`;
  const upd=()=>{const m=+$('#nm').value,s=+$('#ns').value,L=+$('#nl').value;$('#nmv').textContent=m;$('#nsv').textContent=s;$('#nlv').textContent=L;
    const f=x=>Math.exp(-(((x-m)/s)**2)/2)/(s*Math.sqrt(2*Math.PI)),xs=Array.from({length:241},(_,i)=>210+i*50/240);
    chart($('#nc'),{series:[{type:'area',pts:xs.filter(x=>x>=L).map(x=>[x,f(x)]),c:'s2',op:.45},{type:'area',pts:xs.filter(x=>x>=m-s&&x<=m+s).map(x=>[x,f(x)]),c:'s1',op:.2},{pts:xs.map(x=>[x,f(x)])}],x0:210,x1:260,y0:0,vline:L,xl:'Voltage (V)',yl:'density',h:230});
    const z=(L-m)/s,p=1-Phi(z);$('#nst').innerHTML=`<div>z-score of the limit<b>${fmt(z,2)}</b></div><div>Share above the limit<b style="color:var(--bad)">${p<1e-4?'< 0.01':fmt(p*100,2)}%</b></div><div>Readings per day above (1 per min)<b>${nf(p*1440,0)}</b></div><div>Share within μ ± σ<b>68.3%</b></div>`;
    $('#nn').textContent=z>=3?'The limit is 3σ or more above the mean: breaches should be rare. If you see many, the data is not normal or something changed.':z>=2?'About 2σ: a few percent of readings will breach it.':'The limit is within 2σ: breaches are routine. Reduce σ (better voltage regulation) or move the mean.'};
  ['nm','ns','nl'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.sigmoid=el=>{const D=DGA.map(d=>({x:d.h2,y:d.f?1:0}));
  el.innerHTML=`<div class="box lab"><h3>Fit a logistic curve by hand</h3><p class="note">160 transformers: hydrogen in oil (H₂, ppm) on the x-axis, fault (1) or no fault (0) on the y-axis. Adjust the S-curve p = 1 ÷ (1 + e<sup>−w(x − c)</sup>) to fit the dots. Lower log-loss is better.</p>
  <div class="ctl"><div><label for="sgc">Midpoint c (where p = 0.5): <b id="sgcv"></b> ppm</label><input type="range" id="sgc" min="50" max="500" step="5" value="150"></div><div><label for="sgw">Steepness w: <b id="sgwv"></b></label><input type="range" id="sgw" min=".002" max=".1" step=".001" value=".01"></div></div>
  <svg class="ch" id="sgx"></svg><div class="stat" id="sgs"></div><div class="row"><button id="sgfit">Show the best fit</button></div><p class="note" id="sgn"></p></div>`;
  const loss=(c,w)=>-mean(D.map(d=>{const p=Math.min(1-1e-9,Math.max(1e-9,1/(1+Math.exp(-w*(d.x-c)))));return d.y?Math.log(p):Math.log(1-p)}));
  const upd=()=>{const c=+$('#sgc').value,w=+$('#sgw').value;$('#sgcv').textContent=c;$('#sgwv').textContent=w.toFixed(3);const xs=Array.from({length:120},(_,i)=>i*5);
    chart($('#sgx'),{series:[{type:'dot',pts:D.map((d,i)=>[d.x,d.y+((i*13)%10-5)/120,d.y?'s2':'s1']),r:3.5},{pts:xs.map(x=>[x,1/(1+Math.exp(-w*(x-c)))]),c:'s3',w:3}],x0:0,x1:600,y0:-.1,y1:1.1,vline:c,xl:'H₂ (ppm)',yl:'P(fault)',h:240});
    const acc=mean(D.map(d=>((1/(1+Math.exp(-w*(d.x-c))))>=.5)===(d.y===1)?1:0)),caught=D.filter(d=>d.y&&1/(1+Math.exp(-w*(d.x-c)))>=.5).length,nF=D.filter(d=>d.y).length;
    $('#sgs').innerHTML=`<div>Log-loss<b>${fmt(loss(c,w),3)}</b></div><div>Accuracy at p ≥ 0.5<b>${fmt(acc*100,0)}%</b></div><div>Faults caught<b>${caught} of ${nF}</b></div>`};
  $('#sgfit').onclick=()=>{let best=[1e9,0,0];for(let c=50;c<=500;c+=5)for(let w=.002;w<=.1;w+=.001){const L=loss(c,w);if(L<best[0])best=[L,c,w]}$('#sgc').value=best[1];$('#sgw').value=best[2];upd();
    $('#sgn').textContent='This is what logistic regression does: it searches for the c and w that minimise log-loss. Notice accuracy can be high while few faults are caught, because faults are rare. Topic 6 deals with that.'};
  ['sgc','sgw'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.knn=el=>{const D=DGA.map(d=>({x:d.h2,y:d.oil,f:d.f}));const mx=mean(D.map(d=>d.x)),sx=sd(D.map(d=>d.x)),my=mean(D.map(d=>d.y)),sy=sd(D.map(d=>d.y));let q=[220,84];
  el.innerHTML=`<div class="box lab"><h3>k-nearest neighbours: classify a new transformer</h3><p class="note">Tap the chart to place a new transformer. Its k nearest neighbours vote. Red = failed, green = healthy. Try turning scaling off.</p>
  <div class="ctl"><div><label for="kk">k (neighbours): <b id="kkv"></b></label><input type="range" id="kk" min="1" max="25" step="2" value="5"></div><div><label for="ksc">Distance</label><select id="ksc"><option value="z" selected>Standardised (z-scores)</option><option value="raw">Raw units (ppm and °C)</option></select></div></div>
  <svg class="ch" id="kc" style="cursor:crosshair"></svg><div class="stat" id="ks"></div><p class="note" id="kn"></p></div>`;
  const upd=()=>{const k=+$('#kk').value,z=$('#ksc').value==='z';$('#kkv').textContent=k;const dist=d=>z?Math.hypot((d.x-q[0])/sx,(d.y-q[1])/sy):Math.hypot(d.x-q[0],d.y-q[1]);
    const nb=[...D].sort((a,b)=>dist(a)-dist(b)).slice(0,k),votes=nb.filter(d=>d.f).length,svg=$('#kc');
    chart(svg,{series:[{type:'dot',pts:D.map(d=>[d.x,d.y,d.f?'s2':'s1']),r:3.5,op:.55},{type:'dot',pts:nb.map(d=>[d.x,d.y,d.f?'s2':'s1']),r:6,op:1}],x0:0,x1:600,y0:50,y1:110,mark:q,xl:'H₂ (ppm)',yl:'oil °C',h:280});
    const sc=svg._sc;if(sc){let g='';nb.forEach(d=>g+=`<line x1="${sc.X(q[0])}" y1="${sc.Y(q[1])}" x2="${sc.X(d.x)}" y2="${sc.Y(d.y)}" stroke="var(--mut)" stroke-width="1"/>`);svg.insertAdjacentHTML('afterbegin',g)}
    const verdict=votes>k/2;$('#ks').innerHTML=`<div>Neighbours that failed<b>${votes} of ${k}</b></div><div>Prediction<b style="color:${verdict?'var(--bad)':'var(--ok)'}">${verdict?'At risk':'Healthy'}</b></div><div>Estimated risk<b>${fmt(votes/k*100,0)}%</b></div>`;
    $('#kn').textContent=z?'With z-scores both features count equally. Small k follows local noise; large k smooths towards the overall majority (healthy).':'In raw units H₂ spans hundreds of ppm but oil temperature only tens of °C, so the neighbours are chosen almost entirely by H₂: notice they line up vertically. Always scale before KNN.'};
  $('#kc').addEventListener('click',e=>{const svg=$('#kc'),sc=svg._sc;if(!sc)return;const r=svg.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*sc.W,py=(e.clientY-r.top)/r.height*sc.H;
    const x=sc.x0+(px-sc.m.l)/(sc.W-sc.m.l-sc.m.r)*(sc.x1-sc.x0),y=sc.y0+(sc.H-sc.m.b-py)/(sc.H-sc.m.t-sc.m.b)*(sc.y1-sc.y0);q=[Math.max(0,Math.min(600,x)),Math.max(50,Math.min(110,y))];upd()});
  ['kk','ksc'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.kfold=el=>{const rows=BLD.filter(r=>r.dow<5);
  el.innerHTML=`<div class="box lab"><h3>Run k-fold cross-validation</h3><p class="note">Model: weekday load = a + b × temperature + c × occupancy, on ${rows.length} weekdays. Each fold takes a turn as validation data.</p>
  <div class="ctl"><div><label for="kfk">k (folds): <b id="kfkv"></b></label><input type="range" id="kfk" min="2" max="10" value="5"></div><div><label for="kfs">Fold order</label><select id="kfs"><option value="shuf">Shuffled days</option><option value="time">In time order (blocks of days)</option></select></div><div class="row" style="align-self:end"><button id="kfr">Reshuffle</button></div></div>
  <div class="kfs" id="kfstrip"></div><svg class="ch" id="kfc"></svg><div class="stat" id="kfst"></div><p class="note">Try k = 2 and k = 10, and both fold orders. Notice the spread between folds: a single train/test split would give you just one of these bars.</p></div>`;
  let seed=1;const fit=tr=>{const X=tr.map(r=>[1,r.temp,r.occ]),y=tr.map(r=>r.load);const A=[0,1,2].map(i=>[0,1,2].map(j=>X.reduce((s,x)=>s+x[i]*x[j],0))),bb=[0,1,2].map(i=>X.reduce((s,x,n)=>s+x[i]*y[n],0));
    for(let i=0;i<3;i++){const p=A[i][i];for(let j=i+1;j<3;j++){const f=A[j][i]/p;for(let k=i;k<3;k++)A[j][k]-=f*A[i][k];bb[j]-=f*bb[i]}}const w=[0,0,0];for(let i=2;i>=0;i--){w[i]=(bb[i]-[0,1,2].slice(i+1).reduce((s,k)=>s+A[i][k]*w[k],0))/A[i][i]}return r=>w[0]+w[1]*r.temp+w[2]*r.occ};
  const upd=()=>{const k=+$('#kfk').value;$('#kfkv').textContent=k;const idx=$('#kfs').value==='shuf'?shuffle(rows.map((_,i)=>i),rng(seed)):rows.map((_,i)=>i);
    const fold=Array(rows.length);idx.forEach((ix,j)=>fold[ix]=Math.floor(j*k/rows.length));
    const sc=[];for(let f=0;f<k;f++){const tr=rows.filter((_,i)=>fold[i]!==f),va=rows.filter((_,i)=>fold[i]===f);const m=fit(tr);sc.push(Math.sqrt(mean(va.map(r=>(r.load-m(r))**2))))}
    const cols=['s1','s3','s4','s5','s2'];$('#kfstrip').innerHTML=`<p class="note">Each day of the year, coloured by its fold:</p><div class="kfb">${rows.map((_,i)=>`<i style="background:var(--${cols[fold[i]%5]});opacity:${.45+.55*((fold[i]%2))}"></i>`).join('')}</div>`;
    chart($('#kfc'),{series:[{type:'bar',pts:sc.map((v,i)=>[i+1,v,cols[i%5]])}],x0:.4,x1:k+.6,y0:0,xticks:sc.map((_,i)=>[i+1,'fold '+(i+1)]),yl:'RMSE kWh',h:220});
    $('#kfst').innerHTML=`<div>Mean RMSE<b>${fmt(mean(sc),1)} kWh</b></div><div>Spread (σ) across folds<b>${fmt(sd(sc),1)}</b></div><div>Models trained<b>${k}</b></div>`};
  $('#kfr').onclick=()=>{seed++;upd()};['kfk','kfs'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

W.errgame=el=>{const act=[520,560,540,610,580,600],fixed=[12,-8,15,-10,9];
  el.innerHTML=`<div class="box lab"><h3>Make one forecast miss bigger</h3><p class="note">Six days of building load. Five forecasts are close. Drag the error on day 6 and compare MAE, RMSE and MAPE.</p>
  <label for="egv">Day 6 error: <b id="egvv"></b> kWh</label><input type="range" id="egv" min="-150" max="150" value="10"><svg class="ch" id="egc"></svg><div class="stat" id="egs"></div>
  <p class="note"><b>Challenge:</b> what day-6 error makes RMSE exactly twice MAE? (Hint: one big miss dominates.)</p></div>`;
  const upd=()=>{const e6=+$('#egv').value;$('#egvv').textContent=e6;const er=[...fixed,e6],pr=act.map((a,i)=>a+er[i]);
    chart($('#egc'),{series:[{type:'bar',pts:er.map((e,i)=>[i+1,Math.abs(e),i===5?'s2':'s3'])}],x0:.4,x1:6.6,y0:0,y1:160,xticks:[1,2,3,4,5,6].map(i=>[i,'day '+i]),yl:'|error| kWh',h:200});
    const mae=mean(er.map(Math.abs)),rmse=Math.sqrt(mean(er.map(e=>e*e))),mape=mean(er.map((e,i)=>Math.abs(e)/act[i]))*100;
    $('#egs').innerHTML=`<div>MAE<b>${fmt(mae,1)}</b></div><div>RMSE<b>${fmt(rmse,1)}</b></div><div>RMSE ÷ MAE<b style="color:${rmse/mae>=1.9&&rmse/mae<=2.1?'var(--ok)':'var(--ink)'}">${fmt(rmse/mae,2)}</b></div><div>MAPE<b>${fmt(mape,1)}%</b></div>`};
  $('#egv').addEventListener('input',upd);upd()};

W.reliab=(el,o={})=>{const N=2000;const EV=[['Jan 14','Planned maintenance, section A',400,120,'plan'],['Mar 02','Cable fault, section B',650,95,'equip'],['May 19','Tree contact, section C',300,40,'equip'],['Jun 07','Momentary trip (auto-reclosed)',1200,2,'mom'],['Aug 23','Storm: major event day',1800,300,'storm'],['Oct 30','Transformer failure',220,240,'equip']];
  el.innerHTML=`<div class="box lab"><h3>SAIDI and SAIFI calculator</h3><p class="note">An 11 kV feeder serving ${nf(N)} customers had these interruptions this year. Choose which count, as a utility regulator would, and watch the indices change.</p>
  <div class="tblw"><table class="stack"><thead><tr><th>Include</th><th>Date</th><th>Cause</th><th>Customers</th><th>Minutes</th><th>Customer-min</th></tr></thead><tbody>${EV.map((e,i)=>`<tr><td><input type="checkbox" id="rl${i}" ${e[4]!=='mom'?'checked':''} style="width:22px;height:22px" aria-label="Include ${e[1]}"></td><td>${e[0]}</td><td>${e[1]}</td><td>${nf(e[2])}</td><td>${e[3]}</td><td>${nf(e[2]*e[3])}</td></tr>`).join('')}</tbody></table></div>
  <div class="ctl"><div><label for="rlf">What-if: automatic switching (FLISR) restores this share of customers within 5 minutes for equipment faults: <b id="rlfv"></b></label><input type="range" id="rlf" min="0" max="80" step="5" value="0"></div></div>
  <div class="stat" id="rls"></div><svg class="ch" id="rlc"></svg><p class="note" id="rln"></p>
  ${yourTurn('rl-yt','Your turn: with the Storm event included and everything else as listed, the October transformer failure adds how many minutes to SAIDI?',0,.5,()=>'',null)}</div>`;
  const upd=()=>{const fr=+$('#rlf').value/100;$('#rlfv').textContent=Math.round(fr*100)+'%';let ci=0,cm=0;const bars=[];
    EV.forEach((e,i)=>{if(!$('#rl'+i).checked)return;let cust=e[2],m=e[2]*e[3];if(e[4]==='equip'&&fr>0){m=e[2]*(1-fr)*e[3];cust=e[2]*(1-fr)}if(e[3]<=5){cust=0;m=0}ci+=cust;cm+=m;bars.push([i,m/N,e[4]==='storm'?'s2':e[4]==='plan'?'s4':'s3'])});
    const saifi=ci/N,saidi=cm/N;$('#rls').innerHTML=`<div>SAIFI (interruptions per customer)<b>${fmt(saifi,2)}</b></div><div>SAIDI (minutes per customer)<b>${fmt(saidi,1)}</b></div><div>CAIDI (minutes to restore)<b>${saifi?fmt(saidi/saifi,0):'–'}</b></div>`;
    chart($('#rlc'),{series:[{type:'bar',pts:bars.map(b=>[b[0],b[1],b[2]])}],x0:-.6,x1:5.6,y0:0,xticks:EV.map((e,i)=>[i,e[0]]),yl:'min added',h:200});
    $('#rln').textContent=($('#rl3').checked?'The momentary trip lasted 2 minutes. IEEE 1366 counts only sustained interruptions (over 5 minutes) in SAIFI and SAIDI, so it adds nothing here; momentary ones go in a separate index, MAIFI. ':'')+($('#rl4').checked?'One storm day dominates SAIDI. Regulators usually report indices with and without major event days so that weather does not hide the trend.':'Without the storm the indices reflect the network’s day-to-day performance.')+(fr>0?' Customers restored within 5 minutes no longer count as sustained interruptions, so SAIFI and SAIDI both fall.':'')};
  bindYT(el,'rl-yt',220*240/N,.5,a=>`220 customers × 240 minutes = 52,800 customer-minutes, ÷ ${nf(N)} customers = ${fmt(a,1)} minutes.`,o.concept);
  EV.forEach((_,i)=>$('#rl'+i).addEventListener('change',upd));$('#rlf').addEventListener('input',upd);upd()};

W.volume=el=>{const PRE={campus:['University campus',500,60,10,5],city:['Utility: 1 million smart meters',1e6,900,6,5],nat:['Nationwide: 9 million smart meters',9e6,900,6,5],pmu:['200 PMUs across the grid',200,.02,20,5]};
  el.innerHTML=`<div class="box lab"><h3>Is it big data? Size your system</h3><p class="note">Estimate storage from devices × readings × columns. Bytes per value: 8 (plus a timestamp per row).</p>
  <div class="row" style="margin-bottom:8px">${Object.entries(PRE).map(([k,v])=>`<button data-pre="${k}">${v[0]}</button>`).join('')}</div>
  <div class="ctl"><div><label for="vn">Devices</label><input type="number" id="vn" min="1" value="500"></div><div><label for="vi">Seconds between readings</label><input type="number" id="vi" min=".001" step="any" value="60"></div><div><label for="vc">Values per reading</label><input type="number" id="vc" min="1" value="10"></div><div><label for="vy">Years kept</label><input type="number" id="vy" min="1" value="5"></div></div>
  <div class="stat" id="vs"></div><div class="tier" id="vt"></div></div>`;
  const upd=()=>{const n=+$('#vn').value||1,iv=+$('#vi').value||1,c=+$('#vc').value||1,y=+$('#vy').value||1;const rows=n*86400/iv,bytes=rows*(8*c+8),tot=bytes*365*y,perSec=n/iv;
    $('#vs').innerHTML=`<div>Rows per day<b>${nf(rows)}</b></div><div>Messages per second<b>${nf(perSec,perSec<10?2:0)}</b></div><div>Per day<b>${human(bytes)}</b></div><div>Total over ${y} years<b>${human(tot)}</b></div>`;
    const t=tot<5e9&&perSec<100?0:tot<2e12&&perSec<5000?1:2;$('#vt').innerHTML=[['Laptop','pandas and CSV or Parquet files'],['Single database server','SQL (for example PostgreSQL with a time-series extension)'],['Cluster','HDFS or object storage, Kafka for ingest, Spark to process']].map((x,i)=>`<div class="${i===t?'on':''}"><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')};
  el.querySelectorAll('[data-pre]').forEach(b=>b.onclick=()=>{const v=PRE[b.dataset.pre];$('#vn').value=v[1];$('#vi').value=v[2];$('#vc').value=v[3];$('#vy').value=v[4];upd()});
  ['vn','vi','vc','vy'].forEach(i=>$('#'+i).addEventListener('input',upd));upd()};

/* matching game: abbreviation ↔ full name */
function matchWidget(el,b,id,concept){const G=b.terms.map(k=>GLOSS.find(g=>g.k===k)).filter(Boolean);const left=shuffle(G,rng(id.length*3)),right=shuffle(G,rng(id.length*5+1));let sel=null,miss=0,got=new Set();
  el.innerHTML=`<div class="box lab"><h3>${esc(b.title)}</h3><p class="note">Tap an abbreviation, then tap its meaning.</p><div class="mt"><div class="mtl">${left.map(g=>`<button data-k="${esc(g.k)}"><svg viewBox="0 0 64 64" width="28" height="28" aria-hidden="true">${ICON[g.ic]||''}</svg>${esc(g.k)}</button>`).join('')}</div><div class="mtr">${right.map(g=>`<button data-m="${esc(g.k)}">${esc(g.f)}</button>`).join('')}</div></div><div class="fb" id="${id}-fb" hidden></div></div>`;
  const fb=el.querySelector('#'+id+'-fb');
  el.querySelector('.mtl').onclick=e=>{const bt=e.target.closest('button');if(!bt||got.has(bt.dataset.k))return;el.querySelectorAll('.mtl button').forEach(x=>x.classList.remove('sel'));bt.classList.add('sel');sel=bt.dataset.k};
  el.querySelector('.mtr').onclick=e=>{const bt=e.target.closest('button');if(!bt||!sel||got.has(bt.dataset.m))return;const L=el.querySelector(`.mtl [data-k="${CSS.escape(sel)}"]`);
    if(bt.dataset.m===sel){got.add(sel);L.classList.remove('sel');L.classList.add('ok');bt.classList.add('ok');L.disabled=bt.disabled=true;const g=G.find(x=>x.k===sel);fb.hidden=false;fb.className='fb ok';fb.innerHTML=`<b>${esc(g.k)}</b>: ${esc(g.d)}`;sel=null;
      if(got.size===G.length){Tracker.answer(id,miss<=1,concept);meter();fb.innerHTML=`All matched with ${miss} wrong ${miss===1?'try':'tries'}. ${miss<=1?'Excellent.':'Try the glossary flashcards to lock these in.'} <a href="#glossary">Open the glossary</a>`}}
    else{miss++;bt.classList.add('bad');setTimeout(()=>bt.classList.remove('bad'),600)}}}

function renderBlocks(l,t){let qi=0;return l.blocks.map((b,bi)=>{
  if(b.t==='html')return`<div class="blk">${b.v}</div>`;
  if(b.t==='ex')return`<div class="box ex"><h3>Worked example: ${esc(b.title)}</h3><ol>${b.v.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></div>`;
  if(b.t==='code')return b.run?`<div class="blk">${runnerHTML(l.id+'r'+bi,b.v)}</div>`:`<div class="blk"><div class="row" style="justify-content:space-between"><span class="note">Python, for a cluster or Jupyter (not runnable here)</span><button class="cp2" data-code="${esc(b.v)}">Copy</button></div><pre><code>${esc(b.v)}</code></pre><div class="xstat" data-code="${esc(b.v)}"><div class="xbar"><button class="xb" type="button" aria-expanded="false">Explain each line</button></div><div class="xpl" hidden></div></div></div>`;
  if(b.t==='q'){const id=l.id+'q'+(qi++);return qBlock(b.v,id,l.c,{topic:t.id})}
  if(b.t==='py')return exerciseHTML(b,b.id);
  if(b.t==='fig')return figHTML(b.v);
  return`<div class="blk" data-id="${l.id}w${bi}"></div>`}).join('')}
function mountBlocks(l){app.querySelectorAll('.xstat').forEach(x=>bindXpl(x,()=>x.dataset.code,xplOpen()));l.blocks.forEach((b,bi)=>{if(b.t==='code'&&b.run)bindRunner(app,l.id+'r'+bi,b.v);if(b.t==='py')bindExercise(app,b,b.id,l.c);
  const el=app.querySelector(`[data-id="${l.id}w${bi}"]`);if(!el)return;const id=l.id+'w'+bi;
  if(b.t==='w'&&W[b.v])W[b.v](el,{id,concept:l.c});if(b.t==='match')matchWidget(el,b,id,l.c);if(b.t==='order')orderWidget(el,b,id,l.c,false);if(b.t==='parsons')orderWidget(el,b,id,l.c,true);if(b.t==='classify')classifyWidget(el,b,id,l.c)})}
function sideHTML(t,cur){return`<aside class="side"><p class="note">Topic ${t.n} · ${t.co}</p><h3>${esc(t.title)}</h3>${levelsOf(t).map(v=>`<p class="lvh ${inRoute(v)?'':'off'}">${LV[v]} ${lvPassed(t,v)?'<span class="tag ok">passed</span>':''}</p><ol>${lessonsAt(t,v).map(l=>`<li><a href="#${l.id}" class="${cur===l.id?'on':''}">${esc(l.title)}${S.review.includes(l.id)?' <span class="tag bad">review</span>':S.done[l.id]?' <span class="tag ok">done</span>':''}</a></li>`).join('')}
  <li><a href="#quiz-${t.id}-${v}" class="${cur==='quiz-'+v?'on':''}">${LV[v]} checkpoint ${S.quiz[t.id+'-'+v]?`<span class="tag ${lvPassed(t,v)?'ok':'warn'}">${Math.round(S.quiz[t.id+'-'+v].best*100)}%</span>`:''}</a></li></ol>`).join('')}
  <ol style="margin-top:10px"><li><a href="#act-${t.id}" class="${cur==='act'?'on':''}">Hands-on activity</a></li></ol><p style="margin-top:14px"><a href="#map">Back to route map</a></p></aside>`}
function viewLesson(l){navOn('map');const t=TOPIC_OF[l.id],lvl=lessonsAt(t,l.lv),i=lvl.indexOf(l);const nextL=lvl[i+1];
  const pre=t.pre.filter(p=>S.rec[p]&&!S.done[p]);const prevLv=LVS[LVS.indexOf(l.lv)-1];const gate=prevLv&&levelsOf(t).includes(prevLv)&&!lvPassed(t,prevLv);
  app.innerHTML=`<section class="band"><div class="wrap topic">${sideHTML(t,l.id)}<article class="lesson">
   <p class="note">Topic ${t.n} · <span class="lvb lv-${l.lv}">${LV[l.lv]}</span> · lesson ${i+1} of ${lvl.length}</p><h1>${esc(l.title)}</h1>
   ${i===0&&l.lv==='b'?`<div class="box why"><b>By the end of this topic you can:</b> ${esc(t.goal)}<br><span class="note">Course material: ${t.nb.map(esc).join(' · ')}</span></div>`:''}
   ${i===0&&!lvPassed(t,l.lv)?`<div class="box"><b>Already know the ${LV[l.lv]} material?</b> Take the ${LV[l.lv]} checkpoint now. Pass with 80% and these lessons are marked as known. <a href="#quiz-${t.id}-${l.lv}">Test out</a></div>`:''}
   ${gate?`<div class="box" style="border-color:var(--coral)"><b>Heads up.</b> This builds on the ${LV[prevLv]} level, which you have not passed yet. You can carry on, or <a href="#quiz-${t.id}-${prevLv}">take the ${LV[prevLv]} checkpoint</a> first.</div>`:''}
   ${pre.length?`<div class="box" style="border-color:var(--coral)"><b>Detour suggested.</b> Your readiness check flagged ${pre.map(p=>`<a href="#${p}">${esc(FOUND.find(f=>f.id===p).title)}</a>`).join(' and ')}, which this topic relies on.</div>`:''}
   ${S.review.includes(l.id)?`<div class="box" style="border-color:var(--coral)"><b>Review lesson.</b> You missed checkpoint questions on this. Work through it again, then retake the checkpoint.</div>`:''}
   ${renderBlocks(l,t)}
   <div class="box"><div class="row" style="justify-content:space-between"><span>${S.done[l.id]?'Lesson marked complete.':'Finished? Mark it complete to move along the route.'}</span>
    <button class="p" id="ldone">${nextL?'Complete and go to next lesson':'Complete and take the '+LV[l.lv]+' checkpoint'}</button></div></div></article></div></section>`;
  mountBlocks(l);
  $('#ldone').onclick=()=>{Tracker.lessonDone(l.id);meter();location.hash=nextL?nextL.id:`quiz-${t.id}-${l.lv}`}}

function viewQuiz(t,v){navOn('map');const key=t.id+'-'+v;const q=S.quiz[key];const missedPrev=new Set(q?.attempts.at(-1)?.missed||[]);
  const pool=t.quiz.filter(x=>x.lv===v);const r=Math.random;
  const pri=shuffle(pool.filter(x=>missedPrev.has(x.c)),r),rest=shuffle(pool.filter(x=>!missedPrev.has(x.c)),r);
  const N=Math.min(5,pool.length);let pick=[...pri.slice(0,Math.ceil(N/2)),...rest];pick=[...pick,...pri.slice(Math.ceil(N/2))].slice(0,N);pick=shuffle(pick,r);
  const ans={};QREG={};
  app.innerHTML=`<section class="band"><div class="wrap topic">${sideHTML(t,'quiz-'+v)}<article class="lesson">
   <p class="note">Topic ${t.n} · <span class="lvb lv-${v}">${LV[v]}</span> checkpoint · ${N} questions${missedPrev.size?' · weighted toward what you missed last time':''}</p><h1>${LV[v]} checkpoint: ${esc(t.title)}</h1>
   <p>Score 80% or more to pass this level. Between 60% and 80% you get a short targeted review; below 60% the route sends you back through the lessons you missed.</p>
   <form id="qform">${pick.map((x,k)=>{const id='cq'+k;QREG[id]={q:x,quiz:true};return`<div class="q" id="q-${id}"><div class="stem">${k+1}. ${esc(x.q)}</div>${optsHTML(x,id)}<div class="fb" hidden></div></div>`}).join('')}
   <button class="p" type="submit">Submit checkpoint</button></form><div id="qres"></div></article></div></section>`;
  $('#qform').addEventListener('click',e=>{const b=e.target.closest('button[data-q]');if(b){e.preventDefault();ans[b.dataset.q]=+b.dataset.i;b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('sel',x===b))}
    if(e.target.closest('button[data-qn]'))e.preventDefault()});
  $('#qform').addEventListener('submit',e=>{e.preventDefault();let sc=0;const missed=new Set(),missL=new Set();
    pick.forEach((x,k)=>{const id='cq'+k;let val=ans[id];if(!x.o)val=parseFloat($('#in-'+id).value);const ok=val!==undefined&&Number.isFinite(val)&&isRight(x,val);
      if(ok)sc++;else{missed.add(x.c);missL.add(x.l)}
      const m=S.mastery[x.c]||{c:0,n:0};m.n++;if(ok)m.c++;S.mastery[x.c]=m;
      const box=$('#q-'+id),fb=box.querySelector('.fb');fb.hidden=false;fb.className='fb '+(ok?'ok':'bad');
      fb.textContent=ok?'Correct.':'Answer: '+(x.o?x.o[x.a]:x.n)+'. Revisit “'+LESSON[x.l].title+'”.';
      if(x.o)box.querySelectorAll('.opts button').forEach((b,j)=>{b.disabled=true;if(j===x.a)b.classList.add('ok');else if(j===val)b.classList.add('bad')})});
    $('#qform button[type=submit]').disabled=true;
    Tracker.quiz(key,sc,N,[...missed]);const f=sc/N;
    if(f>=PASS)lessonsAt(t,v).forEach(l=>Tracker.lessonDone(l.id,'checkpoint'));
    else{missL.forEach(l=>{if(!S.review.includes(l))S.review.push(l);if(f<NEAR)delete S.done[l]});Tracker.save()}
    const preGap=f<NEAR?t.pre.filter(p=>!S.done[p]):[];preGap.forEach(p=>S.rec[p]=true);Tracker.save();
    const nx=nextStep();
    $('#qres').innerHTML=`<div class="box" style="margin-top:18px"><h2>${sc}/${N} · ${Math.round(f*100)}%</h2>
     ${f>=PASS?`<p><b>${LV[v]} level passed.</b> Next: ${esc(nx.title)}.</p><button class="p" id="qn">Continue</button>`
     :f>=NEAR?`<p><b>Nearly there.</b> Review these, then retake. The retake will lean on what you missed.</p><ul>${[...missL].map(l=>`<li><a href="#${l}">${esc(LESSON[l].title)}</a></li>`).join('')}</ul><button class="p" id="qn">Start the review</button>`
     :`<p><b>Let’s rebuild the foundations.</b> These are back on your route${preGap.length?', plus a refresher':''}:</p><ul>${preGap.map(p=>`<li><a href="#${p}">Refresher: ${esc(FOUND.find(x=>x.id===p).title)}</a></li>`).join('')}${[...missL].map(l=>`<li><a href="#${l}">${esc(LESSON[l].title)}</a></li>`).join('')}</ul><button class="p" id="qn">Start the first one</button>`}
     <button id="qr" style="margin-left:8px">Retake now</button></div>`;
    $('#qn').onclick=()=>location.hash=f>=PASS?nx.go.slice(1):(preGap[0]||[...missL][0]);
    $('#qr').onclick=()=>{viewQuiz(t,v);window.scrollTo(0,0)};meter();$('#qres').scrollIntoView({behavior:'smooth'})})}

function viewAct(t){navOn('map');const a=t.act;
  app.innerHTML=`<section class="band"><div class="wrap topic">${sideHTML(t,'act')}<article class="lesson"><p class="note">Topic ${t.n} · hands-on</p><h1>${esc(a.title)}</h1>${a.v}
   ${a.code?runnerHTML('act-'+t.id,a.code,'Starter code · runs here, then continue in Jupyter'):''}
   <div class="box"><b>Course notebooks for this topic:</b><ul>${t.nb.map(n=>`<li>${esc(n)}</li>`).join('')}</ul></div>
   <div class="box"><label for="actd" class="row"><input type="checkbox" id="actd" ${S.done['act-'+t.id]?'checked':''} style="width:22px;height:22px"> I have completed this activity</label></div></article></div></section>`;
  if(a.code)bindRunner(app,'act-'+t.id,a.code);
  $('#actd').addEventListener('change',e=>{if(e.target.checked)S.done['act-'+t.id]=Date.now();else delete S.done['act-'+t.id];Tracker.event('activity',{tid:t.id,done:e.target.checked})})}

const PLAY=[
 ['Load profile of the household meter',`import pandas as pd, matplotlib.pyplot as plt
df = pd.read_csv("meter_15min.csv", parse_dates=["timestamp"], index_col="timestamp")
df["kW"] = df.kW.where(df.kW <= 14.5).interpolate()
profile = df.kW.groupby(df.index.hour).mean()
profile.plot(marker="o", title="Average daily load profile"); plt.ylabel("kW"); plt.show()`],
 ['PV power curve',`import pandas as pd, matplotlib.pyplot as plt
pv = pd.read_csv("pv_hourly.csv")
day = pv[pv.irradiance_Wm2 > 0]
print("capacity factor:", round(pv.pv_kW.mean() / 700, 3))
plt.scatter(day.irradiance_Wm2, day.pv_kW, s=5, c=day.ambient_C, cmap="coolwarm"); plt.colorbar(label="°C")
plt.xlabel("W/m²"); plt.ylabel("kW"); plt.show()`],
 ['Query the SCADA database',`import sqlite3, pandas as pd
con = sqlite3.connect("scada.db")
print(pd.read_sql("SELECT name, sql FROM sqlite_master", con))
print(pd.read_sql("SELECT feeder, ROUND(AVG(mw), 2) AS avg_mw, MAX(mw) AS peak FROM readings GROUP BY feeder", con))`],
 ['Transformer fault model',`import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
tr = pd.read_csv("transformers.csv")
X, y = tr.drop(columns="fault"), tr.fault
print(y.value_counts())
print(cross_val_score(RandomForestClassifier(200, max_depth=5, class_weight="balanced", random_state=0), X, y, cv=5, scoring="roc_auc").round(3))`]];
function viewPython(){navOn('python');
  app.innerHTML=`<section class="band"><div class="wrap lesson" style="max-width:980px"><h1>Python playground</h1>
   <p>Real Python 3 with NumPy, pandas, Matplotlib, SciPy and scikit-learn, running entirely in your browser. Nothing is installed and nothing leaves your computer. The first run downloads Python (about 20 seconds); after that runs are quick. Libraries are loaded the first time you import them.</p>
   <div class="box"><b>Datasets ready to load</b> (synthetic, same for every student):<ul class="cols">
   <li><code>meter_15min.csv</code> household, 7 days, 15-min kW, with gaps and spikes</li><li><code>building_daily.csv</code> office, 366 days, temperature, occupancy, load, retrofit flag</li>
   <li><code>building_hourly.csv</code> + <code>weather_hourly.csv</code> 4 weeks, for merging</li><li><code>pv_hourly.csv</code> 700 kWp rooftop, 60 days, irradiance and output</li>
   <li><code>transformers.csv</code> 800 units, dissolved gas, age, fault label</li><li><code>profiles.csv</code> 90 customers × 24-hour load shape</li>
   <li><code>campus_hourly.csv</code> 8 weeks of hourly demand</li><li><code>scada.db</code> SQLite: readings and feeders tables</li></ul></div>
   <div class="row" style="margin:10px 0"><label for="pex">Start from an example</label><select id="pex">${PLAY.map((p,i)=>`<option value="${i}">${esc(p[0])}</option>`).join('')}</select></div>
   <div id="pbox">${runnerHTML('play',S.code.play??PLAY[0][1],'Playground · Ctrl + Enter runs')}</div>
   <p class="note">Very long loops will freeze the page until they finish; if that happens, reload the page. Code you type here is remembered on this device.</p></div></section>`;
  bindRunner(app,'play',PLAY[0][1]);
  $('#pex').onchange=e=>{const c=PLAY[+e.target.value][1];const ta=$('#ed-play');ta.value=c;ta.rows=Math.min(30,c.split('\n').length+1);S.code.play=c;Tracker.save()}}

function viewAbout(){navOn('');
  const rows=[
   ['1 Intro to data science','Life cycle, data types','Computational thinking, CRISP-DM, the four kinds of analytics','Bias, leakage, privacy (PDPA 2010), reproducibility'],
   ['2 Python','Syntax, conditions, loops','Data structures, functions, NumPy vectorisation','Exceptions, classes, testable code'],
   ['3 Acquisition and preprocessing','Data types, sampling, reading files','pandas merge/groupby, cleaning, resampling','SQL joins and windows, reshaping, time zones, similar-day imputation, leakage'],
   ['4 EDA','Structure, choosing plots','Normality, Pearson vs Spearman, feature selection','Confidence intervals, Welch t-test, bootstrap, power, carpet plots, ACF, decomposition'],
   ['5 Machine learning','Terms, overfitting, linear and logistic regression','Trees and Gini, KNN, Naïve Bayes, k-means, CV, forecasting baselines','Gradient descent, Ridge/Lasso, Pipelines, tuning, ensembles, permutation importance, lag features'],
   ['6 Interpretation and reporting','Confusion matrix, ROC, PR, regression metrics','Communicating to decision makers','Cost-based thresholds, calibration, uncertainty of metrics, prediction intervals'],
   ['7 BI and big data','KPIs, the Vs of big data','Architecture layers, batch vs stream, Lambda/Kappa','MapReduce, Spark, partitioning, columnar storage, streaming windows, sizing']];
  app.innerHTML=`<section class="band"><div class="wrap"><h1>About the levels</h1>
   <p style="max-width:70ch">Every topic follows the course outline and is taught at three levels. <b>Basic</b> assumes no background and builds vocabulary and intuition. <b>Intermediate</b> covers what the midterm, final exam and projects require. <b>Expert</b> goes to the depth of final-year modules at leading engineering universities: the mathematics behind the methods, statistical inference, production practice and scale.</p>
   <div class="scroll"><table class="stack"><thead><tr><th>Topic</th><th>Basic</th><th>Intermediate</th><th>Expert</th></tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
   <h2 style="margin-top:28px">Benchmarked against</h2>
   <ul style="max-width:80ch"><li><a href="https://roycius.github.io/skills/projects/ee4211.html">NUS EE4211 Data Science for the Internet of Things</a>: ML tools and libraries, linear regression, decision trees, SVM, logistic regression and Naïve Bayes, neural network overview, model performance, IoT sensor case studies.</li>
   <li><a href="https://sutd.edu.sg/course/40-016-the-analytics-edge">SUTD 40.016 The Analytics Edge</a>: regression, logistic regression, trees, visualisation, text analytics, clustering and optimisation for decisions.</li>
   <li><a href="https://takewhatelective-ntu.blogspot.com/2019/01/ee4483im4483-artificial-intelligence.html">NTU EE4483 Artificial Intelligence and Data Mining</a> (student-written summary): Naïve Bayes, association rules, decision trees, neural networks and clustering.</li>
   <li><a href="https://www.ucl.ac.uk/module-catalogue/modules/energy-data-analysis-BENV0091">UCL BENV0091 Energy Data Analysis</a>: preprocessing, feature engineering, statistical inference, EDA, supervised and unsupervised learning in Python on energy data.</li></ul>
   <p class="note" style="max-width:80ch">Not yet covered here, but taught in some of those modules: support vector machines, neural networks, association rules and optimisation.</p></div></section>`}

function viewProgress(){navOn('progress');const p=pct();const nx=nextStep();
  const secs=Object.values(S.time).reduce((a,b)=>a+b,0);
  const concepts=Object.keys(CONCEPT_NAME).filter(c=>S.mastery[c]);
  const weak=concepts.filter(c=>mastery(c)<.6).sort((a,b)=>mastery(a)-mastery(b));
  const exIds=T.flatMap(t=>t.lessons.flatMap(l=>l.blocks.filter(b=>b.t==='py').map(b=>b.id)));const exDone=exIds.filter(i=>S.checks[i]?.ok).length;
  const lvCount=T.reduce((n,t)=>n+levelsOf(t).filter(v=>lvPassed(t,v)).length,0),lvTot=T.reduce((n,t)=>n+levelsOf(t).length,0);
  app.innerHTML=`<section class="band pg"><div class="wrap">
   <h1>${S.name?esc(S.name)+'’s progress':'My progress'}</h1><div class="box who"><h2 style="margin:0 0 8px;font-size:18px">Student details</h2><p class="note" style="margin-bottom:8px">Shown on your progress report so your lecturer knows whose it is.</p><div class="ctl"><div><label for="pnm">Full name</label><input type="text" id="pnm" value="${esc(S.name)}" placeholder="e.g. Aisyah binti Ahmad"></div><div><label for="psid">Student ID</label><input type="text" id="psid" value="${esc(S.sid||'')}" placeholder="e.g. EP0123456" autocomplete="off"></div></div><p class="note" id="whomsg">${S.name&&S.sid?`Report will show: <b>${esc(S.name)}</b> · ID <b>${esc(S.sid)}</b>`:'Please enter both before you copy your report.'}</p></div>
   <p class="note">Saved on this device since ${new Date(S.started).toLocaleDateString()}. Last activity ${new Date(S.last).toLocaleString()}.</p>
   <div class="grid" style="margin:18px 0 26px"><div class="box"><div class="big">${p}%</div>of my route complete</div><div class="box"><div class="big">${lvCount}/${lvTot}</div>levels passed</div><div class="box"><div class="big">${exDone}/${exIds.length}</div>coding exercises passed</div><div class="box"><div class="big">${Math.round(secs/60)}</div>minutes of study</div></div>
   <h2>Levels by topic</h2><div class="scroll"><table><thead><tr><th>Topic</th>${LVS.map(v=>`<th>${LV[v]}</th>`).join('')}</tr></thead><tbody>${T.map(t=>`<tr><td><a href="#${t.lessons[0].id}">${t.n}. ${esc(t.title)}</a></td>${LVS.map(v=>{const q=S.quiz[t.id+'-'+v],ls=lessonsAt(t,v);return`<td>${ls.length?`${ls.filter(l=>S.done[l.id]).length}/${ls.length} lessons<br><span class="tag ${lvPassed(t,v)?'ok':q?'warn':''}">${q?Math.round(q.best*100)+'%':'not taken'}</span>`:'–'}</td>`}).join('')}</tr>`).join('')}</tbody></table></div>
   <div class="grid" style="margin-top:26px"><div><h2>Concept mastery</h2>${concepts.length?`<div class="bars">${concepts.map(c=>`<div class="r"><span>${esc(CONCEPT_NAME[c])}</span><span class="t"><i style="width:${mastery(c)*100}%" class="${mastery(c)<.6?'lo':''}"></i></span><span>${S.mastery[c].c}/${S.mastery[c].n}</span></div>`).join('')}</div>`:'<p class="note">Answer questions, exercises and checkpoints to see mastery per concept.</p>'}
     ${weak.length?`<p><b>Weakest:</b> ${weak.slice(0,3).map(c=>esc(CONCEPT_NAME[c])).join(', ')}.</p>`:''}</div>
    <div><div class="next"><span class="tag">Recommended next</span><h3 style="margin-top:8px">${esc(nx.title)}</h3><p>${esc(nx.why)}</p><button id="pgo">Go</button></div></div></div>
   <h2 style="margin-top:26px">Checkpoint history</h2>${Object.keys(S.quiz).length?`<div class="scroll"><table class="stack"><thead><tr><th>Checkpoint</th><th>When</th><th>Score</th><th>Missed concepts</th></tr></thead><tbody>${T.flatMap(t=>LVS.flatMap(v=>(S.quiz[t.id+'-'+v]?.attempts||[]).map(a=>`<tr><td>Topic ${t.n} ${LV[v]}</td><td>${new Date(a.t).toLocaleString()}</td><td>${a.score}/${a.n}</td><td>${a.missed.map(c=>esc(CONCEPT_NAME[c]||c)).join(', ')||'none'}</td></tr>`))).join('')}</tbody></table></div>`:'<p class="note">No checkpoints taken yet.</p>'}
   <h2 style="margin-top:26px">Glossary</h2><p>${Object.keys(S.gl||{}).length?`Terms you looked up most: ${Object.entries(S.gl).sort((x,y)=>y[1]-x[1]).slice(0,8).map(([k,n])=>`<button type="button" class="chip" data-g="${esc(k)}">${esc(k)} ×${n}</button>`).join(' ')}`:'You have not looked up any abbreviations yet.'} Flashcards known: <b>${Object.keys(S.glk||{}).length} of ${GLOSS.length}</b>. <a href="#glossary">Open the glossary</a></p>
   <h2 style="margin-top:26px">Share with your lecturer</h2><p>Copy your progress report and paste it where your lecturer asks (email, LMS). It contains your name, student ID, scores and activity, nothing else.</p>
   <div class="row"><button class="p" id="cpj">Copy report (JSON)</button><button id="cpc">Copy summary (CSV)</button><button id="rst">Reset my progress</button></div><p class="note" id="cpmsg"></p>
   <div id="rstc" hidden class="box" style="border-color:var(--coral)"><p>This clears all progress saved on this device. It cannot be undone.</p><div class="row"><button id="rsty" class="p">Yes, reset</button><button id="rstn">Cancel</button></div></div>
  </div></section>`;
  $('#pgo').onclick=()=>location.hash=nx.go.slice(1);
  const report=()=>({course:'EEEB4113',name:S.name,student_id:S.sid||'',generated:new Date().toString(),route:S.mode,percent:pct(),minutes:Math.round(secs/60),diagnostic:S.diag,refreshers_recommended:Object.keys(S.rec),coding_exercises_passed:exDone,
    levels:T.flatMap(t=>levelsOf(t).map(v=>({topic:t.n,title:t.title,level:LV[v],lessons_done:lessonsAt(t,v).filter(l=>S.done[l.id]).length,lessons:lessonsAt(t,v).length,best_checkpoint:S.quiz[t.id+'-'+v]?.best??null,attempts:S.quiz[t.id+'-'+v]?.attempts.length||0,passed:lvPassed(t,v)}))),
    mastery:Object.fromEntries(concepts.map(c=>[c,S.mastery[c]])),review:S.review,glossary_lookups:S.gl||{},flashcards_known:Object.keys(S.glk||{}).length});
  const copy=async(txt,msg)=>{try{await navigator.clipboard.writeText(txt);$('#cpmsg').textContent=msg}catch(e){$('#cpmsg').textContent='Copy was blocked by the browser. Select and copy the text below instead.';const pre=document.createElement('pre');pre.textContent=txt;$('#cpmsg').after(pre)}};
  const who=()=>{if(S.name&&S.sid)return true;$('#cpmsg').textContent='Enter your full name and student ID in Student details at the top first.';(S.name?$('#psid'):$('#pnm')).focus();return false};
  const upW=()=>{S.name=$('#pnm').value.trim().slice(0,60);S.sid=$('#psid').value.trim().slice(0,30);Tracker.save();$('#whomsg').innerHTML=S.name&&S.sid?`Report will show: <b>${esc(S.name)}</b> · ID <b>${esc(S.sid)}</b>`:'Please enter both before you copy your report.';$('.pg h1').textContent=S.name?S.name+'’s progress':'My progress'};
  ['pnm','psid'].forEach(i=>$('#'+i).addEventListener('input',upW));
  $('#cpj').onclick=()=>{if(who())copy(JSON.stringify(report(),null,2),'Report copied, with your name and student ID.')};
  $('#cpc').onclick=()=>{if(!who())return;const r=report();copy(['name,student_id,topic,title,level,lessons_done,lessons,best_checkpoint,attempts,passed',...r.levels.map(t=>[JSON.stringify(r.name||''),JSON.stringify(r.student_id||''),t.topic,JSON.stringify(t.title),t.level,t.lessons_done,t.lessons,t.best_checkpoint??'',t.attempts,t.passed].join(','))].join('\n'),'CSV copied.')};
  $('#rst').onclick=()=>$('#rstc').hidden=false;$('#rstn').onclick=()=>$('#rstc').hidden=true;
  $('#rsty').onclick=()=>{const nm=S.name,sid=S.sid;S=blank();S.name=nm;S.sid=sid;Tracker.save();meter();viewProgress()}}

app.addEventListener('click',async e=>{const b=e.target.closest('button.cp2');if(!b)return;try{await navigator.clipboard.writeText(b.dataset.code);b.textContent='Copied'}catch(err){b.textContent='Select the code to copy'}setTimeout(()=>b.textContent='Copy',1600)});

/* ---------- glossary, infographics, tap-to-explain ---------- */
const GBY={};GLOSS.forEach(g=>GBY[g.k]=g);
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const GRE=new RegExp('(?<![\\w\\-])('+GLOSS.map(g=>g.k).sort((a,b)=>b.length-a.length).map(reEsc).join('|')+')(s?)(?![\\w²\\-])','g');
const icSVG=(n,s=48)=>`<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true" class="gic">${ICON[n]||''}</svg>`;
function figHTML(name){const f=FIG[name];if(!f)return'';return`<figure class="fig" data-fig="${name}"><figcaption>${esc(f.title)}</figcaption>${f.svg}<p class="cap">${esc(f.cap)}</p><button type="button" class="enl" data-enl="${name}">Enlarge</button></figure>`}
const SKIP='code,pre,button,a,textarea,select,option,svg,script,style,h1,h2,h3,label,input,.runner,.fig,.lab,.chips,.gpop,.opts,.ord';
function glossify(root){const seen=new Set(),nodes=[];const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{if(!n.nodeValue.trim())return NodeFilter.FILTER_REJECT;const p=n.parentElement;return p&&!p.closest(SKIP)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
  while(w.nextNode())nodes.push(w.currentNode);
  nodes.forEach(n=>{const t=n.nodeValue;GRE.lastIndex=0;let m,last=0,frag=null;
    while((m=GRE.exec(t))){const k=m[1];if(seen.has(k))continue;seen.add(k);frag=frag||document.createDocumentFragment();frag.append(t.slice(last,m.index));
      const b=document.createElement('button');b.type='button';b.className='ab';b.dataset.g=k;b.setAttribute('aria-haspopup','dialog');b.title=GBY[k].f;b.textContent=m[0];frag.append(b);last=m.index+m[0].length}
    if(frag){frag.append(t.slice(last));n.replaceWith(frag)}});
  return[...seen]}
function addChips(keys){const h=app.querySelector('.lesson h1');if(!h||!keys.length)return;h.insertAdjacentHTML('afterend',`<div class="chips"><span class="note">Abbreviations in this lesson, tap for a picture and explanation:</span> ${keys.map(k=>`<button type="button" class="chip" data-g="${esc(k)}">${icSVG(GBY[k].ic,20)}${esc(k)}</button>`).join('')}</div>`)}
const gpop=document.createElement('div');gpop.className='gpop';gpop.setAttribute('role','dialog');gpop.hidden=true;document.body.append(gpop);let gpopFor=null;
function gCard(g,full){return`<div class="gc-h">${icSVG(g.ic,full?64:56)}<div><b class="gk">${esc(g.k)}</b><span class="gf">${esc(g.f)}</span><span class="tag">${esc(g.cat)}</span></div></div><p>${esc(g.d)}</p>${g.formula?`<p class="gfm">${esc(g.formula)}</p>`:''}${g.ex?`<p class="gex"><b>Energy example.</b> ${esc(g.ex)}</p>`:''}`}
function openPop(btn){const g=GBY[btn.dataset.g];if(!g)return;S.gl=S.gl||{};S.gl[g.k]=(S.gl[g.k]||0)+1;Tracker.save();
  gpop.innerHTML=`<button type="button" class="gx" aria-label="Close">×</button>${gCard(g)}<p class="row" style="margin:0"><a href="#glossary:${encodeURIComponent(g.k)}">${g.fig&&FIG[g.fig]?'See the infographic in the glossary':'Open in the glossary'}</a></p>`;
  gpop.setAttribute('aria-label',g.f);gpop.hidden=false;gpopFor=btn;const r=btn.getBoundingClientRect(),W=innerWidth;
  if(W<600){gpop.className='gpop sheet';gpop.style.left=gpop.style.top=''}else{gpop.className='gpop';const pw=Math.min(380,W-24);gpop.style.width=pw+'px';let x=Math.min(W-pw-12,Math.max(12,r.left+r.width/2-pw/2));gpop.style.left=x+'px';
    const ph=gpop.offsetHeight;let y=r.bottom+8;if(y+ph>innerHeight-8)y=Math.max(8,r.top-ph-8);gpop.style.top=y+'px'}
  btn.setAttribute('aria-expanded','true');gpop.querySelector('.gx').focus()}
function closePop(){if(gpop.hidden)return;gpop.hidden=true;if(gpopFor){gpopFor.setAttribute('aria-expanded','false');gpopFor.focus({preventScroll:true})}gpopFor=null}
document.addEventListener('click',e=>{const b=e.target.closest('button[data-g]');if(b&&!b.closest('.gpop')){e.preventDefault();if(gpopFor===b)closePop();else openPop(b);return}
  if(e.target.closest('.gx')||(!gpop.hidden&&!e.target.closest('.gpop')))closePop();
  const en=e.target.closest('[data-enl]');if(en){const d=$('#figdlg');d.querySelector('.figbody').innerHTML=figHTML(en.dataset.enl).replace(/<button[^>]*data-enl[^>]*>Enlarge<\/button>/,'');d.showModal()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePop()});
addEventListener('scroll',()=>{if(!gpop.hidden&&!gpop.classList.contains('sheet'))closePop()},{passive:true});
document.body.insertAdjacentHTML('beforeend',`<dialog id="figdlg" class="figdlg"><div class="row" style="justify-content:flex-end"><button type="button" onclick="this.closest('dialog').close()">Close</button></div><div class="figbody"></div></dialog>`);

const usedIn=(()=>{const m={};T.forEach(t=>t.lessons.forEach(l=>{const txt=l.blocks.filter(b=>b.t==='html'||b.t==='q').map(b=>typeof b.v==='string'?b.v:JSON.stringify(b.v)).join(' ').replace(/<[^>]+>/g,' ');
  GRE.lastIndex=0;let x;const s=new Set();while((x=GRE.exec(txt)))s.add(x[1]);(l.blocks.filter(b=>b.t==='match').flatMap(b=>b.terms)).forEach(k=>s.add(k));s.forEach(k=>(m[k]=m[k]||[]).push(l))}));return m})();
function viewGlossary(focus){navOn('glossary');const cats=[...new Set(GLOSS.map(g=>g.cat))];S.glk=S.glk||{};
  app.innerHTML=`<section class="band"><div class="wrap"><h1>Glossary of abbreviations</h1><p class="note">${GLOSS.length} terms used in the lessons, each with a picture and an energy example. In any lesson, tap an underlined abbreviation to see its card.</p>
   <div class="ctl"><div><label for="gq">Search</label><input type="text" id="gq" placeholder="e.g. SAIDI or outage" autocomplete="off"></div><div><label for="gcat">Group</label><select id="gcat"><option value="">All groups</option>${cats.map(c=>`<option>${esc(c)}</option>`).join('')}</select></div>
   <div><label for="gmode">Mode</label><select id="gmode"><option value="list">Read the cards</option><option value="flash">Flashcards: test yourself</option></select></div></div><div id="glist"></div></div></section>`;
  const list=()=>{const q=$('#gq').value.trim().toLowerCase(),c=$('#gcat').value;return GLOSS.filter(g=>(!c||g.cat===c)&&(!q||(g.k+' '+g.f+' '+g.d+' '+(g.ex||'')).toLowerCase().includes(q)))};
  const draw=()=>{const L=list(),el=$('#glist');if($('#gmode').value==='flash')return flash(L);
    el.innerHTML=L.length?`<div class="ggrid">${L.map(g=>`<article class="gcard" id="g-${esc(g.k)}">${gCard(g,1)}${g.fig&&FIG[g.fig]?`<details${focus===g.k?' open':''}><summary>Infographic: ${esc(FIG[g.fig].title)}</summary>${figHTML(g.fig)}</details>`:''}${usedIn[g.k]?`<p class="note">Used in: ${usedIn[g.k].slice(0,4).map(l=>`<a href="#${l.id}">${esc(l.title)}</a>`).join(' · ')}</p>`:''}</article>`).join('')}</div>`:'<p>No matching terms.</p>';
    if(focus){const t=document.getElementById('g-'+focus);if(t){t.classList.add('hl');t.scrollIntoView({block:'center'})}focus=null}};
  const flash=L=>{const el=$('#glist');if(!L.length){el.innerHTML='<p>No matching terms.</p>';return}const known=L.filter(g=>S.glk[g.k]).length;const todo=L.filter(g=>!S.glk[g.k]);const g=(todo.length?todo:L)[Math.floor(Math.random()*(todo.length||L.length))];
    el.innerHTML=`<p class="note">Known: <b>${known} of ${L.length}</b>${todo.length?'':' · all known, reviewing at random'} · <button type="button" id="fres">Reset flashcards</button></p><div class="flash"><div class="fq">${icSVG(g.ic,72)}<b class="gk">${esc(g.k)}</b><p class="note">What does it stand for, and what is it used for?</p></div><div class="fa" hidden>${gCard(g,1)}</div>
     <div class="row"><button class="p" id="fshow">Show the answer</button><button id="fyes" hidden>I knew it</button><button id="fno" hidden>Still learning</button></div></div>`;
    $('#fshow').onclick=()=>{el.querySelector('.fa').hidden=false;$('#fshow').hidden=true;$('#fyes').hidden=$('#fno').hidden=false;$('#fyes').focus()};
    $('#fyes').onclick=()=>{S.glk[g.k]=1;Tracker.event('flash',{k:g.k,ok:true});draw()};$('#fno').onclick=()=>{delete S.glk[g.k];Tracker.event('flash',{k:g.k,ok:false});draw()};
    $('#fres').onclick=()=>{S.glk={};Tracker.save();draw()}};
  ['gq','gcat','gmode'].forEach(i=>$('#'+i).addEventListener('input',draw));draw()}

/* ---------- router + time tracking ---------- */
let curTopic=null;
function route(){closePop();const h=location.hash.slice(1)||'map';DRAW.clear();chartRO.disconnect();curTopic=null;QREG={};pyListeners.clear();
  let m;
  if(h==='check')viewCheck();
  else if(h==='progress')viewProgress();
  else if(h==='python')viewPython();
  else if(h==='about')viewAbout();
  else if(h==='glossary'||h.startsWith('glossary:'))viewGlossary(h.includes(':')?decodeURIComponent(h.split(':')[1]):null);
  else if(FOUND.find(f=>f.id===h))viewFound(FOUND.find(f=>f.id===h));
  else if(LESSON[h]){viewLesson(LESSON[h]);curTopic=TOPIC_OF[h].id}
  else if((m=h.match(/^quiz-(t\d)-([bie])$/))&&T.find(t=>t.id===m[1])){const t=T.find(t=>t.id===m[1]);viewQuiz(t,m[2]);curTopic=t.id}
  else if(h.startsWith('act-')&&T.find(t=>t.id===h.slice(4))){const t=T.find(t=>t.id===h.slice(4));viewAct(t);curTopic=t.id}
  else viewMap();
  if(app.querySelector('.lesson')){const L=app.querySelector('.lesson'),ks=glossify(L);const extra=[...L.querySelectorAll('.fig,.lab')].map(e=>e.textContent).join(' ');GRE.lastIndex=0;let mm;while((mm=GRE.exec(extra)))if(!ks.includes(mm[1]))ks.push(mm[1]);addChips(ks)}
  meter();if(!h.startsWith('glossary:'))window.scrollTo(0,0)}
addEventListener('hashchange',route);
setInterval(()=>{if(curTopic&&document.visibilityState==='visible'){S.time[curTopic]=(S.time[curTopic]||0)+15;Tracker.save()}},15000);
route();
}
