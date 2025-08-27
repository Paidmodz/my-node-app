const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello World! 🚀 Deployed from VS Code to Heroku');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
