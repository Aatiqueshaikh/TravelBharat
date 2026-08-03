import { FaMapMarkedAlt } from "react-icons/fa";

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <FaMapMarkedAlt className="text-3xl text-blue-600" />

      <div>
        <h1 className="text-2xl font-bold text-blue-700">
          TravelBharat
        </h1>

        <p className="text-xs text-gray-500">
          Explore India State by State
        </p>
      </div>
    </div>
  );
}

export default Logo;