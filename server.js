
const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get talks data
app.get('/api/talks', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'talks.json'));
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
