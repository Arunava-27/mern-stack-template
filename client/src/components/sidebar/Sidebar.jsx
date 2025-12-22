import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { APP_CONFIG } from "../../config/app.config";
import { logout } from "../../features/auth/authSlice";
import ConfirmModal from "../Modal/ConfirmModal";

export default function Sidebar() {
  const [showConfirm, setShowConfirm] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  const handleLogoutConfirm = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      {/* TOP SECTION */}
      <div className="p-4">
        <h1 className="text-xl font-bold mb-6">{APP_CONFIG.name}</h1>

        <nav className="space-y-1">
          {APP_CONFIG.sidebar
            .filter(
              (item) =>
                !item.permission || user.permissions.includes(item.permission)
            )
            .map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded ${
                    isActive ? "bg-gray-700" : "hover:bg-gray-800"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </nav>
      </div>

      {/* BOTTOM SECTION */}
      <div className="mt-auto p-4 border-t border-gray-800">
        <button
          onClick={() => setShowConfirm(true)}
          className="w-full text-left px-3 py-2 rounded bg-red-600 hover:bg-red-700"
        >
          Logout
        </button>

        {showConfirm && (
          <ConfirmModal
            title="Confirm Logout"
            message="Are you sure you want to log out?"
            onCancel={() => setShowConfirm(false)}
            onConfirm={handleLogoutConfirm}
          />
        )}
      </div>
    </aside>
  );
}
