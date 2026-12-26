import { NextResponse } from "next/server";
import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  customer: String,
  items: Array,
  subtotal: Number,
  createdAt: { type: Date, default: Date.now },
});

const Order = mongoose.models.Order || mongoose.model("Order", OrderSchema);

export async function POST(request) {
  try {
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(process.env.MONGODB_URI);
    }

    const body = await request.json();
    const newOrder = await Order.create(body);

    return NextResponse.json({ success: true, order: newOrder }, { status: 201 });
  } catch (error) {
    console.error("Order error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
