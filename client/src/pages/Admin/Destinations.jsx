import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../../api/api";

import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";
import DestinationTable from "../../components/admin/DestinationTable";

function Destinations() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPlaces = async () => {
    try {
      const response = await API.get("/places");
      setPlaces(response.data);
    } catch (error) {
      console.error("Failed to fetch destinations:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = (slug) => {
    setPlaces((currentPlaces) =>
      currentPlaces.filter((place) => place.slug !== slug)
    );
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <main className="p-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold">
              Tourist Destinations
            </h2>

            <Link
              to="/admin/add-destination"
              className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700"
            >
              Add Destination
            </Link>
          </div>

          {loading ? (
            <p className="text-gray-600">
              Loading destinations...
            </p>
          ) : (
            <DestinationTable
              places={places}
              onDelete={handleDelete}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default Destinations;