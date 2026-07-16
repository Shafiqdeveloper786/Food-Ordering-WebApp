import { auth } from "@/auth";
import { redirect, notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import Order from "@/models/Order";
import Image from "next/image";
import Link from "next/link";
import OrderCountdown from "@/components/OrderCountdown";
import { allProducts } from "@/data";

const statusSteps = ["Pending", "Confirmed", "Preparing", "Out for Delivery", "Delivered"];

const getStepIndex = (status: string) => statusSteps.indexOf(status);

const getProductImage = (itemId: string) => {
  const prod = allProducts.find((p) => String(p.id) === String(itemId));
  return prod?.img || "/temporary/p1.png";
};

const getStatusStyles = (status: string) => {
  switch (status) {
    case "Pending":
      return "text-amber-600 bg-amber-50 border-amber-200";
    case "Confirmed":
      return "text-blue-600 bg-blue-50 border-blue-200";
    case "Preparing":
      return "text-purple-600 bg-purple-50 border-purple-200";
    case "Out for Delivery":
      return "text-orange-600 bg-orange-50 border-orange-200";
    case "Delivered":
      return "text-green-600 bg-green-50 border-green-200";
    case "Cancelled":
      return "text-red-600 bg-red-50 border-red-200";
    default:
      return "text-gray-600 bg-gray-50 border-gray-200";
  }
};

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  if (!session || !session.user || !session.user.id) {
    redirect("/login");
  }

  const { id } = await params;

  await connectToDatabase();

  const orderDoc = await Order.findById(id);
  if (!orderDoc) {
    notFound();
  }

  // Authorize: Only order owner or admin can view this page
  if (orderDoc.userId.toString() !== session.user.id && session.user.role !== "admin") {
    redirect("/orders");
  }

  const order = {
    id: orderDoc._id.toString(),
    createdAt: orderDoc.createdAt.toISOString(),
    status: orderDoc.status,
    totalAmount: orderDoc.totalAmount,
    deliveryAddress: orderDoc.deliveryAddress,
    phoneNumber: orderDoc.phoneNumber || "N/A", // Added phoneNumber extraction
    paymentMethod: orderDoc.paymentMethod,
    estimatedDeliveryMinutes: orderDoc.estimatedDeliveryMinutes,
    items: orderDoc.items.map((item: any) => ({
      itemId: item.itemId,
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      option: item.option || "",
    })),
  };

  const formattedDate = new Date(order.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const isLive = order.status !== "Delivered" && order.status !== "Cancelled";

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] p-4 lg:px-20 xl:px-40 text-red-500 bg-fuchsia-50/30">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        {/* BACK ACTION */}
        <div className="flex items-center justify-between">
          <Link
            href="/orders"
            className="text-sm font-bold uppercase hover:text-red-700 transition-colors flex items-center gap-2 cursor-pointer"
          >
            ← Back to My Orders
          </Link>
          <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
            Order Tracking Detail
          </span>
        </div>

        {/* MAIN TRACKING CARD */}
        <div className="bg-white border border-red-100 rounded-2xl overflow-hidden shadow-md">
          {/* HEADER */}
          <div className="p-6 bg-fuchsia-50/50 border-b border-red-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">
                Order Reference
              </span>
              <div className="flex items-center gap-3">
                <h1 className="font-extrabold text-2xl text-gray-800">
                  #ORD-{order.id.slice(-6).toUpperCase()}
                </h1>
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusStyles(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <span className="text-xs text-gray-400 font-medium">Placed on {formattedDate}</span>
            </div>

            {isLive && (
              <div className="flex items-center gap-3 bg-red-50 px-4 py-2.5 rounded-xl border border-red-100 self-start sm:self-center">
                <span className="text-2xl">⏱️</span>
                <div className="flex flex-col">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                    Est. Arrival
                  </span>
                  <OrderCountdown createdAt={order.createdAt} estimatedMinutes={order.estimatedDeliveryMinutes} />
                </div>
              </div>
            )}
          </div>

          {/* STATUS STEPPER */}
          {order.status !== "Cancelled" ? (
            <div className="p-6 border-b border-red-100 bg-gray-50/50">
              <p className="text-xs text-gray-400 font-extrabold uppercase tracking-wider mb-6 text-center sm:text-left">
                Delivery Progress
              </p>
              <div className="flex items-center justify-between relative max-w-xl mx-auto mb-4">
                <div className="absolute top-4 left-0 right-0 h-1 bg-gray-200 z-0" />
                <div
                  className="absolute top-4 left-0 h-1 bg-red-500 z-0 transition-all duration-500"
                  style={{
                    width: `${(getStepIndex(order.status) / (statusSteps.length - 1)) * 100}%`,
                  }}
                />
                {statusSteps.map((step, idx) => {
                  const isCompleted = idx <= getStepIndex(order.status);
                  return (
                    <div key={step} className="flex flex-col items-center gap-2 z-10">
                      <div
                        className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-extrabold border-2 transition-all duration-300 ${
                          isCompleted
                            ? "bg-red-500 border-red-500 text-white shadow-md scale-105"
                            : "bg-white border-gray-300 text-gray-300"
                        }`}
                      >
                        {isCompleted ? "✓" : idx + 1}
                      </div>
                      <span
                        className={`text-[8px] sm:text-[10px] text-center font-bold max-w-[55px] sm:max-w-[70px] ${
                          isCompleted ? "text-red-500" : "text-gray-400"
                        }`}
                      >
                        {step}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="p-6 border-b border-red-100 bg-red-50/40 text-center">
              <p className="text-red-600 font-extrabold text-sm uppercase tracking-wide">
                ⚠️ This order was cancelled
              </p>
              <p className="text-xs text-gray-400 mt-1">
                If you believe this is an error, please reach out to our customer support.
              </p>
            </div>
          )}

          {/* ITEM BREAKDOWN */}
          <div className="p-6">
            <h2 className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-4 border-b border-red-100 pb-2">
              Items Ordered
            </h2>
            <div className="flex flex-col gap-4">
              {order.items.map((item: any, idx: number) => (
                <div key={idx} className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="relative w-14 h-14 bg-red-50 rounded-xl p-1.5 border border-red-100 flex-shrink-0">
                      <Image
                        src={getProductImage(item.itemId)}
                        alt={item.name}
                        fill
                        className="object-contain p-0.5"
                      />
                    </div>
                    <div>
                      <p className="font-extrabold text-gray-800 text-sm uppercase tracking-wide">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-400 font-medium">
                        {item.option ? `Option: ${item.option} | ` : ""}Quantity: {item.quantity}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-extrabold text-gray-800 text-sm">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <p className="text-[10px] text-gray-400 font-semibold">
                      ${item.price.toFixed(2)} each
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ORDER FOOTER & DETAILS */}
          <div className="p-6 bg-fuchsia-50/20 border-t border-red-100 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-3">
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">
                  Delivery Address
                </span>
                <span className="text-sm font-semibold text-gray-700 block mt-1">
                  {order.deliveryAddress}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">
                  Contact Number
                </span>
                <a href={`tel:${order.phoneNumber}`} className="text-sm font-semibold text-red-500 hover:text-red-700 underline block mt-1 transition-all">
                  {order.phoneNumber}
                </a>
              </div>
              <div>
                <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">
                  Payment Method
                </span>
                <span className="text-sm font-bold text-gray-600 mt-1 block">
                  {order.paymentMethod === "COD" ? "💵 Cash on Delivery (COD)" : `💳 Credit Card (${order.paymentMethod})`}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-2 bg-red-50/25 p-4 rounded-xl border border-red-100/50 justify-center">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>Subtotal</span>
                <span>${order.totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                <span>Delivery Fee</span>
                <span className="text-green-600 font-bold">FREE</span>
              </div>
              <div className="border-t border-dashed border-red-200 my-1" />
              <div className="flex items-center justify-between font-extrabold text-red-500 text-lg">
                <span>Grand Total</span>
                <span>${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
