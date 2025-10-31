import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderId: {
      type: String,
      unique: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    customer: {
      name: {
        type: String,
        required: true,
      },
      email: {
        type: String,
        required: true,
      },
      phone: String,
    },
    service: {
      type: String,
      required: [true, "Please provide a service"],
      enum: [
        "Printing & Branding",
        "Food Delivery",
        "Recruitment & Hiring",
        "Real Estate",
        "Wedding Planning",
        "Spa & Wellness",
      ],
    },
    type: {
      type: String,
      required: [true, "Please provide a type"],
    },
    quantity: {
      type: Number,
      required: [true, "Please provide quantity"],
      min: [1, "Quantity must be at least 1"],
    },
    status: {
      type: String,
      enum: ["pending", "in-progress", "completed", "cancelled"],
      default: "pending",
    },
    price: {
      type: Number,
      required: [true, "Please provide a price"],
      min: [0, "Price cannot be negative"],
    },
    date: {
      type: Date,
      default: Date.now,
    },
    // Service-specific fields
    dimensions: String, // For Printing
    material: String, // For Printing
    cuisine: String, // For Food Delivery
    deliveryTime: String, // For Food Delivery
    position: String, // For Recruitment
    experience: String, // For Recruitment
    propertyType: String, // For Real Estate
    location: String, // For Real Estate
    venue: String, // For Wedding Planning
    guestCount: Number, // For Wedding Planning
    treatment: String, // For Spa & Wellness
    duration: String, // For Spa & Wellness

    notes: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Auto-generate order ID before saving
orderSchema.pre("save", async function (next) {
  if (!this.orderId) {
    // Generate order ID like ORD-001, ORD-002, etc.
    const count = await mongoose.model("Order").countDocuments();
    this.orderId = `ORD-${String(count + 1).padStart(3, "0")}`;
  }
  next();
});

const Order = mongoose.model("Order", orderSchema);

export default Order;
