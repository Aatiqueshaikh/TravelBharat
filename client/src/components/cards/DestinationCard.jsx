import { Link } from "react-router-dom";

function DestinationCard({ destination }) {
  return (
    <Link
      to={`/places/${destination.slug}`}
      className="block overflow-hidden rounded-xl bg-white shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <img
        src={destination.image}
        alt={destination.name}
        className="h-56 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-xl font-semibold">
          {destination.name}
        </h3>

        <p className="mt-2 text-blue-600">
          {destination.state}
        </p>
      </div>
    </Link>
  );
}

export default DestinationCard;