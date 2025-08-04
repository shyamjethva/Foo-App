const express = require('express');

const authMiddleware = require('../middleware/authMiddleware')
const { orderplaceController, OrderStatusController, cancelOrderController } = require('../controllers/OrderController');
const AdminMiddleware = require('../middleware/AdminMiddleware');



const router = express.Router()

//order place
router.post('/orderplace', authMiddleware, orderplaceController)

//order status
router.post('/orderstatus/:id', authMiddleware, AdminMiddleware, OrderStatusController)

//cancle order
router.post('/cancle/:id', authMiddleware, cancelOrderController)

module.exports = router