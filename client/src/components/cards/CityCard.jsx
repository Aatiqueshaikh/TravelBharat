import { Link } from "react-router-dom";

function CityCard({ city }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col">
      <img
        src={city.image}
        alt={city.name}
        className="w-full h-56 object-cover"
      />

      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-2xl font-bold">
          {city.name}
        </h3>

        <p className="text-gray-600 mt-3 line-clamp-3">
          {city.description}
        </p>

        <div className="mt-auto pt-5">
          <Link
            to={`/cities/${city.slug}`}
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Explore City
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CityCard;