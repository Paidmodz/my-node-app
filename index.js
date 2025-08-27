const express = require('express');
const bodyParser = require('body-parser');
const app = express();

const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Dummy data
const dealers = [
  { id: 1, name: "Arxid Motors", city: "Delhi", rating: 4.8 },
  { id: 2, name: "Arxid Auto Hub", city: "Mumbai", rating: 4.6 },
  { id: 3, name: "Arxid Premium Cars", city: "Bangalore", rating: 4.9 }
];

// Routes

// Home
app.get('/', (req, res) => {
  res.send(`
    <h1> Welcome to Arxid Dealer </h1>
    <p>Your trusted car dealer platform.</p>
    <ul>
      <li><a href="/about">About</a></li>
      <li><a href="/dealers">Dealers</a></li>
      <li><a href="/contact">Contact</a></li>
    </ul>
  `);
});

// About
app.get('/about', (req, res) => {
  res.json({
    appName: "Arxid Dealer ",
    version: "2.0",
    description: "Car dealing platform built with Node.js & Express and deployed on Render."
  });
});

// Dealers list
app.get('/dealers', (req, res) => {
  res.json(dealers);
});

// Single dealer by ID
app.get('/dealers/:id', (req, res) => {
  const dealer = dealers.find(d => d.id === parseInt(req.params.id));
  if (dealer) {
    res.json(dealer);
  } else {
    res.status(404).json({ error: "Dealer not found" });
  }
});

// Contact form (POST)
app.post('/contact', (req, res) => {
  const { name, email, message } = req.body;
  res.send(`
    <h2>Thank you, ${name}!</h2>
    <p>We have received your message:</p>
    <blockquote>${message}</blockquote>
    <p>We will reply to you at <b>${email}</b> soon.</p>
  `);
});

// 404 Error page
app.use((req, res) => {
  res.status(404).send("<h1>404 - Page Not Found </h1>");
});

// Start server
app.listen(PORT, () => {
  console.log(` Arxid Dealer App running on port ${PORT}`);
});
