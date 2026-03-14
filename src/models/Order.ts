import mongoose, { Schema, type Document } from "mongoose";

export interface IOrderItem {
    product: mongoose.Types.ObjectId;
    name: string;
    image: string;
    price: number;
    quantity: number;
    color?: string;
    size?: string;
}

export interface IOrder extends Document {
    user: mongoose.Types.ObjectId;
    orderNumber: string;
    items: IOrderItem[];
    shippingAddress: {
        name: string;
        street: string;
        city: string;
        state: string;
        zip: string;
        country: string;
        phone: string;
    };
    paymentMethod: string;
    paymentResult?: {
        id: string;
        status: string;
        email: string;
    };
    subtotal: number;
    shippingCost: number;
    tax: number;
    discount: number;
    total: number;
    couponCode?: string;
    status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
    isPaid: boolean;
    paidAt?: Date;
    isDelivered: boolean;
    deliveredAt?: Date;
    trackingNumber?: string;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}

const OrderItemSchema = new Schema<IOrderItem>({
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    color: { type: String },
    size: { type: String },
});

const OrderSchema = new Schema<IOrder>(
    {
        user: { type: Schema.Types.ObjectId, ref: "User", required: true },
        orderNumber: { type: String, required: true, unique: true },
        items: [OrderItemSchema],
        shippingAddress: {
            name: { type: String, required: true },
            street: { type: String, required: true },
            city: { type: String, required: true },
            state: { type: String, required: true },
            zip: { type: String, required: true },
            country: { type: String, required: true },
            phone: { type: String, required: true },
        },
        paymentMethod: { type: String, required: true },
        paymentResult: {
            id: { type: String },
            status: { type: String },
            email: { type: String },
        },
        subtotal: { type: Number, required: true },
        shippingCost: { type: Number, required: true, default: 0 },
        tax: { type: Number, required: true, default: 0 },
        discount: { type: Number, default: 0 },
        total: { type: Number, required: true },
        couponCode: { type: String },
        status: {
            type: String,
            enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
            default: "pending",
        },
        isPaid: { type: Boolean, default: false },
        paidAt: { type: Date },
        isDelivered: { type: Boolean, default: false },
        deliveredAt: { type: Date },
        trackingNumber: { type: String },
        notes: { type: String },
    },
    { timestamps: true }
);

export default mongoose.models.Order ||
    mongoose.model<IOrder>("Order", OrderSchema);
