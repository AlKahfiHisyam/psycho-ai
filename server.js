const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// Database setup
const db = new sqlite3.Database(':memory:', (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to in-memory database');
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT,
      score INTEGER NOT NULL,
      total INTEGER NOT NULL,
      answers TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) console.error('Error creating table:', err);
  });
}

// Bank Soal - Total 25 pertanyaan
const questionBank = [
  // Ekstroversion (Extroversion)
  {
    id: 1,
    text: "Saya senang bertemu orang baru",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 2,
    text: "Saya adalah orang yang ramah dan mudah bergaul",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 3,
    text: "Saya suka menjadi pusat perhatian dalam kelompok",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 4,
    text: "Saya lebih suka aktivitas sosial daripada waktu sendiri",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 5,
    text: "Saya merasa energik saat berinteraksi dengan banyak orang",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },

  // Conscientiousness (Kehati-hatian)
  {
    id: 6,
    text: "Saya lebih suka aktivitas yang direncanakan daripada spontan",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 7,
    text: "Saya selalu menyelesaikan pekerjaan tepat waktu",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 8,
    text: "Saya sering menunda pekerjaan sampai akhir",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [1, 2, 3]
  },
  {
    id: 9,
    text: "Saya adalah orang yang sangat terorganisir",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 10,
    text: "Saya peduli dengan detail dan kesempurnaan",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },

  // Neuroticism (Kecenderungan Negatif)
  {
    id: 11,
    text: "Saya sering mengkhawatirkan sesuatu",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [1, 2, 3]
  },
  {
    id: 12,
    text: "Saya mudah merasa stres dan cemas",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [1, 2, 3]
  },
  {
    id: 13,
    text: "Saya memiliki kontrol penuh atas emosi saya",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 14,
    text: "Saya sering merasa sedih atau depresi tanpa alasan jelas",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [1, 2, 3]
  },
  {
    id: 15,
    text: "Saya rentan terhadap mood swing yang drastis",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [1, 2, 3]
  },

  // Openness to Experience (Keterbukaan)
  {
    id: 16,
    text: "Saya adalah orang yang kreatif dan inovatif",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 17,
    text: "Saya suka mencoba hal-hal baru dan berbeda",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 18,
    text: "Saya tertarik pada seni, musik, dan budaya",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 19,
    text: "Saya lebih menyukai hal-hal yang familiar dan konvensional",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [1, 2, 3]
  },
  {
    id: 20,
    text: "Saya suka mengeksplorasi ide-ide abstrak dan filosofi",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },

  // Agreeableness (Keramahan)
  {
    id: 21,
    text: "Saya mudah untuk beradaptasi dengan perubahan",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 22,
    text: "Saya lebih suka bekerja dalam tim daripada sendiri",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 23,
    text: "Saya adalah orang yang empati dan perhatian",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 24,
    text: "Saya sering mengorbankan kebutuhan saya untuk orang lain",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [3, 2, 1]
  },
  {
    id: 25,
    text: "Saya cenderung kompetitif dan ingin menang",
    options: ["Sangat Setuju", "Netral", "Sangat Tidak Setuju"],
    scores: [1, 2, 3]
  }
];

// Fungsi untuk shuffle array
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Fungsi untuk mengambil soal random
function getRandomQuestions(count = 8) {
  const shuffled = shuffleArray(questionBank);
  return shuffled.slice(0, count).map(q => ({
    id: q.id,
    text: q.text,
    options: q.options,
    scores: q.scores
  }));
}

// Store soal yang sudah dipilih untuk setiap session
let sessionQuestions = {};

// Routes
app.get('/api/questions', (req, res) => {
  // Generate soal random untuk session ini
  const randomQuestions = getRandomQuestions(8);
  
  // Simpan soal ini dengan session ID (gunakan IP sebagai session identifier)
  const sessionId = req.ip;
  sessionQuestions[sessionId] = randomQuestions;
  
  // Jangan kirim scores ke frontend
  const questionsForClient = randomQuestions.map(q => ({
    id: q.id,
    text: q.text,
    options: q.options
  }));
  res.json(questionsForClient);
});

app.post('/api/submit', (req, res) => {
  const { name, email, answers } = req.body;

  if (!name || !answers || answers.length === 0) {
    return res.status(400).json({ error: 'Name and answers are required' });
  }

  // Ambil soal dari session
  const sessionId = req.ip;
  const sessionQuestions_list = sessionQuestions[sessionId] || getRandomQuestions(8);

  // Calculate score berdasarkan soal yang digunakan di session ini
  let score = 0;
  answers.forEach((answer, index) => {
    if (answer !== null && answer !== undefined && sessionQuestions_list[index]) {
      score += sessionQuestions_list[index].scores[answer];
    }
  });

  const total = sessionQuestions_list.length * 3;
  const percentage = Math.round((score / total) * 100);

  // Determine personality type
  let personalityType = '';
  if (percentage >= 75) {
    personalityType = 'Ekstrovert & Optimis';
  } else if (percentage >= 50) {
    personalityType = 'Seimbang & Adaptif';
  } else {
    personalityType = 'Introvert & Hati-hati';
  }

  // Store result
  const answersJSON = JSON.stringify(answers);
  db.run(
    'INSERT INTO results (name, email, score, total, answers) VALUES (?, ?, ?, ?, ?)',
    [name, email || null, score, total, answersJSON],
    (err) => {
      if (err) {
        console.error('Error inserting result:', err);
        return res.status(500).json({ error: 'Failed to save result' });
      }

      res.json({
        score,
        total,
        percentage,
        personalityType,
        message: `Hasil: ${personalityType} (Skor: ${percentage}%)`
      });
    }
  );
});

app.get('/api/results', (req, res) => {
  db.all(
    'SELECT id, name, email, score, total, created_at FROM results ORDER BY created_at DESC',
    (err, rows) => {
      if (err) {
        return res.status(500).json({ error: 'Failed to fetch results' });
      }
      const results = rows.map(row => ({
        ...row,
        percentage: Math.round((row.score / row.total) * 100)
      }));
      res.json(results);
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
