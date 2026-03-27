const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const ordersFile = path.join(dataDir, 'orders.json');

function ensureDb() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(ordersFile)) {
    fs.writeFileSync(ordersFile, JSON.stringify([], null, 2));
  }
}

function readOrders() {
  ensureDb();
  const raw = fs.readFileSync(ordersFile, 'utf-8');
  return JSON.parse(raw || '[]');
}

function writeOrders(orders) {
  ensureDb();
  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
}

module.exports = {
  ensureDb,
  readOrders,
  writeOrders,
};
