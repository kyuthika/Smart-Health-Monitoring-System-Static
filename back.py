from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import os

app = Flask(__name__)
CORS(app)

# =====================================
# LOAD STATIC DATASET
# =====================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

CSV_PATH = os.path.join(
    BASE_DIR,
    "cleaned_water_quality_dataset.csv"
)

df = pd.read_csv(CSV_PATH)

df.columns = df.columns.str.strip()

df["Village"] = df["Village"].astype(str).str.strip()
df["River"] = df["River"].astype(str).str.strip()

print("CSV Loaded Successfully")
print("Total Records:", len(df))


# =====================================
# HOME ROUTE
# =====================================

@app.route("/")
def home():

    return jsonify({
        "message": "Water Quality Backend Running Successfully"
    })


# =====================================
# AVAILABLE LOCATIONS API
# =====================================

@app.route("/locations")
def locations():

    records = (
        df[["Village", "River"]]
        .dropna()
        .drop_duplicates()
    )

    locations_data = {}

    for _, row in records.iterrows():

        village = row["Village"]
        river = row["River"]

        if village not in locations_data:

            locations_data[village] = []

        if river not in locations_data[village]:

            locations_data[village].append(river)

    return jsonify({
        village: sorted(rivers)
        for village, rivers in sorted(
            locations_data.items()
        )
    })


# =====================================
# WATER QUALITY DATA API
# =====================================

@app.route("/water-data")
def water_data():

    village = request.args.get("village")
    river = request.args.get("river")

    if not village or not river:

        return jsonify({
            "message": "Please provide village and river"
        }), 400

    # FILTER DATASET

    result = df[

        (
            df["Village"].str.lower()
            ==
            village.strip().lower()
        )

        &

        (
            df["River"].str.lower()
            ==
            river.strip().lower()
        )

    ]

    # CHECK AVAILABLE DATA

    if result.empty:

        return jsonify({
            "message": "No data found for selected location"
        }), 404

    # SELECT MATCHING RECORD

    row = result.iloc[0]

    # RETURN WATER QUALITY DATA

    return jsonify({

        "Village":
            str(row["Village"]),

        "River":
            str(row["River"]),

        "pH":
            float(row["pH"]),

        "Turbidity":
            float(row["Turbidity"]),

        "Dissolved_Oxygen":
            float(row["Dissolved_Oxygen"]),

        "BOD":
            float(row["BOD"]),

        "COD":
            float(row["COD"]),

        "Nitrate":
            float(row["Nitrate"]),

        "Phosphate":
            float(row["Phosphate"]),

        "Heavy_Metals":
            float(row["Heavy_Metals"]),

        "Temperature":
            float(row["Temperature"]),

        "Water_Status":
            str(row["Status"]),

        "Diseases":
            str(row["Diseases"]),

        "Crop_Recommendation":
            str(row["Crop_Recommendation"])

    })


# =====================================
# RUN SERVER
# =====================================

if __name__ == "__main__":

    app.run(
        debug=True,
        port=5000
    )