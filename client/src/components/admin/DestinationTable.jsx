import { Link } from "react-router-dom";
import API from "../../api/api";

function DestinationTable({ places, onDelete }) {
  const handleDelete = async (slug) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this destination?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await API.delete(`/places/${slug}`);

      onDelete(slug);
    } catch (error) {
      console.error("Failed to delete destination:", error);

      alert(
        error.response?.data?.message ||
          "Failed to delete destination."
      );
    }
  };

  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow-md">
      <table className="min-w-full">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-6 py-4 text-left">Image</th>
            <th className="px-6 py-4 text-left">Name</th>
            <th className="px-6 py-4 text-left">Category</th>
            <th className="px-6 py-4 text-left">Location</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {places.length === 0 ? (
            <tr>
              <td
                colSpan="5"
                className="px-6 py-10 text-center text-gray-500"
              >
                No destinations found.
              </td>
            </tr>
          ) : (
            places.map((place) => (
              <tr
                key={place._id}
                className="border-b hover:bg-gray-50"
              >
                <td className="px-6 py-4">
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-20 h-16 rounded object-cover"
                  />
                </td>

                <td className="px-6 py-4 font-semibold">
                  {place.name}
                </td>

                <td className="px-6 py-4">
                  {place.category}
                </td>

                <td className="px-6 py-4">
                  {place.location}
                </td>

                <td className="px-6 py-4">
                  <div className="flex justify-center gap-3">
                    <Link
                      to={`/admin/edit-destination/${place.slug}`}
                      className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(place.slug)}
                      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DestinationTable;