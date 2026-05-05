import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 shadow-md">

      {/* Logo */}
      <div className="flex justify-center mb-3">
        <h1 className="text-2xl font-bold text-sky-400">
          UserHub
        </h1>
      </div>

      {/* Links */}
      <div className="flex justify-center gap-10">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "text-sky-400 font-semibold"
              : "text-gray-300 hover:text-white"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive
              ? "text-sky-400 font-semibold"
              : "text-gray-300 hover:text-white"
          }
        >
          About
        </NavLink>

        <NavLink
          to="/users"
          className={({ isActive }) =>
            isActive
              ? "text-sky-400 font-semibold"
              : "text-gray-300 hover:text-white"
          }
        >
          Users
        </NavLink>

      </div>
    </nav>
  );
}