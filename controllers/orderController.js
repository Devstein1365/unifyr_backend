import Order from "../models/Order.js";

// @desc    Create new order
// @route   POST /api/orders
// @access  Protected
export const createOrder = async (req, res) => {
  try {
    console.log("📦 Creating order with data:", req.body);
    console.log("👤 User:", req.user.name, req.user.email);

    const {
      service,
      type,
      quantity,
      price,
      notes,
      printType,
      material,
      deliveryTime,
      salaryRange,
      propertyType,
      budget,
    } = req.body;

    // Validate required fields
    if (!service || !type || !quantity || !price) {
      console.log("❌ Missing required fields");
      return res.status(400).json({
        success: false,
        message: "Please provide service, type, quantity, and price",
        received: { service, type, quantity, price },
      });
    }

    // Create order data
    const orderData = {
      user: req.user._id,
      customer: {
        name: req.user.name,
        email: req.user.email,
        phone: req.user.phone || "",
      },
      service,
      type,
      quantity,
      price,
      notes: notes || "",
    };

    // Add service-specific fields only if they exist
    if (printType) orderData.printType = printType;
    if (material) orderData.material = material;
    if (deliveryTime) orderData.deliveryTime = deliveryTime;
    if (salaryRange) orderData.salaryRange = salaryRange;
    if (propertyType) orderData.propertyType = propertyType;
    if (budget) orderData.budget = budget;

    console.log("💾 Saving order:", orderData);

    // Create order with user info
    const order = await Order.create(orderData);

    console.log("✅ Order created successfully:", order.orderId);

    res.status(201).json({
      success: true,
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    console.error("❌ Error creating order:", error.message);
    console.error("Full error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create order",
      error: error.message,
    });
  }
};

// @desc    Get user's orders
// @route   GET /api/orders
// @access  Protected
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
      error: error.message,
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Protected
export const getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this order",
      });
    }

    res.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error("Error fetching order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch order",
      error: error.message,
    });
  }
};

// @desc    Update order
// @route   PUT /api/orders/:id
// @access  Protected
export const updateOrder = async (req, res) => {
  try {
    let order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this order",
      });
    }

    order = await Order.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.json({
      success: true,
      message: "Order updated successfully",
      order,
    });
  } catch (error) {
    console.error("Error updating order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update order",
      error: error.message,
    });
  }
};

// @desc    Delete order
// @route   DELETE /api/orders/:id
// @access  Protected
export const deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Check if user owns the order
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this order",
      });
    }

    await Order.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Order deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete order",
      error: error.message,
    });
  }
};

// @desc    Get order invoice
// @route   GET /api/orders/:id/invoice
// @access  Protected
export const getInvoice = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found",
      });
    }

    // Check if user owns the order
    if (order.user._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to view this invoice",
      });
    }

    res.json({
      success: true,
      invoice: {
        orderId: order.orderId,
        date: order.date,
        customer: order.customer,
        service: order.service,
        type: order.type,
        quantity: order.quantity,
        price: order.price,
        status: order.status,
        notes: order.notes,
      },
    });
  } catch (error) {
    console.error("Error fetching invoice:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch invoice",
      error: error.message,
    });
  }
};

// @desc    Get bulk invoices
// @route   POST /api/orders/bulk-invoices
// @access  Protected
export const getBulkInvoices = async (req, res) => {
  try {
    const { orderIds } = req.body;

    if (!orderIds || !Array.isArray(orderIds) || orderIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide an array of order IDs",
      });
    }

    const orders = await Order.find({
      _id: { $in: orderIds },
      user: req.user._id,
    });

    const invoices = orders.map((order) => ({
      orderId: order.orderId,
      date: order.date,
      customer: order.customer,
      service: order.service,
      type: order.type,
      quantity: order.quantity,
      price: order.price,
      status: order.status,
      notes: order.notes,
    }));

    res.json({
      success: true,
      count: invoices.length,
      invoices,
    });
  } catch (error) {
    console.error("Error fetching bulk invoices:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch invoices",
      error: error.message,
    });
  }
};
