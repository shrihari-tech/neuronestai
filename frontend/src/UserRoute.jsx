import { Navigate } from "react-router-dom";

export default function UserRoute({ children }) {
  const token = sessionStorage.getItem("token");
  const role = sessionStorage.getItem("role");

  if (!token || role !== "user") {
    return <Navigate to="/login" />;
  }

  return children;
}
