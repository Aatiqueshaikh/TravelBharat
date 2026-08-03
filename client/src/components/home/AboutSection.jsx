import Container from "../ui/Container";

import states from "../../data/states";
import cities from "../../data/cities";
import places from "../../data/places";

function AboutSection() {
  const stats = [
    {
      value: `${states.length}+`,
      label: "States & UTs",
    },
    {
      value: `${cities.length}+`,
      label: "Cities",
    },
    {
      value: `${places.length}+`,
      label: "Tourist Places",
    },
  ];

  const features = [
    {
      icon: "🗺️",
      title: "Explore State by State",
      description:
        "Discover India's destinations through an organized state-wise experience.",
    },
    {
      icon: "🏙️",
      title: "Discover Cities",
      description:
        "Explore popular cities, local attractions, culture, and must-visit places.",
    },
    {
      icon: "📍",
      title: "Find Tourist Places",
      description:
        "Get useful information about attractions, timings, fees, locations, and more.",
    },
    {
      icon: "✨",
      title: "Discover Hidden Gems",
      description:
        "Go beyond the famous destinations and discover lesser-known places across India.",
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-white">
      <Container>
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            ABOUT TRAVELBHARAT
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Discover India,{" "}
            <span className="text-blue-600">One Destination at a Time</span>
          </h2>

          <p className="text-lg text-gray-600 leading-8 mt-6">
            TravelBharat is your one-stop platform to explore India's diverse
            tourist destinations, cultural heritage, historical landmarks, and
            natural wonders.
          </p>
        </div>

        {/* Main About Card */}
        <div className="bg-gray-50 rounded-3xl p-6 md:p-10 lg:p-12 shadow-sm border border-gray-100">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Visual Side */}
            <div className="relative">
              <div className="bg-blue-600 rounded-3xl p-8 md:p-10 text-white min-h-[360px] flex flex-col justify-center overflow-hidden relative">

                {/* Decorative circles */}
                <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full" />
                <div className="absolute -bottom-20 -left-20 w-56 h-56 bg-white/10 rounded-full" />

                <div className="relative z-10">
                  <div className="text-6xl mb-6">
                    🇮🇳
                  </div>

                  <h3 className="text-3xl md:text-4xl font-bold leading-tight">
                    Explore the
                    <br />
                    Heart of India
                  </h3>

                  <p className="text-blue-100 mt-5 leading-7 max-w-md">
                    From majestic forts and vibrant cities to peaceful
                    landscapes and hidden gems, discover the incredible
                    diversity of India in one place.
                  </p>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wider">
                Our Mission
              </span>

              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
                Everything you need to explore India
              </h3>

              <p className="text-gray-600 leading-8 mt-6">
                Our mission is to make tourism information easily accessible by
                organizing destinations state-wise and city-wise. Whether
                you're planning a trip, conducting research, or simply
                exploring India's beauty, TravelBharat brings structured and
                reliable information together in one place.
              </p>

              {/* Features */}
              <div className="grid sm:grid-cols-2 gap-5 mt-8">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-11 h-11 rounded-xl bg-blue-100 flex items-center justify-center text-xl mb-4">
                      {feature.icon}
                    </div>

                    <h4 className="font-bold text-gray-900">
                      {feature.title}
                    </h4>

                    <p className="text-sm text-gray-600 leading-6 mt-2">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-gray-100 rounded-2xl p-7 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <h3 className="text-4xl font-bold text-blue-600">
                {stat.value}
              </h3>

              <p className="text-gray-600 font-medium mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default AboutSection;