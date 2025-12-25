import axios from "axios";
import { useEffect, useState } from "react";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          "http://localhost:3000/orders/myOrders",
          {
            headers: {
              Authorization: `Bearer ${sessionStorage.getItem("token")}`
            }
          }
        );
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <p className="p-6">Loading orders...</p>;
  }

  if (orders.length === 0) {
    return <p className="p-6">No orders found</p>;
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Orders</h2>

      {orders.map((order) => (
        <div
          key={order._id}
          className="border rounded-lg p-4 mb-4 shadow-sm"
        >
          {/* Order Header */}
          <div className="flex justify-between mb-2">
            <p className="font-semibold">
              Order ID: <span className="text-gray-600">{order._id}</span>
            </p>
            <p className="text-green-600 font-semibold">
              {order.orderStatus}
            </p>
          </div>

          <p className="text-sm text-gray-500 mb-3">
            Ordered on: {new Date(order.createdAt).toLocaleDateString()}
          </p>

          {/* Order Items */}
          {order.orderItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 border-t pt-3 mt-3"
            >
              <img
                src={`http://localhost:3000/uploads/${item.image}`}
                alt={item.name}
                className="w-16 h-16 object-cover rounded"
              />

              <div className="flex-1">
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">
                  ₹{item.price} × {item.qty}
                </p>
              </div>

              <p className="font-semibold">
                ₹{item.price * item.qty}
              </p>
            </div>
          ))}

          {/* Total */}
          <div className="text-right mt-4 font-bold">
            Total: ₹{order.totalAmount}
          </div>
        </div>
      ))}
    </div>
  );
}
