const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const bodyParser = require('body-parser');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',           // তোমার mysql ইউজারনেম
  password: '',           // তোমার mysql পাসওয়ার্ড
  database: 'studentdb'   // তুমি যে ডাটাবেস বানিয়েছো
});

// MySQL connect
db.connect((err) => {
  if (err) {
    console.error('MySQL connection error: ', err);
  } else {
    console.log('Connected to MySQL database!');
  }
});

// রুট টেস্ট
app.get('/', (req, res) => {
  res.send('Server is running...');
});

// Student add route
app.post('/students', (req, res) => {
  const { name, email, course } = req.body;
  console.log('Received data from frontend:', req.body); // ডাটা লগ করবে

  const sql = 'INSERT INTO students (name, email, course) VALUES (?, ?, ?)';
  db.query(sql, [name, email, course], (err, result) => {
    if (err) {
      console.error('Error inserting student:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.status(201).json({ message: 'Student added successfully!' });
  });
});

// সব স্টুডেন্ট ফেচ
app.get('/students', (req, res) => {
  const sql = 'SELECT * FROM students';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching students:', err);
      return res.status(500).json({ error: 'Database error' });
    }
    res.json(results);
  });
});

// Server start
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
