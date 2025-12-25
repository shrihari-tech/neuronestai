import axios from "axios";
import { useEffect, useState } from "react";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [editingOrder, setEditingOrder] = useState(null); // track which order is being edited
  const [newStatus, setNewStatus] = useState("");

  // Fetch orders
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get("http://localhost:3000/orders/allOrders", {
          headers: {
            Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          },
        });
        setOrders(data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      }
    };

    fetchOrders();
  }, []);

const updateStatus = async (orderId) => {
  if (!newStatus) {
    alert("Please select a valid order status");
    return;
  }

  try {
    const { data } = await axios.put(
      `http://localhost:3000/orders/${orderId}/status`,
      { orderStatus: newStatus },
      {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
        },
      }
    );

    setOrders((prev) =>
      prev.map((o) =>
        o._id === orderId ? { ...o, orderStatus: data.orderStatus } : o
      )
    );

    setEditingOrder(null);
    setNewStatus("");
    alert("Order status updated!");
  } catch (err) {
    console.error("Failed to update order status:", err);
    alert("Failed to update status");
  }
};


  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Orders</h2>

      {orders.length === 0 && <p>No orders placed yet.</p>}

      {orders.map((order) => (
        <div key={order._id} className="border p-4 mb-4 rounded shadow">
          <p>
            <strong>Order ID:</strong> {order._id}
          </p>
          <p>
            <strong>Status:</strong> {order.orderStatus}
          </p>
          <p>
            <strong>Placed By:</strong> {order.orderBy?.name} ({order.orderBy?.email})
          </p>
          <p>
            <strong>Total Amount:</strong> ₹{order.totalAmount}
          </p>

          <div className="mt-2">
            <h4 className="font-semibold mb-1">Items:</h4>
            {order.orderItems.map((item) => (
              <div key={item.product._id} className="flex items-center mb-2">
                <img
                  src={`http://localhost:3000/uploads/${item.product.image}`}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded mr-4"
                />
                <div>
                  <p>{item.name}</p>
                  <p>Qty: {item.qty}</p>
                  <p>Price: ₹{item.price}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Edit button */}
          {editingOrder === order._id ? (
            <div className="mt-2 flex items-center gap-2">
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value)}
                className="border rounded p-1"
              >
                <option value="">Select status</option>
                <option value="Placed">Placed</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <button
                onClick={() => updateStatus(order._id)}
                className="bg-blue-600 text-white px-3 py-1 rounded"
              >
                Update
              </button>
              <button
                onClick={() => setEditingOrder(null)}
                className="bg-gray-400 text-white px-3 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setEditingOrder(order._id);
                setNewStatus(order.orderStatus);
              }}
              className="mt-2 bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Edit Status
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
