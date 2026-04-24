const Razorpay = require('razorpay');
const crypto = require('crypto');

const { startChair } = require('../services/chairService');

const razorpay = new Razorpay({
  key_id: process.env.RZP_KEY,
  key_secret: process.env.RZP_SECRET
});

exports.createOrder = async (req, res) => {
  try {
    const { chair_id, minutes, amount } = req.body;

    const order = await razorpay.orders.create({
      amount: amount * 100,
      currency: "INR",
      receipt: "rcpt_" + Date.now()
    });

    res.json(order);
  } catch (err) {
    res.status(500).send(err);
  }
};

exports.verifyPayment = (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      chair_id,
      minutes
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expected = crypto
      .createHmac('sha256', process.env.RZP_SECRET)
      .update(body)
      .digest('hex');

    if (expected === razorpay_signature) {

      startChair(chair_id, minutes);

      res.json({ status: "success" });

    } else {
      res.status(400).json({ status: "invalid signature" });
    }

  } catch (err) {
    res.status(500).send(err);
  }
};