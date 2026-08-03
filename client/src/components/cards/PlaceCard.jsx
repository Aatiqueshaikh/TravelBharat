import { Link } from "react-router-dom";

function PlaceCard({ place }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <img
        src={place.image}
        alt={place.name}
        className="h-60 w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-6">
        <span className="inline-block w-fit rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
          {place.category}
        </span>

        <h3 className="mt-4 text-2xl font-bold text-gray-900">
          {place.name}
        </h3>

        <p className="mt-4 flex-1 leading-7 text-gray-600">
          {place.description}
        </p>

        <Link
          to={`/places/${place.slug}`}
          className="mt-6 inline-flex w-fit items-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default PlaceCard;