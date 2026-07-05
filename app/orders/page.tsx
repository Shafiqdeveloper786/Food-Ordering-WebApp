import { auth } from "@/auth";
import { redirect } from "next/navigation";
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

export default async function OrdersPage() {
  const session = await auth();
  if (!session || !session.user || !session.user.id) {
    redirect("/login");
  }

  await connectToDatabase();

  const rawOrders = await Order.find({ userId: session.user.id }).sort({ createdAt: -1 });

  const orders = rawOrders.map((order) => {
    const plain = order.toObject();
    return {
      id: plain._id.toString(),
      createdAt: plain.createdAt.toISOString(),
      status: plain.status,
      totalAmount: plain.totalAmount,
      deliveryAddress: plain.deliveryAddress,
      phoneNumber: plain.phoneNumber || "N/A", // Extracted phoneNumber
      paymentMethod: plain.paymentMethod,
      estimatedDeliveryMinutes: plain.estimatedDeliveryMinutes,
      items: plain.items.map((item: any) => ({
        itemId: item.itemId,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        option: item.option || "",
      })),
    };
  });

  return (
    <div className="min-h-[calc(100vh-6rem)] md:min-h-[calc(100vh-9rem)] p-4 lg:px-20 xl:px-40 text-red-500 bg-fuchsia-50/30">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold uppercase mb-8 border-b-2 border-red-200 pb-4 flex justify-between items-center">
          <span>My Orders</span>
          <span className="text-sm font-normal normal-case text-gray-400">
            {orders.length} order(s) placed
          </span>
        </h1>

        {orders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-red-100 shadow-sm flex flex-col items-center gap-4">
            <span className="text-5xl">🛍️</span>
            <p className="text-gray-500 font-medium">You haven&apos;t placed any orders yet!</p>
            <Link href="/menu" className="bg-red-500 hover:bg-red-600 text-white px-6 py-2.5 rounded-full font-bold uppercase text-sm transition-colors shadow-md">
              Explore Menu
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-8">
            {orders.map((order) => {
              const formattedDate = new Date(order.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });
              const isLive = order.status !== "Delivered" && order.status !== "Cancelled";

              return (
                <div
                  key={order.id}
                  className="bg-white border border-red-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  {/* ORDER HEADER */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 bg-fuchsia-50/40 border-b border-red-100">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-lg text-gray-800">
                          #ORD-{order.id.slice(-6).toUpperCase()}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusStyles(order.status)}`}>
                          {order.status}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400 font-medium">{formattedDate}</span>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6">
                      <div className="flex flex-col sm:items-end">
                        <span className="text-xs text-gray-400 font-medium">Total Amount</span>
                        <span className="font-extrabold text-lg text-red-500">
                          ${order.totalAmount.toFixed(2)}
                        </span>
                      </div>
                      <Link
                        href={`/orders/${order.id}`}
                        className="bg-red-500 hover:bg-red-600 text-white text-xs font-bold uppercase px-4 py-2.5 rounded-xl transition-colors tracking-wider shadow-sm"
                      >
                        Track Order
                      </Link>
                    </div>
                  </div>

                  {/* ORDER ITEMS */}
                  <div className="p-4 flex flex-col gap-4">
                    <div className="flex flex-col gap-3">
                      {order.items.map((item: any, idx: number) => (
                        <div key={idx} className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 flex-shrink-0 bg-red-50 rounded-lg p-1 border border-red-50">
                              <Image
                                src={getProductImage(item.itemId)}
                                alt={item.name}
                                fill
                                className="object-contain p-0.5"
                              />
                            </div>
                            <div>
                              <p className="font-bold text-gray-800 text-sm uppercase">
                                {item.name}
                              </p>
                              <p className="text-xs text-gray-400">
                                {item.option ? `${item.option} × ` : ""} {item.quantity}
                              </p>
                            </div>
                          </div>
                          <span className="font-bold text-gray-700 text-sm">
                            ${(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* LIVE COUNTDOWN & DELIVERY DETAILS */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-3 border-t border-dashed border-red-100">
                      <div className="text-xs text-gray-500 flex flex-col gap-1 max-w-sm">
                        <div>
                          <span className="font-bold text-gray-600 mr-1">Delivery Address:</span>
                          <span className="text-gray-700">{order.deliveryAddress}</span>
                        </div>
                        <div>
                          <span className="font-bold text-gray-600 mr-1">Contact Number:</span>
                          <a href={`tel:${order.phoneNumber}`} className="text-red-500 hover:text-red-700 underline transition-all">
                            {order.phoneNumber}
                          </a>
                        </div>
                      </div>

                      {isLive && (
                        <div className="flex items-center gap-2 bg-red-50 px-3.5 py-1.5 rounded-xl border border-red-100 self-start sm:self-center">
                          <span className="text-xl">⏱️</span>
                          <div className="flex flex-col">
                            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Est. Delivery</span>
                            <OrderCountdown createdAt={order.createdAt} estimatedMinutes={order.estimatedDeliveryMinutes} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* PROGRESS TRACKER */}
                  {order.status !== "Cancelled" && (
                    <div className="p-4 bg-gray-50/50 border-t border-red-50">
                      <div className="flex items-center justify-between relative max-w-xl mx-auto my-2">
                        <div className="absolute top-3.5 left-0 right-0 h-1 bg-gray-200 z-0" />
                        <div
                          className="absolute top-3.5 left-0 h-1 bg-red-500 z-0 transition-all duration-500"
                          style={{
                            width: `${(getStepIndex(order.status) / (statusSteps.length - 1)) * 100}%`,
                          }}
                        />
                        {statusSteps.map((step, idx) => {
                          const isCompleted = idx <= getStepIndex(order.status);
                          return (
                            <div key={step} className="flex flex-col items-center gap-1.5 z-10">
                              <div
                                className={`w-5 h-5 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[9px] sm:text-xs font-bold border-2 transition-all duration-300 ${
                                  isCompleted
                                    ? "bg-red-500 border-red-500 text-white shadow-sm"
                                    : "bg-white border-gray-300 text-gray-300"
                                }`}
                              >
                                {isCompleted ? "✓" : idx + 1}
                              </div>
                              <span
                                className={`text-[8px] sm:text-[10px] text-center font-bold max-w-[50px] sm:max-w-[65px] ${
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
                  )}

                  {order.status === "Cancelled" && (
                    <div className="p-4 bg-red-50/30 border-t border-red-100 text-center">
                      <p className="text-red-500 text-xs font-bold uppercase tracking-wider">
                        ❌ This order was cancelled. Please contact support for assistance.
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}