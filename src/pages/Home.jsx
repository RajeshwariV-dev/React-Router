import { useNavigate } from "react-router-dom";

export default function() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-100 to-sky-200 text-center px-6">
      <h1 className="text-5xl font-bold mb-4">
        Welcome to UserHub 🚀
      </h1>

      <p className="text-gray-700 max-w-xl mb-6">
        Explore users, view profiles, and experience seamless navigation
        powered by React Router and Tailwind CSS.
      </p>

      <button
        onClick={() => navigate("/users")}
        className="bg-sky-500 text-white px-6 py-2 rounded-lg hover:bg-sky-600 transition"
      >
        Explore Users
      </button>
    </div>
  );
}
