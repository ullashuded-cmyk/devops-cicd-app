
const express = require('express');

const app = express();

// Home route
app.get('/', (req, res) => {
  res.send('Hello from my CI/CD pipeline!');
});

// Health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

module.exports = app;
