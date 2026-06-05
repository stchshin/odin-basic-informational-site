const { createServer } = require('node:http');
const hostname = '127.0.0.1';
const port = 8000;
const fs = require('node:fs');

function readHtml(res, file) {
  fs.readFile(file, (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    res.write(data);
    res.end();
  });
}

const server = createServer((req, res) => {
  res.setHeader('Content-Type', 'text/html');

  const url = req.url;
  let file = 'index.html';
  switch (url) {
    case "/":
      res.statusCode = 200;
      file = 'index.html';
      break;
    case "/about":
      res.statusCode = 200;
      file = 'about.html';
      break;
    case "/contact-me":
      res.statusCode = 200;
      file = 'contact-me.html';
      break;
    default:
      res.statusCode = 404;
      file = '404.html';
      break;
  }
  
  readHtml(res, file);
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});