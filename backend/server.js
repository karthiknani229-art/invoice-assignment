const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const invoiceRoutes = require("./routes/invoiceRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/invoiceDB")
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log(err));

// test route
app.get("/", (req, res) => {
  res.send("🚀 API running...");
});

// ✅ VERY IMPORTANT
app.use("/api/invoices", invoiceRoutes);

app.listen(5000, () => {
  console.log("🔥 Server running on port 5000");
});
