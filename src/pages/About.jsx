import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-6">
          About UserHub
        </h1>

        <p className="text-center text-gray-600 mb-10">
          A modern React app demonstrating routing and UI design.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold">⚡ Fast Navigation</h2>
            <p className="text-gray-600">
              Seamless routing using React Router.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold">🔗 Dynamic Routing</h2>
            <p className="text-gray-600">
              User profiles via URL params.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h2 className="font-semibold">🎨 Modern UI</h2>
            <p className="text-gray-600">
              Styled with Tailwind CSS.
            </p>
          </div>
        </div>

        {/* Image Section */}
        <div className="mt-12 grid md:grid-cols-2 gap-12 items-center">
          <img
            src="https://i.pinimg.com/736x/00/d9/d1/00d9d118371f797c5a2522bbd46deac7.jpg"
           className="w-full max-w-xs h-40 object-cover rounded-xl shadow mx-auto"
          />

          <div>
            <h2 className="text-2xl font-bold mb-3">
              Why This Project?
            </h2>

            <p className="text-gray-600 mb-3">
              Demonstrates real-world React routing structure.
            </p>

            <p className="text-gray-600">
              Built with clean architecture and reusable components.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/users"
            className="bg-sky-500 text-white px-6 py-2 rounded-lg"
          >
            View Users
          </Link>
        </div>

      </div>
    </div>
  );
}

