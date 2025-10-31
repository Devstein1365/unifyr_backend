import express from "express";
import {
  getStats,
  getAllOrders,
  updateOrder,
  deleteOrder,
  getAllUsers,
  updateUserRole,
} from "../controllers/adminController.js";
import { protect, admin } from "../middlewares/auth.js";

const router = express.Router();

// All routes require authentication and admin role
router.use(protect);
router.use(admin);

// Stats route
router.get("/stats", getStats);

// Order management routes
router.get("/orders", getAllOrders);
router.put("/orders/:id", updateOrder);
router.delete("/orders/:id", deleteOrder);

// User management routes
router.get("/users", getAllUsers);
router.put("/users/:id/role", updateUserRole);

export default router;
