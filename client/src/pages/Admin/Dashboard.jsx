import { useEffect, useState } from "react";

import API from "../../api/api";

import Sidebar from "../../components/admin/Sidebar";
import Topbar from "../../components/admin/Topbar";
import DashboardCard from "../../components/admin/DashboardCard";

function Dashboard() {
  const [stats, setStats] = useState({
    states: 0,
    cities: 0,
    places: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [statesResponse, citiesResponse, placesResponse] =
          await Promise.all([
            API.get("/states"),
            API.get("/cities"),
            API.get("/places"),
          ]);

        setStats({
          states: statesResponse.data.length,
          cities: citiesResponse.data.length,
          places: placesResponse.data.length,
        });
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Topbar />

        <main className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <DashboardCard
              title="States"
              value={loading ? "..." : stats.states}
            />

            <DashboardCard
              title="Cities"
              value={loading ? "..." : stats.cities}
            />

            <DashboardCard
              title="Tourist Places"
              value={loading ? "..." : stats.places}
            />
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mt-8">
            <h2 className="text-2xl font-bold mb-4">
              Welcome to TravelBharat Admin
            </h2>

            <p className="text-gray-600">
              Manage tourist destinations, cities, and states from one place.
              Dashboard statistics are now connected to MongoDB.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Dashboard;