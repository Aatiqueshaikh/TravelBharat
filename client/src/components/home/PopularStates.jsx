import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import StateGrid from "../states/StateGrid";

import states from "../../data/states";

function PopularStates() {
  return (
    <section
      id="browse-states"
      className="py-24 bg-gray-50"
    >
      <Container>
        <SectionTitle
          title="Browse by State"
          subtitle="Discover India's diverse states, each offering unique culture, heritage, landscapes, and unforgettable travel experiences."
        />

        <StateGrid states={states} />
      </Container>
    </section>
  );
}

export default PopularStates;