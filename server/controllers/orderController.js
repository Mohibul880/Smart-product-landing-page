const { readOrders, writeOrders } = require('../config/db');

function getOrders(req, res) {
  const orders = readOrders().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(orders);
}

function createOrder(req, res) {
  const { name, phone, address, quantity, note, productName, unitPrice } = req.body;

  if (!name || !phone || !address) {
    return res.status(400).json({ message: 'Name, phone and address are required' });
  }

  const qty = Number(quantity) || 1;
  const price = Number(unitPrice) || 1490;
  const total = qty * price;

  const newOrder = {
    id: `ORD-${Date.now()}`,
    name,
    phone,
    address,
    quantity: qty,
    note: note || '',
    productName: productName || 'Smart Mini Blender',
    unitPrice: price,
    total,
    status: 'Pending',
    createdAt: new Date().toISOString(),
  };

  const orders = readOrders();
  orders.unshift(newOrder);
  writeOrders(orders);

  res.status(201).json({ message: 'Order created successfully', order: newOrder });
}

function updateOrderStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;
  const allowed = ['Pending', 'Confirmed', 'Shipped', 'Delivered'];

  if (!allowed.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  const orders = readOrders();
  const orderIndex = orders.findIndex((item) => item.id === id);

  if (orderIndex === -1) {
    return res.status(404).json({ message: 'Order not found' });
  }

  orders[orderIndex].status = status;
  writeOrders(orders);

  res.json({ message: 'Order updated successfully', order: orders[orderIndex] });
}

function deleteOrder(req, res) {
  const { id } = req.params;
  const orders = readOrders();
  const filtered = orders.filter((item) => item.id !== id);

  if (filtered.length === orders.length) {
    return res.status(404).json({ message: 'Order not found' });
  }

  writeOrders(filtered);
  res.json({ message: 'Order deleted successfully' });
}

module.exports = {
  getOrders,
  createOrder,
  updateOrderStatus,
  deleteOrder,
};
