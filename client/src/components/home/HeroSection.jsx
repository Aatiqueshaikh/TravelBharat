import Container from "../ui/Container";

function HeroSection() {
  const handleExplore = () => {
    document.getElementById("browse-states")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 py-28 text-white">

      {/* Decorative Circles */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/60">
        <div className="absolute inset-8 rounded-full border border-white/45"></div>
      </div>

      <div className="pointer-events-none absolute -right-12 top-[60%] h-48 w-48 -translate-y-1/2 rounded-full border border-white/60">
        <div className="absolute inset-6 rounded-full border border-white/45"></div>
      </div>

      <div className="pointer-events-none absolute bottom-[-80px] right-[20%] h-56 w-56 rounded-full border border-white/60">
        <div className="absolute inset-7 rounded-full border border-white/45"></div>
      </div>

      <Container>
        <div className="relative z-10 max-w-3xl">

          {/* Small Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2 text-sm font-semibold backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-white"></span>
            DISCOVER THE BEAUTY OF INDIA
          </div>

          {/* Heading */}
          <h1 className="text-5xl font-extrabold leading-tight md:text-6xl">
            Explore India
            <br />
            State by State
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-2xl text-lg leading-8 text-blue-100 md:text-xl">
            Discover India's rich heritage, breathtaking landscapes, cultural
            landmarks, and unforgettable travel destinations — all in one place.
          </p>

          {/* CTA */}
          <button
            onClick={handleExplore}
            className="group mt-10 inline-flex items-center gap-4 rounded-xl bg-white px-8 py-4 font-semibold text-blue-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-gray-100 hover:shadow-xl"
          >
            Explore Destinations

            <span className="text-xl transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>

        </div>
      </Container>
    </section>
  );
}

export default HeroSection;