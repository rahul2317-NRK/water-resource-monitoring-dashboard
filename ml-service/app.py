from flask import Flask, request, jsonify
import os
import pandas as pd
import numpy as np
import joblib
from datetime import datetime

print("Starting Flask ML service...")

app = Flask(__name__)

# ---------- LOAD MODEL & DATA ----------
# NOTE: for now we simulate prediction so everything runs
# Later you can plug your trained model here

def simulate_prediction(start_date, months=240):
    dates = pd.date_range(start=start_date, periods=months, freq="M")
    tmc_values = np.linspace(8.5, 4.2, months)  # dummy decreasing forecast

    data = []
    for d, tmc in zip(dates, tmc_values):
        data.append({
            "date": d.strftime("%Y-%m"),
            "tmc": round(float(tmc), 2),
            "total_billion_liters": round(tmc * 28.3, 2),
            "subwatersheds": {
                "Upper Catchment": round(tmc * 10, 2),
                "Middle Catchment": round(tmc * 9, 2),
                "Lower Catchment": round(tmc * 8, 2)
            }
        })

    return data

# ---------- API ----------
@app.route("/predict", methods=["POST"])
def predict():
    payload = request.json
    start_date = datetime.strptime(payload["start_date"], "%Y-%m-%d")

    forecast_data = simulate_prediction(start_date)

    latest = forecast_data[-1]
    tmc = latest["tmc"]

    if tmc < 5:
        level = "Critical"
    elif tmc < 7:
        level = "Warning"
    else:
        level = "Safe"

    return jsonify({
        "reservoir": "Meghadrigedda",
        "forecast_months": len(forecast_data),
        "data": forecast_data,
        "alert": {
            "level": level
        }
    })

# ---------- START ----------
<<<<<<< HEAD

=======
import os
>>>>>>> 8663a87 (updated)

if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=int(os.environ.get("PORT", 5001)),
        debug=False
    )

