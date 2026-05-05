import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-center space-x-8 shadow-md">
      
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-sky-400 font-semibold"
            : "text-gray-300 hover:text-white transition"
        }
      >
        Home
      </NavLink>

      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive
            ? "text-sky-400 font-semibold"
            : "text-gray-300 hover:text-white transition"
        }
      >
        About
      </NavLink>

      <NavLink
        to="/users"
        className={({ isActive }) =>
          isActive
            ? "text-sky-400 font-semibold"
            : "text-gray-300 hover:text-white transition"
        }
      >
        Users
      </NavLink>

    </nav>
  );
};
export default Navbar;
