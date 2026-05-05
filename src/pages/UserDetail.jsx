import { useParams, useNavigate } from "react-router-dom";
import { users } from "../data/users";

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return <h2 className="text-center mt-10">User Not Found</h2>;
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow text-center">
        <img
          src={user.avatar}
          className="w-24 h-24 rounded-full mx-auto mb-4"
        />

        <h1 className="text-2xl font-bold">{user.name}</h1>
        <p className="text-gray-500">{user.role}</p>
        <p className="mt-3 text-gray-600">{user.bio}</p>

        <button
          onClick={() => navigate("/users")}
          className="mt-5 bg-sky-500 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>
    </div>
  );
}
