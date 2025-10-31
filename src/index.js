import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "../config/db.js";

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(cors()); // Enable CORS for frontend
app.use(express.json({ limit: "50mb" })); // Parse JSON bodies with 50MB limit
app.use(express.urlencoded({ extended: true, limit: "50mb" })); // Parse URL-encoded bodies with 50MB limit

// Basic route
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to Unifyr API",
    version: "1.0.0",
    status: "active",
  });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Import routes
import authRoutes from "../routes/authRoutes.js";
import orderRoutes from "../routes/orderRoutes.js";
import adminRoutes from "../routes/adminRoutes.js";

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: "Something went wrong!",
    error: process.env.NODE_ENV === "development" ? err.message : {},
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found",
    path: req.originalUrl,
  });
});

const Port = process.env.PORT || 3000;

app.listen(Port, () => {
  console.log(`🚀 Server Running on Port: ${Port}`);
  console.log(`📍 http://localhost:${Port}`);
});
