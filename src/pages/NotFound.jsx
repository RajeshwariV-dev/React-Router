import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <h1 className="text-6xl font-bold text-red-500">404</h1>
      <p className="text-gray-600">Page Not Found</p>

      <Link to="/" className="mt-4 text-sky-500">
        Go Home
      </Link>
    </div>
  );
}
