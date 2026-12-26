import { NextResponse } from "next/server";
import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  lastLogin: { type: Date, default: Date.now },
});

const User = mongoose.models.User || mongoose.model("User", UserSchema);

export async function POST(request) {
  try {
    const { name, email, phone, address } = await request.json();

    if (!name || !email || !phone || !address) {
      return NextResponse.json({ error: "All fields are required." }, { status: 400 });
    }

    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGODB_URI);
    }

    const user = await User.findOneAndUpdate(
      { email },
      { name, email, phone, address, lastLogin: new Date() },
      { new: true, upsert: true }
    );

    return NextResponse.json({ message: "User saved", user }, { status: 200 });
  } catch (error) {
    console.error("Login DB error:", error);
    return NextResponse.json({ error: "Failed to save user." }, { status: 500 });
  }
}
