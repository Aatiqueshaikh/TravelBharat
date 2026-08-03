import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import API from "../../api/api";

import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import CityGrid from "../../components/cities/CityGrid";

function StateDetails() {
  const { slug } = useParams();

  const [state, setState] = useState(null);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStateData = async () => {
      try {
        // Get state from MongoDB
        const stateResponse = await API.get(`/states/${slug}`);

        const stateData = stateResponse.data;

        setState(stateData);

        // Get cities belonging to this state
        const citiesResponse = await API.get(
          `/cities/state/${slug}`
        );

        setCities(citiesResponse.data);
      } catch (error) {
        console.error("Failed to fetch state data:", error);

        setError("State information could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchStateData();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">
          Loading state information...
        </p>
      </main>
    );
  }

  if (error || !state) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          State Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="py-16 bg-gray-50">
      <Container>
        {/* Hero Image */}
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src={state.image}
            alt={state.name}
            className="w-full h-[450px] object-cover"
          />
        </div>

        {/* State Information */}
        <div className="mt-10">
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">
            {state.type}
          </span>

          <h1 className="text-5xl font-bold text-gray-900 mt-4">
            {state.name}
          </h1>

          <p className="text-xl text-blue-600 mt-3">
            Capital: {state.capital}
          </p>

          <p className="mt-6 text-gray-700 leading-8 max-w-4xl">
            {state.description}
          </p>
        </div>

        {/* Cities */}
        <section className="mt-20">
          <SectionTitle
            title={`Cities in ${state.name}`}
            subtitle="Explore major cities and discover their famous tourist attractions."
          />

          <CityGrid cities={cities} />
        </section>
      </Container>
    </main>
  );
}

export default StateDetails;