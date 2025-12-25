import axios from "axios";
import { useEffect, useState } from "react";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const token = sessionStorage.getItem("token");

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get(
      "http://localhost:3000/products/allProducts",
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );
    setProducts(res.data);
  };

  const deleteProduct = async (id) => {
    await axios.delete(
      `http://localhost:3000/products/deleteProduct/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    fetchProducts();
  };

const saveEdit = async () => {
  const payload = {
    name: editingProduct.name?.trim(),
    description: editingProduct.description?.trim(),
    category: editingProduct.category?.trim(),
    image: editingProduct.image?.trim() || "",
    price: Number(editingProduct.price),
    stock: Number(editingProduct.stock)
  };

  // 🔴 HARD VALIDATION (prevents 400)
  if (
    !payload.name ||
    !payload.description ||
    !payload.category ||
    isNaN(payload.price) ||
    isNaN(payload.stock)
  ) {
    alert("❌ All required fields must be filled correctly");
    return;
  }

  try {
    await axios.put(
      `http://localhost:3000/products/editProduct/${editingProduct._id}`,
      payload,
      { headers: { Authorization: `Bearer ${token}` } }
    );

    alert("✅ Product Updated");
    setEditingProduct(null);
    fetchProducts();
  } catch (err) {
    console.error(err.response?.data);
    alert(err.response?.data?.message || "Update failed");
  }
};

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Products</h2>

      {products.map((p) => (
        <div
          key={p._id}
          className="border p-4 rounded mb-3 flex justify-between"
        >
          <div>
            <p className="font-semibold">{p.name}</p>
            <p>₹{p.price}</p>
            <p>Stock: {p.stock}</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setEditingProduct(p)}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => deleteProduct(p._id)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        </div>
      ))}

      {/* EDIT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
          <div className="bg-white p-6 rounded shadow w-96">
            <h3 className="text-xl font-bold mb-3">Edit Product</h3>

            <input
              className="border p-2 w-full mb-2"
              value={editingProduct.name}
              onChange={(e) =>
                setEditingProduct({ ...editingProduct, name: e.target.value })
              }
              placeholder="Name"
            />

            <textarea
              className="border p-2 w-full mb-2"
              value={editingProduct.description}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  description: e.target.value
                })
              }
              placeholder="Description"
            />

            <input
              className="border p-2 w-full mb-2"
              value={editingProduct.category}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  category: e.target.value
                })
              }
              placeholder="Category"
            />

            <input
              type="number"
              className="border p-2 w-full mb-2"
              value={editingProduct.price}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  price: e.target.value
                })
              }
              placeholder="Price"
            />

            <input
              type="number"
              className="border p-2 w-full mb-2"
              value={editingProduct.stock}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  stock: e.target.value
                })
              }
              placeholder="Stock"
            />

            <input
              className="border p-2 w-full mb-2"
              value={editingProduct.image || ""}
              onChange={(e) =>
                setEditingProduct({
                  ...editingProduct,
                  image: e.target.value
                })
              }
              placeholder="Image URL"
            />

            <div className="flex justify-between mt-4">
              <button
                onClick={saveEdit}
                className="bg-blue-600 text-white px-4 py-2 rounded"
              >
                Save
              </button>

              <button
                onClick={() => setEditingProduct(null)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
