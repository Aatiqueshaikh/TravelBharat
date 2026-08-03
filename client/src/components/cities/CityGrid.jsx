import CityCard from "../cards/CityCard";

function CityGrid({ cities }) {
  if (!cities || cities.length === 0) {
    return (
      <div className="text-center py-10">
        <p className="text-gray-500 text-lg">
          No cities available for this state yet.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {cities.map((city) => (
        <CityCard
          key={city.id}
          city={city}
        />
      ))}
    </div>
  );
}

export default CityGrid;