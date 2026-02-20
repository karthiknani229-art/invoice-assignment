const express = require("express");
const router = express.Router();

const Invoice = require("../models/Invoice");
const InvoiceLine = require("../models/InvoiceLine");
const Payment = require("../models/Payment");
console.log("Payment model:", Payment);

router.get("/:id", async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id);
    const lines = await InvoiceLine.find({ invoiceId: req.params.id });
    const payments = await Payment.find({ invoiceId: req.params.id });

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json({
      invoice,
      lineItems: lines,
      payments,
      total: invoice.total,
      amountPaid: invoice.amountPaid,
      balanceDue: invoice.balanceDue
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post("/:id/payments", async (req, res) => {
  try {
    const { amount } = req.body;

    const invoice = await Invoice.findById(req.params.id);

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    if (amount <= 0) {
      return res.status(400).json({ message: "Amount must be > 0" });
    }

    if (amount > invoice.balanceDue) {
      return res.status(400).json({ message: "Overpayment not allowed" });
    }


    await Payment.create({
      invoiceId: invoice._id,
      amount,
      paymentDate: new Date()
    });


    invoice.amountPaid += amount;
    invoice.balanceDue = invoice.total - invoice.amountPaid;

    if (invoice.balanceDue === 0) {
      invoice.status = "PAID";
    }

    await invoice.save();

    res.json({ message: "Payment added successfully" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/archive/:id", async (req, res) => {
  try {
    await Invoice.findByIdAndUpdate(req.params.id, { isArchived: true });
    res.json({ message: "Invoice archived" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.post("/restore/:id", async (req, res) => {
  try {
    await Invoice.findByIdAndUpdate(req.params.id, { isArchived: false });
    res.json({ message: "Invoice restored" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
