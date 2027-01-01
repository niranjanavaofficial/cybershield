
from flask import Flask, render_template, request, jsonify
from urllib.parse import urlparse

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/analyze-url", methods=["POST"])
def analyze_url():
    data = request.get_json(silent=True) or {}
    url = data.get("url", "").strip()

    if not url:
        return jsonify({"error": "Please enter a URL."}), 400

    if not url.startswith(("http://", "https://")):
        url = "https://" + url

    parsed = urlparse(url)

    if not parsed.hostname:
        return jsonify({"error": "Please enter a valid URL."}), 400

    warnings = []

    if parsed.scheme != "https":
        warnings.append("The URL does not use HTTPS.")

    if "@" in parsed.netloc:
        warnings.append("The URL contains an unusual @ symbol.")

    if len(parsed.hostname) > 50:
        warnings.append("The domain name is unusually long.")

    if parsed.hostname.replace(".", "").isdigit():
        warnings.append("The URL uses an IP address instead of a domain name.")

    return jsonify({
        "url": url,
        "warnings": warnings,
        "status": "Suspicious" if warnings else "No obvious warning signs found"
    })


if __name__ == "__main__":
    app.run(debug=True)
