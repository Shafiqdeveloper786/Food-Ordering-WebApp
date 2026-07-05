import mongoose, { Schema, model, models } from "mongoose";

const OrderItemSchema = new Schema({
  itemId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  option: { type: String }, // e.g. Small, Medium, Large
});

const OrderSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    items: { type: [OrderItemSchema], required: true },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Preparing",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },
    deliveryAddress: { type: String, required: true },
    phoneNumber: { type: String, required: true }, // Added field for phone number
    paymentMethod: { type: String, default: "COD" },
    estimatedDeliveryMinutes: { type: Number, default: 45 },
  },
  {
    timestamps: true,
  }
);

export const Order = models.Order || model("Order", OrderSchema);
export default Order;
