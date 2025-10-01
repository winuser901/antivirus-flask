from flask import Flask, render_template, jsonify, request
import random
import time

app = Flask(__name__)

FAKE_THREATS = [
    {
        "id": 1,
        "name": "Trojan.Generic.KD.1234",
        "location": "C:\\Windows\\System32\\malware.dll",
        "severity": "Tinggi",
        "type": "Trojan",
        "icon": "⚠️"
    },
    {
        "id": 2,
        "name": "Adware.Browser.Hijack",
        "location": "C:\\Program Files\\Browser\\extension.js",
        "severity": "Sedang",
        "type": "Adware",
        "icon": "⚡"
    },
    {
        "id": 3,
        "name": "PUP.Optional.BundleInstaller",
        "location": "C:\\Users\\Public\\Downloads\\installer.exe",
        "severity": "Rendah",
        "type": "PUP",
        "icon": "⚠️"
    },
    {
        "id": 4,
        "name": "Spyware.KeyLogger.XYZ",
        "location": "C:\\AppData\\Local\\Temp\\keylog.sys",
        "severity": "Tinggi",
        "type": "Spyware",
        "icon": "🔴"
    },
    {
        "id": 5,
        "name": "Malware.Ransom.Simulator",
        "location": "C:\\Users\\Documents\\suspicious.exe",
        "severity": "Kritis",
        "type": "Ransomware",
        "icon": "🔴"
    }
]

detected_threats = []

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html', threats=detected_threats)

@app.route('/scan')
def scan():
    return render_template('scan.html')

@app.route('/api/scan', methods=['POST'])
def api_scan():
    global detected_threats
    detected_threats = random.sample(FAKE_THREATS, random.randint(3, 5))
    return jsonify({
        "status": "success",
        "threats_found": len(detected_threats),
        "threats": detected_threats
    })

@app.route('/api/remove-threat/<int:threat_id>', methods=['POST'])
def remove_threat(threat_id):
    global detected_threats
    detected_threats = [t for t in detected_threats if t['id'] != threat_id]
    return jsonify({
        "status": "success",
        "remaining_threats": len(detected_threats)
    })

@app.route('/api/remove-all', methods=['POST'])
def remove_all():
    global detected_threats
    detected_threats = []
    return jsonify({
        "status": "success",
        "message": "Semua ancaman berhasil dihapus!"
    })

@app.route('/premium')
def premium():
    return render_template('premium.html')

@app.route('/pricing')
def pricing():
    return render_template('pricing.html')

@app.route('/api/activate-license', methods=['POST'])
def activate_license():
    return jsonify({
        "status": "success",
        "message": "Lisensi premium aktif! Terima kasih telah mendukung pengembangan IspyoShield."
    })

if __name__ == '__main__':
    import os
    debug_mode = os.environ.get('FLASK_DEBUG', 'False').lower() == 'true'
    app.run(host='0.0.0.0', port=5000, debug=debug_mode)
