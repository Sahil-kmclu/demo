import mongoose, { Schema, type Document } from "mongoose";

export interface IReview {
    user: mongoose.Types.ObjectId;
    userName: string;
    userAvatar?: string;
    rating: number;
    title: string;
    comment: string;
    createdAt: Date;
}

export interface IProduct extends Document {
    name: string;
    slug: string;
    description: string;
    shortDescription: string;
    price: number;
    comparePrice?: number;
    discount: number;
    category: string;
    subcategory?: string;
    brand: string;
    images: string[];
    thumbnail: string;
    colors: { name: string; hex: string }[];
    sizes: string[];
    specifications: { key: string; value: string }[];
    stock: number;
    sold: number;
    rating: number;
    numReviews: number;
    reviews: IReview[];
    featured: boolean;
    trending: boolean;
    tags: string[];
    sku: string;
    weight?: number;
    dimensions?: { length: number; width: number; height: number };
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const ReviewSchema = new Schema<IReview>({
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true },
    userAvatar: { type: String },
    rating: { type: Number, required: true, min: 1, max: 5 },
    title: { type: String, required: true },
    comment: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
});

const ProductSchema = new Schema<IProduct>(
    {
        name: { type: String, required: true },
        slug: { type: String, required: true, unique: true },
        description: { type: String, required: true },
        shortDescription: { type: String, required: true },
        price: { type: Number, required: true },
        comparePrice: { type: Number },
        discount: { type: Number, default: 0 },
        category: { type: String, required: true, index: true },
        subcategory: { type: String },
        brand: { type: String, required: true },
        images: [{ type: String }],
        thumbnail: { type: String, required: true },
        colors: [{ name: String, hex: String }],
        sizes: [{ type: String }],
        specifications: [{ key: String, value: String }],
        stock: { type: Number, required: true, default: 0 },
        sold: { type: Number, default: 0 },
        rating: { type: Number, default: 0 },
        numReviews: { type: Number, default: 0 },
        reviews: [ReviewSchema],
        featured: { type: Boolean, default: false },
        trending: { type: Boolean, default: false },
        tags: [{ type: String }],
        sku: { type: String, required: true, unique: true },
        weight: { type: Number },
        dimensions: {
            length: { type: Number },
            width: { type: Number },
            height: { type: Number },
        },
        isActive: { type: Boolean, default: true },
    },
    { timestamps: true }
);

ProductSchema.index({ name: "text", description: "text", tags: "text" });

export default mongoose.models.Product ||
    mongoose.model<IProduct>("Product", ProductSchema);
