require("dotenv").config();
const express = require("express");
const Razorpay = require("razorpay");
const crypto = require("crypto");
const Order = require("../Schema/Order");
const auth = require("../middleware/authMiddleware");

const router = express.Router();
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});



router.post("/verify", auth, async (req, res) => {
  try {
    console.log("USER FROM AUTH:", req.user);
    console.log("VERIFY BODY:", req.body);

    const {
      razorpay_payment_id,
      razorpay_order_id,
      razorpay_signature,
      cart,
      totalAmount
    } = req.body;

    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "User not authenticated" });
    }

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Invalid payment signature" });
    }

    const order = new Order({
      orderBy: req.user._id, // ✅ NOW THIS WILL EXIST

      orderItems: cart.map(item => ({
        product: item._id,
        name: item.name,
        price: item.price,
        qty: item.qty,
        image: item.image
      })),

      totalAmount,

      paymentInfo: {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature
      }
    });

    await order.save();

    res.status(201).json({
      message: "Order placed successfully",
      order
    });

  } catch (err) {
    console.error("VERIFY ERROR:", err);
    res.status(500).json({ message: "Payment verification failed" });
  }
});



// CREATE ORDER
router.post("/create-order", async (req, res) => {
  try {
    const { amount } = req.body;

    const order = await razorpay.orders.create({
      amount: Number(amount), // INR → paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    });

    res.status(200).json(order);
  } catch (err) {
    res.status(500).json({ message: "Payment failed", error: err });
  }
});

module.exports = router;
