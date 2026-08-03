import { NavLink } from "react-router-dom";

function Sidebar() {
  const linkClasses = ({ isActive }) =>
    `block px-4 py-3 rounded-lg transition ${
      isActive
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <aside className="w-64 min-h-screen bg-white shadow-lg p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-10">
        TravelBharat Admin
      </h2>

      <nav className="space-y-3">
        <NavLink to="/admin/dashboard" className={linkClasses}>
          Dashboard
        </NavLink>

        <NavLink to="/admin/destinations" className={linkClasses}>
          Destinations
        </NavLink>

        <NavLink to="/admin/add-destination" className={linkClasses}>
          Add Destination
        </NavLink>

        <NavLink to="/" className={linkClasses}>
          Back to Website
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;