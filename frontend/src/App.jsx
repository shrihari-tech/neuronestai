import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import AdminDashboard from "./components/admin/AdminDashboard";
import AdminRoute from "./AdminRoute";
import UserRoute from "./UserRoute";
import AdminLayout from "./components/admin/AdminLayout";
import Products from "./components/admin/Products";
import AddProduct from "./components/admin/AddProduct";
import Categories from "./components/admin/Categories";
import Orders from "./components/admin/Orders";
import Dashboard from "./components/Dashboard";
import UserProducts from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import MyOrders from "./components/Orders";
import UserLayout from "./UserLayout";
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="categories" element={<Categories />} />
          <Route path="orders" element={<Orders />} />
        </Route>
        {/* USER ROUTES */}
    <Route
      element={
        <UserRoute>
          <UserLayout />
        </UserRoute>
      }
    >
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/products" element={<UserProducts />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/orders" element={<MyOrders />} />
    </Route>

      </Routes>
    </BrowserRouter>
  );
}
