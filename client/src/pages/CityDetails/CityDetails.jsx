import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import API from "../../api/api";

import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import PlaceGrid from "../../components/places/PlaceGrid";

function CityDetails() {
  const { slug } = useParams();

  const [city, setCity] = useState(null);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCityData = async () => {
      try {
        // Get city from MongoDB
        const cityResponse = await API.get(`/cities/${slug}`);

        const cityData = cityResponse.data;

        setCity(cityData);

        // Get tourist places belonging to this city
        const placesResponse = await API.get(
          `/places/city/${slug}`
        );

        setPlaces(placesResponse.data);
      } catch (error) {
        console.error("Failed to fetch city data:", error);

        setError("City information could not be loaded.");
      } finally {
        setLoading(false);
      }
    };

    fetchCityData();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">
          Loading city information...
        </p>
      </main>
    );
  }

  if (error || !city) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          City Not Found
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
            src={city.image}
            alt={city.name}
            className="w-full h-[450px] object-cover"
          />
        </div>

        {/* City Information */}
        <div className="mt-10">
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-semibold">
            City
          </span>

          <h1 className="text-5xl font-bold text-gray-900 mt-4">
            {city.name}
          </h1>

          <p className="mt-6 text-gray-700 leading-8 max-w-4xl">
            {city.description}
          </p>
        </div>

        {/* Tourist Places */}
        <section className="mt-20">
          <SectionTitle
            title={`Tourist Places in ${city.name}`}
            subtitle="Explore the most popular attractions and destinations in this city."
          />

          <PlaceGrid places={places} />
        </section>
      </Container>
    </main>
  );
}

export default CityDetails;