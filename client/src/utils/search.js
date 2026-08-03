export function searchDestinations({
  query,
  states,
  cities,
  places,
}) {
  const searchTerm = query.trim().toLowerCase();

  if (!searchTerm) {
    return [];
  }

  const matchedStates = states.filter((state) =>
    state.name.toLowerCase().includes(searchTerm)
  );

  const matchedCities = cities.filter((city) =>
    city.name.toLowerCase().includes(searchTerm)
  );

  const matchedPlaces = places.filter(
    (place) =>
      place.name.toLowerCase().includes(searchTerm) ||
      place.category.toLowerCase().includes(searchTerm)
  );

  return {
    states: matchedStates,
    cities: matchedCities,
    places: matchedPlaces,
  };
}