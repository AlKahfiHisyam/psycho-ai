# Psiko.ai - Personality Quiz App

Aplikasi quiz kepribadian berbasis web yang sederhana dan interaktif.

> ⚡ **TL;DR**: Cukup jalankan `docker-compose up --build` dan buka `http://localhost:8000`

## 📋 Fitur

- ✅ 8 pertanyaan kepribadian dengan pilihan ganda
- ✅ Progress bar saat menjawab
- ✅ Sistem penilaian otomatis
- ✅ Hasil kepribadian yang dipersonalisasi
- ✅ Penyimpanan hasil (in-memory database)
- ✅ Dashboard admin untuk melihat semua hasil
- ✅ UI modern dan responsive

## 🚀 Quick Start

### Opsi 1: Dengan Docker (PALING MUDAH ✅) 🐳

**Tidak perlu install apapun selain Docker!**

```bash
# 1. Clone atau masuk ke folder project
cd psycho

# 2. Jalankan aplikasi (sekali perintah, selesai!)
docker-compose up --build

# 3. Buka browser: http://localhost:8000
```

✨ **Selesai!** Aplikasi langsung berjalan.

Untuk **stop aplikasi**: Tekan `Ctrl+C` atau jalankan `docker-compose down`

---

### Opsi 2: Tanpa Docker (Perlu Node.js v18+)

Alternatif jika tidak mau pakai Docker.

```bash
# 1. Install dependencies
npm install

# 2. Jalankan server
npm run dev

# 3. Buka browser: http://localhost:8000
```

---

## 📝 Cara Penggunaan

1. **Isi Data Diri** - Masukkan nama (wajib) dan email (opsional)
2. **Jawab Pertanyaan** - Pilih jawaban untuk setiap pertanyaan
3. **Lihat Hasil** - Sistem akan menampilkan tipe kepribadian dan skor Anda
4. **Admin Dashboard** - Klik "Lihat Hasil Semua Peserta" untuk melihat data semua peserta

## 🎯 Hasil Kepribadian

Berdasarkan persentase skor:
- **75% - 100%** → Ekstrovert & Optimis
- **50% - 74%** → Seimbang & Adaptif
- **0% - 49%** → Introvert & Hati-hati

## 🛠️ Requirement

**Pilih salah satu:**
- ✅ **Docker** (Recommended) - Tidak perlu install apapun selain Docker
- ✅ **Node.js v18+** - Jika tidak mau pakai Docker

## 🐳 Instalasi Docker (jika belum ada)

### macOS / Windows / Linux

1. Download Docker Desktop: https://www.docker.com/products/docker-desktop
2. Install dan jalankan
3. Selesai! Sekarang bisa langsung `docker-compose up`

## 🚀 Deployment

Ingin deploy ke cloud? Lihat **[DEPLOY.md](./DEPLOY.md)** untuk panduan lengkap:

- ✅ Heroku (Gratis)
- ✅ DigitalOcean App Platform
- ✅ Docker Hub
- ✅ Render.com
- ✅ Railway.app
- Dan platform lainnya!

Quick command untuk production:

```bash
# Build image
docker build -t psycho-ai-quiz .

# Push ke Docker Hub
docker tag psycho-ai-quiz YOUR_USERNAME/psycho-ai-quiz:latest
docker push YOUR_USERNAME/psycho-ai-quiz:latest
```

## 📁 Struktur File

```
psycho/
├── public/
│   └── index.html              # Frontend (quiz + admin)
├── Dockerfile                  # Docker configuration
├── docker-compose.yml          # Docker Compose setup
├── server.js                   # Backend API
├── package.json                # Dependencies
├── psycho.md                   # Requirements
├── README.md                   # Dokumentasi ini
└── .dockerignore              # Files to ignore in Docker
```

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js + Express.js
- **Database**: SQLite (in-memory)
- **Containerization**: Docker & Docker Compose
- **Styling**: CSS3 Galaxy Theme

## 🔌 API Endpoints

### GET `/api/questions`
Mendapatkan daftar pertanyaan kuis.

**Response:**
```json
[
  {
    "id": 1,
    "text": "Saya senang bertemu orang baru",
    "options": ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"]
  }
]
```

### POST `/api/submit`
Mengirim jawaban dan menyimpan hasil.

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "answers": [0, 1, 2, 0, 1, 2, 0, 1]
}
```

**Response:**
```json
{
  "score": 16,
  "total": 24,
  "percentage": 67,
  "personalityType": "Seimbang & Adaptif",
  "message": "Hasil: Seimbang & Adaptif (Skor: 67%)"
}
```

### GET `/api/results`
Mendapatkan semua hasil tes.

**Response:**
```json
[
  {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "score": 16,
    "total": 24,
    "percentage": 67,
    "created_at": "2026-01-31 10:30:00"
  }
]
```

## ✨ Fitur Bonus

- ✅ Progress bar yang menunjukkan kemajuan
- ✅ Admin dashboard untuk melihat semua hasil peserta
- ✅ Pesan hasil yang berbeda sesuai skor kepribadian
- ✅ Responsive design untuk mobile & desktop
- ✅ Smooth animations & transitions

## 📖 Catatan

- Data tersimpan di in-memory database (akan hilang saat server restart)
- Tidak ada autentikasi diperlukan
- UI sudah cukup clean dan user-friendly

## 🎨 Customization

### Mengganti Pertanyaan

Edit array `questions` di `server.js`:

```javascript
const questions = [
  {
    id: 1,
    text: "Pertanyaan Anda",
    options: ["Opsi 1", "Opsi 2", "Opsi 3"],
    scores: [3, 2, 1]  // Nilai untuk setiap opsi
  }
  // ... lebih banyak pertanyaan
];
```

### Mengubah Kriteria Kepribadian

Edit kondisi di fungsi `submitQuiz` di `server.js`:

```javascript
if (percentage >= 75) {
  personalityType = 'Tipe Anda';
} else if (percentage >= 50) {
  personalityType = 'Tipe Anda';
} else {
  personalityType = 'Tipe Anda';
}
```

## 🐛 Troubleshooting

### Docker

**Docker belum terinstall?**
- Download: https://www.docker.com/products/docker-desktop
- Install dan restart komputer

**Port 8000 sudah digunakan?**
Edit `docker-compose.yml`:
```yaml
ports:
  - "3000:8000"  # Ganti 3000 dengan port yang free
```

**Aplikasi error di Docker?**
```bash
# Lihat logs
docker-compose logs

# Rebuild
docker-compose up --build --no-cache

# Clean up
docker-compose down -v
```

### Node.js Manual

**Port 8000 sudah digunakan?**
```bash
PORT=3000 npm run dev
```

**CORS Error?**
Server sudah dikonfigurasi dengan CORS, pastikan frontend mengakses dengan URL yang benar.

## 📄 License

MIT
