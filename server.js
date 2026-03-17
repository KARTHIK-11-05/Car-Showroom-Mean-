require('dotenv').config();

const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Backend DB
const dbconfig = require('./productapi/dbconfig/dbconfig');
dbconfig.dbconnect();

// JSON parser
app.use(express.json());

// API routes first
const carRoute = require('./productapi/routes/carroute');
app.use('/api/v1', carRoute);

// Serve Angular static files (built app)
const angularDistPath = path.join(__dirname, 'carco', 'dist', 'carco', 'browser');
app.use(express.static(angularDistPath));

// Catch-all to Angular index.html (match any route)
app.use((req, res, next) => {
  res.sendFile(path.join(angularDistPath, 'index.html'));
});

app.listen(port, () => {
  console.log(`MEAN app running on http://localhost:${port}`);
});

