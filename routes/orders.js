const express = require('express');
const orderService = require('../services/orderService');

const router = express.Router();

router.post('/', (req, res) => {
  try {
    const { customerId, items } = req.body;

    const order = orderService.createOrder(
      customerId,
      items
    );

    return res.status(201).json(order);
  } catch (error) {
    return res
      .status(error.status || 500)
      .json({
        error: error.message
      });
  }
});

router.get('/:id', (req, res) => {
  try {
    const id = Number(req.params.id);

    const order = orderService.getOrder(id);

    return res.json(order);
  } catch (error) {
    return res
      .status(error.status || 500)
      .json({
        error: error.message
      });
  }
});

module.exports = router;