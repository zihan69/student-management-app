const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',         // MySQL ইউজারনেম
  password: '',         // MySQL পাসওয়ার্ড থাকলে দাও
  database: 'studentdb' // ডাটাবেসের নাম
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection error: ', err);
    return;
  }
  console.log('Connected to MySQL Database!');
});

module.exports = db;
