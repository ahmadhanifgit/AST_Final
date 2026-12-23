// A very small local REST API, used only for the PATCH tests.
// It runs on this computer. It is NOT part of automationexercise.com.
const http = require('http');

// Send a JSON reply
function sendJson(response, statusCode, data) {
  response.writeHead(statusCode, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(data));
}

// Start the server and return it when it is ready
function startMockServer() {
  // Sample data. Every new server starts with a fresh copy.
  const product = { id: 1, name: 'Sample Shirt', price: 500, category: 'Shirts' };

  const server = http.createServer((request, response) => {
    // Only product 1 exists
    if (request.url !== '/products/1') {
      sendJson(response, 404, { message: 'Product not found' });
      return;
    }

    if (request.method === 'GET') {
      sendJson(response, 200, product);
      return;
    }

    if (request.method === 'PATCH') {
      // The request body arrives in small parts, so join them first
      let body = '';
      request.on('data', (part) => {
        body = body + part;
      });
      request.on('end', () => {
        // Change only the fields that were sent
        Object.assign(product, JSON.parse(body));
        sendJson(response, 200, product);
      });
      return;
    }

    sendJson(response, 405, { message: 'Method not allowed' });
  });

  // Port 0 means: use any free port on this computer
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

// Stop the server and wait until it is closed
function stopMockServer(server) {
  return new Promise((resolve) => {
    server.close(resolve);
    server.closeAllConnections();
  });
}

module.exports = { startMockServer, stopMockServer };
