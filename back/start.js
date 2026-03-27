const HttpServer = require('./httpServer');
const server = new HttpServer();

// () => {} => arrow function
server.get('/', (req,res) => {
    server.sendResponse(res, 200, 'Página inicial')
});

server.post('/enviar', (req, res) => {
    server.sendResponse(res, 200, 'Dados recebidos');
});

const PORT = 3000;
const ADDRESS = '127.0.0.1';
server.start(PORT, ADDRESS);