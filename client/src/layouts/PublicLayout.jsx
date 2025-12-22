import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

export default function PublicLayout() {
  const token = useSelector(state => state.auth.token);

  if (token) return <Navigate to="/dashboard" />;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <Outlet />
    </div>
  );
}
