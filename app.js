const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const port = 5000;

// Đọc dữ liệu từ file users.json
const filePath = path.join(__dirname, 'data', 'users.json');
const data = fs.readFileSync(filePath, 'utf8');
const users = JSON.parse(data);

// Route test GET
app.get('/api/get', (req, res) => {
  res.json({ message: 'This is a GET request!' });
});

// Route trả về dữ liệu users.json
app.get('/api/users', (req, res) => {
  res.json(users);
});

app.listen(port, () => {
  console.log(`Server chạy tại http://localhost:${port}`);
});
