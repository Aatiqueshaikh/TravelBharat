import HeroSection from "../../components/home/HeroSection";
import AboutSection from "../../components/home/AboutSection";
import PopularStates from "../../components/home/PopularStates";
import CategoriesSection from "../../components/home/CategoriesSection";
import FeaturedDestinations from "../../components/home/FeaturedDestinations";

function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PopularStates />
      <CategoriesSection />
      <FeaturedDestinations />
    </>
  );
}

export default Home;