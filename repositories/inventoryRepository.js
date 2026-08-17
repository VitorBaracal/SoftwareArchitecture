const inventory = {
  'mechanical-keyboard': 42,
  'gaming-mouse': 15,
  '4k-monitor': 3
};

function getAvailableQuantity(sku) {
  return inventory[sku] ?? 0;
}

function decreaseStock(sku, quantity) {
  inventory[sku] = (inventory[sku] ?? 0) - quantity;
}

module.exports = {
  getAvailableQuantity,
  decreaseStock
};