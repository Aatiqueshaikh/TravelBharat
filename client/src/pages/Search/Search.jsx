import { useState } from "react";

import API from "../../api/api";

import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";

import StateGrid from "../../components/states/StateGrid";
import CityGrid from "../../components/cities/CityGrid";
import PlaceGrid from "../../components/places/PlaceGrid";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState({
    states: [],
    cities: [],
    places: [],
  });
  const [loading, setLoading] = useState(false);

  const handleSearch = async (value) => {
    setQuery(value);

    if (!value.trim()) {
      setResults({
        states: [],
        cities: [],
        places: [],
      });
      return;
    }

    try {
      setLoading(true);

      const response = await API.get(
        `/search?q=${encodeURIComponent(value)}`
      );

      setResults(response.data);
    } catch (error) {
      console.error("Search failed:", error);

      setResults({
        states: [],
        cities: [],
        places: [],
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="py-16 bg-gray-50 min-h-screen">
      <Container>
        <SectionTitle
          title="Search Destinations"
          subtitle="Search states, cities, tourist places, or categories."
        />

        <input
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full p-4 rounded-lg border mb-10"
        />

        {loading && (
          <p className="text-center text-gray-600 mb-8">
            Searching...
          </p>
        )}

        {query && !loading && (
          <>
            <SectionTitle title="States" />
            <StateGrid states={results.states} />

            <SectionTitle title="Cities" />
            <CityGrid cities={results.cities} />

            <SectionTitle title="Tourist Places" />
            <PlaceGrid places={results.places} />

            {results.states.length === 0 &&
              results.cities.length === 0 &&
              results.places.length === 0 && (
                <p className="text-center text-gray-600 mt-10">
                  No destinations found.
                </p>
              )}
          </>
        )}
      </Container>
    </main>
  );
}

export default Search;