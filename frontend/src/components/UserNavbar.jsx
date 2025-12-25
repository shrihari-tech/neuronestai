import { Link, useNavigate } from "react-router-dom";

export default function UserNavbar() {
  const navigate = useNavigate();
  const token = sessionStorage.getItem("token");

  const logout = () => {
    sessionStorage.clear();
    localStorage.removeItem("cart");
    navigate("/login");
  };

  return (
    <nav className="bg-gray-900 text-white px-6 py-3 flex justify-between items-center">
      {/* LOGO */}
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate("/")}
      >
        MyShop
      </h1>

      {/* LINKS */}
      <div className="flex gap-6 items-center">
        <Link to="/products" className="hover:text-gray-300">
          Products
        </Link>

        <Link to="/cart" className="hover:text-gray-300">
          Cart
        </Link>

        {token && (
          <Link to="/orders" className="hover:text-gray-300">
            My Orders
          </Link>
        )}

        {!token ? (
          <Link
            to="/login"
            className="bg-blue-600 px-3 py-1 rounded hover:bg-blue-700"
          >
            Login
          </Link>
        ) : (
          <button
            onClick={logout}
            className="bg-red-600 px-3 py-1 rounded hover:bg-red-700"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
