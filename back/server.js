const http = require('http');

// arrow function
const server = http.createServer((request, reponse) => {
    resizeBy.writeHead(200, {'Content-Type' : 'text/plain'});
    resizeBy.end('Olá, Servidor HTTP');
});

server.listen(3000, '127.0.0.1', () => {
    console.log('Servidor executando em http://127.0.0.1:3000');
});