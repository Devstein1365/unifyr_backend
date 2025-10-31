import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../models/User.js";

dotenv.config();

const makeAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const adminEmail = "admin@unifyr.com";
    const adminPassword = "admin2025";

    let user = await User.findOne({ email: adminEmail });

    if (user) {
      user.role = "admin";
      await user.save();
      console.log("✅ Existing user upgraded to admin!");
    } else {
      user = await User.create({
        name: "Admin",
        email: adminEmail,
        password: adminPassword,
        role: "admin",
      });
      console.log("✅ New admin user created!");
    }

    console.log(`\n📋 Admin Details:`);
    console.log(`   Email: ${user.email}`);
    console.log(`   Name: ${user.name}`);
    console.log(`   Role: ${user.role}`);
    console.log(`   Password: admin2025`);
    console.log("\n🎉 You can now login as admin!");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

makeAdmin();
