from flask import Flask, render_template, request, jsonify
from services.ai import generate_plan

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate():
    try:
        data = request.get_json()
        idea = data.get("idea")

        plan = generate_plan(idea)

        return jsonify({
            "success": True,
            "plan": plan
        })

    except Exception as e:
        print("ERROR:", e)
        return jsonify({
            "success": False,
            "message": str(e)
        }), 500

if __name__ == "__main__":
    print("Server running 🚀")
    app.run(debug=True)