const Rajorpay = require('razorpay');
require('dotenv').config();

const keyId = process.env.RAZORPAY_KEY;
const keySecret = process.env.RAZORPAY_SECRET;

exports.instance = keyId && keySecret
    ? new Rajorpay({
        key_id: keyId,
        key_secret: keySecret
    })
    : null;