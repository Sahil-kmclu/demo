import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Order from "@/models/Order";

export async function GET() {
    try {
        await dbConnect();
        const orders = await Order.find({}).sort({ createdAt: -1 }).lean();
        return NextResponse.json({ orders });
    } catch (error: unknown) {
        console.error("Orders GET error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const body = await req.json();

        const orderNumber = `LXM-${Date.now().toString().slice(-8)}`;
        const order = await Order.create({ ...body, orderNumber });

        return NextResponse.json(order, { status: 201 });
    } catch (error: unknown) {
        console.error("Orders POST error:", error);
        return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }
}
