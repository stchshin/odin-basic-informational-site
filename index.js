const express = require("express");
const app = express();

const fs = require('node:fs');

function readHtml(res, file) {
  res.sendFile(__dirname + "/" + file, function (err) {
    if (err) {
        console.error('Error sending file:', err);
    } else {
        console.log('Sent:', file);
    }
  });
}

app.get("/", (req, res) => {
  res.status(200);
  const file = 'index.html';
  readHtml(res, file);
});

app.get("/about", (req, res) => {
  const file = 'about.html';
  res.status(200);
  readHtml(res, file);
});

app.get("/contact-me", (req, res) => {
  const file = 'contact-me.html';
  res.status(200);
  readHtml(res, file);
});

app.use(function(req, res, next) {
  const file = '404.html';
  res.status(404);
  readHtml(res, file);
})

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});