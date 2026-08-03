const cities = [
  // Andhra Pradesh
  {
    id: 1,
    stateSlug: "andhra-pradesh",
    name: "Visakhapatnam",
    slug: "visakhapatnam",
    description: "A beautiful coastal city known for beaches and scenic hills.",
    image: "/images/cities/visakhapatnam.jpg",
  },
  {
    id: 2,
    stateSlug: "andhra-pradesh",
    name: "Tirupati",
    slug: "tirupati",
    description: "World-famous pilgrimage destination home to Tirumala Temple.",
    image: "/images/cities/tirupati.jpg",
  },
  {
    id: 3,
    stateSlug: "andhra-pradesh",
    name: "Vijayawada",
    slug: "vijayawada",
    description: "Known for Kanaka Durga Temple and Krishna River.",
    image: "/images/cities/vijayawada.jpg",
  },

  // Arunachal Pradesh
  {
    id: 4,
    stateSlug: "arunachal-pradesh",
    name: "Itanagar",
    slug: "itanagar",
    description: "Capital city surrounded by hills and forests.",
    image: "/images/cities/itanagar.jpg",
  },
  {
    id: 5,
    stateSlug: "arunachal-pradesh",
    name: "Tawang",
    slug: "tawang",
    description: "Known for Tawang Monastery and breathtaking Himalayan views.",
    image: "/images/cities/tawang.jpg",
  },
  {
    id: 6,
    stateSlug: "arunachal-pradesh",
    name: "Ziro",
    slug: "ziro",
    description: "Beautiful valley famous for landscapes and tribal culture.",
    image: "/images/cities/ziro.jpg",
  },

  // Assam
  {
    id: 7,
    stateSlug: "assam",
    name: "Guwahati",
    slug: "guwahati",
    description: "Gateway to Northeast India and home to Kamakhya Temple.",
    image: "/images/cities/guwahati.jpg",
  },
  {
    id: 8,
    stateSlug: "assam",
    name: "Kaziranga",
    slug: "kaziranga",
    description: "Known worldwide for Kaziranga National Park.",
    image: "/images/cities/kaziranga.jpg",
  },
  {
    id: 9,
    stateSlug: "assam",
    name: "Jorhat",
    slug: "jorhat",
    description: "Famous for tea gardens and Assamese culture.",
    image: "/images/cities/jorhat.jpg",
  },

  // Bihar
  {
    id: 10,
    stateSlug: "bihar",
    name: "Patna",
    slug: "patna",
    description: "Historic capital situated on the banks of the Ganges.",
    image: "/images/cities/patna.jpg",
  },
  {
    id: 11,
    stateSlug: "bihar",
    name: "Bodh Gaya",
    slug: "bodh-gaya",
    description: "UNESCO World Heritage Site where Buddha attained enlightenment.",
    image: "/images/cities/bodh-gaya.jpg",
  },
  {
    id: 12,
    stateSlug: "bihar",
    name: "Nalanda",
    slug: "nalanda",
    description: "Home to the ruins of the ancient Nalanda University.",
    image: "/images/cities/nalanda.jpg",
  },

  // Chhattisgarh
  {
    id: 13,
    stateSlug: "chhattisgarh",
    name: "Raipur",
    slug: "raipur",
    description: "Capital city known for lakes and temples.",
    image: "/images/cities/raipur.jpg",
  },
  {
    id: 14,
    stateSlug: "chhattisgarh",
    name: "Jagdalpur",
    slug: "jagdalpur",
    description: "Gateway to Bastar and Chitrakote Waterfalls.",
    image: "/images/cities/jagdalpur.jpg",
  },
  {
    id: 15,
    stateSlug: "chhattisgarh",
    name: "Bilaspur",
    slug: "bilaspur",
    description: "Known for historical temples and wildlife attractions.",
    image: "/images/cities/bilaspur.jpg",
  },

  // Goa
  {
    id: 16,
    stateSlug: "goa",
    name: "Panaji",
    slug: "panaji",
    description: "Capital city with Portuguese architecture and riverfront views.",
    image: "/images/cities/panaji.jpg",
  },
  {
    id: 17,
    stateSlug: "goa",
    name: "Margao",
    slug: "margao",
    description: "A vibrant commercial city with colonial heritage.",
    image: "/images/cities/margao.jpg",
  },
  {
    id: 18,
    stateSlug: "goa",
    name: "Vasco da Gama",
    slug: "vasco-da-gama",
    description: "Popular port city near Goa International Airport.",
    image: "/images/cities/vasco-da-gama.jpg",
  },

  // Gujarat
  {
    id: 19,
    stateSlug: "gujarat",
    name: "Ahmedabad",
    slug: "ahmedabad",
    description: "India's first UNESCO World Heritage City.",
    image: "/images/cities/ahmedabad.jpg",
  },
  {
    id: 20,
    stateSlug: "gujarat",
    name: "Vadodara",
    slug: "vadodara",
    description: "Known for royal palaces and museums.",
    image: "/images/cities/vadodara.jpg",
  },
  {
    id: 21,
    stateSlug: "gujarat",
    name: "Dwarka",
    slug: "dwarka",
    description: "One of India's holiest pilgrimage destinations.",
    image: "/images/cities/dwarka.jpg",
  },

  // Haryana
  {
    id: 22,
    stateSlug: "haryana",
    name: "Gurugram",
    slug: "gurugram",
    description: "Modern city with business hubs and entertainment.",
    image: "/images/cities/gurugram.jpg",
  },
  {
    id: 23,
    stateSlug: "haryana",
    name: "Kurukshetra",
    slug: "kurukshetra",
    description: "Historic city associated with the Mahabharata.",
    image: "/images/cities/kurukshetra.jpg",
  },
  {
    id: 24,
    stateSlug: "haryana",
    name: "Panipat",
    slug: "panipat",
    description: "Known for its historic battles and textile industry.",
    image: "/images/cities/panipat.jpg",
  },

    // Himachal Pradesh
  {
    id: 25,
    stateSlug: "himachal-pradesh",
    name: "Shimla",
    slug: "shimla",
    description: "Popular hill station known for colonial architecture and scenic beauty.",
    image: "/images/cities/shimla.jpg",
  },
  {
    id: 26,
    stateSlug: "himachal-pradesh",
    name: "Manali",
    slug: "manali",
    description: "Adventure destination famous for snow-capped mountains and valleys.",
    image: "/images/cities/manali.jpg",
  },
  {
    id: 27,
    stateSlug: "himachal-pradesh",
    name: "Dharamshala",
    slug: "dharamshala",
    description: "Known for Tibetan culture and beautiful mountain landscapes.",
    image: "/images/cities/dharamshala.jpg",
  },

  // Jharkhand
  {
    id: 28,
    stateSlug: "jharkhand",
    name: "Ranchi",
    slug: "ranchi",
    description: "City of waterfalls and lush greenery.",
    image: "/images/cities/ranchi.jpg",
  },
  {
    id: 29,
    stateSlug: "jharkhand",
    name: "Deoghar",
    slug: "deoghar",
    description: "One of India's most important pilgrimage destinations.",
    image: "/images/cities/deoghar.jpg",
  },
  {
    id: 30,
    stateSlug: "jharkhand",
    name: "Jamshedpur",
    slug: "jamshedpur",
    description: "India's first planned industrial city.",
    image: "/images/cities/jamshedpur.jpg",
  },

  // Karnataka
  {
    id: 31,
    stateSlug: "karnataka",
    name: "Bengaluru",
    slug: "bengaluru",
    description: "India's Silicon Valley with parks and vibrant culture.",
    image: "/images/cities/bengaluru.jpg",
  },
  {
    id: 32,
    stateSlug: "karnataka",
    name: "Mysuru",
    slug: "mysuru",
    description: "Famous for Mysore Palace and Dasara celebrations.",
    image: "/images/cities/mysuru.jpg",
  },
  {
    id: 33,
    stateSlug: "karnataka",
    name: "Hampi",
    slug: "hampi",
    description: "UNESCO World Heritage Site with magnificent ruins.",
    image: "/images/cities/hampi.jpg",
  },

  // Kerala
  {
    id: 34,
    stateSlug: "kerala",
    name: "Kochi",
    slug: "kochi",
    description: "Historic port city known for Chinese fishing nets.",
    image: "/images/cities/kochi.jpg",
  },
  {
    id: 35,
    stateSlug: "kerala",
    name: "Munnar",
    slug: "munnar",
    description: "Beautiful hill station famous for tea plantations.",
    image: "/images/cities/munnar.jpg",
  },
  {
    id: 36,
    stateSlug: "kerala",
    name: "Alappuzha",
    slug: "alappuzha",
    description: "Popular for backwaters and houseboat cruises.",
    image: "/images/cities/alappuzha.jpg",
  },

  // Madhya Pradesh
  {
    id: 37,
    stateSlug: "madhya-pradesh",
    name: "Bhopal",
    slug: "bhopal",
    description: "City of Lakes with rich historical heritage.",
    image: "/images/cities/bhopal.jpg",
  },
  {
    id: 38,
    stateSlug: "madhya-pradesh",
    name: "Indore",
    slug: "indore",
    description: "Known for food, cleanliness, and historic monuments.",
    image: "/images/cities/indore.jpg",
  },
  {
    id: 39,
    stateSlug: "madhya-pradesh",
    name: "Khajuraho",
    slug: "khajuraho",
    description: "UNESCO World Heritage Site famous for ancient temples.",
    image: "/images/cities/khajuraho.jpg",
  },

  // Maharashtra
  {
    id: 40,
    stateSlug: "maharashtra",
    name: "Mumbai",
    slug: "mumbai",
    description: "India's financial capital with iconic landmarks.",
    image: "/images/cities/mumbai.jpg",
  },
  {
    id: 41,
    stateSlug: "maharashtra",
    name: "Pune",
    slug: "pune",
    description: "Cultural capital known for forts and educational institutions.",
    image: "/images/cities/pune.jpg",
  },
  {
    id: 42,
    stateSlug: "maharashtra",
    name: "Nashik",
    slug: "nashik",
    description: "Famous for vineyards and the Kumbh Mela.",
    image: "/images/cities/nashik.jpg",
  },

  // Manipur
  {
    id: 43,
    stateSlug: "manipur",
    name: "Imphal",
    slug: "imphal",
    description: "Known for Loktak Lake and rich cultural heritage.",
    image: "/images/cities/imphal.jpg",
  },
  {
    id: 44,
    stateSlug: "manipur",
    name: "Moirang",
    slug: "moirang",
    description: "Historic town near Loktak Lake.",
    image: "/images/cities/moirang.jpg",
  },
  {
    id: 45,
    stateSlug: "manipur",
    name: "Ukhrul",
    slug: "ukhrul",
    description: "Scenic hill town famous for Shirui Lily.",
    image: "/images/cities/ukhrul.jpg",
  },

  // Meghalaya
  {
    id: 46,
    stateSlug: "meghalaya",
    name: "Shillong",
    slug: "shillong",
    description: "Scotland of the East with pleasant weather.",
    image: "/images/cities/shillong.jpg",
  },
  {
    id: 47,
    stateSlug: "meghalaya",
    name: "Cherrapunji",
    slug: "cherrapunji",
    description: "Known for waterfalls and living root bridges.",
    image: "/images/cities/cherrapunji.jpg",
  },
  {
    id: 48,
    stateSlug: "meghalaya",
    name: "Mawlynnong",
    slug: "mawlynnong",
    description: "Recognized as one of Asia's cleanest villages.",
    image: "/images/cities/mawlynnong.jpg",
  },

    // Mizoram
  {
    id: 49,
    stateSlug: "mizoram",
    name: "Aizawl",
    slug: "aizawl",
    description: "Capital city known for beautiful hills and vibrant Mizo culture.",
    image: "/images/cities/aizawl.jpg",
  },
  {
    id: 50,
    stateSlug: "mizoram",
    name: "Lunglei",
    slug: "lunglei",
    description: "Scenic hill town famous for natural beauty.",
    image: "/images/cities/lunglei.jpg",
  },
  {
    id: 51,
    stateSlug: "mizoram",
    name: "Champhai",
    slug: "champhai",
    description: "Picturesque town near the Myanmar border.",
    image: "/images/cities/champhai.jpg",
  },

  // Nagaland
  {
    id: 52,
    stateSlug: "nagaland",
    name: "Kohima",
    slug: "kohima",
    description: "Capital city famous for Hornbill Festival and World War II history.",
    image: "/images/cities/kohima.jpg",
  },
  {
    id: 53,
    stateSlug: "nagaland",
    name: "Dimapur",
    slug: "dimapur",
    description: "Commercial hub and gateway to Nagaland.",
    image: "/images/cities/dimapur.jpg",
  },
  {
    id: 54,
    stateSlug: "nagaland",
    name: "Mon",
    slug: "mon",
    description: "Known for the traditional Konyak tribe.",
    image: "/images/cities/mon.jpg",
  },

  // Odisha
  {
    id: 55,
    stateSlug: "odisha",
    name: "Bhubaneswar",
    slug: "bhubaneswar",
    description: "Temple City of India with rich cultural heritage.",
    image: "/images/cities/bhubaneswar.jpg",
  },
  {
    id: 56,
    stateSlug: "odisha",
    name: "Puri",
    slug: "puri",
    description: "Home to the famous Jagannath Temple and Golden Beach.",
    image: "/images/cities/puri.jpg",
  },
  {
    id: 57,
    stateSlug: "odisha",
    name: "Konark",
    slug: "konark",
    description: "Known for the UNESCO-listed Sun Temple.",
    image: "/images/cities/konark.jpg",
  },

  // Punjab
  {
    id: 58,
    stateSlug: "punjab",
    name: "Amritsar",
    slug: "amritsar",
    description: "Home to the Golden Temple and rich Sikh heritage.",
    image: "/images/cities/amritsar.jpg",
  },
  {
    id: 59,
    stateSlug: "punjab",
    name: "Ludhiana",
    slug: "ludhiana",
    description: "Punjab's largest city and industrial center.",
    image: "/images/cities/ludhiana.jpg",
  },
  {
    id: 60,
    stateSlug: "punjab",
    name: "Patiala",
    slug: "patiala",
    description: "Known for royal palaces and traditional culture.",
    image: "/images/cities/patiala.jpg",
  },

  // Rajasthan
  {
    id: 61,
    stateSlug: "rajasthan",
    name: "Jaipur",
    slug: "jaipur",
    description: "The Pink City famous for forts and palaces.",
    image: "/images/cities/jaipur.jpg",
  },
  {
    id: 62,
    stateSlug: "rajasthan",
    name: "Udaipur",
    slug: "udaipur",
    description: "City of Lakes known for royal architecture.",
    image: "/images/cities/udaipur.jpg",
  },
  {
    id: 63,
    stateSlug: "rajasthan",
    name: "Jaisalmer",
    slug: "jaisalmer",
    description: "Golden City famous for desert tourism.",
    image: "/images/cities/jaisalmer.jpg",
  },

  // Sikkim
  {
    id: 64,
    stateSlug: "sikkim",
    name: "Gangtok",
    slug: "gangtok",
    description: "Beautiful Himalayan capital with monasteries and viewpoints.",
    image: "/images/cities/gangtok.jpg",
  },
  {
    id: 65,
    stateSlug: "sikkim",
    name: "Pelling",
    slug: "pelling",
    description: "Popular for Kanchenjunga views and monasteries.",
    image: "/images/cities/pelling.jpg",
  },
  {
    id: 66,
    stateSlug: "sikkim",
    name: "Namchi",
    slug: "namchi",
    description: "Known for giant religious statues and peaceful surroundings.",
    image: "/images/cities/namchi.jpg",
  },

  // Tamil Nadu
  {
    id: 67,
    stateSlug: "tamil-nadu",
    name: "Chennai",
    slug: "chennai",
    description: "Capital city famous for Marina Beach and temples.",
    image: "/images/cities/chennai.jpg",
  },
  {
    id: 68,
    stateSlug: "tamil-nadu",
    name: "Madurai",
    slug: "madurai",
    description: "Ancient city home to the Meenakshi Temple.",
    image: "/images/cities/madurai.jpg",
  },
  {
    id: 69,
    stateSlug: "tamil-nadu",
    name: "Ooty",
    slug: "ooty",
    description: "Popular hill station in the Nilgiri Hills.",
    image: "/images/cities/ooty.jpg",
  },

  // Telangana
  {
    id: 70,
    stateSlug: "telangana",
    name: "Hyderabad",
    slug: "hyderabad",
    description: "Known for Charminar, Golconda Fort, and world-famous biryani.",
    image: "/images/cities/hyderabad.jpg",
  },
  {
    id: 71,
    stateSlug: "telangana",
    name: "Warangal",
    slug: "warangal",
    description: "Historic city with Kakatiya-era monuments.",
    image: "/images/cities/warangal.jpg",
  },
  {
    id: 72,
    stateSlug: "telangana",
    name: "Nizamabad",
    slug: "nizamabad",
    description: "Known for temples, forts, and scenic landscapes.",
    image: "/images/cities/nizamabad.jpg",
  },

    // Tripura
  {
    id: 73,
    stateSlug: "tripura",
    name: "Agartala",
    slug: "agartala",
    description: "Capital city known for Ujjayanta Palace and rich cultural heritage.",
    image: "/images/cities/agartala.jpg",
  },
  {
    id: 74,
    stateSlug: "tripura",
    name: "Unakoti",
    slug: "unakoti",
    description: "Famous for its ancient rock carvings and sculptures.",
    image: "/images/cities/unakoti.jpg",
  },
  {
    id: 75,
    stateSlug: "tripura",
    name: "Udaipur",
    slug: "udaipur-tripura",
    description: "Known for Tripura Sundari Temple and beautiful lakes.",
    image: "/images/cities/udaipur-tripura.jpg",
  },

  // Uttar Pradesh
  {
    id: 76,
    stateSlug: "uttar-pradesh",
    name: "Agra",
    slug: "agra",
    description: "Home to the iconic Taj Mahal.",
    image: "/images/cities/agra.jpg",
  },
  {
    id: 77,
    stateSlug: "uttar-pradesh",
    name: "Varanasi",
    slug: "varanasi",
    description: "One of the world's oldest living cities on the Ganges.",
    image: "/images/cities/varanasi.jpg",
  },
  {
    id: 78,
    stateSlug: "uttar-pradesh",
    name: "Lucknow",
    slug: "lucknow",
    description: "City of Nawabs known for architecture and cuisine.",
    image: "/images/cities/lucknow.jpg",
  },

  // Uttarakhand
  {
    id: 79,
    stateSlug: "uttarakhand",
    name: "Dehradun",
    slug: "dehradun",
    description: "Gateway to the Himalayas and capital of Uttarakhand.",
    image: "/images/cities/dehradun.jpg",
  },
  {
    id: 80,
    stateSlug: "uttarakhand",
    name: "Nainital",
    slug: "nainital",
    description: "Beautiful hill station centered around Naini Lake.",
    image: "/images/cities/nainital.jpg",
  },
  {
    id: 81,
    stateSlug: "uttarakhand",
    name: "Rishikesh",
    slug: "rishikesh",
    description: "World-famous yoga capital and adventure destination.",
    image: "/images/cities/rishikesh.jpg",
  },

  // West Bengal
  {
    id: 82,
    stateSlug: "west-bengal",
    name: "Kolkata",
    slug: "kolkata",
    description: "City of Joy famous for colonial heritage and culture.",
    image: "/images/cities/kolkata.jpg",
  },
  {
    id: 83,
    stateSlug: "west-bengal",
    name: "Darjeeling",
    slug: "darjeeling",
    description: "Hill station famous for tea gardens and Himalayan Railway.",
    image: "/images/cities/darjeeling.jpg",
  },
  {
    id: 84,
    stateSlug: "west-bengal",
    name: "Siliguri",
    slug: "siliguri",
    description: "Gateway to Northeast India and the Himalayas.",
    image: "/images/cities/siliguri.jpg",
  },

  // Andaman & Nicobar Islands
  {
    id: 85,
    stateSlug: "andaman-and-nicobar-islands",
    name: "Port Blair",
    slug: "port-blair",
    description: "Capital city known for Cellular Jail and island tourism.",
    image: "/images/cities/port-blair.jpg",
  },

  // Chandigarh
  {
    id: 86,
    stateSlug: "chandigarh",
    name: "Chandigarh",
    slug: "chandigarh-city",
    description: "Planned city famous for Rock Garden and Sukhna Lake.",
    image: "/images/cities/chandigarh.jpg",
  },

  // Dadra & Nagar Haveli and Daman & Diu
  {
    id: 87,
    stateSlug: "dadra-and-nagar-haveli-and-daman-and-diu",
    name: "Daman",
    slug: "daman",
    description: "Coastal city known for beaches and Portuguese heritage.",
    image: "/images/cities/daman.jpg",
  },
  {
    id: 88,
    stateSlug: "dadra-and-nagar-haveli-and-daman-and-diu",
    name: "Silvassa",
    slug: "silvassa",
    description: "Known for tribal culture and lush greenery.",
    image: "/images/cities/silvassa.jpg",
  },

  // Delhi
  {
    id: 89,
    stateSlug: "delhi",
    name: "New Delhi",
    slug: "new-delhi",
    description: "India's capital with iconic monuments and museums.",
    image: "/images/cities/new-delhi.jpg",
  },

  // Jammu & Kashmir
  {
    id: 90,
    stateSlug: "jammu-and-kashmir",
    name: "Srinagar",
    slug: "srinagar",
    description: "Famous for Dal Lake and Mughal Gardens.",
    image: "/images/cities/srinagar.jpg",
  },
  {
    id: 91,
    stateSlug: "jammu-and-kashmir",
    name: "Gulmarg",
    slug: "gulmarg",
    description: "Popular skiing destination with breathtaking landscapes.",
    image: "/images/cities/gulmarg.jpg",
  },
  {
    id: 92,
    stateSlug: "jammu-and-kashmir",
    name: "Pahalgam",
    slug: "pahalgam",
    description: "Beautiful valley known for rivers and pine forests.",
    image: "/images/cities/pahalgam.jpg",
  },

  // Ladakh
  {
    id: 93,
    stateSlug: "ladakh",
    name: "Leh",
    slug: "leh",
    description: "Known for monasteries and high-altitude landscapes.",
    image: "/images/cities/leh.jpg",
  },
  {
    id: 94,
    stateSlug: "ladakh",
    name: "Kargil",
    slug: "kargil",
    description: "Historic Himalayan town surrounded by dramatic mountains.",
    image: "/images/cities/kargil.jpg",
  },

  // Lakshadweep
  {
    id: 95,
    stateSlug: "lakshadweep",
    name: "Kavaratti",
    slug: "kavaratti",
    description: "Capital island famous for coral reefs and lagoons.",
    image: "/images/cities/kavaratti.jpg",
  },

  // Puducherry
  {
    id: 96,
    stateSlug: "puducherry",
    name: "Puducherry",
    slug: "puducherry-city",
    description: "French colonial town known for beaches and promenades.",
    image: "/images/cities/puducherry.jpg",
  },
];

export default cities;