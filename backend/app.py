from flask import Flask, jsonify, request, send_file
from flask_cors import CORS

import pandas as pd
import numpy as np
import io

app = Flask(__name__)
CORS(app)

# -----------------------------------------
# Global Dataset Storage
# -----------------------------------------

current_df = None
clean_df = None


@app.route("/")
def home():
    return jsonify({
        "status": "success",
        "message": "InsightIQ Backend Running 🚀"
    })


# -----------------------------------------
# Upload Dataset
# -----------------------------------------

@app.route("/upload", methods=["POST"])
def upload_file():

    global current_df
    global clean_df

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    try:

        file = request.files["file"]

        df = pd.read_csv(file)

        current_df = df.copy()
        clean_df = df.copy()

        preview = (
            df.replace({np.nan: ""})
            .head(10)
            .to_dict(orient="records")
        )

        summary = {
            "rows": int(df.shape[0]),
            "columns": int(df.shape[1]),
            "missing": int(df.isnull().sum().sum()),
            "duplicates": int(df.duplicated().sum()),
            "column_names": list(df.columns),
        }

        numeric_columns = (
            df.select_dtypes(include=np.number)
            .columns
            .tolist()
        )

        return jsonify({
            "preview": preview,
            "summary": summary,
            "numeric_columns": numeric_columns
        })

    except Exception as e:

        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500


# -----------------------------------------
# Statistics
# -----------------------------------------

@app.route("/statistics")
def statistics():

    global clean_df

    if clean_df is None:
        return jsonify({"error": "Upload dataset first"}), 400

    numeric = clean_df.select_dtypes(include=np.number)

    result = {}

    for col in numeric.columns:

        result[col] = {
            "mean": round(float(numeric[col].mean()), 2),
            "median": round(float(numeric[col].median()), 2),
            "std": round(float(numeric[col].std()), 2),
            "min": round(float(numeric[col].min()), 2),
            "max": round(float(numeric[col].max()), 2),
        }

    return jsonify(result)


# -----------------------------------------
# Remove Missing
# -----------------------------------------

@app.route("/remove-missing", methods=["POST"])
def remove_missing():

    global clean_df

    if clean_df is None:
        return jsonify({"error": "Upload dataset first"}), 400

    clean_df = clean_df.dropna()

    return jsonify({
        "status": "success",
        "rows": int(clean_df.shape[0]),
        "missing": int(clean_df.isnull().sum().sum())
    })


# -----------------------------------------
# Fill Missing
# -----------------------------------------

@app.route("/fill-missing", methods=["POST"])
def fill_missing():

    global clean_df

    if clean_df is None:
        return jsonify({"error": "Upload dataset first"}), 400

    for col in clean_df.columns:

        if clean_df[col].dtype == object:
            clean_df[col] = clean_df[col].fillna("Unknown")
        else:
            clean_df[col] = clean_df[col].fillna(clean_df[col].mean())

    return jsonify({
        "status": "success",
        "missing": int(clean_df.isnull().sum().sum())
    })


# -----------------------------------------
# Remove Duplicates
# -----------------------------------------

@app.route("/remove-duplicates", methods=["POST"])
def remove_duplicates():

    global clean_df

    if clean_df is None:
        return jsonify({"error": "Upload dataset first"}), 400

    clean_df = clean_df.drop_duplicates()

    return jsonify({
        "status": "success",
        "rows": int(clean_df.shape[0]),
        "duplicates": int(clean_df.duplicated().sum())
    })


# -----------------------------------------
# Correlation
# -----------------------------------------

@app.route("/correlation")
def correlation():

    global clean_df

    if clean_df is None:
        return jsonify({"error": "Upload dataset first"}), 400

    numeric = clean_df.select_dtypes(include=np.number)

    if numeric.shape[1] < 2:
        return jsonify({})

    return jsonify(numeric.corr().round(2).to_dict())


# -----------------------------------------
# Download Cleaned Dataset
# -----------------------------------------

@app.route("/download-cleaned")
def download_cleaned():

    global clean_df

    if clean_df is None:
        return jsonify({"error": "Upload dataset first"}), 400

    output = io.BytesIO()

    clean_df.to_csv(output, index=False)

    output.seek(0)

    return send_file(
        output,
        mimetype="text/csv",
        as_attachment=True,
        download_name="cleaned_dataset.csv",
    )
# -----------------------------------------
# Download Statistics
# -----------------------------------------

@app.route("/download-statistics")
def download_statistics():

    global clean_df

    if clean_df is None:
        return jsonify({"error": "Upload dataset first"}), 400

    numeric = clean_df.select_dtypes(include=np.number)

    result = {}

    for col in numeric.columns:

        result[col] = {
            "mean": round(float(numeric[col].mean()), 2),
            "median": round(float(numeric[col].median()), 2),
            "std": round(float(numeric[col].std()), 2),
            "min": round(float(numeric[col].min()), 2),
            "max": round(float(numeric[col].max()), 2),
        }

    return jsonify(result)
# -----------------------------------------
# Dataset Information
# -----------------------------------------

@app.route("/dataset-info")
def dataset_info():

    global clean_df

    if clean_df is None:
        return jsonify({"error": "Upload dataset first"}), 400

    return jsonify({
        "rows": int(clean_df.shape[0]),
        "columns": int(clean_df.shape[1]),
        "column_names": list(clean_df.columns),
        "missing": int(clean_df.isnull().sum().sum()),
        "duplicates": int(clean_df.duplicated().sum())
    })


# -----------------------------------------
# AI Summary
# -----------------------------------------

@app.route("/ai-summary")
def ai_summary():

    global clean_df

    if clean_df is None:
        return jsonify({"error": "Upload dataset first"}), 400

    numeric = clean_df.select_dtypes(include=np.number)

    summary = {
        "Rows": int(clean_df.shape[0]),
        "Columns": int(clean_df.shape[1]),
        "Missing Values": int(clean_df.isnull().sum().sum()),
        "Duplicate Rows": int(clean_df.duplicated().sum()),
        "Numeric Columns": numeric.columns.tolist(),
    }

    return jsonify(summary)

@app.route("/ask", methods=["POST"])
def ask_ai():

    global current_df

    if current_df is None:
        return jsonify({
            "answer": "📂 Please upload a dataset first."
        })

    try:

        data = request.get_json()
        question = data.get("question", "").lower().strip()

        df = current_df

        # ------------------------
        # Greetings
        # ------------------------

        if question in ["hi", "hello", "hey", "hii", "hey there"]:

            return jsonify({
                "answer":
                "👋 Hello!\n\n"
                "Welcome to InsightIQ AI Assistant.\n\n"
                "I'm ready to analyze your dataset.\n\n"
                "You can ask questions like:\n"
                "• Summary\n"
                "• Rows\n"
                "• Columns\n"
                "• Missing Values\n"
                "• Duplicate Rows\n"
                "• Mean\n"
                "• Maximum\n"
                "• Minimum"
            })

        # ------------------------
        # Thanks
        # ------------------------

        elif question in ["thanks", "thank you", "thx"]:

            return jsonify({
                "answer":
                "😊 You're welcome!\n\n"
                "Feel free to ask more questions about your dataset."
            })

        # ------------------------
        # Bye
        # ------------------------

        elif question in ["bye", "goodbye"]:

            return jsonify({
                "answer":
                "👋 Goodbye!\nHave a great day."
            })

        # ------------------------
        # Rows
        # ------------------------

        elif "row" in question:

            return jsonify({
                "answer":
                f"The dataset contains {df.shape[0]} rows."
            })

        # ------------------------
        # Columns
        # ------------------------

        elif "column" in question:

            return jsonify({
                "answer":
                f"The dataset contains {df.shape[1]} columns.\n\nColumns:\n"
                + ", ".join(df.columns)
            })

        # ------------------------
        # Missing
        # ------------------------

        elif "missing" in question:

            return jsonify({
                "answer":
                f"Missing Values : {int(df.isnull().sum().sum())}"
            })

        # ------------------------
        # Duplicates
        # ------------------------

        elif "duplicate" in question:

            return jsonify({
                "answer":
                f"Duplicate Rows : {int(df.duplicated().sum())}"
            })

        # ------------------------
        # Numeric Columns
        # ------------------------

        elif "numeric" in question:

            cols = df.select_dtypes(include=np.number).columns.tolist()

            if not cols:
                return jsonify({
                    "answer": "No numeric columns found."
                })

            return jsonify({
                "answer":
                "Numeric Columns:\n\n" + "\n".join(cols)
            })

        # ------------------------
        # Summary
        # ------------------------

        elif "summary" in question:

            return jsonify({
                "answer":
                f"""Rows : {df.shape[0]}

Columns : {df.shape[1]}

Missing : {int(df.isnull().sum().sum())}

Duplicates : {int(df.duplicated().sum())}"""
            })

        # ------------------------
        # Mean
        # ------------------------

        elif "mean" in question:

            numeric = df.select_dtypes(include=np.number)

            if numeric.empty:
                return jsonify({
                    "answer": "No numeric columns available."
                })

            for col in numeric.columns:

                if col.lower() in question:

                    return jsonify({
                        "answer":
                        f"Mean of {col} = {round(df[col].mean(),2)}"
                    })

            result = "Mean Values:\n\n"

            for col in numeric.columns:
                result += f"{col} : {round(df[col].mean(),2)}\n"

            return jsonify({
                "answer": result
            })

        # ------------------------
        # Maximum
        # ------------------------

        elif "max" in question:

            numeric = df.select_dtypes(include=np.number)

            if numeric.empty:
                return jsonify({
                    "answer": "No numeric columns available."
                })

            result = "Maximum Values:\n\n"

            for col in numeric.columns:
                result += f"{col} : {numeric[col].max()}\n"

            return jsonify({
                "answer": result
            })

        # ------------------------
        # Minimum
        # ------------------------

        elif "min" in question:

            numeric = df.select_dtypes(include=np.number)

            if numeric.empty:
                return jsonify({
                    "answer": "No numeric columns available."
                })

            result = "Minimum Values:\n\n"

            for col in numeric.columns:
                result += f"{col} : {numeric[col].min()}\n"

            return jsonify({
                "answer": result
            })
                # ------------------------
        # Median
        # ------------------------

        elif "median" in question:

            numeric = df.select_dtypes(include=np.number)

            if numeric.empty:
                return jsonify({
                    "answer": "No numeric columns available."
                })

            result = "Median Values:\n\n"

            for col in numeric.columns:
                result += f"{col} : {round(df[col].median(),2)}\n"

            return jsonify({
                "answer": result
            })

        # ------------------------
        # Standard Deviation
        # ------------------------

        elif "standard deviation" in question or "std" in question:

            numeric = df.select_dtypes(include=np.number)

            if numeric.empty:
                return jsonify({
                    "answer": "No numeric columns available."
                })

            result = "Standard Deviation:\n\n"

            for col in numeric.columns:
                result += f"{col} : {round(df[col].std(),2)}\n"

            return jsonify({
                "answer": result
            })

        # ------------------------
        # Data Types
        # ------------------------

        elif "datatype" in question or "data type" in question:

            result = "Column Data Types:\n\n"

            for col in df.columns:
                result += f"{col} : {df[col].dtype}\n"

            return jsonify({
                "answer": result
            })

        # ------------------------
        # Unique Values
        # ------------------------

        elif "unique" in question:

            result = "Unique Values:\n\n"

            for col in df.columns:
                result += f"{col} : {df[col].nunique()}\n"

            return jsonify({
                "answer": result
            })

        # ------------------------
        # Shape
        # ------------------------

        elif "shape" in question:

            return jsonify({
                "answer":
                f"Dataset Shape : ({df.shape[0]}, {df.shape[1]})"
            })

        # ------------------------
        # Default
        # ------------------------

        else:

            return jsonify({
                "answer":
                "🤖 I can answer:\n\n"
                "• Summary\n"
                "• Rows\n"
                "• Columns\n"
                "• Missing Values\n"
                "• Duplicate Rows\n"
                "• Numeric Columns\n"
                "• Mean\n"
                "• Maximum\n"
                "• Minimum"
            })

    except Exception as e:

        return jsonify({
            "answer": str(e)
        })


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False,
        use_reloader=False,
    )