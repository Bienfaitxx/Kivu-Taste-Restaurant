
const express = require("express");
const crypto = require("crypto");
const Payment = require("./models/Payment");

const router = express.Router();

const paymentMethods = [
  "MTN MoMoPay",
  "MTN MoMo",
  "Airtel Money",
];

// Reba niba DEMO mode ikora
console.log(
  "PAYMENT DEMO MODE:",
  process.env.PAYMENT_DEMO_MODE
);

// 1. Gutangiza ubwishyu
router.post("/initiate", async (req, res) => {
  try {
    const { orderId, amount, phone, method } = req.body || {};

    if (!orderId || !amount || !phone || !method) {
      return res.status(400).json({
        success: false,
        message: "Please provide all payment details.",
      });
    }

    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment amount.",
      });
    }

    if (!paymentMethods.includes(method)) {
      return res.status(400).json({
        success: false,
        message: "Unsupported payment method.",
      });
    }

    // Kunoza nimero ya telefone
    let cleanPhone = String(phone).replace(/[\s-]/g, "");

    // Guhindura +250 mo 250
    if (cleanPhone.startsWith("+")) {
      cleanPhone = cleanPhone.substring(1);
    }

    // Kwemeza nimero zo mu Rwanda
    const validPhone =
      /^(07[2389]\d{7}|2507[2389]\d{7})$/;

    if (!validPhone.test(cleanPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid Rwanda phone number.",
      });
    }

    const payment = await Payment.create({
      reference: crypto.randomUUID(),
      orderId: String(orderId),
      amount: numericAmount,
      phone: cleanPhone,
      method,
      status: "PENDING",
    });

    return res.status(201).json({
      success: true,
      mode: "DEMO",
      message:
        "Demo payment created. No real money has been transferred.",
      payment,
    });
  } catch (error) {
    console.error("Payment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to save payment request.",
    });
  }
});

// 2. Kwemeza ubwishyu bwa DEMO
router.post("/demo/confirm/:reference", async (req, res) => {
  try {
    if (process.env.PAYMENT_DEMO_MODE !== "true") {
      return res.status(403).json({
        success: false,
        message: "Demo payment confirmation is disabled.",
      });
    }

    const payment = await Payment.findOne({
      reference: req.params.reference,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found.",
      });
    }

    if (payment.status !== "PENDING") {
      return res.status(400).json({
        success: false,
        message: "This payment is not pending.",
        status: payment.status,
      });
    }

    payment.status = "SUCCESSFUL";
    await payment.save();

    return res.status(200).json({
      success: true,
      mode: "DEMO",
      message:
        "Demo payment marked as successful. No real money was transferred.",
      payment,
    });
  } catch (error) {
    console.error("Demo Confirmation Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to confirm demo payment.",
    });
  }
});

// 3. Kureba ubwishyu bwose
router.get("/", async (req, res) => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      mode: "DEMO",
      count: payments.length,
      payments,
    });
  } catch (error) {
    console.error("Get All Payments Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve payments.",
    });
  }
});

// 4. Kureba ubwishyu ukoresheje Reference
router.get("/:reference", async (req, res) => {
  try {
    const payment = await Payment.findOne({
      reference: req.params.reference,
    });

    if (!payment) {
      return res.status(404).json({
        success: false,
        message: "Payment not found.",
      });
    }

    return res.status(200).json({
      success: true,
      mode: "DEMO",
      payment,
    });
  } catch (error) {
    console.error("Find Payment Error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve payment.",
    });
  }
});

module.exports = router;
