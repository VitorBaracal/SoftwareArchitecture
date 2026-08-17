const express = require('express');
const ordersRoutes = require('./routes/orders');

const app = express();

app.use(express.json());

app.use('/orders', ordersRoutes);

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Layered Orders Service running on port ${PORT}`);
});

module.exports = app;