import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // Only show host in development, show generic message in production
    if (process.env.NODE_ENV === "development") {
      console.log(`MongoDB Connected: ${conn.connection.host}`);
    } else {
      console.log("MongoDB Connected Successfully");
    }
  } catch (error) {
    console.error("MongoDB Connection Failed");
    // Only show detailed error in development
    if (process.env.NODE_ENV === "development") {
      console.error(`Error: ${error.message}`);
    }
    process.exit(1);
  }
};

export default connectDB;
