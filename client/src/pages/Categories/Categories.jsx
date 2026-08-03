import Container from "../../components/ui/Container";
import SectionTitle from "../../components/ui/SectionTitle";
import PlaceGrid from "../../components/places/PlaceGrid";

import places from "../../data/places";

import categories from "../../data/categories";

function Categories() {
  return (
    <main className="py-16 bg-gray-50 min-h-screen">
      <Container>
        <SectionTitle
          title="Browse by Category"
          subtitle="Explore destinations based on your interests."
        />

        {categories.map((category) => {
          const filteredPlaces = places.filter(
            (place) => place.category === category.name
          );

          if (filteredPlaces.length === 0) return null;

          const Icon = category.icon;

          return (
            <section key={category.id} className="mb-16">
              <div className="mb-6">
                <div className="flex items-center gap-3">
                  <Icon className="text-3xl text-blue-600" />

                  <h2 className="text-3xl font-bold">
                    {category.name}
                  </h2>
                </div>

                <p className="mt-2 text-gray-600">
                  {category.description}
                </p>
              </div>

              <PlaceGrid places={filteredPlaces} />
            </section>
          );
        })}
      </Container>
    </main>
  );
}

export default Categories;