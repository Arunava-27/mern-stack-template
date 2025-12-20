import { NavLink } from "react-router-dom";
import { APP_CONFIG } from "../../config/app.config";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white p-4">
      <h1 className="text-xl font-bold mb-6">{APP_CONFIG.name}</h1>

      {APP_CONFIG.sidebar.map(item => (
        <NavLink
          key={item.path}
          to={item.path}
          className="block py-2 px-3 rounded hover:bg-gray-700"
        >
          {item.label}
        </NavLink>
      ))}
    </aside>
  );
}
