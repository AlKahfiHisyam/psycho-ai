# Panduan Deployment Psiko.ai

Aplikasi ini dapat di-deploy di berbagai platform dengan mudah menggunakan Docker.

## 🐳 Local Development

```bash
# Clone/masuk folder
cd psycho

# Start aplikasi
docker-compose up --build

# Buka: http://localhost:8000
# Stop: Ctrl+C atau docker-compose down
```

---

## ☁️ Deployment Options

### 1. Heroku (Gratis hingga 550 jam/bulan)

**Requirements:**
- Akun Heroku: https://heroku.com
- Heroku CLI: https://devcenter.heroku.com/articles/heroku-cli

**Steps:**

```bash
# Login ke Heroku
heroku login

# Create app
heroku create your-app-name

# Deploy
git push heroku main

# Open app
heroku open

# View logs
heroku logs --tail
```

---

### 2. Docker Hub + Any VPS

**Build & Push to Docker Hub:**

```bash
# Login ke Docker Hub
docker login

# Build image
docker build -t YOUR_USERNAME/psycho-ai-quiz:latest .

# Push
docker push YOUR_USERNAME/psycho-ai-quiz:latest
```

**Di Server (DigitalOcean, AWS, Google Cloud, dll):**

```bash
# Pull image
docker pull YOUR_USERNAME/psycho-ai-quiz:latest

# Run
docker run -d \
  -p 8000:8000 \
  --name psycho-app \
  --restart unless-stopped \
  YOUR_USERNAME/psycho-ai-quiz:latest
```

---

### 3. DigitalOcean App Platform (Recommended)

Paling mudah! Auto-deploy dari GitHub.

**Steps:**

1. Push kode ke GitHub
2. Buka https://cloud.digitalocean.com/apps
3. Click "Create Apps"
4. Connect GitHub repo
5. Pilih Dockerfile
6. Deploy! ✨

**Estimated cost:** $5-12/bulan

---

### 4. Render.com (Gratis untuk tier dasar)

**Steps:**

1. Buka https://render.com
2. Click "New +"
3. Pilih "Web Service"
4. Connect GitHub repo
5. Config:
   - Build Command: `npm install`
   - Start Command: `npm run dev`
   - Port: 8000
6. Deploy!

---

### 5. Railway.app (Simple & Cepat)

**Steps:**

1. Buka https://railway.app
2. Click "Create New Project"
3. Deploy from GitHub
4. Selesai! 🎉

---

## 📦 Docker Image Details

```dockerfile
FROM node:18-alpine       # Base image
WORKDIR /app              # Working directory
COPY package*.json ./     # Copy package files
RUN npm install           # Install dependencies
COPY . .                  # Copy source code
EXPOSE 8000               # Expose port
CMD ["npm", "run", "dev"] # Start command
```

---

## 🔐 Environment Variables

Jika ingin custom port atau config lain:

```bash
# Local
PORT=3000 npm run dev

# Docker
docker run -e PORT=3000 -p 3000:3000 psycho-ai-quiz
```

---

## 🚨 Troubleshooting

### Docker build error
```bash
docker-compose up --build --no-cache
```

### Port sudah digunakan
```bash
# Check port 8000
lsof -i :8000

# Kill process
kill -9 <PID>
```

### Memory error
```bash
# Increase memory limit
docker run -m 512m psycho-ai-quiz
```

---

## 📊 Performance

- **Build time:** ~2 menit (first time)
- **Startup time:** ~3-5 detik
- **Memory usage:** ~50-100MB
- **Database:** In-memory (data reset per restart)

---

## 💾 Persistent Storage (Optional)

Jika ingin data tersimpan ke file/database:

Edit `docker-compose.yml`:

```yaml
services:
  psycho-app:
    volumes:
      - ./data:/app/data  # Mount volume
```

Atau gunakan database eksternal (MongoDB, PostgreSQL, dll).

---

## 📝 Notes

- Aplikasi menggunakan in-memory database (SQLite)
- Data akan hilang saat container restart
- Untuk production, gunakan persistent database
- CORS sudah dikonfigurasi

Selamat deploy! 🚀
