import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { APP_CONFIG } from "../../config/app.config";
import { logoutUser } from "../../features/auth/authSlice";

export default function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  // 🔑 CRITICAL GUARD
  if (!user || !user.permissions) {
    return <aside className="w-64 bg-gray-900 text-white p-4">Loading…</aside>;
  }

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">
      {/* TOP */}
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

      {/* BOTTOM */}
      <div className="mt-auto p-4 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="w-full text-left px-3 py-2 rounded bg-red-600 hover:bg-red-700"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
