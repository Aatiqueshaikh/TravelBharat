import { Link } from "react-router-dom";

function StateCard({ state }) {
  return (
    <div className="flex flex-col h-full overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
      <img
        src={state.image}
        alt={state.name}
        className="h-60 w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-2xl font-bold text-gray-900">
          {state.name}
        </h3>

        <p className="mt-2 font-medium text-blue-600">
          Capital: {state.capital}
        </p>

        <p className="mt-4 flex-1 leading-7 text-gray-600">
          {state.description}
        </p>

        <Link
          to={`/states/${state.slug}`}
          className="mt-6 inline-flex w-fit items-center rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Explore State
        </Link>
      </div>
    </div>
  );
}

export default StateCard;