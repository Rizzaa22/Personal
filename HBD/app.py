from flask import Flask, render_template, send_from_directory

# Inisialisasi aplikasi Flask
app = Flask(__name__)

# Rute untuk halaman utama
@app.route('/')
def index():
    """Menampilkan file index.html"""
    return render_template('index.html')

# Rute untuk file CSS dan JS
@app.route('/<path:filename>')
def send_file(filename):
    """Menyajikan file statis seperti CSS dan JavaScript"""
    return send_from_directory('.', filename)

# Menjalankan server
if __name__ == '__main__':
    print("Server berjalan di http://127.0.0.1:5000")
    app.run(debug=True)