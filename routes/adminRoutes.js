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

router.use(protect);
router.use(admin);

router.get("/stats", getStats);

router.get("/orders", getAllOrders);
router.put("/orders/:id", updateOrder);
router.delete("/orders/:id", deleteOrder);

router.get("/users", getAllUsers);
router.put("/users/:id/role", updateUserRole);

export default router;
