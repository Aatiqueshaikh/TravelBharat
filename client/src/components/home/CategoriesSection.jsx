import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import CategoryCard from "../cards/CategoryCard";

import categories from "../../data/categories";

function CategoriesSection() {
  return (
    <section className="py-24 bg-white">
      <Container>
        <SectionTitle
          title="Browse by Category"
          subtitle="Find destinations based on your travel interests."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default CategoriesSection;