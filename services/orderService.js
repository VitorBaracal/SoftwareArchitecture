const inventoryRepository = require('../repositories/inventoryRepository');
const orderRepository = require('../repositories/orderRepository');

function createOrder(customerId, items) {
  // Validation
  if (!customerId || !Array.isArray(items) || items.length === 0) {
    const error = new Error(
      'customerId and items are required.'
    );

    error.status = 400;
    throw error;
  }

  // Inventory verification
  for (const item of items) {
    const availableQuantity =
      inventoryRepository.getAvailableQuantity(item.sku);

    if (availableQuantity < item.quantity) {
      const error = new Error(
        `Insufficient inventory for ${item.sku}.`
      );

      error.status = 409;
      throw error;
    }
  }

  // Calculate total
  const total = items.reduce(
    (sum, item) =>
      sum + item.unitPrice * item.quantity,
    0
  );

  // Simulated payment
  const paymentApproved = total > 0;

  if (!paymentApproved) {
    const error = new Error('Payment declined.');

    error.status = 402;
    throw error;
  }

  // Decrease inventory after payment approval
  for (const item of items) {
    inventoryRepository.decreaseStock(
      item.sku,
      item.quantity
    );
  }

  // Create order
  const order = {
    customerId,
    items,
    total,
    status: 'confirmed'
  };

  return orderRepository.save(order);
}

function getOrder(id) {
  const order = orderRepository.findById(id);

  if (!order) {
    const error = new Error('Order not found.');

    error.status = 404;
    throw error;
  }

  return order;
}

module.exports = {
  createOrder,
  getOrder
};