import axios from "axios";
import { useState } from "react";

export default function AddProduct() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });

  const [image, setImage] = useState(null);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

const handleChange = (e) => {
  setForm({ ...form, [e.target.name]: e.target.value });
};

const handleImageChange = (e) => {
  setImage(e.target.files[0]);
};


const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("name", form.name);
  formData.append("description", form.description);
  formData.append("price", Number(form.price));
  formData.append("category", form.category);
  formData.append("stock", Number(form.stock));

  if (image) {
    formData.append("image", image);
  }

  try {
    await axios.post(
      "http://localhost:3000/products/addProduct",
      formData,
      {
        headers: {
          Authorization: `Bearer ${sessionStorage.getItem("token")}`,
          "Content-Type": "multipart/form-data"
        }
      }
    );

    alert("✅ Product Added Successfully");

    setForm({
      name: "",
      description: "",
      price: "",
      category: "",
      stock: ""
    });
    setImage(null);

  } catch (error) {
    console.error(error);
    alert("❌ Failed to add product");
  }
};


  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <form
        onSubmit={handleSubmit} // ✅ CONNECTED
        className="bg-white p-6 rounded shadow w-96"
      >
        <h2 className="text-2xl font-bold mb-4 text-center">
          Add Product
        </h2>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Product Name"
          className="w-full p-2 mb-2 border rounded"
          required
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full p-2 mb-2 border rounded"
          required
        />

        <input
          name="price"
          type="number"
          value={form.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full p-2 mb-2 border rounded"
          required
        />

        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
          className="w-full p-2 mb-2 border rounded"
          required
        />

        <input
          name="stock"
          type="number"
          value={form.stock}
          onChange={handleChange}
          placeholder="Stock"
          className="w-full p-2 mb-2 border rounded"
          required
        />

        <input
          name="image"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          placeholder="Image URL"
          className="w-full p-2 mb-3 border rounded"
        />

        <button
          type="submit"  // ✅ MUST BE SUBMIT
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}
