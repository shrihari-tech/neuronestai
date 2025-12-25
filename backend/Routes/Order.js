const express = require('express');
const Product = require('../Schema/Product');
const router = express.Router();
const  Order = require('../Schema/Order');
const auth = require('../middleware/authMiddleware');
//place new order
router.post('/placeOrder', async (req, res)=>{
    const {user, products, totalPrice} = req.body;
    const newOrder = new Order({
        user,
        products,
        totalPrice
    });
    newOrder.save();
    res.status(201).json({message: 'Order placed successfully'});
})

//get all orders
// router.get('/allOrders', async (req, res)=>{
//     const orders = await Order.find().populate('user').populate('products.product');
//     res.status(200).json(orders);
// });

// Get all orders
router.get('/allOrders', async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('orderBy', 'name email') // populate user info
      .populate('orderItems.product', 'name price image'); // populate product info

    res.status(200).json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});


router.get("/myOrders", auth, async (req, res) => {
  const orders = await Order.find({ orderBy: req.user._id })
    .sort({ createdAt: -1 });

  res.json(orders);
});


//get order by orderBy (user id)
router.get('/ordersByUser/:userId', async (req,res)=>{
    const {userId} = req.params;
    const orders = await Order.find({orderBy: userId}).populate('products.product');
    res.status(200).json(orders);
});


router.put("/:id/status", auth, async (req, res) => {
  try {
    const { orderStatus } = req.body;

    if (!orderStatus) {
      return res.status(400).json({ message: "orderStatus is required" });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.orderStatus = orderStatus;
    await order.save();

    res.status(200).json({
      message: "Order status updated",
      orderStatus: order.orderStatus
    });

  } catch (err) {
    console.error("STATUS UPDATE ERROR:", err);
    res.status(500).json({ message: "Failed to update order status" });
  }
});


//update order status
router.put('/updateOrderStatus/:id', async (req,res)=>{
    const {id} = req.params;
    const {status} = req.body;
    const updatedOrder = await Order.findByIdAndUpdate(id, {
        status
    }, {new: true});
    res.status(200).json(updatedOrder);
});

module.exports = router;