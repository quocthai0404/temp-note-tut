const http = require('http');

//const server = http.createServer((req, res) => {
// res.end("Hello World");
// });

// Using Event Emitter API
const server = http.createServer();

//emit request event
// subribe to it / listen to it / respond to it
server.on('request', (req, res) => {
  res.end('Hello World');
});

server.listen(5000);