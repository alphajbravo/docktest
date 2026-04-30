const http = require('http');
const fs = require('fs').promises;

const server = http.createServer(async (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  const f = await fs.readFile('/home/db/test.txt', 'utf8');
  res.end(`Hello, World! This is what the file says: "${f}"\n`);
});

const PORT = 4444;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
