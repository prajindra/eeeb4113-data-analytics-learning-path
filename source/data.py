# Builds the synthetic course datasets inside the browser's Python (Pyodide).
# Every file is generated from a fixed seed, so all students see the same numbers.
import numpy as np, pandas as pd, sqlite3, os

def _build():
    rng = np.random.default_rng(42)

    # 1) meter_15min.csv : one household, 7 days of 15-minute kW, with gaps and faulty spikes
    idx = pd.date_range("2025-03-03", periods=96 * 7, freq="15min")
    h = idx.hour.values + idx.minute.values / 60
    wk = (idx.day_of_week.values >= 5).astype(float)
    kw = (0.35 + 0.4 * np.exp(-((h - 7.5) ** 2) / 2) + 1.6 * np.exp(-((h - 20.5) ** 2) / 4)
          + 0.5 * wk * np.exp(-((h - 13) ** 2) / 6) + rng.normal(0, .08, len(idx)))
    kw = np.clip(kw, 0.1, None).round(3)
    kw[rng.choice(len(kw), 30, replace=False)] = np.nan
    kw[[100, 350, 600]] = [22.0, 18.0, 25.0]
    pd.DataFrame({"timestamp": idx, "kW": kw}).to_csv("meter_15min.csv", index=False)

    # 2) building_daily.csv : an office building, one year of daily data
    d = pd.date_range("2024-01-01", periods=366, freq="D")
    temp = 28 + 2 * np.sin(2 * np.pi * (d.day_of_year.values - 60) / 365) + rng.normal(0, 1.1, len(d))
    work = (d.day_of_week.values < 5).astype(int)
    occ = np.where(work == 1, rng.integers(600, 900, len(d)), rng.integers(50, 150, len(d)))
    hum = np.clip(70 + rng.normal(0, 7, len(d)), 40, 98)
    dew = temp - (100 - hum) / 5 + rng.normal(0, .3, len(d))
    load = 300 + 45 * (temp - 24) + 0.7 * occ + rng.normal(0, 40, len(d))
    retro = np.asarray(d >= "2024-07-01")                       # chiller retrofit mid-year saves ~6%
    load = np.where(retro, load * 0.94, load)
    bd = pd.DataFrame({"date": d, "temp_C": temp.round(2), "occupancy": occ, "humidity": hum.round(1),
                       "dew_point_C": dew.round(2), "weekday": d.day_name(), "is_workday": work,
                       "after_retrofit": retro.astype(int), "load_kWh": load.round(1)})
    bd.loc[rng.choice(len(bd), 7, replace=False), "temp_C"] = np.nan
    bd.to_csv("building_daily.csv", index=False)

    # 3) building_hourly.csv + weather_hourly.csv : for merging, resampling and carpet plots
    hi = pd.date_range("2024-03-01", periods=24 * 28, freq="h")
    hh = hi.hour.values
    tw = 27 + 4 * np.sin(2 * np.pi * (hh - 9) / 24) + rng.normal(0, .6, len(hi))
    workh = ((hi.day_of_week.values < 5) & (hh >= 8) & (hh < 18)).astype(float)
    bl = 120 + 260 * workh + 9 * (tw - 26).clip(0) + rng.normal(0, 12, len(hi))
    pd.DataFrame({"timestamp": hi, "meter_id": "BLK-C", "kWh": bl.round(1)}).to_csv("building_hourly.csv", index=False)
    wmask = rng.random(len(hi)) > 0.03
    pd.DataFrame({"timestamp": hi[wmask], "temp_C": tw[wmask].round(2)}).to_csv("weather_hourly.csv", index=False)

    # 4) pv_hourly.csv : 60 days of a 700 kWp rooftop array
    pi = pd.date_range("2025-01-01", periods=24 * 60, freq="h")
    ph = pi.hour.values
    clear = np.clip(np.sin(np.pi * (ph - 7) / 12), 0, None)
    cloud = np.repeat(rng.uniform(0.35, 1.0, 60), 24) * np.clip(1 - 0.25 * rng.random(len(pi)), 0, 1)
    irr = (1000 * clear * cloud).round(1)
    tamb = (26 + 6 * clear + rng.normal(0, .7, len(pi))).round(1)
    pv = 700 * irr / 1000 * (1 - 0.004 * (tamb + 0.03 * irr - 25)) + rng.normal(0, 6, len(pi))
    pv = np.where(irr <= 0, 0, np.clip(pv, 0, 700)).round(1)
    pd.DataFrame({"timestamp": pi, "irradiance_Wm2": irr, "ambient_C": tamb, "pv_kW": pv}).to_csv("pv_hourly.csv", index=False)

    # 5) transformers.csv : dissolved gas analysis and fault label
    n = 800
    age = rng.uniform(1, 40, n).round(1)
    h2 = (rng.gamma(2, 35, n) + 3 * age).round(1)
    c2h2 = np.clip(rng.exponential(1.2, n) + (age > 30) * rng.exponential(2, n), 0, None).round(2)
    oil = (rng.normal(68, 8, n) + 0.3 * age).round(1)
    loadp = rng.uniform(30, 110, n).round(0)
    z = -7.4 + 0.07 * age + 0.011 * h2 + 0.45 * c2h2 + 0.045 * (oil - 70) + 0.02 * (loadp - 70)
    fault = (rng.random(n) < 1 / (1 + np.exp(-z))).astype(int)
    pd.DataFrame({"age_yr": age, "H2_ppm": h2, "C2H2_ppm": c2h2, "oil_temp_C": oil, "load_pct": loadp,
                  "fault": fault}).to_csv("transformers.csv", index=False)

    # 6) profiles.csv : 90 customers' average daily load shape (kW per hour)
    rows = []
    hrs = np.arange(24)
    shapes = [lambda x: .4 + .3 * np.exp(-((x - 7) ** 2) / 2) + 1.2 * np.exp(-((x - 20.5) ** 2) / 5),
              lambda x: .2 + 1.3 / (1 + np.exp(-(x - 8) * 2)) / (1 + np.exp((x - 18) * 2)),
              lambda x: .9 + .1 * np.sin(x / 24 * 2 * np.pi)]
    for k in range(3):
        for i in range(30):
            v = shapes[k](hrs + rng.uniform(-.6, .6)) * rng.uniform(.8, 1.2) + rng.normal(0, .06, 24)
            rows.append([f"C{k*30+i:03d}"] + list(np.clip(v, 0, None).round(3)))
    pd.DataFrame(rows, columns=["customer_id"] + [f"h{x:02d}" for x in hrs]).to_csv("profiles.csv", index=False)

    # 7) campus_hourly.csv : 8 weeks of campus demand for forecasting
    ci = pd.date_range("2025-02-03", periods=24 * 56, freq="h")
    ch, cd = ci.hour.values, ci.day_of_week.values
    base = 520 + 260 * np.exp(-((ch - 15) ** 2) / 18) + 90 * np.exp(-((ch - 20) ** 2) / 3)
    base = base - (cd > 4) * 140 * np.exp(-((ch - 14) ** 2) / 30) + np.linspace(0, 40, len(ci))
    pd.DataFrame({"timestamp": ci, "kW": (base + rng.normal(0, 22, len(ci))).round(1)}).to_csv("campus_hourly.csv", index=False)

    # 8) scada.db : SQLite table of feeder readings (MW) every 30 minutes for 3 days
    if os.path.exists("scada.db"):
        os.remove("scada.db")
    con = sqlite3.connect("scada.db")
    si = pd.date_range("2025-05-05", periods=48 * 3, freq="30min")
    recs = []
    for f, peak in [("F1", 6.0), ("F2", 9.5), ("F3", 4.2)]:
        sh = si.hour.values + si.minute.values / 60
        mw = peak * (0.55 + 0.45 * np.exp(-((sh - 15) ** 2) / 20)) + rng.normal(0, .15, len(si))
        recs += list(zip(si.strftime("%Y-%m-%d %H:%M"), [f] * len(si), mw.round(3)))
    pd.DataFrame(recs, columns=["ts", "feeder", "mw"]).to_sql("readings", con, index=False)
    pd.DataFrame({"feeder": ["F1", "F2", "F3"], "substation": ["Bangi", "Bangi", "Kajang"],
                  "rating_mw": [8, 12, 6]}).to_sql("feeders", con, index=False)
    con.close()

_build()
del _build
print("Course datasets ready: meter_15min.csv, building_daily.csv, building_hourly.csv, weather_hourly.csv, "
      "pv_hourly.csv, transformers.csv, profiles.csv, campus_hourly.csv, scada.db")
