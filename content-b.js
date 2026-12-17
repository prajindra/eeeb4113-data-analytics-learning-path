/* EEEB4113 learning path content, topics 5-7. */
window.T = window.T || [];
T.push(
{id:'t5',n:5,title:'Data modelling and evaluation with machine learning',co:'CO2, CO3',pre:['f2','f3'],
 goal:'Train, tune, validate and interpret supervised and unsupervised models, and forecast energy time series.',
 nb:['7 Supervised_Learning_Regression','8 Classification (Logistic Regression)','9 Decision Tree','10 KNN and Naïve Bayes','11 Unsupervised_Learning','ML_Case_Study.ipynb','Exercises Linear and Logistic regression.ipynb'],
 lessons:[
  {id:'l5a',lv:'b',title:'Machine learning terms and the overfitting trap',c:'t5-terms',blocks:[
   {t:'html',v:`<p><b>Features</b> (X) are inputs; the <b>target</b> (y) is what you predict. <b>Supervised</b> learning has labelled examples: <b>regression</b> predicts a number (tomorrow’s MWh), <b>classification</b> a category (fault / no fault). <b>Unsupervised</b> learning finds structure without labels (groups of similar customers).</p>
   <p>Split data into a <b>training set</b> to fit the model and a <b>test set</b> it never sees. A model that memorises training noise <b>overfits</b>: great training error, poor test error (high variance). One too simple <b>underfits</b>: poor on both (high bias). Regularisation, more data and cross-validation fight overfitting.</p>`},
   {t:'w',v:'overfit'},
   {t:'q',v:{q:'Training RMSE 2 kW, test RMSE 19 kW. The model is…',o:['Underfitting','Overfitting','Well fitted'],a:1,why:'A large gap between training and test error is the signature of overfitting.'}},
   {t:'q',v:{q:'Predicting whether a breaker will trip in the next hour (yes/no) is…',o:['Regression','Classification','Clustering'],a:1,why:'The target is a category.'}}]},
  {id:'l5b',lv:'b',title:'Regression: linear and logistic',c:'t5-reg',blocks:[
   {t:'html',v:`<p><b>Linear regression</b> fits ŷ = b₀ + b₁x₁ + … by choosing coefficients that minimise the <b>cost</b> J = (1/n) Σ (yᵢ − ŷᵢ)², the mean squared error. Drag the line yourself, then let least squares find the best fit.</p>`},
   {t:'w',v:'reg'},
   {t:'html',v:`<p><b>Logistic regression</b> is a classifier despite its name. It passes the linear score through the sigmoid σ(z) = 1 ÷ (1 + e<sup>−z</sup>) to get a probability between 0 and 1, then applies a threshold (default 0.5). It is trained by minimising <b>log loss</b>, not MSE.</p>`},
   {t:'code',run:true,v:`import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
bd = pd.read_csv("building_daily.csv").dropna()
bd = bd[bd.after_retrofit == 0]
X, y = bd[["temp_C", "occupancy"]], bd.load_kWh
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=0)
lr = LinearRegression().fit(X_tr, y_tr)
print("coefficients:", lr.coef_.round(2), "intercept:", round(lr.intercept_, 1))
print("test R²:", round(lr.score(X_te, y_te), 3))
print("prediction for 30 °C, 800 people:", lr.predict(pd.DataFrame({"temp_C": [30], "occupancy": [800]})).round(0))`},
   {t:'q',v:{q:'The fitted model is load = 52·temp + 0.7·occupancy − 310. On a 30 °C day with occupancy 800, predicted load?',n:1810,tol:1,unit:'kWh',why:'52 × 30 + 0.7 × 800 − 310 = 1,560 + 560 − 310 = 1,810 kWh.'}},
   {t:'q',v:{q:'Logistic regression outputs 0.73 for a joint. With a 0.5 threshold, the prediction is…',o:['Will fail','Will not fail','Undefined'],a:0,why:'0.73 ≥ 0.5, so class 1 (fail).'}},
   {t:'py',id:'p5b',title:'Predict PV output from irradiance',task:`<p>Using <code>pv_hourly.csv</code>, keep only rows with irradiance above 0. Split with <code>train_test_split(test_size=0.2, random_state=1)</code>, fit a <code>LinearRegression</code> of <code>pv_kW</code> on <code>irradiance_Wm2</code> and <code>ambient_C</code>, and store the test RMSE in <code>rmse</code> and the model in <code>model</code>.</p>`,
    starter:`import pandas as pd, numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
pv = pd.read_csv("pv_hourly.csv")
model, rmse = None, None
print(rmse)`,
    check:`from sklearn.linear_model import LinearRegression
assert isinstance(model, LinearRegression), "model should be a fitted LinearRegression"
assert list(model.feature_names_in_) == ["irradiance_Wm2", "ambient_C"], "use irradiance_Wm2 and ambient_C, in that order"
assert rmse is not None and 3 < rmse < 40, f"RMSE {rmse} looks wrong: did you filter irradiance > 0 and use the test set?"`,
    hint:'d = pv[pv.irradiance_Wm2 > 0]; then train_test_split(d[[...]], d.pv_kW, test_size=0.2, random_state=1); rmse = np.sqrt(((model.predict(X_te) - y_te) ** 2).mean()).',
    solution:`d = pv[pv.irradiance_Wm2 > 0]
X_tr, X_te, y_tr, y_te = train_test_split(d[["irradiance_Wm2", "ambient_C"]], d.pv_kW, test_size=0.2, random_state=1)
model = LinearRegression().fit(X_tr, y_tr)
rmse = float(np.sqrt(((model.predict(X_te) - y_te) ** 2).mean()))`}]},
  {id:'l5c',lv:'i',title:'Classification: trees, KNN and Naïve Bayes',c:'t5-cls',blocks:[
   {t:'html',v:`<p>A <b>decision tree</b> asks yes/no questions about features, choosing each split to make the groups purer. <b>Gini impurity</b> of a node is 1 − Σ pₖ², where pₖ is the share of class k: 0 for a pure node, 0.5 for a 50/50 binary node. A split is scored by the weighted Gini of its children; the tree picks the split with the lowest. Find the best split yourself:</p>`},
   {t:'w',v:'split'},
   {t:'html',v:`<p>Deep trees overfit; prune with <code>max_depth</code> or <code>min_samples_leaf</code>. <b>Random forests</b> average many trees trained on bootstrap samples; <b>gradient boosting</b> adds trees that fix earlier errors. <b>K-nearest neighbours</b> labels a point by majority vote of its k closest training points; scale features first. <b>Naïve Bayes</b> applies Bayes’ theorem assuming features are independent given the class; fast and good for text such as fault reports.</p>`},
   {t:'code',run:true,v:`import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier, export_text
from sklearn.metrics import classification_report
tr = pd.read_csv("transformers.csv")
X, y = tr.drop(columns="fault"), tr.fault
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)
tree = DecisionTreeClassifier(max_depth=3, class_weight="balanced", random_state=0).fit(X_tr, y_tr)
print(export_text(tree, feature_names=list(X.columns)))
print(classification_report(y_te, tree.predict(X_te), digits=2))`},
   {t:'q',v:{q:'A node has 30 faulty and 70 healthy units. Its Gini impurity?',n:.42,tol:.005,why:'1 − (0.3² + 0.7²) = 1 − 0.58 = 0.42.'}},
   {t:'q',v:{q:'KNN on features voltage (≈230 V) and THD (≈0.03). Without scaling, what happens?',o:['THD dominates the distance','Voltage dominates the distance','Nothing changes'],a:1,why:'Distances in volts dwarf differences of 0.01 in THD. Standardise features first.'}},
   {t:'q',v:{q:'Why use class_weight="balanced" on the transformer data?',o:['Faults are rare (about 8%), so errors on them should count more','It speeds up training','It removes outliers'],a:0,why:'Without it a classifier can score 92% accuracy by calling every unit healthy.'}}]},
  {id:'l5d',lv:'i',title:'Unsupervised learning: clustering load profiles',c:'t5-unsup',blocks:[
   {t:'html',v:`<p><b>K-means</b> places k centroids, assigns each point to the nearest, moves each centroid to the mean of its points, and repeats until stable. Utilities use it to group customers by the shape of their daily load profile to design tariffs and demand response. Pick k with the <b>elbow</b> of the inertia (within-cluster sum of squares) curve or the <b>silhouette score</b>. <b>PCA</b> reduces many correlated features (24 hourly values) to a few components.</p>`},
   {t:'w',v:'kmeans'},
   {t:'code',run:true,v:`import pandas as pd
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.decomposition import PCA
p = pd.read_csv("profiles.csv", index_col="customer_id")
for k in range(2, 7):
    km = KMeans(k, n_init=10, random_state=0).fit(p)
    print(k, "inertia", round(km.inertia_, 1), "silhouette", round(silhouette_score(p, km.labels_), 3))
pca = PCA(3).fit(p)
print("variance explained by 3 components:", pca.explained_variance_ratio_.round(3))`},
   {t:'q',v:{q:'Why must k-means inputs usually be scaled?',o:['It uses distances, so large-unit features dominate','Scaling makes it supervised','It cannot handle decimals'],a:0,why:'Same reason as KNN: distance-based.'}},
   {t:'q',v:{q:'Inertia drops sharply from k = 1 to 3, then only slightly after. A sensible k is…',o:['1','3','10'],a:1,why:'That bend is the elbow.'}}]},
  {id:'l5e',lv:'i',title:'Evaluating models fairly',c:'t5-eval',blocks:[
   {t:'html',v:`<p><b>Holdout</b>: one train/test split. Quick, but the score depends on which rows landed in the test set. <b>K-fold cross-validation</b>: split into k folds, train on k − 1, test on the remaining one, rotate, average the k scores. <b>LOOCV</b>: k = number of rows; nearly unbiased but high variance and slow. <b>Stratified</b> folds keep the class balance in each fold.</p>
   <p><b>Time series warning:</b> never shuffle. Train on the past, test on the future (<code>TimeSeriesSplit</code>), or the model “sees” tomorrow while learning today.</p>`},
   {t:'code',run:true,v:`import pandas as pd
from sklearn.model_selection import cross_val_score, StratifiedKFold
from sklearn.tree import DecisionTreeClassifier
tr = pd.read_csv("transformers.csv")
X, y = tr.drop(columns="fault"), tr.fault
for depth in [2, 4, 8, None]:
    m = DecisionTreeClassifier(max_depth=depth, class_weight="balanced", random_state=0)
    s = cross_val_score(m, X, y, cv=StratifiedKFold(5, shuffle=True, random_state=0), scoring="roc_auc")
    print(f"max_depth={depth}: AUC {s.mean():.3f} ± {s.std():.3f}")`},
   {t:'q',v:{q:'5-fold CV on 1,000 rows trains how many models, each on how many rows?',o:['5 models, 800 rows each','1 model, 1,000 rows','1,000 models, 999 rows each'],a:0,why:'Each fold holds out 200 rows.'}},
   {t:'q',v:{q:'You forecast hourly demand. Which validation is appropriate?',o:['Shuffled K-fold','TimeSeriesSplit (train past, test future)','LOOCV with shuffling'],a:1,why:'Shuffling leaks future information into training.'}}]},
  {id:'l5f',lv:'i',title:'Time-series forecasting methods',c:'t5-ts',blocks:[
   {t:'html',v:`<p>Simple baselines beat many fancy models and are the bar every model must clear. <b>Naïve</b>: next value = last value. <b>Seasonal naïve</b>: next value = same hour yesterday (or last week). <b>Moving average</b>: mean of the last w values. <b>Exponential smoothing</b> weights recent values more; Holt-Winters adds trend and seasonality. Beyond that: ARIMA/SARIMA, and machine learning with <b>lag features</b> (load 24 h and 168 h ago, hour, weekday, temperature).</p>`},
   {t:'w',v:'ts'},
   {t:'q',v:{q:'Load has a strong daily cycle. Which baseline is likely better for the next hour’s load at 7 pm?',o:['Mean of the last 3 hours','Same hour yesterday','Overall average'],a:1,why:'Seasonal naïve captures the daily cycle; a short moving average lags behind the evening ramp.'}},
   {t:'q',v:{q:'Moving average of the last 3 values 40, 46, 52 MW?',n:46,tol:.01,unit:'MW',why:'(40 + 46 + 52) ÷ 3 = 46.'}}]},
  {id:'l5g',lv:'e',title:'Optimisation: gradient descent and regularisation',c:'t5-opt',blocks:[
   {t:'html',v:`<p>Most models are trained by <b>minimising a cost function</b>. For linear regression with one feature, J(w, b) = (1/n) Σ (w xᵢ + b − yᵢ)². <b>Gradient descent</b> repeatedly steps downhill:</p>
   <p style="text-align:center"><code>w ← w − α ∂J/∂w</code>, with ∂J/∂w = (2/n) Σ (ŷᵢ − yᵢ) xᵢ and ∂J/∂b = (2/n) Σ (ŷᵢ − yᵢ)</p>
   <p>The <b>learning rate α</b> controls the step. Too small: slow. Too large: it overshoots and diverges. Features on very different scales make the cost surface a long narrow valley, which is why we <b>standardise</b> inputs.</p>
   <p><b>Regularisation</b> adds a penalty to J: <b>Ridge (L2)</b> adds λ Σ w², shrinking all coefficients; <b>Lasso (L1)</b> adds λ Σ |w|, driving some exactly to zero (automatic feature selection). λ is a hyperparameter chosen by cross-validation.</p>`},
   {t:'w',v:'gd'},
   {t:'code',run:true,v:`import numpy as np, pandas as pd
from sklearn.linear_model import Ridge, Lasso
from sklearn.preprocessing import StandardScaler
bd = pd.read_csv("building_daily.csv").dropna()
cols = ["temp_C", "occupancy", "humidity", "dew_point_C", "is_workday"]
X = StandardScaler().fit_transform(bd[cols]); y = bd.load_kWh.values
for lam in [0.1, 10, 50]:
    print(f"lambda={lam:>4}: Ridge", Ridge(alpha=lam).fit(X, y).coef_.round(1), " Lasso", Lasso(alpha=lam).fit(X, y).coef_.round(1))
print("columns:", cols)`},
   {t:'q',v:{q:'Gradient descent cost goes up every iteration and explodes. What do you change first?',o:['Increase the learning rate','Decrease the learning rate','Add more features'],a:1,why:'Divergence is the signature of a step size that is too large.'}},
   {t:'q',v:{q:'Which penalty can set coefficients exactly to zero?',o:['L2 (Ridge)','L1 (Lasso)','Neither'],a:1,why:'The L1 penalty’s corner at zero makes exact zeros optimal for weak features.'}},
   {t:'py',id:'p5g',title:'Write gradient descent yourself',task:`<p>Implement gradient descent for y ≈ w·x + b on the standardised data given. Run 500 iterations with learning rate <code>alpha = 0.1</code>, starting from w = b = 0. Store the final <code>w</code> and <code>b</code>. They should match the least-squares solution from <code>np.polyfit</code>.</p>`,
    starter:`import numpy as np, pandas as pd
bd = pd.read_csv("building_daily.csv").dropna()
bd = bd[bd.is_workday == 1]
x = ((bd.temp_C - bd.temp_C.mean()) / bd.temp_C.std()).values
y = bd.load_kWh.values
w, b, alpha = 0.0, 0.0, 0.1
for i in range(500):
    # compute predictions, gradients, update w and b
    pass
print(w, b, np.polyfit(x, y, 1))`,
    check:`import numpy as np
_w, _b = np.polyfit(x, y, 1)
assert abs(w - _w) < 0.5 and abs(b - _b) < 0.5, f"got w={w:.2f}, b={b:.2f}; expected about {_w:.2f}, {_b:.2f}"`,
    hint:'yhat = w * x + b; err = yhat - y; w -= alpha * 2 * (err * x).mean(); b -= alpha * 2 * err.mean().',
    solution:`for i in range(500):
    err = w * x + b - y
    w -= alpha * 2 * (err * x).mean()
    b -= alpha * 2 * err.mean()`}]},
  {id:'l5h',lv:'e',title:'Pipelines, tuning, ensembles and interpretation',c:'t5-pipe',blocks:[
   {t:'html',v:`<p>An expert workflow is a <b>Pipeline</b> (preprocessing + model fitted together, so no leakage), tuned with <b>cross-validated search</b> over hyperparameters, compared with a baseline, then <b>interpreted</b>.</p>
   <ul><li><b>GridSearchCV / RandomizedSearchCV</b> try hyperparameter combinations under cross-validation. Report the CV score of the best setting, then check it once on a held-out test set.</li>
   <li><b>Ensembles</b>: random forests (bagging, reduce variance) and gradient boosting (sequential, reduce bias; <code>HistGradientBoostingRegressor</code> is fast).</li>
   <li><b>Permutation importance</b>: shuffle one feature in the test set and measure how much the score drops. Model-agnostic and honest about what the model relies on.</li>
   <li><b>Forecasting with ML</b>: build lag features (y at t − 24, t − 168), calendar features, and validate with TimeSeriesSplit. Compare against seasonal naïve.</li></ul>`},
   {t:'code',run:true,v:`import pandas as pd, numpy as np
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import GridSearchCV, train_test_split
from sklearn.inspection import permutation_importance
tr = pd.read_csv("transformers.csv"); X, y = tr.drop(columns="fault"), tr.fault
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, stratify=y, random_state=0)
logit = GridSearchCV(make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced", max_iter=500)),
                     {"logisticregression__C": [0.01, 0.1, 1, 10]}, cv=5, scoring="roc_auc").fit(X_tr, y_tr)
forest = GridSearchCV(RandomForestClassifier(class_weight="balanced", random_state=0, n_estimators=150),
                      {"max_depth": [3, 6, None]}, cv=5, scoring="roc_auc").fit(X_tr, y_tr)
for name, g in [("logistic", logit), ("forest", forest)]:
    print(name, g.best_params_, "CV AUC", round(g.best_score_, 3), "test AUC", round(g.score(X_te, y_te), 3))
imp = permutation_importance(logit, X_te, y_te, scoring="roc_auc", n_repeats=10, random_state=0)
print(pd.Series(imp.importances_mean, X.columns).sort_values(ascending=False).round(3))`},
   {t:'q',v:{q:'You tune hyperparameters by repeatedly checking the test set score. What goes wrong?',o:['Nothing','The test set becomes part of training, so the final score is optimistic','The model underfits'],a:1,why:'Tune with cross-validation on training data; touch the test set once.'}},
   {t:'q',v:{q:'Permutation importance of a feature is near zero. This means…',o:['The model barely relies on it for this test data','It is causally irrelevant to failures','It has missing values'],a:0,why:'Importance describes the model, not causation, and correlated features can share importance.'}},
   {t:'py',id:'p5h',title:'Beat seasonal naïve with lag features',task:`<p>Using <code>campus_hourly.csv</code>, build features <code>lag24</code>, <code>lag168</code>, <code>hour</code> and <code>dow</code>, drop rows with missing lags, and train a <code>LinearRegression</code> on all but the <b>last 7 days</b> (168 rows). Store the test MAE of your model in <code>mae_model</code> and of the seasonal naïve forecast (<code>lag24</code>) in <code>mae_naive</code>. Your model must beat the baseline.</p>`,
    starter:`import pandas as pd, numpy as np
from sklearn.linear_model import LinearRegression
c = pd.read_csv("campus_hourly.csv", parse_dates=["timestamp"], index_col="timestamp")
# build features here
mae_model, mae_naive = None, None
print(mae_model, mae_naive)`,
    check:`assert mae_model is not None and mae_naive is not None, "set mae_model and mae_naive"
assert 10 < mae_naive < 80, f"mae_naive={mae_naive} looks wrong: test on the last 168 rows using lag24"
assert mae_model < mae_naive, "your model should beat seasonal naive; did you include lag168 (same hour last week)?"`,
    hint:'c["lag24"] = c.kW.shift(24); c["lag168"] = c.kW.shift(168); c["hour"] = c.index.hour; c["dow"] = c.index.dayofweek; d = c.dropna(); train, test = d.iloc[:-168], d.iloc[-168:].',
    solution:`c["lag24"] = c.kW.shift(24); c["lag168"] = c.kW.shift(168)
c["hour"] = c.index.hour; c["dow"] = c.index.dayofweek
d = c.dropna(); train, test = d.iloc[:-168], d.iloc[-168:]
f = ["lag24", "lag168", "hour", "dow"]
m = LinearRegression().fit(train[f], train.kW)
mae_model = float((m.predict(test[f]) - test.kW).abs().mean())
mae_naive = float((test.lag24 - test.kW).abs().mean())`}]}
 ],
 quiz:[
  {lv:'b',q:'Predicting tomorrow’s peak demand in MW is…',o:['Classification','Regression','Clustering'],a:1,c:'t5-terms',l:'l5a'},
  {lv:'b',q:'Low training error and high test error indicate…',o:['High bias','High variance (overfitting)','A perfect model'],a:1,c:'t5-terms',l:'l5a'},
  {lv:'b',q:'Linear regression chooses coefficients to minimise…',o:['The number of features','Mean squared error','Accuracy'],a:1,c:'t5-reg',l:'l5b'},
  {lv:'b',q:'load = 40·T − 140. Predicted load at T = 31?',n:1100,tol:.5,c:'t5-reg',l:'l5b'},
  {lv:'b',q:'The sigmoid output of logistic regression is…',o:['Any real number','A probability between 0 and 1','Always 0 or 1'],a:1,c:'t5-reg',l:'l5b'},
  {lv:'i',q:'Which algorithm needs no labels?',o:['Decision tree','K-means','Logistic regression'],a:1,c:'t5-unsup',l:'l5d'},
  {lv:'i',q:'Gini impurity of a node with 50% faulty, 50% healthy?',n:.5,tol:.001,c:'t5-cls',l:'l5c'},
  {lv:'i',q:'KNN with k = 1 tends to…',o:['Underfit','Overfit','Ignore training data'],a:1,c:'t5-cls',l:'l5c'},
  {lv:'i',q:'10-fold CV gives scores with mean 0.86 and std 0.01. This suggests…',o:['Unstable model','Consistent performance across folds','Data leakage for sure'],a:1,c:'t5-eval',l:'l5e'},
  {lv:'i',q:'Why not shuffle when validating a load forecast?',o:['It is slower','Future data would leak into training','scikit-learn forbids it'],a:1,c:'t5-eval',l:'l5e'},
  {lv:'i',q:'Seasonal naïve forecast for 8 pm today uses…',o:['8 pm yesterday','7 pm today','The yearly mean'],a:0,c:'t5-ts',l:'l5f'},
  {lv:'e',q:'With learning rate too large, gradient descent…',o:['Converges slowly','Overshoots and may diverge','Always finds the global minimum'],a:1,c:'t5-opt',l:'l5g'},
  {lv:'e',q:'For J = (1/n) Σ (w xᵢ + b − yᵢ)², ∂J/∂b equals…',o:['(2/n) Σ (ŷᵢ − yᵢ)','(2/n) Σ (ŷᵢ − yᵢ) xᵢ','Σ xᵢ'],a:0,c:'t5-opt',l:'l5g'},
  {lv:'e',q:'Lasso differs from Ridge because it…',o:['Can set coefficients exactly to zero','Never shrinks coefficients','Needs no hyperparameter'],a:0,c:'t5-opt',l:'l5g'},
  {lv:'e',q:'Putting a scaler and a model in one Pipeline inside GridSearchCV prevents…',o:['Leakage of validation folds into preprocessing','Overfitting entirely','Class imbalance'],a:0,c:'t5-pipe',l:'l5h'},
  {lv:'e',q:'Gradient boosting mainly reduces…',o:['Bias, by adding trees that correct earlier errors','Only variance','Data volume'],a:0,c:'t5-pipe',l:'l5h'},
  {lv:'e',q:'For an hourly load forecast, the most useful lag features are usually…',o:['Lags 24 and 168','Lag 7 only','Lag 1000'],a:0,c:'t5-pipe',l:'l5h'}
 ],
 act:{title:'Project 2 warm-up: predict transformer failures',v:`<p>Using <code>transformers.csv</code>: build a Pipeline, compare logistic regression, a tuned decision tree and a random forest with stratified 5-fold CV (ROC AUC), pick one, report its test-set confusion matrix at a threshold you justify, and list the three most important features by permutation importance. Write a half-page recommendation. This mirrors Project II.</p>`,
  code:`import pandas as pd
from sklearn.model_selection import cross_val_score, StratifiedKFold
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
tr = pd.read_csv("transformers.csv"); X, y = tr.drop(columns="fault"), tr.fault
cv = StratifiedKFold(5, shuffle=True, random_state=0)
for name, m in [("logistic", make_pipeline(StandardScaler(), LogisticRegression(class_weight="balanced", max_iter=500))),
                ("forest", RandomForestClassifier(200, max_depth=6, class_weight="balanced", random_state=0))]:
    print(name, cross_val_score(m, X, y, cv=cv, scoring="roc_auc").mean().round(3))`}},

{id:'t6',n:6,title:'Interpretation and reporting of findings',co:'CO3, CO4',pre:['f1'],
 goal:'Read and choose classification and regression metrics, set decision thresholds by cost, quantify uncertainty and communicate results.',
 nb:['11 Unsupervised_Learning (evaluation section)','7 Supervised_Learning_Regression (metrics section)'],
 lessons:[
  {id:'l6a',lv:'b',title:'Confusion matrix, ROC and precision-recall',c:'t6-cls',blocks:[
   {t:'html',v:`<p>A classifier for <b>transformer faults</b> outputs a risk score; you choose a threshold. The <b>confusion matrix</b> counts true positives (faults caught), false negatives (faults missed), false positives (healthy units flagged) and true negatives.</p>
   <ul><li><b>Accuracy</b> = (TP + TN) ÷ all. Misleading when faults are rare.</li><li><b>Precision</b> = TP ÷ (TP + FP): of the units flagged, how many were faulty?</li><li><b>Recall</b> (sensitivity, TPR) = TP ÷ (TP + FN): of the faulty units, how many were caught?</li><li><b>F1</b> = harmonic mean of precision and recall.</li><li><b>ROC curve</b>: TPR against FPR = FP ÷ (FP + TN) for every threshold; <b>AUC</b> 0.5 is random, 1.0 perfect.</li><li><b>Precision-recall curve</b>: more informative than ROC when positives are rare.</li></ul>`},
   {t:'w',v:'roc'},
   {t:'q',v:{q:'Missing a failing transformer costs far more than an extra inspection. Which metric do you prioritise?',o:['Precision','Recall','Accuracy'],a:1,why:'High recall means few missed faults (low FN), accepting more false alarms.'}},
   {t:'q',v:{q:'TP = 18, FN = 2, FP = 12, TN = 168. Precision?',n:.6,tol:.005,why:'18 ÷ (18 + 12) = 0.60. Recall is 18 ÷ 20 = 0.90; accuracy is 186 ÷ 200 = 0.93.'}}]},
  {id:'l6b',lv:'b',title:'Regression metrics',c:'t6-reg',blocks:[
   {t:'html',v:`<ul><li><b>MAE</b>: mean of |error|. Same units as the target; easy to explain (“off by 32 kW on average”).</li><li><b>MSE</b>: mean of error². Punishes large errors; units squared.</li><li><b>RMSE</b>: √MSE. Back in target units; sensitive to big misses.</li><li><b>R²</b>: 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub>, the share of variance explained; 1 is perfect, 0 is no better than predicting the mean, negative is worse.</li><li><b>MAPE</b>: mean |error| ÷ actual × 100%. Common in load forecasting; breaks when actual values are near zero (PV at dawn).</li></ul>`},
   {t:'w',v:'metrics'},
   {t:'q',v:{q:'Errors (kW): +10, −10, +10, −30. MAE?',n:15,tol:.01,unit:'kW',why:'(10 + 10 + 10 + 30) ÷ 4 = 15.'}},
   {t:'py',id:'p6b',title:'Compute the metrics by hand',task:`<p>Given arrays <code>actual</code> and <code>pred</code>, compute <code>mae</code>, <code>rmse</code> and <code>r2</code> with NumPy only (no scikit-learn).</p>`,
    starter:`import numpy as np
actual = np.array([0, 35, 180, 410, 560, 610, 580, 430, 220, 40])
pred   = np.array([0, 30, 170, 430, 600, 640, 560, 400, 200, 30])
mae = rmse = r2 = None
print(mae, rmse, r2)`,
    check:`import numpy as np
_e = pred - actual
assert abs(mae - np.abs(_e).mean()) < 1e-9, "MAE wrong"
assert abs(rmse - np.sqrt((_e ** 2).mean())) < 1e-9, "RMSE wrong"
assert abs(r2 - (1 - (_e ** 2).sum() / ((actual - actual.mean()) ** 2).sum())) < 1e-9, "R² wrong: 1 - SS_res / SS_tot"`,
    hint:'e = pred - actual; r2 = 1 - (e**2).sum() / ((actual - actual.mean())**2).sum().',
    solution:`e = pred - actual
mae = np.abs(e).mean()
rmse = np.sqrt((e ** 2).mean())
r2 = 1 - (e ** 2).sum() / ((actual - actual.mean()) ** 2).sum()`}]},
  {id:'l6c',lv:'i',title:'Communicating results',c:'t6-comm',blocks:[
   {t:'html',v:`<p>CO4 asks you to communicate results effectively. A strong technical report or presentation:</p>
   <ol><li><b>Leads with the answer</b>: “The model forecasts next-day peak within 3.1% (MAPE) and would have avoided RM 42k of peak charges last year.” (sample figures)</li><li><b>States the question and data</b>: source, period, size, cleaning done.</li><li><b>Shows one chart per message</b>, titled with the finding, axes with units.</li><li><b>Compares against a baseline</b> (seasonal naïve), so the reader knows the model adds value.</li><li><b>States limits and uncertainty</b>: where it fails, what data it has not seen.</li><li><b>Ends with a recommendation and next steps.</b></li></ol>`},
   {t:'classify',title:'Strong or weak reporting practice?',cats:['Strong','Weak'],items:[['Chart title: “Demand peaks at 3 pm on weekdays, 18% above weekends”',0],['Reporting accuracy 97% for a fault detector when 97% of units are healthy',1],['Comparing your model against a seasonal naïve forecast',0],['Axis labelled “value” with no units',1],['Stating the model was trained only on 2023 data and may not reflect new solar installations',0],['Using a 3D pie chart with 11 slices',1]]},
   {t:'q',v:{q:'Your fault model has 97% accuracy, and 97% of units are healthy. What should the report add?',o:['Nothing, 97% is excellent','Recall, precision and the confusion matrix','A pie chart of accuracy'],a:1,why:'A model that always says “healthy” also scores 97%.'}}]},
  {id:'l6d',lv:'e',title:'Decisions under cost and uncertainty',c:'t6-cost',blocks:[
   {t:'html',v:`<p>The threshold is a <b>business decision</b>, not a default. If a missed fault costs C<sub>FN</sub> (outage, replacement) and a false alarm costs C<sub>FP</sub> (an inspection), choose the threshold that minimises expected cost = C<sub>FN</sub>·FN + C<sub>FP</sub>·FP. For a well-calibrated probability p, flag when p &gt; C<sub>FP</sub> ÷ (C<sub>FP</sub> + C<sub>FN</sub>).</p>
   <p><b>Calibration</b>: does “30% risk” really fail 30% of the time? Check with a reliability curve (<code>CalibrationDisplay</code>); fix with <code>CalibratedClassifierCV</code>. Trees and boosted models are often poorly calibrated.</p>
   <p><b>Uncertainty of metrics</b>: a recall measured on 25 faults has a wide interval. Bootstrap the test set to report recall 0.84 (95% CI 0.68 to 0.96), not just 0.84. For forecasts, give <b>prediction intervals</b> (for example quantile regression), not only a point.</p>`},
   {t:'w',v:'cost'},
   {t:'code',run:true,v:`import pandas as pd, numpy as np
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import recall_score
tr = pd.read_csv("transformers.csv"); X, y = tr.drop(columns="fault"), tr.fault
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.4, stratify=y, random_state=0)
m = make_pipeline(StandardScaler(), LogisticRegression(max_iter=500)).fit(X_tr, y_tr)
p = m.predict_proba(X_te)[:, 1]
C_FP, C_FN = 2_000, 150_000          # RM per inspection, RM per in-service failure (sample figures)
thr = C_FP / (C_FP + C_FN)
pred = (p > thr).astype(int)
yt = y_te.values
rng = np.random.default_rng(0)
boot = []
for _ in range(2000):
    i = rng.integers(0, len(yt), len(yt))
    if yt[i].sum() > 0:
        boot.append(recall_score(yt[i], pred[i]))
print(f"threshold {thr:.3f}: flagged {pred.sum()} of {len(pred)}, recall {recall_score(yt, pred):.2f} "
      f"(95% CI {np.percentile(boot, 2.5):.2f} to {np.percentile(boot, 97.5):.2f}), faults in test set: {yt.sum()}")`},
   {t:'q',v:{q:'An inspection costs RM 1,000 and a missed fault RM 99,000. For a calibrated model, above what probability should you flag?',n:.01,tol:.0005,why:'1,000 ÷ (1,000 + 99,000) = 0.01.'}},
   {t:'q',v:{q:'Recall is 0.84 measured on only 25 faulty units. What should the report add?',o:['Nothing','A confidence interval, e.g. by bootstrap','More decimal places'],a:1,why:'Small positive counts make metrics uncertain; say how uncertain.'}}]}
 ],
 quiz:[
  {lv:'b',q:'Recall equals…',o:['TP ÷ (TP + FP)','TP ÷ (TP + FN)','(TP + TN) ÷ total'],a:1,c:'t6-cls',l:'l6a'},
  {lv:'b',q:'An AUC of 0.5 means the classifier is…',o:['Perfect','No better than random','Always wrong'],a:1,c:'t6-cls',l:'l6a'},
  {lv:'b',q:'Lowering the threshold of a fault detector usually…',o:['Raises recall and lowers precision','Raises precision and lowers recall','Changes nothing'],a:0,c:'t6-cls',l:'l6a'},
  {lv:'b',q:'Errors: 3, −4 (kW). RMSE?',n:3.536,tol:.01,c:'t6-reg',l:'l6b'},
  {lv:'b',q:'R² = 0 means the model…',o:['Is perfect','Does no better than predicting the mean','Has zero error'],a:1,c:'t6-reg',l:'l6b'},
  {lv:'b',q:'Which metric is in the same units as the target and treats all errors equally?',o:['MSE','MAE','R²'],a:1,c:'t6-reg',l:'l6b'},
  {lv:'i',q:'The best title for a chart in a report…',o:['“Figure 3”','States the finding, e.g. “Load rises 45 kWh per °C”','“Data plot”'],a:1,c:'t6-comm',l:'l6c'},
  {lv:'i',q:'A report should compare a forecast model against…',o:['Nothing','A simple baseline such as seasonal naïve','A random number generator only'],a:1,c:'t6-comm',l:'l6c'},
  {lv:'i',q:'With very rare faults (1%), which curve is more informative?',o:['Precision-recall curve','Pie chart','Histogram of scores only'],a:0,c:'t6-cls',l:'l6a'},
  {lv:'i',q:'Where should limitations of the model appear?',o:['Hidden in an appendix','Stated clearly next to the results','Nowhere'],a:1,c:'t6-comm',l:'l6c'},
  {lv:'i',q:'Why is MAPE poor for PV forecasts including dawn hours?',o:['Near-zero actuals make percentage errors explode','It ignores errors','It needs labels'],a:0,c:'t6-reg',l:'l6b'},
  {lv:'e',q:'C_FP = RM 500, C_FN = RM 4,500. Cost-optimal probability threshold?',n:.1,tol:.001,c:'t6-cost',l:'l6d'},
  {lv:'e',q:'A model says 30% risk for many units, and 30% of them fail. The model is…',o:['Well calibrated','Overfitted','Biased'],a:0,c:'t6-cost',l:'l6d'},
  {lv:'e',q:'Which tool checks calibration?',o:['Reliability (calibration) curve','Confusion matrix only','Elbow plot'],a:0,c:'t6-cost',l:'l6d'},
  {lv:'e',q:'Bootstrapping the test set gives…',o:['A confidence interval for a metric','A better model','More training data'],a:0,c:'t6-cost',l:'l6d'},
  {lv:'e',q:'For a day-ahead load forecast, an expert report gives…',o:['Only a point forecast','A point forecast with a prediction interval','Only the training error'],a:1,c:'t6-cost',l:'l6d'}
 ],
 act:{title:'Hands-on: evaluate and present a fault detector',v:`<p>Train logistic regression on <code>transformers.csv</code>. Print the confusion matrix at thresholds 0.5, 0.2 and the cost-optimal one, plot ROC and precision-recall curves, bootstrap a CI for recall, and write a 150-word recommendation to an asset manager in plain language. Present it as one slide with a finding as the title.</p>`,
  code:`import pandas as pd, matplotlib.pyplot as plt
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import confusion_matrix, RocCurveDisplay, PrecisionRecallDisplay
tr = pd.read_csv("transformers.csv"); X, y = tr.drop(columns="fault"), tr.fault
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.4, stratify=y, random_state=0)
s = LogisticRegression(max_iter=2000).fit(X_tr, y_tr).predict_proba(X_te)[:, 1]
for t in [0.5, 0.2]:
    print(t, confusion_matrix(y_te, s >= t).tolist())
fig, ax = plt.subplots(1, 2, figsize=(9, 3.5))
RocCurveDisplay.from_predictions(y_te, s, ax=ax[0]); PrecisionRecallDisplay.from_predictions(y_te, s, ax=ax[1]); plt.show()`}},

{id:'t7',n:7,title:'Business intelligence and big data',co:'CO1',pre:[],
 goal:'Explain BI and big data, design an architecture for grid-scale data, and reason about distributed computation.',
 nb:['Big-Data-Analytics-and-Cloud-Computing.pdf (Topic 5 folder)'],
 lessons:[
  {id:'l7a',lv:'b',title:'Business intelligence and the Vs of big data',c:'t7-bi',blocks:[
   {t:'html',v:`<p><b>Business intelligence (BI)</b> turns data into dashboards and reports for decisions. Energy KPIs on a BI dashboard include SAIDI and SAIFI (outage duration and frequency per customer), building energy intensity (kWh per m² per year), capacity factor of a PV farm and peak demand.</p>
   <p><b>Big data</b> is data too large or fast for one computer and traditional tools. The Vs: <b>Volume</b> (millions of smart meters × 96 readings a day), <b>Velocity</b> (PMUs streaming 50 samples a second), <b>Variety</b> (tables, images, text, JSON), <b>Veracity</b> (noisy, missing, untrustworthy), <b>Value</b> (worth extracting).</p>`},
   {t:'classify',title:'Which V is the main challenge?',cats:['Volume','Velocity','Variety','Veracity'],items:[['8 million smart meters each sending 96 readings a day',0],['Phasor measurement units streaming 50 frames per second for grid stability',1],['Combining SCADA tables, drone images and technician notes',2],['Some meters report duplicated timestamps and stuck values',3]]},
   {t:'classify',title:'Which type of analytics?',cats:['Descriptive','Diagnostic','Predictive','Prescriptive'],items:[['Monthly dashboard of energy use by building',0],['Explaining why Block C used 20% more in March',1],['Forecasting next week’s campus peak demand',2],['Recommending when to pre-cool buildings to cut peak charges',3]]},
   {t:'q',v:{q:'A dashboard showing last month’s SAIDI by region is…',o:['Descriptive analytics','Prescriptive analytics','Unsupervised learning'],a:0,why:'It reports what happened.'}}]},
  {id:'l7b',lv:'i',title:'Architecture, frameworks and tools',c:'t7-arch',blocks:[
   {t:'html',v:`<table class="stack"><thead><tr><th>Layer</th><th>Purpose</th><th>Example tools</th></tr></thead><tbody>
   <tr><td>Sources</td><td>Generate data</td><td>Smart meters, SCADA, PMUs, IoT sensors, weather APIs</td></tr>
   <tr><td>Ingestion</td><td>Collect and queue streams</td><td>Apache Kafka, MQTT, Apache NiFi</td></tr>
   <tr><td>Storage</td><td>Store raw and processed data cheaply</td><td>HDFS, data lakes on object storage, NoSQL (Cassandra, MongoDB), time-series DBs (InfluxDB, TimescaleDB)</td></tr>
   <tr><td>Processing</td><td>Transform and analyse at scale</td><td>Hadoop MapReduce (batch), Apache Spark (batch and streaming), Flink</td></tr>
   <tr><td>Analytics and ML</td><td>Model</td><td>Spark MLlib, Python, scikit-learn, TensorFlow</td></tr>
   <tr><td>Serving and BI</td><td>Show and act</td><td>Power BI, Tableau, Grafana, alarms</td></tr></tbody></table>
   <p><b>Batch</b> processing handles large stored data periodically (monthly billing). <b>Stream</b> processing handles data as it arrives (islanding detection). The <b>Lambda architecture</b> runs both side by side; <b>Kappa</b> treats everything as a stream. <b>Cloud computing</b> (IaaS, PaaS, SaaS) rents this capacity on demand.</p>`},
   {t:'order',title:'Build a smart-grid data pipeline, from source to decision',txt:true,items:['Smart meters and feeder sensors','Kafka ingestion queue','Data lake / HDFS storage','Spark processing and machine learning','Power BI or Grafana dashboard for control room']},
   {t:'classify',title:'Batch or stream?',cats:['Batch','Stream'],items:[['Monthly billing for 8 million customers',0],['Detecting a voltage sag within seconds',1],['Retraining the load forecast model every Sunday',0],['Live wind farm output on the control room screen',1]]},
   {t:'q',v:{q:'Which tool is a distributed log for ingesting high-rate streams?',o:['Apache Kafka','Matplotlib','Excel'],a:0,why:'Kafka buffers streams durably so consumers can process at their own pace.'}}]},
  {id:'l7c',lv:'e',title:'Distributed computation: MapReduce, Spark and sizing',c:'t7-dist',blocks:[
   {t:'html',v:`<p>When data does not fit on one machine, split it into <b>partitions</b> and process them in parallel. <b>MapReduce</b> has three steps: <b>map</b> each record to key-value pairs, <b>shuffle</b> so all values with the same key meet on one worker, and <b>reduce</b> each key’s values. Shuffles move data across the network and dominate cost, so experts design jobs to minimise them (filter early, aggregate locally first with combiners).</p>
   <p><b>Spark</b> keeps intermediate data in memory and offers a DataFrame API very similar to pandas; it builds a lazy plan and only runs on an action like <code>.show()</code>. <b>Partitioning</b> data on disk by date and feeder lets queries skip files. <b>Columnar formats</b> (Parquet) read only the columns needed. <b>Streaming windows</b> (tumbling, sliding) aggregate live data, for example 1-minute average frequency every 10 seconds.</p>`},
   {t:'w',v:'mapreduce'},
   {t:'code',v:`# PySpark (runs on a cluster or Databricks, not in this page)
from pyspark.sql import SparkSession, functions as F
spark = SparkSession.builder.appName("feeder-peaks").getOrCreate()
df = spark.read.parquet("s3://grid-lake/readings/")            # partitioned by date/feeder
daily = (df.filter(F.col("date") >= "2025-01-01")
           .groupBy("feeder", "date")
           .agg(F.max("mw").alias("peak_mw"), (F.sum("mw") * 0.5).alias("mwh")))
daily.write.mode("overwrite").partitionBy("date").parquet("s3://grid-lake/daily/")`},
   {t:'q',v:{q:'Which MapReduce step usually costs the most in a large job?',o:['Map','Shuffle','Reading the code'],a:1,why:'The shuffle moves data between machines over the network.'}},
   {t:'q',v:{q:'8 million meters × 96 readings/day × 365 days ≈ how many rows per year?',o:['About 28 million','About 280 billion','About 280 thousand'],a:1,why:'8e6 × 96 × 365 ≈ 2.8 × 10¹¹.'}},
   {t:'py',id:'p7c',title:'MapReduce by hand',task:`<p>Implement MapReduce in plain Python over the SCADA readings. <code>mapper(row)</code> must return a list of <code>(key, value)</code> pairs where the key is <code>(feeder, date)</code> (date as <code>"YYYY-MM-DD"</code>) and the value is the MW. <code>reducer(key, values)</code> returns the daily energy in MWh (readings are every 30 minutes). The provided driver does the shuffle and builds <code>result</code>.</p>`,
    starter:`import sqlite3
rows = sqlite3.connect("scada.db").execute("SELECT ts, feeder, mw FROM readings").fetchall()

def mapper(row):
    ts, feeder, mw = row
    return []          # your code

def reducer(key, values):
    return 0           # your code

# driver: map, shuffle, reduce
groups = {}
for r in rows:
    for k, v in mapper(r):
        groups.setdefault(k, []).append(v)
result = {k: reducer(k, vs) for k, vs in groups.items()}
print(sorted(result.items())[:3])`,
    check:`import pandas as pd, sqlite3
_d = pd.read_sql("SELECT ts, feeder, mw FROM readings", sqlite3.connect("scada.db"))
_d["date"] = _d.ts.str[:10]
_e = (_d.groupby(["feeder", "date"]).mw.sum() * 0.5)
_g = {}
for _r in rows:
    for _k, _v in mapper(_r):
        _g.setdefault(_k, []).append(_v)
result = {_k: reducer(_k, _vs) for _k, _vs in _g.items()}
assert len(result) == len(_e), f"expected {len(_e)} keys (feeder, date), got {len(result)}"
for (f, d), v in _e.items():
    assert abs(result[(f, d)] - v) < 1e-6, f"{f} {d}: expected {v:.3f} MWh"`,
    hint:'mapper: return [((feeder, ts[:10]), mw)]. reducer: return sum(values) * 0.5.',
    solution:`def mapper(row):
    ts, feeder, mw = row
    return [((feeder, ts[:10]), mw)]

def reducer(key, values):
    return sum(values) * 0.5`}]}
 ],
 quiz:[
  {lv:'b',q:'PMU data at 50 frames per second mainly challenges…',o:['Velocity','Variety','Value'],a:0,c:'t7-bi',l:'l7a'},
  {lv:'b',q:'“What should we do?” analytics is…',o:['Descriptive','Predictive','Prescriptive'],a:2,c:'t7-bi',l:'l7a'},
  {lv:'b',q:'A KPI for outage frequency per customer is…',o:['SAIFI','MAPE','AUC'],a:0,c:'t7-bi',l:'l7a'},
  {lv:'b',q:'Duplicated timestamps and stuck sensor values relate to…',o:['Veracity','Volume','Velocity'],a:0,c:'t7-bi',l:'l7a'},
  {lv:'b',q:'Combining drone images, SCADA tables and text notes is mainly a challenge of…',o:['Variety','Velocity','Value'],a:0,c:'t7-bi',l:'l7a'},
  {lv:'i',q:'Which framework processes both batch and streaming data in memory?',o:['Apache Spark','HDFS','Power BI'],a:0,c:'t7-arch',l:'l7b'},
  {lv:'i',q:'HDFS is mainly for…',o:['Distributed storage','Visualisation','Model training only'],a:0,c:'t7-arch',l:'l7b'},
  {lv:'i',q:'Monthly billing runs are typically…',o:['Batch processing','Stream processing','Real-time control'],a:0,c:'t7-arch',l:'l7b'},
  {lv:'i',q:'The Lambda architecture…',o:['Runs batch and stream layers side by side','Uses only batch','Is a Python function'],a:0,c:'t7-arch',l:'l7b'},
  {lv:'i',q:'Grafana is mainly used for…',o:['Dashboards and alerting','Storage','Ingestion'],a:0,c:'t7-arch',l:'l7b'},
  {lv:'e',q:'In MapReduce, summing kWh per feeder happens in which step?',o:['Map','Reduce','Ingestion'],a:1,c:'t7-dist',l:'l7c'},
  {lv:'e',q:'Why store meter data in Parquet partitioned by date?',o:['Queries read only needed columns and skip irrelevant dates','It compresses images','It is required by Excel'],a:0,c:'t7-dist',l:'l7c'},
  {lv:'e',q:'Spark transformations run when…',o:['They are written','An action such as show() or write() is called','The cluster starts'],a:1,c:'t7-dist',l:'l7c'},
  {lv:'e',q:'200 meters × 1 reading per minute for a year ≈ how many million rows?',n:105.12,tol:.5,c:'t7-dist',l:'l7c'},
  {lv:'e',q:'A “1-minute average every 10 seconds” on a stream is a…',o:['Sliding window','Tumbling window','Batch job'],a:0,c:'t7-dist',l:'l7c'}
 ],
 act:{title:'Mini case: design a campus energy platform',v:`<p>Sketch a big data architecture for 200 campus meters (1-minute data), 3 PV inverters and a weather station. Name a tool for each layer, say which jobs are batch and which stream, list five KPIs for the facilities dashboard and one prescriptive action the system could recommend. Estimate a year’s data volume in rows and GB (assume 40 bytes per row) and say whether this is really “big data”.</p>`,
  code:`meters, per_day = 200, 24 * 60
rows = meters * per_day * 365
print(f"{rows/1e6:.1f} million rows, about {rows*40/1e9:.1f} GB per year")`}}
);
