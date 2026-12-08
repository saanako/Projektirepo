from flask import Flask, render_template, send_from_directory, request, jsonify

app = Flask(__name__, template_folder=".")

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/login")
def login():
    return render_template("login.html")


@app.route("/api/login", methods=["POST"])
def api_login():
    data = request.get_json()
    username = data.get("name") if data else None
    
    if username:
        # Palautetaan onnistumis-JSON, jota form-handler.js odottaa
        return jsonify({"success": True, "message": "Kirjautuminen onnistui"})
    
    return jsonify({"success": False, "message": "Käyttäjätunnus puuttuu"}), 400


@app.route("/img/<path:filename>")
def serve_image(filename):
    return send_from_directory("img", filename)

@app.route("/<path:filename>")
def serve_static(filename):
    return send_from_directory("./", filename)

if __name__ == "__main__":
    app.run(debug=True)