from flask import Flask, jsonify, request
from flask_cors import CORS
import pandas as pd
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

df = pd.read_csv(
    os.path.join(BASE_DIR, "cleaned_water_quality_dataset.csv")
)
app = Flask(__name__)

CORS(app)

# LOAD CSV FILE
try:

    df = pd.read_csv(
        "cleaned_water_quality_dataset.csv"
    )

    # REMOVE EXTRA SPACES
    df.columns = (
        df.columns
        .str.strip()
    )

    print(
        "CSV Loaded Successfully"
    )

    print(
        "\nCSV COLUMNS:\n"
    )

    print(df.columns)

except Exception as e:

    print(
        "CSV ERROR:",
        e
    )

    df = pd.DataFrame()


# HOME ROUTE
@app.route('/')
def home():

    return jsonify({

        "message":
        "Water Quality Backend Running Successfully"

    })


# WATER DATA ROUTE
@app.route('/water-data')
def water_data():

    village = request.args.get(
        "village"
    )

    river = request.args.get(
        "river"
    )

    # CHECK INPUT
    if not village or not river:

        return jsonify({

            "message":
            "Please provide village and river"

        }), 400


    # FILTER DATA
    result = df[

        (
            df["Village"]
            .astype(str)
            .str.strip()
            .str.lower()

            ==

            village
            .strip()
            .lower()
        )

        &

        (
            df["River"]
            .astype(str)
            .str.strip()
            .str.lower()

            ==

            river
            .strip()
            .lower()
        )

    ]


    # NO DATA FOUND
    if result.empty:

        return jsonify({

            "message":
            "No data found"

        }), 404


    # TAKE FIRST MATCHING ROW FROM CSV

    row = result.iloc[0]


    # DEBUG PRINT
    print("\nSELECTED ROW:\n")

    print(row)

    print("\n")


    # RETURN JSON
    return jsonify({

        "Village":
            str(
                row.get(
                    "Village",
                    ""
                )
            ),

        "River":
            str(
                row.get(
                    "River",
                    ""
                )
            ),

        "pH":
            float(
                row.get(
                    "pH",
                    0
                )
            ),

        "Turbidity":
            float(
                row.get(
                    "Turbidity",
                    0
                )
            ),

        "Dissolved_Oxygen":
            float(
                row.get(
                    "Dissolved_Oxygen",
                    0
                )
            ),

        "BOD":
            float(
                row.get(
                    "BOD",
                    0
                )
            ),

        "COD":
            float(
                row.get(
                    "COD",
                    0
                )
            ),

        "Nitrate":
            float(
                row.get(
                    "Nitrate",
                    0
                )
            ),

        "Phosphate":
            float(
                row.get(
                    "Phosphate",
                    0
                )
            ),

        "Heavy_Metals":
            float(
                row.get(
                    "Heavy_Metals",
                    0
                )
            ),

        "Temperature":
            float(
                row.get(
                    "Temperature",
                    0
                )
            ),

        "Water_Status":
            str(
                row.get(
                    "Status",
                    ""
                )
            ),

        "Diseases":
            str(
                row.get(
                    "Diseases",
                    ""
                )
            ),

        "Crop_Recommendation":
            str(
                row.get(
                    "Crop_Recommendation",
                    ""
                )
            )

    })


# RUN SERVER
if __name__ == "__main__":

    app.run(

        debug=True,
        port=5000

    )