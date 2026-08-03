import StateCard from "../cards/StateCard";

function StateGrid({ states }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {states.map((state) => (
        <StateCard
          key={state.id}
          state={state}
        />
      ))}
    </div>
  );
}

export default StateGrid;