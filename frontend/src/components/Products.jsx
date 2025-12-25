import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:3000/products/allProducts");
    setProducts(res.data);
    setFilteredProducts(res.data);
  };

  const fetchCategories = async () => {
    const res = await axios.get("http://localhost:3000/categories/allCategories");
    setCategories(res.data);
  };

  // 🔹 Search + Category filter
  const applyFilters = (searchValue, categoryValue) => {
    let filtered = products;

    if (categoryValue !== "All") {
      filtered = filtered.filter(
        (p) => p.category.toLowerCase() === categoryValue.toLowerCase()
      );
    }

    if (searchValue) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchValue.toLowerCase()) ||
          p.category.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearch(value);
    applyFilters(value, selectedCategory);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    applyFilters(search, category);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-1">
            Discover Products
          </h1>
          <p className="text-gray-600">
            Browse through our collection
          </p>
        </div>

        {/* 🔹 Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => handleCategoryChange("All")}
            className={`px-4 py-2 rounded-full text-sm font-medium ${
              selectedCategory === "All"
                ? "bg-indigo-600 text-white"
                : "bg-white border"
            }`}
          >
            All
          </button>

          {categories.map((c) => (
            <button
              key={c._id}
              onClick={() => handleCategoryChange(c.name)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                selectedCategory === c.name
                  ? "bg-indigo-600 text-white"
                  : "bg-white border"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* 🔹 Search */}
        <div className="relative mb-8">
          <input
            placeholder="Search products by name or category..."
            className="border-2 border-gray-200 p-4 w-full rounded-2xl"
            value={search}
            onChange={handleSearch}
          />
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-2xl shadow hover:shadow-xl cursor-pointer"
                onClick={() => navigate(`/product/${p._id}`)}
              >
                <img
                  src={`http://localhost:3000/uploads/${p.image}`}
                  alt={p.name}
                  className="h-56 w-full object-cover rounded-t-2xl"
                />
                <div className="p-5">
                  <h3 className="font-bold text-lg">{p.name}</h3>
                  <p className="text-xl font-semibold text-indigo-600">
                    ₹{p.price}
                  </p>
                  <span className="inline-block mt-2 text-xs px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full">
                    {p.category}
                  </span>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-400 text-lg">
              No products found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
