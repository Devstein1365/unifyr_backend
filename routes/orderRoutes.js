import express from "express";
import {
  createOrder,
  getUserOrders,
  getOrder,
  updateOrder,
  deleteOrder,
  getInvoice,
  getBulkInvoices,
} from "../controllers/orderController.js";
import { protect } from "../middlewares/auth.js";

const router = express.Router();

// All routes require authentication
router.use(protect);

// Order routes
router.route("/").post(createOrder).get(getUserOrders);

router.post("/bulk-invoices", getBulkInvoices);

router.route("/:id").get(getOrder).put(updateOrder).delete(deleteOrder);

router.get("/:id/invoice", getInvoice);

export default router;
