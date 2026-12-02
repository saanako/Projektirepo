from flask import Flask, render_template, send_from_directory

app = Flask(__name__, template_folder=".", static_folder=".")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/login")
def login():
    return render_template("login.html")

@app.route("/img/<path:filename>")
def serve_image(filename):
    return send_from_directory("img", filename)

@app.route("/<path:filename>")
def serve_static(filename):
    return send_from_directory("./", filename)

if __name__ == "__main__":
    app.run(debug=True)