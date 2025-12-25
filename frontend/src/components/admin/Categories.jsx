import axios from "axios";
import { useEffect, useState } from "react";

export default function Categories() {
  const [name, setName] = useState("");
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [showForm, setShowForm] = useState(false);

  const token = sessionStorage.getItem("token");

  // 🔹 Fetch all categories
  const fetchCategories = async () => {
    const res = await axios.get(
      "http://localhost:3000/categories/allCategories"
    );
    setCategories(res.data);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 🔹 Add Category
  const addCategory = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Category name required");
      return;
    }

    await axios.post(
      "http://localhost:3000/categories/addCategory",
      { name },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("✅ Category Added");
    setName("");
    setShowForm(false);
    fetchCategories();
  };

  // 🔹 Fetch products by category
  const fetchProductsByCategory = async (categoryName) => {
    setSelectedCategory(categoryName);

    const res = await axios.get(
      `http://localhost:3000/categories/productsByCategory/${categoryName}`
    );
    setProducts(res.data);
  };

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* LEFT SIDE — CATEGORIES */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Categories</h2>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Add
          </button>
        </div>

        {/* Add Category Form */}
        {showForm && (
          <form
            onSubmit={addCategory}
            className="bg-white p-3 rounded shadow mb-4"
          >
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Category name"
              className="border p-2 w-full mb-2 rounded"
              autoFocus
            />
            <div className="flex gap-2">
              <button className="bg-green-600 text-white px-3 py-1 rounded">
                Save
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="bg-gray-400 text-white px-3 py-1 rounded"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Category List */}
        <div className="space-y-2">
          {categories.map((c) => (
            <div
              key={c._id}
              onClick={() => fetchProductsByCategory(c.name)}
              className={`p-2 rounded cursor-pointer ${
                selectedCategory === c.name
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100"
              }`}
            >
              {c.name}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE — PRODUCTS */}
      <div className="md:col-span-2">
        <h2 className="text-xl font-bold mb-4">
          Products {selectedCategory && `- ${selectedCategory}`}
        </h2>

        {products.length === 0 && (
          <p className="text-gray-500">No products found</p>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {products.map((p) => (
            <div
              key={p._id}
              className="border p-3 rounded shadow"
            >
              <img
                src={`http://localhost:3000/uploads/${p.image}`}
                alt={p.name}
                className="w-full h-40 object-cover rounded mb-2"
              />
              <h3 className="font-semibold">{p.name}</h3>
              <p className="text-sm text-gray-600">{p.description}</p>
              <p className="font-bold mt-1">₹{p.price}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
