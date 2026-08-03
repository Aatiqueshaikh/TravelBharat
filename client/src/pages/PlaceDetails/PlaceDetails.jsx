import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../../api/api";

import Container from "../../components/ui/Container";
import destinations from "../../data/destinations";

function PlaceDetails() {
  const { slug } = useParams();

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPlace = async () => {
      try {
        setLoading(true);

        const response = await API.get(`/places/${slug}`);

        setPlace(response.data);
      } catch (error) {
        console.error("Failed to fetch place:", error);
        setError("Tourist place not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchPlace();
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-semibold text-gray-700">
          Loading place details...
        </h1>
      </main>
    );
  }

  const featuredDestination = destinations.find(
    (destination) => destination.slug === slug
  );

  const displayImage = featuredDestination?.image || place.image;

  if (error || !place) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          Tourist Place Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="py-16 bg-gray-50 min-h-screen">
      <Container>
        {/* Hero Image */}
        <div className="overflow-hidden rounded-2xl shadow-lg">
          <img
            src={displayImage}
            alt={place.name}
            className="w-full h-[450px] object-cover"
          />
        </div>

        {/* Place Information */}
        <div className="mt-8">
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
            {place.category}
          </span>

          <h1 className="text-5xl font-bold mt-5 text-gray-900">
            {place.name}
          </h1>

          <p className="text-gray-700 leading-8 mt-6 max-w-4xl">
            {place.description}
          </p>

          {/* Information Cards */}
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">
                Best Time to Visit
              </h3>

              <p className="text-gray-600">{place.bestTime}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">
                Entry Fee
              </h3>

              <p className="text-gray-600">{place.entryFee}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">
                Timings
              </h3>

              <p className="text-gray-600">{place.timings}</p>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-semibold mb-3">
                Location
              </h3>

              <p className="text-gray-600">{place.location}</p>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}

export default PlaceDetails;