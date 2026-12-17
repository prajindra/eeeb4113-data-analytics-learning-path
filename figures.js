/* EEEB4113 learning path: infographics (inline SVG). Each FIG entry: {title, svg (string), cap}. */
(function(){
const G='var(--s1)',C='var(--coral)',B='var(--s3)',Y='var(--s4)',P='var(--s5)',M='var(--mut)',I='var(--ink)',L='var(--line)',K='var(--card)',BG='var(--bg)';
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const tx=(x,y,s,o={})=>{const lines=String(s).split('\n');const fs=o.fs||14,lh=o.lh||fs*1.25;const y0=y-(o.mid?(lines.length-1)*lh/2:0);
  return `<text x="${x}" y="${y0}" font-size="${fs}" text-anchor="${o.a||'middle'}" fill="${o.c||I}"${o.b?' font-weight="700"':''}${o.it?' font-style="italic"':''}>${lines.map((l,i)=>`<tspan x="${x}" dy="${i?lh:0}">${e(l)}</tspan>`).join('')}</text>`};
const rc=(x,y,w,h,f,o={})=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r??8}" fill="${f}" fill-opacity="${o.op??.16}" stroke="${o.s||f}" stroke-width="${o.sw??2}"/>`;
const ar=(x1,y1,x2,y2,c=M,w=2.2)=>{const a=Math.atan2(y2-y1,x2-x1),h=8;return `<path d="M${x1},${y1}L${x2},${y2}" stroke="${c}" stroke-width="${w}" fill="none"/><path d="M${x2},${y2}L${x2-h*Math.cos(a-.45)},${y2-h*Math.sin(a-.45)}L${x2-h*Math.cos(a+.45)},${y2-h*Math.sin(a+.45)}z" fill="${c}"/>`};
const ic=(n,x,y,s=40)=>`<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 64 64" style="color:${I}">${(window.ICON||{})[n]||''}</svg>`;
const svg=(w,h,body,label)=>`<svg class="ig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${e(label)}">${body}</svg>`;
const rnd=seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const gs=r=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const F={};

F.venn={title:'What is data science?',cap:'Data science sits where three skills overlap. Engineers already bring the domain circle, which is the hardest one to learn from a book.',
svg:svg(480,350,`<circle cx="165" cy="120" r="105" fill="${B}" fill-opacity=".18" stroke="${B}" stroke-width="2"/><circle cx="315" cy="120" r="105" fill="${G}" fill-opacity=".18" stroke="${G}" stroke-width="2"/><circle cx="240" cy="235" r="105" fill="${Y}" fill-opacity=".18" stroke="${Y}" stroke-width="2"/>
${tx(118,92,'Maths and\nstatistics',{b:1,mid:1})}${tx(362,92,'Computing and\nprogramming',{b:1,mid:1})}${tx(240,300,'Engineering\ndomain (energy)',{b:1,mid:1})}
${tx(240,50,'Machine\nlearning',{fs:12,c:M,mid:1})}${tx(176,212,'Classical\nengineering\nanalysis',{fs:11.5,c:M,mid:1})}${tx(304,212,'Control and\nmonitoring\nsoftware',{fs:11.5,c:M,mid:1})}
<circle cx="240" cy="158" r="34" fill="${C}" fill-opacity=".9"/>${tx(240,158,'Data\nscience',{b:1,c:'#fff',mid:1,fs:13})}`,'Venn diagram of maths, computing and engineering domain knowledge, with data science in the middle')};

F.smartgrid={title:'Where energy data comes from',cap:'Every stage of the power system produces data at a different speed. SCADA watches the grid every few seconds, PMUs measure 50 times a second with GPS time, and AMI smart meters report every 15 to 30 minutes. All of it flows into a data platform for analytics.',
svg:svg(480,400,`${[['tower','Generation','Power plant\nMW output'],['pmu','Transmission','PMU: 50/s\nGPS-timed'],['scada','Substation','RTU→SCADA\n2–4 s'],['meter','Customer','AMI meter\n15–30 min'],['wifi','Building','IoT sensors\n1 min']].map((d,i)=>{const x=8+i*94;return rc(x,8,86,150,[Y,B,G,C,P][i])+ic(d[0],x+21,18,44)+tx(x+43,82,d[1],{b:1,fs:12})+tx(x+43,104,d[2],{fs:11,c:M})+ar(x+43,160,x+43,206)}).join('')}
<path d="M94,40h8M188,40h8M282,40h8M376,40h8" stroke="${I}" stroke-width="3"/>
${rc(8,210,464,62,G,{op:.12})}${tx(240,234,'Data platform',{b:1})}${tx(240,256,'SCADA historian · AMI head-end · data lake · weather API',{fs:12,c:M})}
${ar(240,274,240,300)}
${rc(8,304,464,84,C,{op:.12})}${tx(240,328,'Analytics and decisions',{b:1})}${tx(240,352,'Load forecasts · fault detection · outage KPIs (SAIDI, SAIFI)',{fs:12,c:M})}${tx(240,372,'Dashboards for control rooms and facility managers',{fs:12,c:M})}`,'Smart grid data flow from generation through transmission, substation, customer meter and building sensors into a data platform and analytics')};

F.lifecycle={title:'The data science life cycle',cap:'Projects loop. What you learn when you explore or model often sends you back to collect better data or to sharpen the question.',
svg:svg(480,400,(()=>{const st=[['Ask','Which feeders will\noverload in July?',C],['Acquire','SCADA, weather,\nnew connections',B],['Clean','Fix gaps, spikes,\ntime zones',Y],['Explore','Plots, patterns,\ncorrelations',P],['Model','Forecast peak MW\nper feeder',G],['Communicate','Dashboard and\nrecommendation',C]];
let g=`<circle cx="240" cy="195" r="120" fill="none" stroke="${L}" stroke-width="10"/>`;st.forEach((s,i)=>{const a=-Math.PI/2+i*Math.PI/3,x=240+120*Math.cos(a),y=195+120*Math.sin(a);
 const a2=a+Math.PI/3*.5,ax=240+120*Math.cos(a2),ay=195+120*Math.sin(a2),dx=-Math.sin(a2)*6,dy=Math.cos(a2)*6;
 g+=`<path d="M${ax-dx},${ay-dy}L${ax+dx*1.6},${ay+dy*1.6}" stroke="${M}" stroke-width="3"/>`;
 g+=`<circle cx="${x}" cy="${y}" r="20" fill="${s[2]}"/>${tx(x,y+5,String(i+1),{b:1,c:'#fff'})}`;
 const lx=x+(Math.cos(a)>.3?28:Math.cos(a)<-.3?-28:0),ly=y+(Math.abs(Math.cos(a))<=.3?(Math.sin(a)<0?-64:44):-6),an=Math.cos(a)>.3?'start':Math.cos(a)<-.3?'end':'middle';
 g+=tx(lx,ly,s[0],{b:1,a:an})+tx(lx,ly+18,s[1],{fs:11,c:M,a:an})});
 return g+tx(240,191,'Energy',{fs:13,c:M})+tx(240,209,'example',{fs:13,c:M})})(),'Six stage data science cycle: ask, acquire, clean, explore, model, communicate')};

F.analytics4={title:'Four kinds of analytics',cap:'Each step answers a harder question and is worth more to the business. Most energy dashboards today are descriptive; forecasting and optimisation are where data analytics engineers add the most value.',
svg:svg(480,330,`${[['Descriptive','What happened?','Peak was 9.4 MW',B],['Diagnostic','Why?','Heatwave, new mall',P],['Predictive','What next?','Forecast 10.2 MW',G],['Prescriptive','What to do?','Pre-cool, battery',C]].map((d,i)=>{const x=10+i*116,h=70+i*55,y=290-h;
 return rc(x,y,110,h,d[3],{op:.22,r:6})+tx(x+55,y+20,d[0],{b:1,fs:13})+tx(x+55,y+38,d[1],{fs:11})+tx(x+55,y+56,d[2],{fs:10.5,c:M})}).join('')}
${ar(10,312,470,312)}${tx(240,328,'Difficulty and value increase →',{fs:12,c:M})}`,'Staircase of descriptive, diagnostic, predictive and prescriptive analytics')};

F.crisp={title:'CRISP-DM: the industry project cycle',cap:'Six phases around the data. The arrows back (evaluation to business understanding, modelling to data preparation) are normal, not failure.',
svg:svg(480,380,(()=>{const ph=[['Business\nunderstanding',C],['Data\nunderstanding',B],['Data\npreparation',Y],['Modelling',G],['Evaluation',P],['Deployment',C]];
 let g=`<circle cx="240" cy="190" r="46" fill="${G}" fill-opacity=".85"/>${tx(240,195,'Data',{b:1,c:'#fff',fs:16})}`;
 const pos=ph.map((p,i)=>{const a=-Math.PI/2+i*Math.PI/3;return[240+138*Math.cos(a),190+138*Math.sin(a)]});
 pos.forEach((p,i)=>{const q=pos[(i+1)%6];const mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;const dx=q[0]-p[0],dy=q[1]-p[1],n=Math.hypot(dx,dy);g+=ar(mx-dx/n*16,my-dy/n*16,mx+dx/n*16,my+dy/n*16,M,2.6)});
 g+=`<path d="M${pos[0][0]+20},${pos[0][1]+30} L${pos[1][0]-30},${pos[1][1]-6}" stroke="none"/>`;
 g+=ar(pos[4][0]+6,pos[4][1]-30,pos[0][0]-10,pos[0][1]+34,C,1.6).replace('stroke-width="1.6"','stroke-width="1.6" stroke-dasharray="5 4"');
 g+=ar(pos[3][0]+30,pos[3][1]-12,pos[2][0]-6,pos[2][1]+28,C,1.6).replace('stroke-width="1.6"','stroke-width="1.6" stroke-dasharray="5 4"');
 ph.forEach((p,i)=>{g+=`<ellipse cx="${pos[i][0]}" cy="${pos[i][1]}" rx="62" ry="30" fill="${p[1]}" fill-opacity=".2" stroke="${p[1]}" stroke-width="2"/>`+tx(pos[i][0],pos[i][1]+4,p[0],{fs:12,b:1,mid:1})});return g})(),'CRISP-DM wheel with six phases around data')};

F.pystack={title:'The Python data science stack',cap:'Libraries are built on each other. pandas tables are NumPy arrays underneath, and scikit-learn and matplotlib accept both. Jupyter is where you write and run it all.',
svg:svg(480,310,`${rc(10,10,460,44,P,{op:.18})}${tx(240,38,'Jupyter notebook: code, plots and notes in one document',{fs:13,b:1})}
${[['matplotlib','plots',Y],['scikit-learn','machine learning',G],['SciPy','statistics, signals',B]].map((d,i)=>rc(10+i*155,64,150,56,d[2],{op:.2})+tx(85+i*155,88,d[0],{b:1})+tx(85+i*155,108,d[1],{fs:11,c:M})).join('')}
${rc(10,130,460,50,C,{op:.18})}${tx(240,152,'pandas',{b:1})}${tx(240,170,'tables with labelled rows and columns: read_csv, groupby, resample',{fs:11,c:M})}
${rc(10,190,460,50,B,{op:.18})}${tx(240,212,'NumPy',{b:1})}${tx(240,230,'fast arrays and maths on whole columns at once',{fs:11,c:M})}
${rc(10,250,460,50,G,{op:.3})}${tx(240,272,'Python',{b:1})}${tx(240,290,'the language: variables, loops, functions',{fs:11,c:M})}${ic('python',426,252,44)}`,'Layered stack: Python, NumPy, pandas, then matplotlib, scikit-learn and SciPy, with Jupyter on top')};

F.pytypes={title:'Python’s basic data types, with energy values',cap:'Choosing the right type matters: a meter ID is a string even if it looks like a number, and a whole day of readings belongs in a list (or a NumPy array).',
svg:svg(480,250,[['int','96','readings per day',B],['float','0.42','power in kW',G],['str','"BLK-C"','meter ID',Y],['bool','True','is it a workday?',P],['list','[0.4, 0.5, 3.2]','hourly kW, in order',C],['dict','{"chiller": 350}','rating by equipment',G]].map((d,i)=>{const x=10+(i%3)*156,y=10+Math.floor(i/3)*120;
 return rc(x,y,150,110,d[3],{op:.14})+tx(x+75,y+26,d[0],{b:1,c:d[3]})+`<text x="${x+75}" y="${y+60}" font-size="${d[1].length>10?12:15}" text-anchor="middle" fill="${I}" font-family="JetBrains Mono,monospace">${e(d[1])}</text>`+tx(x+75,y+90,d[2],{fs:12,c:M})}).join(''),'Six Python types with example energy values')};

F.vector={title:'Loop versus vectorised NumPy',cap:'A Python loop handles one reading at a time. NumPy applies one operation to the whole array in compiled code, typically tens of times faster on large data.',
svg:svg(480,250,`${tx(10,22,'Python loop: 4 separate steps',{a:'start',b:1,fs:13})}
${[0.4,0.5,3.2,0.6].map((v,i)=>rc(10+i*60,34,52,34,B,{op:.15})+tx(36+i*60,56,v,{fs:13})+tx(36+i*60,88,'×0.25',{fs:11,c:M})+ar(36+i*60,92,36+i*60,104,M,1.6)+rc(10+i*60,106,52,30,G,{op:.15})+tx(36+i*60,126,(v*.25).toFixed(3),{fs:12})).join('')}
${tx(270,62,'for x in kw:',{a:'start',fs:12,c:M})}${tx(270,80,'  kwh.append(x*0.25)',{a:'start',fs:12,c:M})}
${tx(10,164,'NumPy: 1 operation on the whole array',{a:'start',b:1,fs:13})}
${rc(10,174,232,34,B,{op:.15})}${tx(126,196,'[0.4  0.5  3.2  0.6]',{fs:13})}${ar(246,191,276,191,C,2.6)}${tx(312,188,'× 0.25',{c:C,b:1})}${ar(346,191,370,191,C,2.6)}
${rc(374,174,100,34,G,{op:.15})}${tx(424,196,'4 results',{fs:12})}${tx(10,234,'kwh = kw * 0.25',{a:'start',fs:13,c:M})}`,'Comparison of a Python loop processing values one by one with a NumPy vectorised multiply')};

F.datatypes={title:'Structured, semi-structured and unstructured data',cap:'Most energy analytics starts with structured tables, but valuable information also hides in JSON messages, maintenance notes and thermal images.',
svg:svg(480,250,[['table','Structured','Fixed columns, rows','SCADA readings\nMeter CSV files\nSQL tables',G],['braces','Semi-structured','Tags or keys,\nflexible shape','IoT JSON messages\nXML from billing\nLog files',B],['map','Unstructured','No fixed fields','Thermal camera images\nMaintenance notes\nInspection photos',C]].map((d,i)=>{const x=10+i*157;
 return rc(x,10,150,230,d[4],{op:.12})+ic(d[0],x+51,20,48)+tx(x+75,92,d[1],{b:1})+tx(x+75,114,d[2],{fs:11,c:M})+tx(x+75,170,d[3],{fs:12,mid:1})}).join(''),'Three kinds of data with energy examples')};

F.dfanatomy={title:'Anatomy of a pandas DataFrame',cap:'A DataFrame is a table with an index (row labels, here timestamps) and named columns. Each column is a Series with one data type. df["kW"] picks a column; df.loc["08:00"] picks a row.',
svg:svg(480,290,(()=>{const rows=[['00:00','0.42','27.1','True'],['00:15','0.39','27.0','True'],['08:00','1.85','29.4','True'],['08:15','2.10','29.9','True']];const cx=[70,135,235,345];
 let g=`<rect x="135" y="40" width="110" height="170" fill="${C}" fill-opacity=".14" stroke="${C}" stroke-width="2" rx="4"/><rect x="15" y="138" width="460" height="32" fill="${B}" fill-opacity=".14" stroke="${B}" stroke-width="2" rx="4"/>
 <rect x="15" y="40" width="110" height="170" fill="${Y}" fill-opacity=".16" rx="4"/>`;
 ['timestamp','kW','temp_C','is_workday'].forEach((h,i)=>g+=tx(cx[i]+(i?55:0),62,h,{b:1,fs:13}));rows.forEach((r,j)=>r.forEach((v,i)=>g+=`<text x="${cx[i]+(i?55:0)}" y="${92+j*28}" font-size="13" text-anchor="middle" fill="${I}" font-family="JetBrains Mono,monospace">${v}</text>`));
 g+=`<path d="M15,72H475" stroke="${L}"/>`+tx(70,28,'Index',{c:Y,b:1,fs:13})+tx(190,28,'Column = Series',{c:C,b:1,fs:13})+tx(400,28,'Column names',{c:M,fs:12});
 ['datetime64','float64','float64','bool'].forEach((d,i)=>g+=tx(cx[i]+(i?55:0),232,d,{fs:11,c:M}));g+=tx(10,232,'',{})+tx(190,262,'df["kW"]  →  one Series',{fs:13,c:C})+tx(240,284,'df.loc["08:00"]  →  one row',{fs:13,c:B});return g})(),'Labelled DataFrame showing index, columns, a Series and a row')};

F.joins={title:'Combining tables: inner, left and outer joins',cap:'Joining meter readings to weather on timestamp. Inner keeps only times found in both; left keeps every reading and fills missing weather with NaN; outer keeps everything from both.',
svg:svg(480,220,[['Inner',1,0,0],['Left',1,1,0],['Outer',1,1,1]].map((d,i)=>{const x=80+i*160,id='cl'+i;
 const fillL=d[2]?G:'none',fillR=d[3]?B:'none';
 return `<defs><clipPath id="${id}"><circle cx="${x-18}" cy="90" r="46"/></clipPath></defs><circle cx="${x-18}" cy="90" r="46" fill="${fillL}" fill-opacity=".35" stroke="${G}" stroke-width="2"/><circle cx="${x+18}" cy="90" r="46" fill="${fillR}" fill-opacity=".35" stroke="${B}" stroke-width="2"/><circle cx="${x+18}" cy="90" r="46" clip-path="url(#${id})" fill="${C}" fill-opacity=".6"/>`
  +tx(x,166,d[0]+' join',{b:1})+tx(x-38,94,'R',{fs:12,c:M})+tx(x+38,94,'W',{fs:12,c:M})}).join('')+tx(240,200,'R = meter readings   W = weather records   shaded = rows kept',{fs:12,c:M})+tx(240,24,'pd.merge(readings, weather, on="timestamp", how=…)',{fs:12,c:M}),'Three Venn diagrams showing inner, left and outer joins')};

F.resample={title:'Resampling 15-minute power to hourly energy',cap:'Four 15-minute readings make one hour. For power (kW) take the mean; the hour’s energy in kWh equals that mean × 1 hour. Summing kW readings would overstate energy four times.',
svg:svg(480,250,(()=>{const v=[1.2,1.6,2.0,1.6,0.8,0.6,1.0,0.8];let g='';const Y0=180,sc=50;
 v.forEach((x,i)=>{g+=`<rect x="${20+i*28}" y="${Y0-x*sc}" width="24" height="${x*sc}" fill="${i<4?B:G}" fill-opacity=".65"/>`});
 g+=tx(128,204,'15-min readings (kW)',{fs:12,c:M})+tx(66,222,'08:00–09:00',{fs:11,c:M})+tx(178,222,'09:00–10:00',{fs:11,c:M});
 g+=ar(262,120,312,120,C,3)+tx(287,100,'resample',{fs:10.5,c:C})+tx(287,142,'mean',{fs:10.5,c:C});
 [[1.6,B,'1.6 kW mean\n= 1.6 kWh'],[0.8,G,'0.8 kW mean\n= 0.8 kWh']].forEach((d,i)=>{g+=`<rect x="${325+i*78}" y="${Y0-d[0]*sc}" width="64" height="${d[0]*sc}" fill="${d[1]}" fill-opacity=".65"/>`+tx(357+i*78,Y0-d[0]*sc-24,d[2],{fs:11})});
 g+=`<path d="M14,${Y0}H470" stroke="${M}"/>`+tx(390,204,'Hourly',{fs:12,c:M});return g})(),'Bar chart of eight 15-minute readings averaged into two hourly bars')};

F.boxanat={title:'How to read a box plot',cap:'The box holds the middle 50% of the data (Q1 to Q3, the IQR). The line inside is the median. Whiskers reach the furthest points within 1.5 × IQR; anything beyond is drawn as an outlier dot.',
svg:svg(480,200,`<path d="M40,90H130M330,90H380" stroke="${I}" stroke-width="2.5"/><path d="M40,72V108M380,72V108" stroke="${I}" stroke-width="2.5"/>
<rect x="130" y="60" width="200" height="60" fill="${G}" fill-opacity=".22" stroke="${G}" stroke-width="2.5"/><path d="M215,60V120" stroke="${C}" stroke-width="4"/>
<circle cx="440" cy="90" r="7" fill="none" stroke="${C}" stroke-width="2.5"/><circle cx="458" cy="90" r="7" fill="none" stroke="${C}" stroke-width="2.5"/>
${tx(40,50,'lowest point\nwithin fence',{fs:11,c:M,mid:1})}${tx(130,46,'Q1 (25%)',{fs:12})}${tx(215,32,'median',{fs:12,c:C,b:1})}${tx(330,46,'Q3 (75%)',{fs:12})}${tx(380,140,'whisker',{fs:11,c:M})}${tx(448,66,'outliers',{fs:12,c:C})}
<path d="M130,140V150H330V140" fill="none" stroke="${B}" stroke-width="2"/>${tx(230,170,'IQR = Q3 − Q1 (middle 50%)',{fs:13,c:B,b:1})}
<path d="M380,150v10" stroke="${M}"/>${tx(400,190,'fence = Q3 + 1.5 × IQR',{fs:11,c:M})}`,'Annotated box plot showing median, quartiles, IQR, whiskers and outliers')};

F.corrgal={title:'What different correlations look like',cap:'Pearson r measures straight-line association from −1 to +1. The last panel is a warning: r ≈ 0 does not mean “no relationship”. Building load against temperature is often U-shaped when heating and cooling both occur.',
svg:svg(480,330,(()=>{const R=[-.9,-.5,0,.5,.9,'U'];let g='';R.forEach((r,k)=>{const r0=rnd(100+k),x0=10+(k%3)*157,y0=10+Math.floor(k/3)*160;
 g+=`<rect x="${x0}" y="${y0}" width="150" height="130" rx="6" fill="${K}" stroke="${L}"/>`;
 for(let i=0;i<60;i++){const a=gs(r0),b=gs(r0);let x,y;if(r==='U'){x=a*.9;y=x*x*.9-0.8+b*.25}else{x=a;y=r*a+Math.sqrt(1-r*r)*b}
  const px=x0+75+x*28,py=y0+65-y*24;if(px>x0+4&&px<x0+146&&py>y0+4&&py<y0+126)g+=`<circle cx="${px}" cy="${py}" r="3" fill="${r==='U'?C:r<0?B:G}" fill-opacity=".75"/>`}
 g+=tx(x0+75,y0+150,r==='U'?'r ≈ 0, yet strongly related':'r = '+r,{fs:12,b:1})});return g})(),'Six scatter plots with correlations from minus 0.9 to plus 0.9 and a U-shape')};

F.normal={title:'The normal curve: 68, 95, 99.7',cap:'For roughly normal data about 68% of values lie within 1 standard deviation (σ) of the mean, 95% within 2σ and 99.7% within 3σ. Example: supply voltage with mean 230 V and σ = 2 V.',
svg:svg(480,250,(()=>{const X=z=>240+z*68,Yp=z=>190-150*Math.exp(-z*z/2);const area=(a,b)=>{let d=`M${X(a)},190`;for(let z=a;z<=b+1e-9;z+=.05)d+=`L${X(z)},${Yp(z)}`;return d+`L${X(b)},190z`};
 let g=`<path d="${area(-3,3)}" fill="${B}" fill-opacity=".14"/><path d="${area(-2,2)}" fill="${B}" fill-opacity=".2"/><path d="${area(-1,1)}" fill="${G}" fill-opacity=".35"/>`;
 let d='';for(let z=-3.4;z<=3.4;z+=.05)d+=(d?'L':'M')+X(z)+','+Yp(z);g+=`<path d="${d}" fill="none" stroke="${I}" stroke-width="2.5"/><path d="M30,190H450" stroke="${M}"/>`;
 [-3,-2,-1,0,1,2,3].forEach(z=>g+=`<path d="M${X(z)},190v6" stroke="${M}"/>`+tx(X(z),212,z?((z>0?'+':'−')+Math.abs(z)+'σ'):'μ',{fs:12})+tx(X(z),230,(230+2*z)+' V',{fs:11,c:M}));
 g+=tx(240,120,'68%',{b:1,fs:16})+tx(X(-1.5),176,'95%',{fs:12,c:B,b:1})+tx(X(1.5),176,'95%',{fs:12,c:B,b:1})+tx(X(2.6),160,'99.7%',{fs:11,c:M});return g})(),'Normal curve with 68, 95 and 99.7 percent bands')};

F.tsparts={title:'A time series is trend + seasonality + noise',cap:'Decomposition splits observed load into a slow trend, a repeating seasonal pattern (daily or weekly) and a residual. Large residuals are the unusual days worth investigating.',
svg:svg(480,330,(()=>{const n=84,tr=i=>i*.012,se=i=>Math.sin(i/7*2*Math.PI)*.6+(i%7>4?-.5:.15),r0=rnd(9),re=Array.from({length:n},(_,i)=>gs(r0)*.12+(i===50?1.1:0));
 const rows=[['Observed',i=>tr(i)+se(i)+re[i],I],['Trend',tr,B],['Seasonal (weekly)',se,G],['Residual',i=>re[i],C]];let g='';
 rows.forEach((r,k)=>{const y0=14+k*80,vals=Array.from({length:n},(_,i)=>r[1](i)),mn=Math.min(...vals),mx=Math.max(...vals)+1e-9;let d='';vals.forEach((v,i)=>d+=(i?'L':'M')+(130+i*4.1)+','+(y0+56-(v-mn)/(mx-mn)*50));
  g+=`<rect x="124" y="${y0}" width="350" height="62" rx="4" fill="${K}"/><path d="${d}" fill="none" stroke="${r[2]}" stroke-width="2"/>`+tx(116,y0+36,r[0],{a:'end',fs:12,b:1})+(k<3?tx(116,y0+76,k===0?'=':'+',{a:'end',fs:16,c:M}):'')});
 g+=`<circle cx="${130+50*4.1}" cy="${14+3*80+56-(re[50]-Math.min(...re))/(Math.max(...re)-Math.min(...re))*50}" r="8" fill="none" stroke="${C}" stroke-width="2"/>`+tx(130+50*4.1+12,14+3*80+14,'unusual day',{fs:11,c:C,a:'start'});return g})(),'Observed series split into trend, weekly seasonal and residual panels')};

F.mltypes={title:'Families of machine learning',cap:'Supervised learning needs labelled examples (the answer is known for past data). Unsupervised learning finds structure without labels. Reinforcement learning learns actions from rewards.',
svg:svg(480,300,`${rc(170,8,140,40,I,{op:.08})}${tx(240,33,'Machine learning',{b:1})}<path d="M240,48V62M97,62H425M97,62V76M287,62V76M425,62V76" stroke="${M}" stroke-width="2" fill="none"/>
${[['Supervised','labels known',G,97],['Unsupervised','no labels',B,287],['Reinforcement','learn from reward',C,425]].map(d=>rc(d[3]-55,76,110,48,d[2],{op:.18})+tx(d[3],96,d[0],{b:1,fs:12.5})+tx(d[3],114,d[1],{fs:10.5,c:M})).join('')}
<path d="M97,124V138M50,138H145M50,138V150M145,138V150M287,124V138M240,138H335M240,138V150M335,138V150M425,124V150" stroke="${M}" stroke-width="2" fill="none"/>
${[['Regression','predict\na number','Tomorrow’s\nload in kWh',50,G],['Classifi-\ncation','predict\na class','Transformer\nfault: yes/no',145,G],['Clustering','find\ngroups','Customer\nload types',240,B],['Reduce\ndimensions','compress\nfeatures','24 values →\n3 components',335,B],['Control','choose\nactions','When to\ncharge a\nbattery',425,C]].map(d=>rc(d[3]-44,150,88,140,d[4],{op:.1})+tx(d[3],176,d[0],{b:1,fs:11.5,mid:1})+tx(d[3],214,d[1],{fs:10.5,c:M,mid:1})+tx(d[3],258,d[2],{fs:10.5,mid:1})).join('')}`,'Tree of supervised, unsupervised and reinforcement learning with energy examples')};

F.biasvar={title:'Bias and variance, as darts on a target',cap:'High bias: the model is consistently wrong (too simple, underfits). High variance: the model changes a lot with the training sample (too complex, overfits). We want low bias and low variance.',
svg:svg(480,352,[['Low bias, low variance','ideal',0,.12],['Low bias, high variance','overfit',0,.5],['High bias, low variance','underfit',.5,.12],['High bias, high variance','worst',.5,.5]].map((d,k)=>{const cx=120+(k%2)*240,cy=78+Math.floor(k/2)*160,r0=rnd(30+k);
 let g=`<circle cx="${cx}" cy="${cy}" r="58" fill="${K}" stroke="${L}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="38" fill="none" stroke="${L}" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="16" fill="${C}" fill-opacity=".5"/>`;
 for(let i=0;i<10;i++){const x=cx+(d[2]*-60+gs(r0)*d[3]*60)*.6+ (d[2]?-14:0),y=cy+(d[2]*40+gs(r0)*d[3]*60)*.6;g+=`<circle cx="${x}" cy="${y}" r="4" fill="${B}"/>`}
 return g+tx(cx,cy+78,d[0],{fs:12,b:1})+tx(cx,cy+94,d[1],{fs:11,c:M})}).join(''),'Four dartboards illustrating bias and variance')};

F.dtree={title:'A decision tree for transformer fault risk',cap:'A tree asks one yes/no question at a time, choosing the split that best separates faulty from healthy units. Each leaf gives a prediction and the share of training units in that leaf that failed. Easy to explain to a maintenance team.',
svg:svg(480,300,`${rc(160,8,160,46,B,{op:.15})}${tx(240,28,'C₂H₂ > 2 ppm?',{b:1,fs:13})}${tx(240,46,'800 units, 8% faulty',{fs:11,c:M})}
${ar(200,54,110,96)}${ar(280,54,370,96)}${tx(140,72,'no',{fs:12,c:M})}${tx(340,72,'yes',{fs:12,c:M})}
${rc(30,98,160,46,B,{op:.15})}${tx(110,118,'H₂ > 150 ppm?',{b:1,fs:13})}${tx(110,136,'640 units, 3% faulty',{fs:11,c:M})}
${rc(290,98,160,46,B,{op:.15})}${tx(370,118,'Age > 25 years?',{b:1,fs:13})}${tx(370,136,'160 units, 28% faulty',{fs:11,c:M})}
${ar(80,144,50,196)}${ar(140,144,170,196)}${ar(340,144,310,196)}${ar(400,144,430,196)}
${[[50,'Low risk','1%',G],[170,'Watch','14%',Y],[310,'Watch','16%',Y],[430,'High risk','47%',C]].map(d=>rc(d[0]-48,198,96,70,d[3],{op:.25})+tx(d[0],224,d[1],{b:1,fs:13})+tx(d[0],246,d[2]+' faulty',{fs:12})).join('')}
${tx(240,292,'Leaf percentages are illustrative',{fs:11,c:M,it:1})}`,'Decision tree splitting on acetylene, hydrogen and age')};

F.kmeanssteps={title:'How k-means clustering works',cap:'k-means repeats two steps until nothing changes: assign each point to its nearest centre, then move each centre to the mean of its points. You choose k; the elbow plot helps.',
svg:svg(480,250,(()=>{const r0=rnd(4),pts=[];[[30,40],[90,30],[60,95]].forEach(c=>{for(let i=0;i<9;i++)pts.push([c[0]+gs(r0)*11,c[1]+gs(r0)*11])});
 const cent=[[[20,90],[100,90],[110,20]],[[20,90],[100,90],[110,20]],[[32,40],[88,32],[60,93]],[[30,40],[90,30],[60,95]]];const col=[G,B,C];
 const near=(p,cs)=>{let b=0,d=1e9;cs.forEach((c,j)=>{const q=(p[0]-c[0])**2+(p[1]-c[1])**2;if(q<d){d=q;b=j}});return b};
 return ['1. Place k centres','2. Assign points','3. Move centres','4. Repeat: stable'].map((t,k)=>{const x0=6+k*119,y0=20;let g=`<rect x="${x0}" y="${y0}" width="112" height="130" rx="6" fill="${K}" stroke="${L}"/>`;
  pts.forEach(p=>{const c=k===0?M:col[near(p,cent[k===1?1:k])];g+=`<circle cx="${x0+p[0]*.85+4}" cy="${y0+p[1]*1.05+10}" r="3" fill="${c}"/>`});
  cent[k].forEach((c,j)=>{g+=`<path d="M${x0+c[0]*.85+4-6},${y0+c[1]*1.05+10-6}l12,12m0,-12l-12,12" stroke="${col[j]}" stroke-width="3.5"/>`});
  return g+tx(x0+56,y0+156,t,{fs:11.5,b:1})}).join('')+tx(240,220,'× = cluster centre (centroid)     example: 27 customers, k = 3 load profile types',{fs:11,c:M})})(),'Four panels showing k-means steps')};

F.kfold={title:'5-fold cross-validation',cap:'The training data is cut into 5 folds. Each fold takes one turn as the validation set while the other 4 train the model. The 5 scores are averaged, and their spread shows how stable the model is. The final test set stays locked away until the very end.',
svg:svg(480,250,(()=>{const sc=[.84,.88,.81,.87,.85];let g='';for(let r=0;r<5;r++){g+=tx(48,34+r*36,'Round '+(r+1),{fs:12,a:'end'});for(let c=0;c<5;c++)g+=`<rect x="${56+c*58}" y="${16+r*36}" width="54" height="28" rx="4" fill="${c===r?C:G}" fill-opacity="${c===r?.75:.25}"/>`;
  g+=tx(360,34+r*36,'AUC '+sc[r].toFixed(2),{fs:12,a:'start'})}
 g+=`<rect x="430" y="16" width="40" height="172" rx="4" fill="${M}" fill-opacity=".25"/>`+tx(450,98,'test',{fs:11,c:M})+tx(450,114,'set',{fs:11,c:M});
 g+=tx(56,214,'■',{c:G,a:'start'})+tx(72,214,'train',{fs:12,a:'start'})+tx(120,214,'■',{c:C,a:'start'})+tx(136,214,'validate',{fs:12,a:'start'})+tx(240,240,'Mean AUC = 0.85, spread ± 0.03',{b:1,fs:13});return g})(),'Grid of 5 rounds with a rotating validation fold')};

F.cmfig={title:'Reading a confusion matrix',cap:'Rows are the truth, columns are the model’s call. Precision asks “when the model raised an alarm, how often was it right?”. Recall asks “of the real faults, how many did we catch?”.',
svg:svg(480,290,`${tx(250,22,'Model predicts',{b:1,fs:13})}${tx(190,46,'Fault',{fs:12})}${tx(310,46,'Healthy',{fs:12})}
${tx(40,120,'Truth',{b:1,fs:13})}${tx(108,98,'Faulty',{fs:12,a:'end'})}${tx(108,172,'Healthy',{fs:12,a:'end'})}
${rc(130,56,120,72,G,{op:.3,r:6})}${tx(190,88,'TP',{b:1,fs:16})}${tx(190,110,'fault caught',{fs:11})}
${rc(250,56,120,72,C,{op:.3,r:6})}${tx(310,88,'FN',{b:1,fs:16})}${tx(310,110,'fault missed',{fs:11})}
${rc(130,130,120,72,C,{op:.3,r:6})}${tx(190,162,'FP',{b:1,fs:16})}${tx(190,184,'false alarm',{fs:11})}
${rc(250,130,120,72,G,{op:.3,r:6})}${tx(310,162,'TN',{b:1,fs:16})}${tx(310,184,'correctly clear',{fs:11})}
<rect x="130" y="56" width="120" height="146" fill="none" stroke="${B}" stroke-width="3" stroke-dasharray="6 4" rx="6"/><rect x="128" y="54" width="244" height="76" fill="none" stroke="${Y}" stroke-width="3" rx="6"/>
${tx(426,86,'Recall =\nTP ÷\n(TP + FN)',{fs:12,c:Y,b:1,mid:1})}
${tx(190,228,'Precision = TP ÷ (TP + FP)',{fs:12,c:B,b:1})}${tx(240,256,'Accuracy = (TP + TN) ÷ all',{fs:12,c:M})}${tx(240,278,'Misleading when faults are rare: 92% accuracy by always saying “healthy”',{fs:11,c:M})}`,'Confusion matrix with TP, FN, FP and TN and formulas for precision and recall')};

F.errfig={title:'MAE versus RMSE',cap:'Both measure forecast error in kWh. RMSE squares the errors before averaging, so one big miss raises it much more than MAE. If RMSE is far above MAE, look for a few large errors.',
svg:svg(480,250,(()=>{const a=[52,60,58,66,61,55],p=[55,57,61,63,74,53];let g=`<path d="M40,190H300M40,190V20" stroke="${M}"/>`;const X=i=>60+i*44,Yv=v=>190-(v-40)*4.2;
 a.forEach((v,i)=>{g+=`<path d="M${X(i)},${Yv(v)}V${Yv(p[i])}" stroke="${i===4?C:B}" stroke-width="3"/><circle cx="${X(i)}" cy="${Yv(v)}" r="5" fill="${I}"/><circle cx="${X(i)}" cy="${Yv(p[i])}" r="5" fill="none" stroke="${G}" stroke-width="2.5"/>`+tx(X(i)+14,(Yv(v)+Yv(p[i]))/2+4,(p[i]-v>0?'+':'')+(p[i]-v),{fs:11,a:'start',c:i===4?C:M})});
 g+=tx(170,214,'day',{fs:11,c:M})+tx(28,24,'kWh',{fs:11,c:M});
 const er=a.map((v,i)=>p[i]-v),mae=er.reduce((s,x)=>s+Math.abs(x),0)/er.length,rmse=Math.sqrt(er.reduce((s,x)=>s+x*x,0)/er.length);
 g+=`<circle cx="330" cy="40" r="5" fill="${I}"/>`+tx(342,44,'actual',{fs:12,a:'start'})+`<circle cx="330" cy="62" r="5" fill="none" stroke="${G}" stroke-width="2.5"/>`+tx(342,66,'forecast',{fs:12,a:'start'});
 g+=rc(318,90,154,110,B,{op:.1})+tx(395,114,'errors: '+er.join(', '),{fs:10.5})+tx(395,144,'MAE = '+mae.toFixed(1),{b:1,fs:15,c:B})+tx(395,174,'RMSE = '+rmse.toFixed(1),{b:1,fs:15,c:C})+tx(395,192,'the 13 kWh miss dominates',{fs:10.5,c:M});
 return g})(),'Six days of actual and forecast load with error lines and MAE and RMSE values')};

F.fivev={title:'The five Vs of big data, in a power utility',cap:'Data becomes “big” when any of these outgrows a single laptop or a single database. Utilities hit volume and velocity first.',
svg:svg(480,300,[['Volume','How much','10 million meters\n× 96 readings a day','servers',B],['Velocity','How fast','PMUs: 50 readings\na second, each','stream',C],['Variety','How many forms','Tables, JSON, images,\nnotes, maps','braces',Y],['Veracity','How trustworthy','Gaps, spikes, clock\nerrors, swapped CTs','target',P],['Value','Why bother','Fewer outages, lower\nbills, deferred upgrades','gauge',G]].map((d,i)=>{const x=6+(i%3)*158+(i>2?79:0),y=6+Math.floor(i/3)*148;
 return rc(x,y,150,140,d[4],{op:.13})+ic(d[3],x+8,y+8,34)+tx(x+48,y+30,d[0],{a:'start',b:1})+tx(x+75,y+64,d[1],{fs:11.5,c:M})+tx(x+75,y+98,d[2],{fs:11.5,mid:1})}).join(''),'Five cards for volume, velocity, variety, veracity and value with utility examples')};

F.reliability={title:'SAIDI and SAIFI: how reliable is the supply?',cap:'Utilities report reliability with two IEEE 1366 indices. SAIFI counts how often the average customer lost power; SAIDI counts how many minutes. Each outage’s customer-minutes are the area of its rectangle: customers affected × duration. CAIDI = SAIDI ÷ SAIFI is the average restoration time.',
svg:svg(480,380,(()=>{const ev=[['Mar',200,90,B],['Jul',300,40,G],['Nov',100,150,C]];let g=tx(240,20,'Feeder serving 1,000 customers, one year',{b:1,fs:13});
 g+=`<path d="M40,190H460M40,190V40" stroke="${M}"/>`+tx(46,46,'↑ customers affected',{fs:10.5,c:M,a:'start'})+tx(250,208,'duration of each outage (minutes) →',{fs:11,c:M});
 let x=56;ev.forEach(d=>{const w=d[2]*.85,h=d[1]*.4;g+=`<rect x="${x}" y="${190-h}" width="${w}" height="${h}" fill="${d[3]}" fill-opacity=".35" stroke="${d[3]}" stroke-width="2"/>`+tx(x+w/2,190-h-24,d[0],{b:1,fs:12})+tx(x+w/2,190-h-8,d[1]+' × '+d[2]+' = '+(d[1]*d[2]).toLocaleString('en'),{fs:11});x+=w+22});
 g+=rc(10,224,226,146,Y,{op:.12})+ic('count',18,232,36)+tx(62,254,'SAIFI (how often)',{a:'start',b:1,fs:13})+tx(123,286,'(200 + 300 + 100) ÷ 1,000',{fs:12})+tx(123,318,'= 0.6 interruptions',{b:1,fs:15,c:C})+tx(123,338,'per customer per year',{fs:11,c:M})+tx(123,358,'count the people',{fs:11,c:M,it:1});
 g+=rc(244,224,226,146,B,{op:.12})+ic('duration',252,232,36)+tx(296,254,'SAIDI (how long)',{a:'start',b:1,fs:13})+tx(357,286,'(18,000 + 12,000 + 15,000)',{fs:11.5})+tx(357,304,'÷ 1,000',{fs:11.5})+tx(357,328,'= 45 minutes',{b:1,fs:15,c:C})+tx(357,346,'per customer per year',{fs:11,c:M})+tx(357,362,'add the rectangle areas',{fs:11,c:M,it:1});
 return g})(),'Three outage rectangles with customer-minutes, and SAIFI and SAIDI calculations')};

F.arch={title:'A big data architecture for energy analytics',cap:'Data moves left to right through five layers. Streams such as PMU and SCADA data pass through a message queue; batch files such as monthly billing land straight in storage. Each layer can scale out on its own.',
svg:svg(480,390,[['Sources','Smart meters · SCADA · PMUs\nweather API · billing','meter',B],['Ingest','MQTT from devices,\nKafka queue for streams','stream',C],['Store','Data lake on HDFS or object storage\n(Parquet files) + SQL warehouse','db',Y],['Process','Spark for batch and streaming,\nPython and scikit-learn for models','servers',G],['Serve','BI dashboards · alarms · APIs\nfor control-room tools','dash',P]].map((d,i)=>{const y=6+i*77;
 return rc(10,y,460,64,d[3],{op:.14})+ic(d[2],20,y+10,44)+tx(76,y+28,d[0],{a:'start',b:1})+tx(170,y+26,d[1],{a:'start',fs:12})+(i<4?ar(240,y+64,240,y+76,M,2):'')}).join(''),'Five stacked layers: sources, ingest, store, process, serve')};

F.mapreduce={title:'MapReduce: daily peak MW per feeder',cap:'Map turns each reading into a (key, value) pair. Shuffle sends equal keys to the same worker. Reduce combines each key’s values, here with max. Because every reading is mapped independently, the work splits across hundreds of machines.',
svg:svg(480,330,(()=>{let g='';const inp=[['F1 05-05 6.1','F2 05-05 9.4'],['F1 05-05 5.9','F2 05-05 9.6'],['F1 05-06 5.8','F2 05-06 9.0']];
 const H=[tx(60,18,'Input splits',{b:1,fs:12}),tx(190,18,'Map',{b:1,fs:12}),tx(310,18,'Shuffle',{b:1,fs:12}),tx(420,18,'Reduce: max',{b:1,fs:12})];g+=H.join('');
 inp.forEach((s,i)=>{const y=32+i*96;g+=rc(8,y,104,80,B,{op:.12})+s.map((t,j)=>`<text x="60" y="${y+30+j*26}" font-size="11.5" text-anchor="middle" fill="${I}" font-family="JetBrains Mono,monospace">${t}</text>`).join('')+ar(114,y+40,136,y+40)+rc(138,y,104,80,G,{op:.12})
  +s.map((t,j)=>{const p=t.split(' ');return`<text x="190" y="${y+30+j*26}" font-size="10.5" text-anchor="middle" fill="${I}" font-family="JetBrains Mono,monospace">(${p[0]},${p[1].slice(3)}) ${p[2]}</text>`}).join('')});
 const groups=[['F1,05',' 6.1 5.9'],['F1,06',' 5.8'],['F2,05',' 9.4 9.6'],['F2,06',' 9.0']],out=['6.1','5.8','9.6','9.0'];
 groups.forEach((gp,i)=>{const y=34+i*70;g+=rc(262,y,96,56,Y,{op:.14})+`<text x="310" y="${y+24}" font-size="11" text-anchor="middle" fill="${I}" font-family="JetBrains Mono,monospace">(${gp[0]})</text><text x="310" y="${y+42}" font-size="11" text-anchor="middle" fill="${M}" font-family="JetBrains Mono,monospace">${gp[1]}</text>`+ar(360,y+28,378,y+28)+rc(380,y,92,56,C,{op:.16})+`<text x="426" y="${y+34}" font-size="13" text-anchor="middle" fill="${I}" font-weight="700" font-family="JetBrains Mono,monospace">${out[i]} MW</text>`});
 [[0,0],[0,2],[1,0],[1,2],[2,1],[2,3]].forEach(([a,b])=>g+=`<path d="M244,${72+a*96}L260,${62+b*70}" stroke="${M}" stroke-width="1.2"/>`);
 g+=tx(240,322,'keys: (feeder, day)   values: MW',{fs:11,c:M});return g})(),'MapReduce flow from input splits through map, shuffle and reduce')};

F.kwkwh={title:'Power (kW) versus energy (kWh)',cap:'Power is the height of the curve at a moment. Energy is the area under the curve. A 2 kW load for 3 hours and a 6 kW load for 1 hour both use 6 kWh, but the second needs a cable and supply three times stronger.',
svg:svg(480,230,`<path d="M40,170H230M40,170V30M260,170H450M260,170V30" stroke="${M}"/>
<rect x="60" y="${170-2*20}" width="${3*45}" height="${2*20}" fill="${G}" fill-opacity=".35" stroke="${G}" stroke-width="2"/>${tx(128,124,'2 kW × 3 h',{fs:12})}${tx(128,160,'= 6 kWh',{fs:13,b:1})}
<rect x="280" y="${170-6*20}" width="45" height="${6*20}" fill="${C}" fill-opacity=".35" stroke="${C}" stroke-width="2"/>${tx(372,70,'6 kW × 1 h',{fs:12})}${tx(372,92,'= 6 kWh',{fs:13,b:1})}
${tx(135,192,'hours',{fs:11,c:M})}${tx(355,192,'hours',{fs:11,c:M})}${tx(36,34,'kW',{fs:11,c:M,a:'end'})}${tx(256,34,'kW',{fs:11,c:M,a:'end'})}
${tx(240,220,'Same energy (area), different peak power (height)',{fs:12,b:1})}`,'Two rectangles of equal area showing 2 kW for 3 hours and 6 kW for 1 hour')};

window.FIG=F;
/* Where each infographic and new activity goes: lesson id → list of [insert-after block index, block]. Index -1 = at the very top. */
window.EXTRA={
 l1a:[[0,{t:'fig',v:'venn'}],[0,{t:'fig',v:'smartgrid'}],[0,{t:'w',v:'sources'}],[4,{t:'match',title:'Match the abbreviation to its meaning',terms:['SCADA','PMU','AMI','IoT','PV','kWh']}]],
 l1b:[[0,{t:'fig',v:'lifecycle'}]],
 l1d:[[0,{t:'fig',v:'analytics4'}],[0,{t:'fig',v:'crisp'}],[3,{t:'classify',title:'Which kind of analytics is it?',cats:['Descriptive','Diagnostic','Predictive','Prescriptive'],items:[['A monthly report of kWh per building',0],['Finding that a chiller fault caused last week’s energy spike',1],['Forecasting tomorrow’s campus peak demand',2],['Choosing the chiller schedule that minimises cost while keeping rooms below 24 °C',3],['A SAIDI chart for the last five years',0],['Estimating which transformers will fail in the next 12 months',2]]}]],
 l1e:[[4,{t:'match',title:'Data rules and standards',terms:['PDPA','GDPR','CRISP-DM','IPMVP','UTC']}]],
 l2a:[[0,{t:'fig',v:'pystack'}]],
 l2b:[[0,{t:'fig',v:'pytypes'}],[1,{t:'classify',title:'Which Python type fits each value?',cats:['int','float','str','bool','list','dict'],items:[['Number of 15-minute readings in a day: 96',0],['Power reading: 0.42 kW',1],['Meter ID: BLK-C',2],['Is today a public holiday?',3],['Hourly loads for one day, in order',4],['Rated kW for each piece of equipment, looked up by name',5],['Phone number of a customer (keep leading zeros)',2]]}]],
 l2d:[[0,{t:'fig',v:'vector'}]],
 l3a:[[0,{t:'fig',v:'datatypes'}],[2,{t:'w',v:'sampling'}],[3,{t:'match',title:'File formats and sources',terms:['CSV','JSON','XML','SQL','API','MQTT']}]],
 l3b:[[0,{t:'fig',v:'dfanatomy'}],[1,{t:'fig',v:'joins'}]],
 l3d:[[0,{t:'fig',v:'resample'}],[1,{t:'w',v:'resample'}]],
 l4a:[[0,{t:'fig',v:'boxanat'}],[0,{t:'w',v:'robust'}]],
 l4c:[[0,{t:'fig',v:'corrgal'}],[0,{t:'w',v:'guesscorr'}]],
 l4d:[[0,{t:'fig',v:'normal'}],[0,{t:'w',v:'normal'}]],
 l4e:[[0,{t:'fig',v:'tsparts'}]],
 l5a:[[0,{t:'fig',v:'mltypes'}],[1,{t:'fig',v:'biasvar'}],[3,{t:'classify',title:'Supervised, unsupervised or reinforcement?',cats:['Supervised: regression','Supervised: classification','Unsupervised','Reinforcement'],items:[['Predict tomorrow’s campus kWh from weather',0],['Flag transformers likely to fail, using past failure records',1],['Group 5,000 customers by the shape of their daily load',2],['Learn when to charge and discharge a battery to cut the bill',3],['Estimate PV output (kW) from irradiance',0],['Find unusual meter days with no labels available',2]]}]],
 l5b:[[2,{t:'w',v:'sigmoid'}]],
 l5c:[[0,{t:'fig',v:'dtree'}],[0,{t:'w',v:'knn'}]],
 l5d:[[0,{t:'fig',v:'kmeanssteps'}]],
 l5e:[[0,{t:'fig',v:'kfold'}],[0,{t:'w',v:'kfold'}]],
 l5h:[[4,{t:'match',title:'Model-building vocabulary',terms:['CV','LOOCV','L1','L2','PCA','KNN']}]],
 l6a:[[0,{t:'fig',v:'cmfig'}],[3,{t:'match',title:'Classification metrics',terms:['TP','FP','FN','TPR','FPR','AUC']}]],
 l6b:[[0,{t:'fig',v:'errfig'}],[1,{t:'w',v:'errgame'}]],
 l7a:[[0,{t:'fig',v:'fivev'}],[0,{t:'fig',v:'reliability'}],[0,{t:'w',v:'reliab'}],[3,{t:'match',title:'Energy KPIs and BI terms',terms:['SAIDI','SAIFI','CAIDI','KPI','BI']}]],
 l7b:[[0,{t:'fig',v:'arch'}],[3,{t:'match',title:'Big data tools',terms:['HDFS','Kafka','Spark','Parquet','ETL','MQTT']}]],
 l7c:[[0,{t:'fig',v:'mapreduce'}],[0,{t:'w',v:'volume'}]]
};
/* apply: insert from the highest index down so earlier indices stay valid */
const byId={};(window.T||[]).forEach(t=>t.lessons.forEach(l=>byId[l.id]=l));
Object.entries(window.EXTRA).forEach(([id,list])=>{const l=byId[id];if(!l)return;
 const sorted=list.map((x,k)=>[x[0],k,x[1]]).sort((a,b)=>b[0]-a[0]||b[1]-a[1]);
 sorted.forEach(([at,,b])=>l.blocks.splice(Math.min(at+1,l.blocks.length),0,b))});
})();
