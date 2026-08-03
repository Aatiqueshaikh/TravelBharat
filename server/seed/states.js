const mongoose = require("mongoose");
const dotenv = require("dotenv");

const State = require("../models/State");

dotenv.config();

const states = [
  // =========================
  // STATES
  // =========================

  {
    name: "Andhra Pradesh",
    slug: "andhra-pradesh",
    capital: "Amaravati",
    type: "State",
    image: "/images/states/andhra-pradesh.jpg",
    description:
      "Known for Tirupati Temple, beaches, Buddhist heritage, and rich Telugu culture.",
  },
  {
    name: "Arunachal Pradesh",
    slug: "arunachal-pradesh",
    capital: "Itanagar",
    type: "State",
    image: "/images/states/arunachal-pradesh.jpg",
    description:
      "Famous for snow-capped mountains, monasteries, forests, and tribal culture.",
  },
  {
    name: "Assam",
    slug: "assam",
    capital: "Dispur",
    type: "State",
    image: "/images/states/assam.jpg",
    description:
      "Known for tea gardens, wildlife, the Brahmaputra River, and Kaziranga National Park.",
  },
  {
    name: "Bihar",
    slug: "bihar",
    capital: "Patna",
    type: "State",
    image: "/images/states/bihar.jpg",
    description:
      "A historically significant destination known for Bodh Gaya, Nalanda, and ancient Buddhist heritage.",
  },
  {
    name: "Chhattisgarh",
    slug: "chhattisgarh",
    capital: "Raipur",
    type: "State",
    image: "/images/states/chhattisgarh.jpg",
    description:
      "Known for waterfalls, dense forests, tribal culture, and ancient temples.",
  },
  {
    name: "Goa",
    slug: "goa",
    capital: "Panaji",
    type: "State",
    image: "/images/states/goa.jpg",
    description:
      "Famous for beautiful beaches, Portuguese heritage, nightlife, and relaxed coastal culture.",
  },
  {
    name: "Gujarat",
    slug: "gujarat",
    capital: "Gandhinagar",
    type: "State",
    image: "/images/states/gujarat.jpg",
    description:
      "Known for the Rann of Kutch, Gir National Park, historic cities, and vibrant culture.",
  },
  {
    name: "Haryana",
    slug: "haryana",
    capital: "Chandigarh",
    type: "State",
    image: "/images/states/haryana.jpg",
    description:
      "A culturally rich state known for historic sites, religious destinations, and traditional heritage.",
  },
  {
    name: "Himachal Pradesh",
    slug: "himachal-pradesh",
    capital: "Shimla",
    type: "State",
    image: "/images/states/himachal-pradesh.jpg",
    description:
      "A popular Himalayan destination known for mountains, valleys, adventure activities, and hill stations.",
  },
  {
    name: "Jharkhand",
    slug: "jharkhand",
    capital: "Ranchi",
    type: "State",
    image: "/images/states/jharkhand.jpg",
    description:
      "Known for waterfalls, forests, tribal heritage, and beautiful natural landscapes.",
  },
  {
    name: "Karnataka",
    slug: "karnataka",
    capital: "Bengaluru",
    type: "State",
    image: "/images/states/karnataka.jpg",
    description:
      "Famous for Bengaluru, Mysore Palace, Hampi, ancient temples, beaches, and diverse landscapes.",
  },
  {
    name: "Kerala",
    slug: "kerala",
    capital: "Thiruvananthapuram",
    type: "State",
    image: "/images/states/kerala.jpg",
    description:
      "Known for peaceful backwaters, beaches, hill stations, Ayurveda, and lush green landscapes.",
  },
  {
    name: "Madhya Pradesh",
    slug: "madhya-pradesh",
    capital: "Bhopal",
    type: "State",
    image: "/images/states/madhya-pradesh.jpg",
    description:
      "Known for Khajuraho temples, national parks, historic forts, and rich cultural heritage.",
  },
  {
    name: "Maharashtra",
    slug: "maharashtra",
    capital: "Mumbai",
    type: "State",
    image: "/images/states/maharashtra.jpg",
    description:
      "Home to Mumbai, ancient caves, forts, beaches, hill stations, and vibrant cultural heritage.",
  },
  {
    name: "Manipur",
    slug: "manipur",
    capital: "Imphal",
    type: "State",
    image: "/images/states/manipur.jpg",
    description:
      "Known for Loktak Lake, beautiful landscapes, traditional culture, and unique natural attractions.",
  },
  {
    name: "Meghalaya",
    slug: "meghalaya",
    capital: "Shillong",
    type: "State",
    image: "/images/states/meghalaya.jpg",
    description:
      "Famous for waterfalls, living root bridges, caves, hills, and scenic landscapes.",
  },
  {
    name: "Mizoram",
    slug: "mizoram",
    capital: "Aizawl",
    type: "State",
    image: "/images/states/mizoram.jpg",
    description:
      "Known for peaceful hills, lush landscapes, vibrant tribal culture, and scenic viewpoints.",
  },
  {
    name: "Nagaland",
    slug: "nagaland",
    capital: "Kohima",
    type: "State",
    image: "/images/states/nagaland.jpg",
    description:
      "Famous for tribal traditions, mountain landscapes, colorful festivals, and unique cultural heritage.",
  },
  {
    name: "Odisha",
    slug: "odisha",
    capital: "Bhubaneswar",
    type: "State",
    image: "/images/states/odisha.jpg",
    description:
      "Known for Jagannath Temple, Konark Sun Temple, beaches, ancient architecture, and rich traditions.",
  },
  {
    name: "Punjab",
    slug: "punjab",
    capital: "Chandigarh",
    type: "State",
    image: "/images/states/punjab.jpg",
    description:
      "Known for the Golden Temple, Sikh heritage, vibrant culture, and traditional Punjabi cuisine.",
  },
  {
    name: "Rajasthan",
    slug: "rajasthan",
    capital: "Jaipur",
    type: "State",
    image: "/images/states/rajasthan.jpg",
    description:
      "Famous for magnificent forts, royal palaces, desert landscapes, colorful culture, and heritage cities.",
  },
  {
    name: "Sikkim",
    slug: "sikkim",
    capital: "Gangtok",
    type: "State",
    image: "/images/states/sikkim.jpg",
    description:
      "A Himalayan paradise known for monasteries, mountain views, lakes, and peaceful landscapes.",
  },
  {
    name: "Tamil Nadu",
    slug: "tamil-nadu",
    capital: "Chennai",
    type: "State",
    image: "/images/states/tamil-nadu.jpg",
    description:
      "Known for magnificent temples, classical culture, beaches, heritage cities, and traditional cuisine.",
  },
  {
    name: "Telangana",
    slug: "telangana",
    capital: "Hyderabad",
    type: "State",
    image: "/images/states/telangana.jpg",
    description:
      "Famous for Hyderabad, historic forts, Charminar, rich cuisine, and cultural heritage.",
  },
  {
    name: "Tripura",
    slug: "tripura",
    capital: "Agartala",
    type: "State",
    image: "/images/states/tripura.jpg",
    description:
      "Known for palaces, temples, forests, lakes, and rich northeastern cultural heritage.",
  },
  {
    name: "Uttar Pradesh",
    slug: "uttar-pradesh",
    capital: "Lucknow",
    type: "State",
    image: "/images/states/uttar-pradesh.jpg",
    description:
      "Home to the Taj Mahal, Varanasi, Ayodhya, historic cities, and significant cultural landmarks.",
  },
  {
    name: "Uttarakhand",
    slug: "uttarakhand",
    capital: "Dehradun",
    type: "State",
    image: "/images/states/uttarakhand.jpg",
    description:
      "Known for Himalayan landscapes, pilgrimage sites, hill stations, rivers, and adventure activities.",
  },
  {
    name: "West Bengal",
    slug: "west-bengal",
    capital: "Kolkata",
    type: "State",
    image: "/images/states/west-bengal.jpg",
    description:
      "Known for Kolkata, Darjeeling, the Sundarbans, colonial heritage, and Bengali culture.",
  },

  // =========================
  // UNION TERRITORIES
  // =========================

  {
    name: "Andaman and Nicobar Islands",
    slug: "andaman-and-nicobar-islands",
    capital: "Port Blair",
    type: "Union Territory",
    image: "/images/states/andaman-and-nicobar-islands.jpg",
    description:
      "Famous for tropical beaches, coral reefs, marine life, and beautiful island landscapes.",
  },
  {
    name: "Chandigarh",
    slug: "chandigarh",
    capital: "Chandigarh",
    type: "Union Territory",
    image: "/images/states/chandigarh.jpg",
    description:
      "A modern planned city known for its architecture, gardens, and urban attractions.",
  },
  {
    name: "Dadra and Nagar Haveli and Daman and Diu",
    slug: "dadra-and-nagar-haveli-and-daman-and-diu",
    capital: "Daman",
    type: "Union Territory",
    image: "/images/states/dadra-and-nagar-haveli-and-daman-and-diu.jpg",
    description:
      "Known for beaches, Portuguese heritage, forests, and peaceful coastal destinations.",
  },
  {
    name: "Delhi",
    slug: "delhi",
    capital: "New Delhi",
    type: "Union Territory",
    image: "/images/states/delhi.jpg",
    description:
      "India's capital territory, famous for historic monuments, museums, markets, and diverse culture.",
  },
  {
    name: "Jammu and Kashmir",
    slug: "jammu-and-kashmir",
    capital: "Srinagar",
    type: "Union Territory",
    image: "/images/states/jammu-and-kashmir.jpg",
    description:
      "Known for Kashmir Valley, Dal Lake, mountains, gardens, and breathtaking Himalayan landscapes.",
  },
  {
    name: "Ladakh",
    slug: "ladakh",
    capital: "Leh",
    type: "Union Territory",
    image: "/images/states/ladakh.jpg",
    description:
      "A high-altitude Himalayan destination famous for monasteries, mountains, lakes, and adventure.",
  },
  {
    name: "Lakshadweep",
    slug: "lakshadweep",
    capital: "Kavaratti",
    type: "Union Territory",
    image: "/images/states/lakshadweep.jpg",
    description:
      "A tropical island destination known for coral reefs, turquoise waters, beaches, and marine activities.",
  },
  {
    name: "Puducherry",
    slug: "puducherry",
    capital: "Puducherry",
    type: "Union Territory",
    image: "/images/states/puducherry.jpg",
    description:
      "Known for French colonial architecture, peaceful beaches, cafes, and a unique coastal atmosphere.",
  },
];

const seedStates = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await State.deleteMany();

    await State.insertMany(states);

    console.log(`${states.length} states and UTs inserted successfully`);

    await mongoose.connection.close();

    console.log("Database connection closed");

    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);

    await mongoose.connection.close();

    process.exit(1);
  }
};

seedStates();