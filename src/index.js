const express = require('express');
const app = express();

// Custom authentication middleware
function authMiddleware(req, res, next) {
  const authHeader = req.header('Authorization');

  if (authHeader === 'admin123') {
    return next();
  }

  return res.status(403).send('Access Denied');
}

// Public route
app.get('/public', (req, res) => {
  res.send('Welcome to public route');
});

// Protected route
app.get('/private', authMiddleware, (req, res) => {
  res.send('Welcome to private route');
});

// Fallback for missing route
app.use((req, res) => {
  res.status(404).send('Not Found');
});

module.exports = app;
