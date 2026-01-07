// Serveur HTTP simple utilisant uniquement les modules intégrés à Node.js
const http = require('http');
const url = require('url');
const querystring = require('querystring');
const fs = require('fs');
const path = require('path');

// Données en mémoire (pour la démonstration)
let products = [
  { id: 1, name: "T-shirt coton", description: "T-shirt en coton bio", category: "Vêtements", price: 15.99, quantity: 50, size: "M", color: "Blanc" },
  { id: 2, name: "Jean denim", description: "Jean en denim stretch", category: "Vêtements", price: 49.99, quantity: 30, size: "32", color: "Bleu" }
];

let customers = [
  { id: 1, firstName: "Jean", lastName: "Dupont", email: "jean.dupont@email.com", phone: "0123456789" },
  { id: 2, firstName: "Marie", lastName: "Martin", email: "marie.martin@email.com", phone: "0987654321" }
];

let warehouses = [
  { id: 1, name: "Entrepôt central", location: "Paris", capacity: 1000, manager: "Paul Durand" },
  { id: 2, name: "Entrepôt sud", location: "Lyon", capacity: 800, manager: "Sophie Lambert" }
];

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Définir les headers CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // Fonction pour lire le corps de la requête
  const readBody = (req, callback) => {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });
    req.on('end', () => {
      callback(body);
    });
  };

  // Router simple
  if (pathname === '/' && method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Serveur de gestion de stock textile - API fonctionnelle' }));
  }
  // Routes pour les produits
  else if (pathname.startsWith('/api/products') && method === 'GET') {
    const productId = pathname.split('/')[3];
    if (productId) {
      const product = products.find(p => p.id == productId);
      if (product) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(product));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Produit non trouvé' }));
      }
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(products));
    }
  }
  else if (pathname === '/api/products' && method === 'POST') {
    readBody(req, body => {
      const newProduct = JSON.parse(body);
      newProduct.id = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
      products.push(newProduct);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(newProduct));
    });
  }
  else if (pathname.startsWith('/api/products/') && method === 'PUT') {
    const productId = parseInt(pathname.split('/')[3]);
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
      readBody(req, body => {
        const updatedProduct = JSON.parse(body);
        updatedProduct.id = productId;
        products[productIndex] = updatedProduct;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(updatedProduct));
      });
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Produit non trouvé' }));
    }
  }
  else if (pathname.startsWith('/api/products/') && method === 'DELETE') {
    const productId = parseInt(pathname.split('/')[3]);
    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
      products.splice(productIndex, 1);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Produit supprimé avec succès' }));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Produit non trouvé' }));
    }
  }
  // Routes pour les clients
  else if (pathname.startsWith('/api/customers') && method === 'GET') {
    const customerId = pathname.split('/')[3];
    if (customerId) {
      const customer = customers.find(c => c.id == customerId);
      if (customer) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(customer));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Client non trouvé' }));
      }
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(customers));
    }
  }
  else if (pathname === '/api/customers' && method === 'POST') {
    readBody(req, body => {
      const newCustomer = JSON.parse(body);
      newCustomer.id = customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1;
      customers.push(newCustomer);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(newCustomer));
    });
  }
  else if (pathname.startsWith('/api/customers/') && method === 'PUT') {
    const customerId = parseInt(pathname.split('/')[3]);
    const customerIndex = customers.findIndex(c => c.id === customerId);
    if (customerIndex !== -1) {
      readBody(req, body => {
        const updatedCustomer = JSON.parse(body);
        updatedCustomer.id = customerId;
        customers[customerIndex] = updatedCustomer;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(updatedCustomer));
      });
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Client non trouvé' }));
    }
  }
  else if (pathname.startsWith('/api/customers/') && method === 'DELETE') {
    const customerId = parseInt(pathname.split('/')[3]);
    const customerIndex = customers.findIndex(c => c.id === customerId);
    if (customerIndex !== -1) {
      customers.splice(customerIndex, 1);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Client supprimé avec succès' }));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Client non trouvé' }));
    }
  }
  // Routes pour les entrepôts
  else if (pathname.startsWith('/api/warehouses') && method === 'GET') {
    const warehouseId = pathname.split('/')[3];
    if (warehouseId) {
      const warehouse = warehouses.find(w => w.id == warehouseId);
      if (warehouse) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(warehouse));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Entrepôt non trouvé' }));
      }
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(warehouses));
    }
  }
  else if (pathname === '/api/warehouses' && method === 'POST') {
    readBody(req, body => {
      const newWarehouse = JSON.parse(body);
      newWarehouse.id = warehouses.length > 0 ? Math.max(...warehouses.map(w => w.id)) + 1 : 1;
      warehouses.push(newWarehouse);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(newWarehouse));
    });
  }
  else if (pathname.startsWith('/api/warehouses/') && method === 'PUT') {
    const warehouseId = parseInt(pathname.split('/')[3]);
    const warehouseIndex = warehouses.findIndex(w => w.id === warehouseId);
    if (warehouseIndex !== -1) {
      readBody(req, body => {
        const updatedWarehouse = JSON.parse(body);
        updatedWarehouse.id = warehouseId;
        warehouses[warehouseIndex] = updatedWarehouse;
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(updatedWarehouse));
      });
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Entrepôt non trouvé' }));
    }
  }
  else if (pathname.startsWith('/api/warehouses/') && method === 'DELETE') {
    const warehouseId = parseInt(pathname.split('/')[3]);
    const warehouseIndex = warehouses.findIndex(w => w.id === warehouseId);
    if (warehouseIndex !== -1) {
      warehouses.splice(warehouseIndex, 1);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ message: 'Entrepôt supprimé avec succès' }));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Entrepôt non trouvé' }));
    }
  }
  else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Route non trouvée' }));
  }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`Accédez à http://localhost:${PORT} pour utiliser l'application`);
});