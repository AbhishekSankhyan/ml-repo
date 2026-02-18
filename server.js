const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/hello', (req, res) => {
  res.json({ message: 'Hello, world!' });
});

app.post('/add', (req, res) => {
  const { a, b } = req.body;

  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({ error: 'Both a and b must be numbers' });
  }

  const sum = a + b;
  res.json({ sum });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
