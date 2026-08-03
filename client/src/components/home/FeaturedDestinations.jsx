import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import DestinationCard from "../cards/DestinationCard";

import destinations from "../../data/destinations";

function FeaturedDestinations() {
  return (
    <section className="py-24 bg-gray-50">
      <Container>
        <SectionTitle
          title="Featured Destinations"
          subtitle="Discover some of India's most iconic tourist attractions."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedDestinations;