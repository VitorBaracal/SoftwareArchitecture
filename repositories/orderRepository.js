const orders = [];
let nextId = 1;

function save(order) {
  const newOrder = {
    ...order,
    id: nextId++
  };

  orders.push(newOrder);

  return newOrder;
}

function findById(id) {
  return orders.find(order => order.id === id);
}

module.exports = {
  save,
  findById
};