from flask import Flask
app = Flask(__name__)

@app.route("/")
def home():
    return "Service 2: Python Flask API is running!"

app.run(host="0.0.0.0", port=3002)
