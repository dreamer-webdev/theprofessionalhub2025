const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

// Get port from environment variable or use 3000 as default
const port = process.env.PORT || 3000;

// Determine if we're in development mode
const dev = process.env.NODE_ENV !== 'production';

// Create Next.js app instance
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url, true);
    handle(req, res, parsedUrl);
  }).listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://localhost:${port}`);
    console.log(`> Environment: ${dev ? 'development' : 'production'}`);
  });
});