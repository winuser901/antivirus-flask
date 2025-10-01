# 🛡️ IspyoShield - Aplikasi Keamanan Digital Edukasi

## ⚠️ DISCLAIMER PENTING

**Aplikasi ini adalah prototipe edukasi dan TIDAK mendeteksi virus atau malware sungguhan.**

IspyoShield dirancang khusus untuk tujuan pembelajaran dan memahami cara kerja aplikasi keamanan digital. Semua ancaman yang ditampilkan, pemindaian, dan fitur keamanan adalah **simulasi** untuk edukasi.

## 📖 Tentang IspyoShield

IspyoShield adalah aplikasi web berbasis Flask yang mensimulasikan fitur-fitur aplikasi antivirus. Aplikasi ini membantu pengguna memahami:
- Cara kerja pemindaian sistem
- Proses deteksi ancaman
- Manajemen keamanan digital
- Model bisnis freemium dalam software keamanan

## ✨ Fitur yang Tersedia

### Versi Gratis
- ✅ **Pemindaian Manual**: Simulasi pemindaian sistem dengan animasi progres realistis
- ✅ **Deteksi Ancaman**: Menampilkan berbagai jenis ancaman simulasi (Trojan, Adware, Spyware, dll)
- ✅ **Hapus Ancaman**: Fitur untuk "menghapus" ancaman dengan konfirmasi dan animasi
- ✅ **Dashboard Interaktif**: Status keamanan sistem dan informasi ancaman

### Versi Premium (Simulasi)
- 🔒 **Proteksi Real-Time**: Pemantauan sistem secara real-time (fitur terkunci)
- 📅 **Jadwal Pemindaian Otomatis**: Atur jadwal pemindaian harian/mingguan (fitur terkunci)
- 📦 **Riwayat Karantina**: Kelola file yang dikarantina (fitur terkunci)
- 📊 **Laporan Detail**: Statistik dan grafik keamanan (fitur terkunci)
- ⚡ **Pemindaian Cepat**: Mode scan super cepat (fitur terkunci)
- 🎯 **Pemindaian Kustom**: Pilih folder tertentu untuk dipindai (fitur terkunci)

## 💰 Model Harga (Simulasi)

| Paket | Harga | Fitur |
|-------|-------|-------|
| **Gratis** | Rp 0 | Pemindaian manual, deteksi & hapus ancaman |
| **Premium Tahunan** | Rp 75.000/tahun | Semua fitur premium termasuk proteksi real-time |
| **Premium Seumur Hidup** | Rp 99.000 | Semua fitur premium + update gratis selamanya |

*Catatan: Fitur pembelian belum diimplementasi. Ini adalah demonstrasi model freemium.*

## 🚀 Cara Menjalankan

### Persyaratan
- Python 3.11 atau lebih baru
- Flask 3.0 atau lebih baru

### Instalasi

1. Clone atau download repository ini
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Jalankan aplikasi:
   ```bash
   python app.py
   ```

4. Buka browser dan akses:
   ```
   http://localhost:5000
   ```

## 📁 Struktur Proyek

```
IspyoShield/
├── app.py                      # Aplikasi Flask utama
├── requirements.txt            # Dependencies Python
├── README.md                   # Dokumentasi ini
├── templates/                  # Template HTML
│   ├── base.html              # Template dasar
│   ├── index.html             # Landing page
│   ├── dashboard.html         # Dashboard keamanan
│   ├── scan.html              # Halaman pemindaian
│   ├── premium.html           # Halaman premium
│   └── pricing.html           # Halaman harga
└── static/                     # File static (CSS, JS)
    ├── css/
    │   └── style.css          # Styling utama
    └── js/
        ├── main.js            # JavaScript utama
        ├── dashboard.js       # Fungsi dashboard
        ├── scan.js            # Fungsi pemindaian
        ├── premium.js         # Fungsi premium
        └── pricing.js         # Fungsi pricing
```

## 🎓 Tujuan Edukasi

Aplikasi ini dibuat untuk:
1. **Pembelajaran**: Memahami cara kerja software keamanan
2. **Edukasi Keamanan**: Mengenalkan konsep ancaman digital
3. **Demo UX/UI**: Contoh desain aplikasi keamanan yang user-friendly
4. **Model Freemium**: Memahami strategi monetisasi software

## 🔒 Keamanan & Etika

### Yang TIDAK Dilakukan Aplikasi Ini:
- ❌ TIDAK mengakses file sistem Anda
- ❌ TIDAK membaca data pribadi
- ❌ TIDAK mengirim data ke server eksternal
- ❌ TIDAK meminta izin berbahaya
- ❌ TIDAK mendeteksi virus sungguhan
- ❌ TIDAK memodifikasi file apapun

### Komitmen Transparansi:
- ✅ Semua kode sumber terbuka dan dapat diaudit
- ✅ Disclaimer jelas di setiap halaman
- ✅ Tidak ada praktik menyesatkan
- ✅ Aman untuk dipelajari dan dimodifikasi

## 🛠️ Teknologi yang Digunakan

- **Backend**: Python Flask 3.1.2
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Desain**: Gradient biru-ungu, tema modern dan profesional
- **Icon**: Emoji Unicode (kompatibel semua browser)

## 📝 Catatan Pengembangan

- Aplikasi ini menggunakan global state untuk menyimpan ancaman terdeteksi
- Cocok untuk single-user demo dan pembelajaran
- Untuk production multi-user, gunakan session management
- Debug mode default: off (dapat diaktifkan dengan env var `FLASK_DEBUG=true`)

## 🤝 Kontribusi

Aplikasi ini adalah prototipe edukasi. Anda bebas untuk:
- Mempelajari kode
- Memodifikasi untuk pembelajaran
- Menggunakan sebagai referensi project
- Berbagi untuk tujuan edukasi

## ⚖️ Lisensi

Aplikasi ini dibuat untuk tujuan edukasi. Gunakan dengan bijak dan bertanggung jawab.

## 📧 Kontak

Untuk pertanyaan atau feedback terkait aplikasi edukasi ini, silakan gunakan issue tracker di repository ini.

---

**Dibuat dengan ❤️ untuk pembelajaran keamanan digital**

*Terakhir diperbarui: Oktober 2025*
