const express = require("express");

const router = express.Router();

const orderController = require(
    "../controller/orderController"
);


// Get all orders

router.get(
    "/",
    orderController.getAllOrders
);


// Get order statistics & analytics metrics
router.get(
    "/stats",
    orderController.getDashboardStats
);


// Get one order using ID
router.get(
    "/:id",
    orderController.getOrderById
);


// Create a new order

router.post(
    "/",
    orderController.createOrder
);


// Update an order

router.put(
    "/:id",
    orderController.updateOrder
);


// Delete an order

router.delete(
    "/:id",
    orderController.deleteOrder
);


module.exports = router;