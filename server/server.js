
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");
const paymentRoutes = require("./paymentRoutes");
const adminRoutes = require("./adminRoutes");

const app = express();

// CORS CONFIGURATION
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://127.0.0.1:5173",
      "http://127.0.0.1:5174",
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// MIDDLEWARE
app.use(express.json());

// HOME ROUTE
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Kivu Taste Restaurant API",
    status: "Server is running",
  });
});

// TEST ROUTE
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Kivu Taste API is working!",
  });
});

// PAYMENT ROUTES
app.use("/api/payments", paymentRoutes);

// ADMINISTRATOR ROUTES
app.use("/api/admins", adminRoutes);

// NOT FOUND ROUTE
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

// START SERVER
const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    console.log("Connecting to MongoDB...");

    await connectDB();

    console.log("MongoDB connection completed.");

    await adminRoutes.initializeSuperAdmin();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
      console.log("Administrator routes are ready.");
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
