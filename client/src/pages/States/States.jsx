import { useEffect, useState } from "react";

import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import StateGrid from "../../components/states/StateGrid";

import API from "../../api/api";

function States() {
  const [states, setStates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStates = async () => {
      try {
        const response = await API.get("/states");

        setStates(response.data);
      } catch (error) {
        console.error("Failed to fetch states:", error);

        setError("Failed to load states. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchStates();
  }, []);

  return (
    <main className="py-16 bg-gray-50 min-h-screen">
      <Container>
        <SectionTitle
          title="Explore Indian States"
          subtitle="Browse all states and discover their culture, heritage, landscapes, and famous tourist destinations."
        />

        {loading && (
          <div className="text-center py-10">
            <p className="text-lg text-gray-600">
              Loading states...
            </p>
          </div>
        )}

        {error && (
          <div className="text-center py-10">
            <p className="text-lg text-red-600">
              {error}
            </p>
          </div>
        )}

        {!loading && !error && (
          <StateGrid states={states} />
        )}
      </Container>
    </main>
  );
}

export default States;