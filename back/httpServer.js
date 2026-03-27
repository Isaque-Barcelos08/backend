const http = require('http');


// classe => modelo / receita para um objeto 
// CRUD - Create, Read, Update, Delete

class HttpServer {
    constructor() {
        this.routes = {}; // "catalogo de rotas"
    }

    onRequest(request, response) {
        const { method, url } = request;
        // GET '/'
        if(this.routes[url] && this.routes[url][method]) {
            this.routes[url][method](request, response);
        } else {
            this.sendResponse(response, 404, 'Not Found');
        }
    }

    sendResponse(response, statusCode, body) {
        response.writeHead(statusCode, {'Content-Type': 'text/plain'});
        response.end(body);
    }

    addRoute(method, url, handler) {
        if (!this.routes[url]) {
            this.routes[url] = {}
        }
        this.routes[url][method] = handler;
    }

    get(url, handler) {
        this.addRoute('GET', url, handler);
    }

    post(url, handler) {
        this.addRoute('POST', url, handler);
    }

    start(port, address) {
        const server = http.createServer(this.onRequest.bind(this));
        server.listen(port, address, () => {
            console.log(`Servidor executando em http://${address}:${port}`);
        });
    }
}

module.exports = HttpServer;