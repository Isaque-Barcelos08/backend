const http = require('http');

const server = http.createServer((req, res) => {
    if(req,url === '/') {
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.end('Página inicial');
    } else if (req.url === '/sobre') {
        res.writeHead(200, {'Content-Type' : 'text/plain'});
        res.end('Sobre nós');
    } else {
        res.writeHead(404, {'Content-Type' : 'text/plain'});
        res.end('Página não encontrada');
    }
});

const PORT = 3000;
const ADDRESS = '127.0.0.1';

server.listen(PORT, ADDRESS, () =>   {
    console.log(`Servidor em execução em http://${ADDRESS}:${PORT}/`);
});