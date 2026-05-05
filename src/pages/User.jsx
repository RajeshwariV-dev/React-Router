import { Link } from "react-router-dom";
import { users } from "../data/users";

export default function User() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Users Directory
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition text-center"
          >
            <img
              src={user.avatar}
              className="w-20 h-20 rounded-full mx-auto mb-3"
            />

            <h2 className="text-lg font-semibold">{user.name}</h2>
            <p className="text-gray-500">{user.role}</p>

            <Link
              to={`/users/${user.id}`}
              className="text-sky-500 mt-2 inline-block"
            >
              View Profile →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
