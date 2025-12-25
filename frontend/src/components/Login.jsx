import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/users/login",
        form
      );

     const { token, user, role } = res.data;

    if (!token) {
    alert("Token missing");
    return;
    }

    // get role safely
    const userRole = user?.role || role;

    if (!userRole) {
    alert("Role missing. Login blocked.");
    return;
    }

    sessionStorage.setItem("token", token);
    sessionStorage.setItem("role", userRole);

    // redirect
    if (userRole === "admin") {
    navigate("/admin/products");
    } else {
    navigate("/products");
    }


    } catch (err) {
        console.error(err);
      alert(err.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-md w-96">
        <h2 className="text-2xl font-semibold text-center mb-4">Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full p-2 mb-3 border rounded"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full p-2 mb-4 border rounded"
            onChange={handleChange}
            required
          />

          <button className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">
            Login
          </button>
        </form>

        <div className="text-center mt-4">
          <button
            onClick={() => navigate("/")}
            className="text-blue-600 hover:underline"
          >
            Don’t have an account? Register
          </button>
        </div>
      </div>
    </div>
  );
}
