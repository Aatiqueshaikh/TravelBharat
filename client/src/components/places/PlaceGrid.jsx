import PlaceCard from "../cards/PlaceCard";

function PlaceGrid({ places }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {places.map((place) => (
        <PlaceCard
          key={place.id}
          place={place}
        />
      ))}
    </div>
  );
}

export default PlaceGrid;