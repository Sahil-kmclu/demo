import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Product from "@/models/Product";

export async function GET(req: NextRequest) {
    try {
        await dbConnect();
        const { searchParams } = new URL(req.url);

        const category = searchParams.get("category");
        const search = searchParams.get("search");
        const sort = searchParams.get("sort") || "popular";
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "12");

        const query: Record<string, unknown> = { isActive: true };

        if (category) query.category = category;
        if (search) {
            query.$text = { $search: search };
        }

        let sortQuery: Record<string, 1 | -1> = {};
        switch (sort) {
            case "price-low": sortQuery = { price: 1 }; break;
            case "price-high": sortQuery = { price: -1 }; break;
            case "rating": sortQuery = { rating: -1 }; break;
            case "newest": sortQuery = { createdAt: -1 }; break;
            default: sortQuery = { sold: -1 }; break;
        }

        const total = await Product.countDocuments(query);
        const products = await Product.find(query)
            .sort(sortQuery)
            .skip((page - 1) * limit)
            .limit(limit)
            .lean();

        return NextResponse.json({
            products,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        });
    } catch (error: unknown) {
        console.error("Products GET error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        await dbConnect();
        const body = await req.json();

        const product = await Product.create(body);
        return NextResponse.json(product, { status: 201 });
    } catch (error: unknown) {
        console.error("Products POST error:", error);
        return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
    }
}
