const places = [
  // ============================================================
  // ANDHRA PRADESH
  // ============================================================

  {
    id: 1,
    citySlug: "visakhapatnam",
    name: "Kailasagiri",
    slug: "kailasagiri",
    category: "Nature",
    description:
      "A scenic hilltop park offering panoramic views of Visakhapatnam, the coastline, and surrounding hills.",
    bestTime: "October to March",
    entryFee: "₹10",
    timings: "6:00 AM - 7:30 PM",
    location: "Visakhapatnam, Andhra Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 2,
    citySlug: "visakhapatnam",
    name: "Ramakrishna Beach",
    slug: "ramakrishna-beach",
    category: "Nature",
    description:
      "A popular urban beach known for its long coastline, relaxing atmosphere, and beautiful sunset views.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Visakhapatnam, Andhra Pradesh",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },

  {
    id: 3,
    citySlug: "vijayawada",
    name: "Kanaka Durga Temple",
    slug: "kanaka-durga-temple",
    category: "Religious",
    description:
      "A famous Hindu temple dedicated to Goddess Durga, situated on the Indrakeeladri Hill overlooking the Krishna River.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "6:00 AM - 9:00 PM",
    location: "Vijayawada, Andhra Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 4,
    citySlug: "vijayawada",
    name: "Prakasam Barrage",
    slug: "prakasam-barrage",
    category: "Nature",
    description:
      "A historic barrage across the Krishna River offering scenic views and a peaceful waterfront experience.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Vijayawada, Andhra Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 5,
    citySlug: "tirupati",
    name: "Tirumala Venkateswara Temple",
    slug: "tirumala-venkateswara-temple",
    category: "Religious",
    description:
      "One of India's most revered pilgrimage destinations, dedicated to Lord Venkateswara on the Tirumala Hills.",
    bestTime: "September to February",
    entryFee: "Free",
    timings: "Open Throughout the Day",
    location: "Tirupati, Andhra Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 6,
    citySlug: "tirupati",
    name: "Sri Kapileswara Swamy Temple",
    slug: "kapileswara-swamy-temple",
    category: "Religious",
    description:
      "An ancient Shiva temple located near a picturesque waterfall at the foothills of Tirumala.",
    bestTime: "September to February",
    entryFee: "Free",
    timings: "5:00 AM - 9:00 PM",
    location: "Tirupati, Andhra Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  // ============================================================
  // ARUNACHAL PRADESH
  // ============================================================

  {
    id: 7,
    citySlug: "itanagar",
    name: "Ita Fort",
    slug: "ita-fort",
    category: "Heritage",
    description:
      "A historic fort built with thousands of bricks and one of the most recognizable landmarks of Itanagar.",
    bestTime: "October to April",
    entryFee: "Free",
    timings: "8:00 AM - 5:00 PM",
    location: "Itanagar, Arunachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },
  {
    id: 8,
    citySlug: "itanagar",
    name: "Ganga Lake",
    slug: "ganga-lake",
    category: "Nature",
    description:
      "A beautiful natural lake surrounded by lush greenery and rocky landscapes near Itanagar.",
    bestTime: "October to April",
    entryFee: "₹20",
    timings: "8:00 AM - 5:00 PM",
    location: "Itanagar, Arunachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },

  {
    id: 9,
    citySlug: "tawang",
    name: "Tawang Monastery",
    slug: "tawang-monastery",
    category: "Religious",
    description:
      "A spectacular Buddhist monastery situated among the Himalayan mountains and one of the largest monasteries in India.",
    bestTime: "March to October",
    entryFee: "Free",
    timings: "7:00 AM - 7:00 PM",
    location: "Tawang, Arunachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 10,
    citySlug: "tawang",
    name: "Sela Pass",
    slug: "sela-pass",
    category: "Adventure",
    description:
      "A spectacular high-altitude mountain pass surrounded by snow-covered peaks and the beautiful Sela Lake.",
    bestTime: "April to October",
    entryFee: "Free",
    timings: "Daytime recommended",
    location: "Tawang, Arunachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },

  {
    id: 11,
    citySlug: "ziro",
    name: "Ziro Valley",
    slug: "ziro-valley",
    category: "Nature",
    description:
      "A peaceful Himalayan valley famous for lush rice fields, pine forests, and the unique culture of the Apatani people.",
    bestTime: "March to May",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Ziro, Arunachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 12,
    citySlug: "ziro",
    name: "Talley Valley",
    slug: "talley-valley",
    category: "Adventure",
    description:
      "A pristine wildlife sanctuary and trekking destination known for forests, alpine landscapes, and rich biodiversity.",
    bestTime: "March to October",
    entryFee: "Permit Required",
    timings: "Daytime recommended",
    location: "Ziro, Arunachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },

  // ============================================================
  // ASSAM
  // ============================================================

  {
    id: 13,
    citySlug: "guwahati",
    name: "Kamakhya Temple",
    slug: "kamakhya-temple",
    category: "Religious",
    description:
      "A major Hindu pilgrimage site dedicated to Goddess Kamakhya, located on Nilachal Hill.",
    bestTime: "October to April",
    entryFee: "Free",
    timings: "5:30 AM - 10:00 PM",
    location: "Guwahati, Assam",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 14,
    citySlug: "guwahati",
    name: "Umananda Temple",
    slug: "umananda-temple",
    category: "Religious",
    description:
      "A small Shiva temple situated on Umananda Island in the Brahmaputra River.",
    bestTime: "October to April",
    entryFee: "Free",
    timings: "5:30 AM - 6:00 PM",
    location: "Guwahati, Assam",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 15,
    citySlug: "kaziranga",
    name: "Kaziranga National Park",
    slug: "kaziranga-national-park",
    category: "Nature",
    description:
      "A world-famous wildlife reserve known for its population of one-horned rhinoceroses, elephants, and diverse birdlife.",
    bestTime: "November to April",
    entryFee: "Varies by Safari",
    timings: "Early Morning - Evening",
    location: "Kaziranga, Assam",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800",
  },
  {
    id: 16,
    citySlug: "kaziranga",
    name: "Kaziranga Orchid Park",
    slug: "kaziranga-orchid-park",
    category: "Nature",
    description:
      "A colorful park showcasing orchids, local plants, cultural exhibits, and the natural beauty of Assam.",
    bestTime: "November to April",
    entryFee: "₹100",
    timings: "7:30 AM - 5:00 PM",
    location: "Kaziranga, Assam",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
  },

  {
    id: 17,
    citySlug: "jorhat",
    name: "Majuli Island",
    slug: "majuli-island",
    category: "Nature",
    description:
      "A culturally rich river island famous for Assamese traditions, monasteries, crafts, and scenic landscapes.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Jorhat, Assam",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },
  {
    id: 18,
    citySlug: "jorhat",
    name: "Gibbon Wildlife Sanctuary",
    slug: "gibbon-wildlife-sanctuary",
    category: "Nature",
    description:
      "A protected forest area known for hoolock gibbons, primates, birds, and rich tropical biodiversity.",
    bestTime: "October to April",
    entryFee: "Permit Required",
    timings: "Morning - Evening",
    location: "Jorhat, Assam",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800",
  },

  // ============================================================
  // BIHAR
  // ============================================================

  {
    id: 19,
    citySlug: "patna",
    name: "Golghar",
    slug: "golghar",
    category: "Heritage",
    description:
      "An iconic granary built in the eighteenth century and one of Patna's most recognizable landmarks.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "9:00 AM - 6:00 PM",
    location: "Patna, Bihar",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 20,
    citySlug: "patna",
    name: "Patna Museum",
    slug: "patna-museum",
    category: "Heritage",
    description:
      "A major museum housing archaeological artifacts, sculptures, coins, and historical treasures from Bihar.",
    bestTime: "October to March",
    entryFee: "₹20",
    timings: "10:30 AM - 4:30 PM",
    location: "Patna, Bihar",
    image:
      "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800",
  },

  {
    id: 21,
    citySlug: "bodh-gaya",
    name: "Mahabodhi Temple",
    slug: "mahabodhi-temple",
    category: "Religious",
    description:
      "A UNESCO World Heritage Site marking the place where Buddha attained enlightenment.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "5:00 AM - 9:00 PM",
    location: "Bodh Gaya, Bihar",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 22,
    citySlug: "bodh-gaya",
    name: "Great Buddha Statue",
    slug: "great-buddha-statue-bodh-gaya",
    category: "Religious",
    description:
      "A magnificent Buddha statue surrounded by gardens and Buddhist monuments in Bodh Gaya.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "7:00 AM - 7:00 PM",
    location: "Bodh Gaya, Bihar",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 23,
    citySlug: "nalanda",
    name: "Nalanda Mahavihara",
    slug: "nalanda-mahavihara",
    category: "Heritage",
    description:
      "The archaeological remains of one of the world's oldest centers of higher learning and Buddhist scholarship.",
    bestTime: "October to March",
    entryFee: "₹40",
    timings: "9:00 AM - 5:00 PM",
    location: "Nalanda, Bihar",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 24,
    citySlug: "nalanda",
    name: "Xuanzang Memorial Hall",
    slug: "xuanzang-memorial-hall",
    category: "Heritage",
    description:
      "A memorial dedicated to the famous Chinese Buddhist traveler and scholar Xuanzang.",
    bestTime: "October to March",
    entryFee: "₹20",
    timings: "9:00 AM - 5:00 PM",
    location: "Nalanda, Bihar",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  // ============================================================
  // CHHATTISGARH
  // ============================================================

  {
    id: 25,
    citySlug: "raipur",
    name: "Mahant Ghasidas Memorial Museum",
    slug: "mahant-ghasidas-memorial-museum",
    category: "Heritage",
    description:
      "A museum showcasing tribal artifacts, sculptures, coins, and cultural heritage from Chhattisgarh.",
    bestTime: "October to March",
    entryFee: "₹10",
    timings: "10:00 AM - 5:00 PM",
    location: "Raipur, Chhattisgarh",
    image:
      "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800",
  },
  {
    id: 26,
    citySlug: "raipur",
    name: "Nandan Van Zoo and Safari",
    slug: "nandan-van-zoo-and-safari",
    category: "Nature",
    description:
      "A large wildlife park where visitors can experience safari drives and observe native animals.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "8:00 AM - 5:00 PM",
    location: "Raipur, Chhattisgarh",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800",
  },

  {
    id: 27,
    citySlug: "bilaspur",
    name: "Achanakmar Wildlife Sanctuary",
    slug: "achanakmar-wildlife-sanctuary",
    category: "Nature",
    description:
      "A forest sanctuary known for dense greenery, wildlife, and scenic landscapes in northern Chhattisgarh.",
    bestTime: "November to June",
    entryFee: "Permit Required",
    timings: "Morning - Evening",
    location: "Bilaspur, Chhattisgarh",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800",
  },
  {
    id: 28,
    citySlug: "bilaspur",
    name: "Khutaghat",
    slug: "khutaghat",
    category: "Nature",
    description:
      "A peaceful reservoir surrounded by forests and hills, popular for scenic views and relaxation.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Bilaspur, Chhattisgarh",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },

  {
    id: 29,
    citySlug: "jagdalpur",
    name: "Chitrakote Falls",
    slug: "chitrakote-falls",
    category: "Nature",
    description:
      "A spectacular horseshoe-shaped waterfall on the Indravati River, often called the Niagara Falls of India.",
    bestTime: "July to October",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Jagdalpur, Chhattisgarh",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800",
  },
  {
    id: 30,
    citySlug: "jagdalpur",
    name: "Tirathgarh Waterfalls",
    slug: "tirathgarh-waterfalls",
    category: "Nature",
    description:
      "A multi-tiered waterfall surrounded by dense forests and rocky landscapes in the Bastar region.",
    bestTime: "July to February",
    entryFee: "₹20",
    timings: "8:00 AM - 6:00 PM",
    location: "Jagdalpur, Chhattisgarh",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800",
  },

  // ============================================================
  // GOA
  // ============================================================

  {
    id: 31,
    citySlug: "panaji",
    name: "Dona Paula",
    slug: "dona-paula",
    category: "Nature",
    description:
      "A scenic viewpoint where the Zuari and Mandovi rivers meet the Arabian Sea.",
    bestTime: "November to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Panaji, Goa",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
  {
    id: 32,
    citySlug: "panaji",
    name: "Basilica of Bom Jesus",
    slug: "basilica-of-bom-jesus",
    category: "Religious",
    description:
      "A historic basilica in Old Goa famous for its Portuguese architecture and connection with St. Francis Xavier.",
    bestTime: "November to February",
    entryFee: "Free",
    timings: "9:00 AM - 6:30 PM",
    location: "Panaji, Goa",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 33,
    citySlug: "margao",
    name: "Colva Beach",
    slug: "colva-beach",
    category: "Nature",
    description:
      "One of South Goa's most popular beaches, known for its wide sandy shoreline and relaxed atmosphere.",
    bestTime: "November to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Margao, Goa",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
  {
    id: 34,
    citySlug: "margao",
    name: "Margao Municipal Garden",
    slug: "margao-municipal-garden",
    category: "Nature",
    description:
      "A peaceful green space in the heart of Margao, ideal for relaxing and experiencing the city's local atmosphere.",
    bestTime: "November to February",
    entryFee: "Free",
    timings: "6:00 AM - 9:00 PM",
    location: "Margao, Goa",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
  },

  {
    id: 35,
    citySlug: "vasco-da-gama",
    name: "Bogmallo Beach",
    slug: "bogmallo-beach",
    category: "Nature",
    description:
      "A scenic beach near Vasco da Gama with golden sands, calm waters, and beautiful coastal views.",
    bestTime: "November to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Vasco da Gama, Goa",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
  {
    id: 36,
    citySlug: "vasco-da-gama",
    name: "Naval Aviation Museum",
    slug: "naval-aviation-museum",
    category: "Heritage",
    description:
      "A museum displaying aircraft, naval equipment, and exhibits related to India's naval aviation history.",
    bestTime: "November to February",
    entryFee: "₹50",
    timings: "10:00 AM - 5:00 PM",
    location: "Vasco da Gama, Goa",
    image:
      "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800",
  },

  // ============================================================
  // GUJARAT
  // ============================================================

  {
    id: 37,
    citySlug: "ahmedabad",
    name: "Sabarmati Ashram",
    slug: "sabarmati-ashram",
    category: "Heritage",
    description:
      "A historic site associated with Mahatma Gandhi and India's freedom movement, located on the banks of the Sabarmati River.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "8:30 AM - 6:30 PM",
    location: "Ahmedabad, Gujarat",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 38,
    citySlug: "ahmedabad",
    name: "Adalaj Stepwell",
    slug: "adalaj-stepwell",
    category: "Heritage",
    description:
      "A beautifully carved historic stepwell showcasing remarkable Gujarati architecture and craftsmanship.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "8:00 AM - 6:00 PM",
    location: "Ahmedabad, Gujarat",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 39,
    citySlug: "vadodara",
    name: "Laxmi Vilas Palace",
    slug: "laxmi-vilas-palace",
    category: "Heritage",
    description:
      "A grand royal palace known for its Indo-Saracenic architecture, expansive grounds, and historic interiors.",
    bestTime: "October to March",
    entryFee: "₹250",
    timings: "9:30 AM - 5:00 PM",
    location: "Vadodara, Gujarat",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 40,
    citySlug: "vadodara",
    name: "Sayaji Garden",
    slug: "sayaji-garden",
    category: "Nature",
    description:
      "A large historic garden featuring museums, a zoo, and relaxing green spaces in central Vadodara.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "5:00 AM - 10:00 PM",
    location: "Vadodara, Gujarat",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
  },

  {
    id: 41,
    citySlug: "surat",
    name: "Dutch Garden",
    slug: "dutch-garden-surat",
    category: "Heritage",
    description:
      "A historic garden and cemetery area reflecting Surat's old European trading connections.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "8:00 AM - 8:00 PM",
    location: "Surat, Gujarat",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 42,
    citySlug: "surat",
    name: "Dumas Beach",
    slug: "dumas-beach",
    category: "Nature",
    description:
      "A popular coastal getaway near Surat known for its wide shoreline, local food, and evening atmosphere.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Surat, Gujarat",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },

  // ============================================================
  // HARYANA
  // ============================================================

  {
    id: 43,
    citySlug: "gurugram",
    name: "Kingdom of Dreams",
    slug: "kingdom-of-dreams",
    category: "Adventure",
    description:
      "A former entertainment destination known for Indian cultural performances, themed attractions, and live shows.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "Evening Hours",
    location: "Gurugram, Haryana",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800",
  },
  {
    id: 44,
    citySlug: "gurugram",
    name: "Sultanpur National Park",
    slug: "sultanpur-national-park",
    category: "Nature",
    description:
      "A bird sanctuary near Gurugram attracting migratory and resident birds during the winter season.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "6:30 AM - 4:30 PM",
    location: "Gurugram, Haryana",
    image:
      "https://images.unsplash.com/photo-1444464666168-49d633b86797?w=800",
  },

  {
    id: 45,
    citySlug: "faridabad",
    name: "Surajkund",
    slug: "surajkund",
    category: "Heritage",
    description:
      "A historic reservoir and cultural destination famous for its annual crafts fair and traditional architecture.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "Sunrise - Sunset",
    location: "Faridabad, Haryana",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 46,
    citySlug: "faridabad",
    name: "Raja Nahar Singh Palace",
    slug: "raja-nahar-singh-palace",
    category: "Heritage",
    description:
      "A historic palace complex in Ballabhgarh showcasing royal architecture and Haryana's cultural heritage.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "9:00 AM - 5:00 PM",
    location: "Faridabad, Haryana",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 47,
    citySlug: "panipat",
    name: "Panipat Museum",
    slug: "panipat-museum",
    category: "Heritage",
    description:
      "A museum documenting the historic battles of Panipat and the cultural heritage of the region.",
    bestTime: "October to March",
    entryFee: "₹20",
    timings: "9:00 AM - 5:00 PM",
    location: "Panipat, Haryana",
    image:
      "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800",
  },
  {
    id: 48,
    citySlug: "panipat",
    name: "Kabuli Bagh Mosque",
    slug: "kabuli-bagh-mosque",
    category: "Heritage",
    description:
      "A historic mosque associated with the early Mughal period and the first Battle of Panipat.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Daytime",
    location: "Panipat, Haryana",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  // ============================================================
  // HIMACHAL PRADESH
  // ============================================================

  {
    id: 49,
    citySlug: "shimla",
    name: "The Ridge",
    slug: "the-ridge-shimla",
    category: "Nature",
    description:
      "A famous open promenade in central Shimla offering mountain views and access to several historic landmarks.",
    bestTime: "March to June",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Shimla, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 50,
    citySlug: "shimla",
    name: "Jakhu Temple",
    slug: "jakhu-temple",
    category: "Religious",
    description:
      "A hilltop temple dedicated to Lord Hanuman, featuring a huge statue overlooking Shimla.",
    bestTime: "March to June",
    entryFee: "Free",
    timings: "5:00 AM - 9:00 PM",
    location: "Shimla, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 51,
    citySlug: "manali",
    name: "Solang Valley",
    slug: "solang-valley",
    category: "Adventure",
    description:
      "A popular destination for skiing, paragliding, snow activities, and breathtaking mountain views.",
    bestTime: "December to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Manali, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1528127269322-539801943592?w=800",
  },
  {
    id: 52,
    citySlug: "manali",
    name: "Hadimba Temple",
    slug: "hadimba-temple",
    category: "Religious",
    description:
      "An ancient wooden temple surrounded by cedar forests and dedicated to Goddess Hadimba.",
    bestTime: "March to June",
    entryFee: "Free",
    timings: "8:00 AM - 6:00 PM",
    location: "Manali, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 53,
    citySlug: "dharamshala",
    name: "Dalai Lama Temple",
    slug: "dalai-lama-temple",
    category: "Religious",
    description:
      "A peaceful Buddhist temple complex in McLeod Ganj associated with Tibetan spiritual traditions.",
    bestTime: "March to June",
    entryFee: "Free",
    timings: "6:00 AM - 8:00 PM",
    location: "Dharamshala, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 54,
    citySlug: "dharamshala",
    name: "Triund",
    slug: "triund",
    category: "Adventure",
    description:
      "A popular Himalayan trekking destination offering spectacular views of the Dhauladhar mountain range.",
    bestTime: "March to June",
    entryFee: "Free",
    timings: "Day Trek",
    location: "Dharamshala, Himachal Pradesh",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },

  // ============================================================
  // JHARKHAND
  // ============================================================

  {
    id: 55,
    citySlug: "ranchi",
    name: "Dassam Falls",
    slug: "dassam-falls",
    category: "Nature",
    description:
      "A scenic waterfall on the Kanchi River surrounded by lush forests and rocky terrain.",
    bestTime: "July to February",
    entryFee: "₹10",
    timings: "8:00 AM - 6:00 PM",
    location: "Ranchi, Jharkhand",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800",
  },
  {
    id: 56,
    citySlug: "ranchi",
    name: "Jagannath Temple",
    slug: "jagannath-temple-ranchi",
    category: "Religious",
    description:
      "A hilltop temple inspired by the famous Jagannath Temple of Puri and offering views over Ranchi.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "6:00 AM - 8:00 PM",
    location: "Ranchi, Jharkhand",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 57,
    citySlug: "jamshedpur",
    name: "Jubilee Park",
    slug: "jubilee-park",
    category: "Nature",
    description:
      "A beautifully landscaped urban park featuring gardens, fountains, and recreational spaces.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "6:00 AM - 9:00 PM",
    location: "Jamshedpur, Jharkhand",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
  },
  {
    id: 58,
    citySlug: "jamshedpur",
    name: "Dalma Wildlife Sanctuary",
    slug: "dalma-wildlife-sanctuary",
    category: "Nature",
    description:
      "A forested wildlife sanctuary known for elephants, hill landscapes, and diverse flora and fauna.",
    bestTime: "October to March",
    entryFee: "Permit Required",
    timings: "6:00 AM - 5:00 PM",
    location: "Jamshedpur, Jharkhand",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800",
  },

  {
    id: 59,
    citySlug: "deoghar",
    name: "Baidyanath Temple",
    slug: "baidyanath-temple",
    category: "Religious",
    description:
      "One of India's most important Shiva temples and a major pilgrimage destination in Jharkhand.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "4:00 AM - 9:00 PM",
    location: "Deoghar, Jharkhand",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 60,
    citySlug: "deoghar",
    name: "Trikuta Parvat",
    slug: "trikuta-parvat",
    category: "Adventure",
    description:
      "A scenic hill destination offering panoramic views and a popular ropeway experience near Deoghar.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "8:00 AM - 5:00 PM",
    location: "Deoghar, Jharkhand",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },

  // ============================================================
  // KARNATAKA
  // ============================================================

  {
    id: 61,
    citySlug: "bengaluru",
    name: "Bangalore Palace",
    slug: "bangalore-palace",
    category: "Heritage",
    description:
      "A grand Tudor-style palace showcasing royal architecture, historic interiors, and beautiful grounds.",
    bestTime: "October to February",
    entryFee: "₹300",
    timings: "10:00 AM - 5:30 PM",
    location: "Bengaluru, Karnataka",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 62,
    citySlug: "bengaluru",
    name: "Lalbagh Botanical Garden",
    slug: "lalbagh-botanical-garden",
    category: "Nature",
    description:
      "A historic botanical garden featuring rare plants, landscaped gardens, and the famous Glass House.",
    bestTime: "October to February",
    entryFee: "₹30",
    timings: "6:00 AM - 7:00 PM",
    location: "Bengaluru, Karnataka",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
  },

  {
    id: 63,
    citySlug: "mysore",
    name: "Mysore Palace",
    slug: "mysore-palace",
    category: "Heritage",
    description:
      "One of India's most famous royal palaces, renowned for its grand architecture and illuminated evenings.",
    bestTime: "October to February",
    entryFee: "₹100",
    timings: "10:00 AM - 5:30 PM",
    location: "Mysuru, Karnataka",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 64,
    citySlug: "mysore",
    name: "Chamundi Hill",
    slug: "chamundi-hill",
    category: "Religious",
    description:
      "A prominent hill overlooking Mysuru, home to the historic Chamundeshwari Temple.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "7:30 AM - 9:00 PM",
    location: "Mysuru, Karnataka",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 65,
    citySlug: "hampi",
    name: "Virupaksha Temple",
    slug: "virupaksha-temple",
    category: "Religious",
    description:
      "An ancient temple complex and one of the best-preserved monuments of the Vijayanagara Empire.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "6:00 AM - 9:00 PM",
    location: "Hampi, Karnataka",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 66,
    citySlug: "hampi",
    name: "Vittala Temple",
    slug: "vittala-temple",
    category: "Heritage",
    description:
      "A spectacular Vijayanagara-era monument famous for its stone chariot and musical pillars.",
    bestTime: "October to February",
    entryFee: "₹40",
    timings: "8:30 AM - 5:30 PM",
    location: "Hampi, Karnataka",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  // ============================================================
  // KERALA
  // ============================================================

  {
    id: 67,
    citySlug: "thiruvananthapuram",
    name: "Sree Padmanabhaswamy Temple",
    slug: "sree-padmanabhaswamy-temple",
    category: "Religious",
    description:
      "A magnificent temple dedicated to Lord Vishnu and one of Kerala's most important spiritual landmarks.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "3:30 AM - 12:00 PM",
    location: "Thiruvananthapuram, Kerala",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 68,
    citySlug: "thiruvananthapuram",
    name: "Kovalam Beach",
    slug: "kovalam-beach",
    category: "Nature",
    description:
      "A famous coastal destination known for palm-lined beaches, lighthouse views, and relaxing seaside experiences.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Thiruvananthapuram, Kerala",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },

  {
    id: 69,
    citySlug: "kochi",
    name: "Fort Kochi",
    slug: "fort-kochi",
    category: "Heritage",
    description:
      "A historic coastal neighborhood famous for colonial architecture, Chinese fishing nets, and waterfront views.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Kochi, Kerala",
    image:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800",
  },
  {
    id: 70,
    citySlug: "kochi",
    name: "Mattancherry Palace",
    slug: "mattancherry-palace",
    category: "Heritage",
    description:
      "A historic palace known for Kerala murals, royal artifacts, and a fascinating blend of architectural traditions.",
    bestTime: "October to February",
    entryFee: "₹20",
    timings: "10:00 AM - 5:00 PM",
    location: "Kochi, Kerala",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 71,
    citySlug: "alleppey",
    name: "Alappuzha Backwaters",
    slug: "alappuzha-backwaters",
    category: "Nature",
    description:
      "A beautiful network of canals, lagoons, and waterways famous for traditional Kerala houseboat experiences.",
    bestTime: "October to February",
    entryFee: "Varies",
    timings: "Daytime and Overnight Cruises",
    location: "Alappuzha, Kerala",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },
  {
    id: 72,
    citySlug: "alleppey",
    name: "Alappuzha Beach",
    slug: "alappuzha-beach",
    category: "Nature",
    description:
      "A popular beach known for its long shoreline, historic pier, and beautiful Arabian Sea sunsets.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Alappuzha, Kerala",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },

  // ============================================================
  // MADHYA PRADESH
  // ============================================================

  {
    id: 73,
    citySlug: "bhopal",
    name: "Upper Lake",
    slug: "upper-lake-bhopal",
    category: "Nature",
    description:
      "A large historic lake offering boating, sunset views, and a peaceful escape within Bhopal.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "6:00 AM - 7:00 PM",
    location: "Bhopal, Madhya Pradesh",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },
  {
    id: 74,
    citySlug: "bhopal",
    name: "Sanchi Stupa",
    slug: "sanchi-stupa",
    category: "Heritage",
    description:
      "A UNESCO World Heritage Site and one of India's oldest surviving Buddhist monuments.",
    bestTime: "October to March",
    entryFee: "₹40",
    timings: "8:30 AM - 5:30 PM",
    location: "Bhopal, Madhya Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 75,
    citySlug: "indore",
    name: "Rajwada Palace",
    slug: "rajwada-palace",
    category: "Heritage",
    description:
      "A historic seven-storey palace in the heart of Indore reflecting the architectural legacy of the Holkars.",
    bestTime: "October to March",
    entryFee: "₹10",
    timings: "10:00 AM - 5:00 PM",
    location: "Indore, Madhya Pradesh",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 76,
    citySlug: "indore",
    name: "Lal Bagh Palace",
    slug: "lal-bagh-palace-indore",
    category: "Heritage",
    description:
      "A grand royal residence showcasing European-inspired interiors, historic collections, and landscaped grounds.",
    bestTime: "October to March",
    entryFee: "₹20",
    timings: "10:00 AM - 5:00 PM",
    location: "Indore, Madhya Pradesh",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 77,
    citySlug: "khajuraho",
    name: "Khajuraho Group of Monuments",
    slug: "khajuraho-group-of-monuments",
    category: "Heritage",
    description:
      "A UNESCO World Heritage Site famous for intricately carved temples and exceptional medieval Indian architecture.",
    bestTime: "October to March",
    entryFee: "₹40",
    timings: "8:00 AM - 6:00 PM",
    location: "Khajuraho, Madhya Pradesh",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 78,
    citySlug: "khajuraho",
    name: "Kandariya Mahadeva Temple",
    slug: "kandariya-mahadeva-temple",
    category: "Religious",
    description:
      "The largest and most ornate temple in Khajuraho, dedicated to Lord Shiva and celebrated for its detailed sculptures.",
    bestTime: "October to March",
    entryFee: "₹40",
    timings: "8:00 AM - 6:00 PM",
    location: "Khajuraho, Madhya Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  // ============================================================
  // MAHARASHTRA
  // ============================================================

  {
    id: 79,
    citySlug: "mumbai",
    name: "Gateway of India",
    slug: "gateway-of-india",
    category: "Heritage",
    description:
      "Mumbai's iconic waterfront monument built during the British era and one of India's most recognizable landmarks.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Mumbai, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800",
  },
  {
    id: 80,
    citySlug: "mumbai",
    name: "Marine Drive",
    slug: "marine-drive",
    category: "Nature",
    description:
      "A famous seaside boulevard along Mumbai's Arabian Sea coastline, especially beautiful at sunset and night.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Mumbai, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800",
  },

  {
    id: 81,
    citySlug: "pune",
    name: "Shaniwar Wada",
    slug: "shaniwar-wada",
    category: "Heritage",
    description:
      "A historic fortification that served as the seat of the Peshwas and remains one of Pune's most famous landmarks.",
    bestTime: "October to February",
    entryFee: "₹25",
    timings: "8:00 AM - 6:30 PM",
    location: "Pune, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 82,
    citySlug: "pune",
    name: "Aga Khan Palace",
    slug: "aga-khan-palace",
    category: "Heritage",
    description:
      "A historic palace strongly associated with India's freedom movement and the life of Mahatma Gandhi.",
    bestTime: "October to February",
    entryFee: "₹250",
    timings: "9:00 AM - 5:30 PM",
    location: "Pune, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 83,
    citySlug: "nashik",
    name: "Trimbakeshwar Temple",
    slug: "trimbakeshwar-temple",
    category: "Religious",
    description:
      "A revered Shiva temple and one of the twelve Jyotirlingas, located near the source of the Godavari River.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "5:30 AM - 9:00 PM",
    location: "Nashik, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 84,
    citySlug: "nashik",
    name: "Sula Vineyards",
    slug: "sula-vineyards",
    category: "Nature",
    description:
      "A scenic vineyard destination surrounded by rolling hills and vineyards near Nashik.",
    bestTime: "October to February",
    entryFee: "Varies",
    timings: "11:00 AM - 11:00 PM",
    location: "Nashik, Maharashtra",
    image:
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=800",
  },

  // ============================================================
  // MANIPUR
  // ============================================================

  {
    id: 85,
    citySlug: "imphal",
    name: "Kangla Fort",
    slug: "kangla-fort",
    category: "Heritage",
    description:
      "A historic fortress complex and important symbol of Manipur's ancient political and cultural heritage.",
    bestTime: "October to March",
    entryFee: "₹10",
    timings: "8:00 AM - 5:00 PM",
    location: "Imphal, Manipur",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 86,
    citySlug: "imphal",
    name: "Shree Govindajee Temple",
    slug: "shree-govindajee-temple",
    category: "Religious",
    description:
      "A major Vaishnavite temple in Imphal known for its elegant architecture and spiritual significance.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "5:00 AM - 8:00 PM",
    location: "Imphal, Manipur",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 87,
    citySlug: "churachandpur",
    name: "Khuga Dam",
    slug: "khuga-dam",
    category: "Nature",
    description:
      "A scenic reservoir surrounded by hills and greenery, offering a peaceful destination in southern Manipur.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Churachandpur, Manipur",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },
  {
    id: 88,
    citySlug: "churachandpur",
    name: "Tipaimukh",
    slug: "tipaimukh",
    category: "Nature",
    description:
      "A remote scenic area known for forests, rivers, hills, and the natural beauty of southwestern Manipur.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Daytime recommended",
    location: "Churachandpur, Manipur",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },

  {
    id: 89,
    citySlug: "bishnupur",
    name: "Loktak Lake",
    slug: "loktak-lake",
    category: "Nature",
    description:
      "The largest freshwater lake in northeastern India, famous for floating phumdis and scenic landscapes.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "Open All Day",
    location: "Bishnupur, Manipur",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },
  {
    id: 90,
    citySlug: "bishnupur",
    name: "Keibul Lamjao National Park",
    slug: "keibul-lamjao-national-park",
    category: "Nature",
    description:
      "The world's only floating national park and the natural home of the endangered Sangai deer.",
    bestTime: "November to March",
    entryFee: "Permit Required",
    timings: "Morning - Evening",
    location: "Bishnupur, Manipur",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800",
  },

  // ============================================================
  // MEGHALAYA
  // ============================================================

  {
    id: 91,
    citySlug: "shillong",
    name: "Elephant Falls",
    slug: "elephant-falls",
    category: "Nature",
    description:
      "A beautiful three-tiered waterfall surrounded by lush greenery near Shillong.",
    bestTime: "September to April",
    entryFee: "₹20",
    timings: "8:00 AM - 6:00 PM",
    location: "Shillong, Meghalaya",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800",
  },
  {
    id: 92,
    citySlug: "shillong",
    name: "Shillong Peak",
    slug: "shillong-peak",
    category: "Nature",
    description:
      "The highest point in Shillong offering panoramic views of the city and surrounding Himalayan landscapes.",
    bestTime: "October to April",
    entryFee: "Free",
    timings: "8:00 AM - 4:00 PM",
    location: "Shillong, Meghalaya",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },

  {
    id: 93,
    citySlug: "cherrapunji",
    name: "Nohkalikai Falls",
    slug: "nohkalikai-falls",
    category: "Nature",
    description:
      "One of India's tallest plunge waterfalls, surrounded by dramatic cliffs and lush Meghalaya landscapes.",
    bestTime: "September to April",
    entryFee: "₹20",
    timings: "8:00 AM - 5:00 PM",
    location: "Cherrapunji, Meghalaya",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800",
  },
  {
    id: 94,
    citySlug: "cherrapunji",
    name: "Mawsmai Cave",
    slug: "mawsmai-cave",
    category: "Adventure",
    description:
      "A spectacular limestone cave system featuring natural rock formations and narrow passages.",
    bestTime: "October to April",
    entryFee: "₹30",
    timings: "9:00 AM - 5:00 PM",
    location: "Cherrapunji, Meghalaya",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },

  {
    id: 95,
    citySlug: "mawsynram",
    name: "Mawsynram Waterfalls",
    slug: "mawsynram-waterfalls",
    category: "Nature",
    description:
      "A collection of beautiful waterfalls and streams around one of the world's wettest inhabited regions.",
    bestTime: "September to April",
    entryFee: "Free",
    timings: "Daytime recommended",
    location: "Mawsynram, Meghalaya",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800",
  },
  {
    id: 96,
    citySlug: "mawsynram",
    name: "Mawjymbuin Cave",
    slug: "mawjymbuin-cave",
    category: "Nature",
    description:
      "A fascinating limestone cave known for unique rock formations and a naturally formed Shiva lingam.",
    bestTime: "October to April",
    entryFee: "₹20",
    timings: "8:00 AM - 5:00 PM",
    location: "Mawsynram, Meghalaya",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },

  // ============================================================
  // MIZORAM
  // ============================================================

  {
    id: 97,
    citySlug: "aizawl",
    name: "Durtlang Hills",
    slug: "durtlang-hills",
    category: "Nature",
    description:
      "A scenic hill range offering panoramic views over Aizawl and the surrounding green valleys.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Aizawl, Mizoram",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 98,
    citySlug: "aizawl",
    name: "Mizoram State Museum",
    slug: "mizoram-state-museum",
    category: "Heritage",
    description:
      "A cultural museum showcasing tribal traditions, clothing, artifacts, and the history of Mizoram.",
    bestTime: "October to March",
    entryFee: "₹10",
    timings: "10:00 AM - 4:00 PM",
    location: "Aizawl, Mizoram",
    image:
      "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800",
  },

  {
    id: 99,
    citySlug: "lunglei",
    name: "Lunglei Viewpoint",
    slug: "lunglei-viewpoint",
    category: "Nature",
    description:
      "A scenic viewpoint overlooking the hills and valleys surrounding the peaceful town of Lunglei.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Lunglei, Mizoram",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 100,
    citySlug: "lunglei",
    name: "Thorangtlang Wildlife Sanctuary",
    slug: "thorangtlang-wildlife-sanctuary",
    category: "Nature",
    description:
      "A forested sanctuary known for wildlife, dense vegetation, and peaceful mountain landscapes.",
    bestTime: "October to March",
    entryFee: "Permit Required",
    timings: "Morning - Evening",
    location: "Lunglei, Mizoram",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800",
  },

  {
    id: 101,
    citySlug: "champhai",
    name: "Rih Dil",
    slug: "rih-dil",
    category: "Nature",
    description:
      "A beautiful heart-shaped lake surrounded by hills and cultural significance in the border region.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Daytime recommended",
    location: "Champhai, Mizoram",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },
  {
    id: 102,
    citySlug: "champhai",
    name: "Murlen National Park",
    slug: "murlen-national-park",
    category: "Nature",
    description:
      "A forested protected area known for rich biodiversity, rugged terrain, and scenic mountain landscapes.",
    bestTime: "October to March",
    entryFee: "Permit Required",
    timings: "Morning - Evening",
    location: "Champhai, Mizoram",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800",
  },

  // ============================================================
  // NAGALAND
  // ============================================================

  {
    id: 103,
    citySlug: "kohima",
    name: "Kohima War Cemetery",
    slug: "kohima-war-cemetery",
    category: "Heritage",
    description:
      "A beautifully maintained memorial commemorating soldiers who died during the Battle of Kohima.",
    bestTime: "October to May",
    entryFee: "Free",
    timings: "8:00 AM - 5:00 PM",
    location: "Kohima, Nagaland",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 104,
    citySlug: "kohima",
    name: "Naga Heritage Village",
    slug: "naga-heritage-village",
    category: "Heritage",
    description:
      "A cultural village showcasing the traditions, architecture, crafts, and heritage of Nagaland's tribes.",
    bestTime: "October to May",
    entryFee: "₹20",
    timings: "9:00 AM - 5:00 PM",
    location: "Kohima, Nagaland",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 105,
    citySlug: "dimapur",
    name: "Kachari Ruins",
    slug: "kachari-ruins",
    category: "Heritage",
    description:
      "Mysterious ancient stone structures believed to be associated with the medieval Kachari civilization.",
    bestTime: "October to May",
    entryFee: "Free",
    timings: "8:00 AM - 5:00 PM",
    location: "Dimapur, Nagaland",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 106,
    citySlug: "dimapur",
    name: "Diezephe Village",
    slug: "diezephe-village",
    category: "Heritage",
    description:
      "A traditional village known for Naga handicrafts, weaving, wood carving, and local cultural experiences.",
    bestTime: "October to May",
    entryFee: "Free",
    timings: "Daytime recommended",
    location: "Dimapur, Nagaland",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 107,
    citySlug: "mokokchung",
    name: "Longkhum Village",
    slug: "longkhum-village",
    category: "Nature",
    description:
      "A beautiful hill village offering sweeping views, traditional culture, and peaceful mountain surroundings.",
    bestTime: "October to May",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Mokokchung, Nagaland",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 108,
    citySlug: "mokokchung",
    name: "Ungma Village",
    slug: "ungma-village",
    category: "Heritage",
    description:
      "One of the oldest Ao Naga villages, known for traditional architecture and cultural heritage.",
    bestTime: "October to May",
    entryFee: "Free",
    timings: "Daytime recommended",
    location: "Mokokchung, Nagaland",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  // ============================================================
  // ODISHA
  // ============================================================

  {
    id: 109,
    citySlug: "bhubaneswar",
    name: "Lingaraj Temple",
    slug: "lingaraj-temple",
    category: "Religious",
    description:
      "A magnificent ancient Shiva temple and one of the finest examples of Kalinga architecture.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "5:00 AM - 9:00 PM",
    location: "Bhubaneswar, Odisha",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 110,
    citySlug: "bhubaneswar",
    name: "Udayagiri and Khandagiri Caves",
    slug: "udayagiri-khandagiri-caves",
    category: "Heritage",
    description:
      "Ancient rock-cut caves featuring inscriptions, sculptures, and fascinating evidence of Odisha's early history.",
    bestTime: "October to March",
    entryFee: "₹20",
    timings: "8:00 AM - 5:00 PM",
    location: "Bhubaneswar, Odisha",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 111,
    citySlug: "puri",
    name: "Jagannath Temple",
    slug: "jagannath-temple-puri",
    category: "Religious",
    description:
      "One of India's most revered temples and the spiritual center of the famous Jagannath tradition.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "5:00 AM - 11:00 PM",
    location: "Puri, Odisha",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 112,
    citySlug: "puri",
    name: "Puri Beach",
    slug: "puri-beach",
    category: "Nature",
    description:
      "A popular beach on the Bay of Bengal known for sunrise views, local culture, and annual festivities.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Puri, Odisha",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },

  {
    id: 113,
    citySlug: "konark",
    name: "Konark Sun Temple",
    slug: "konark-sun-temple",
    category: "Heritage",
    description:
      "A UNESCO World Heritage Site designed as a monumental chariot dedicated to the Sun God.",
    bestTime: "October to February",
    entryFee: "₹40",
    timings: "6:00 AM - 8:00 PM",
    location: "Konark, Odisha",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 114,
    citySlug: "konark",
    name: "Chandrabhaga Beach",
    slug: "chandrabhaga-beach",
    category: "Nature",
    description:
      "A serene beach near Konark known for beautiful sunrises, clean sands, and spiritual significance.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Konark, Odisha",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },

  // ============================================================
  // PUNJAB
  // ============================================================

  {
    id: 115,
    citySlug: "amritsar",
    name: "Golden Temple",
    slug: "golden-temple",
    category: "Religious",
    description:
      "The holiest shrine of Sikhism, famous for its golden architecture, sacred pool, and welcoming atmosphere.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open 24 Hours",
    location: "Amritsar, Punjab",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 116,
    citySlug: "amritsar",
    name: "Jallianwala Bagh",
    slug: "jallianwala-bagh",
    category: "Heritage",
    description:
      "A historic memorial commemorating the victims of the tragic 1919 Jallianwala Bagh massacre.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "6:30 AM - 7:30 PM",
    location: "Amritsar, Punjab",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 117,
    citySlug: "ludhiana",
    name: "Punjab Agricultural University Museum",
    slug: "punjab-agricultural-university-museum",
    category: "Heritage",
    description:
      "A museum presenting Punjab's rural life, agricultural traditions, folk culture, and historic artifacts.",
    bestTime: "October to March",
    entryFee: "₹20",
    timings: "10:00 AM - 5:00 PM",
    location: "Ludhiana, Punjab",
    image:
      "https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=800",
  },
  {
    id: 118,
    citySlug: "ludhiana",
    name: "Nehru Rose Garden",
    slug: "nehru-rose-garden",
    category: "Nature",
    description:
      "A large landscaped garden featuring thousands of roses, fountains, and peaceful walking paths.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "6:00 AM - 9:00 PM",
    location: "Ludhiana, Punjab",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
  },

  {
    id: 119,
    citySlug: "jalandhar",
    name: "Devi Talab Mandir",
    slug: "devi-talab-mandir",
    category: "Religious",
    description:
      "A major Hindu temple complex in Jalandhar known for its sacred pond and traditional architecture.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "5:00 AM - 10:00 PM",
    location: "Jalandhar, Punjab",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 120,
    citySlug: "jalandhar",
    name: "Wonderland Theme Park",
    slug: "wonderland-theme-park",
    category: "Adventure",
    description:
      "A family-friendly amusement park featuring rides, water attractions, and entertainment activities.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "10:00 AM - 8:00 PM",
    location: "Jalandhar, Punjab",
    image:
      "https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=800",
  },

  // ============================================================
  // RAJASTHAN
  // ============================================================

  {
    id: 121,
    citySlug: "jaipur",
    name: "Hawa Mahal",
    slug: "hawa-mahal",
    category: "Heritage",
    description:
      "Jaipur's iconic Palace of Winds, famous for its honeycomb facade, intricate windows, and royal history.",
    bestTime: "October to March",
    entryFee: "₹50 (Indian), ₹200 (Foreign)",
    timings: "9:00 AM - 5:00 PM",
    location: "Jaipur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800",
  },
  {
    id: 122,
    citySlug: "jaipur",
    name: "Amber Fort",
    slug: "amber-fort",
    category: "Heritage",
    description:
      "A magnificent hilltop fort known for grand courtyards, artistic architecture, and panoramic views.",
    bestTime: "October to March",
    entryFee: "₹100 (Indian), ₹500 (Foreign)",
    timings: "8:00 AM - 5:30 PM",
    location: "Jaipur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800",
  },

  {
    id: 123,
    citySlug: "udaipur",
    name: "City Palace",
    slug: "city-palace-udaipur",
    category: "Heritage",
    description:
      "A magnificent royal palace complex overlooking Lake Pichola and showcasing centuries of Mewar architecture.",
    bestTime: "September to March",
    entryFee: "₹300",
    timings: "9:30 AM - 5:30 PM",
    location: "Udaipur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800",
  },
  {
    id: 124,
    citySlug: "udaipur",
    name: "Lake Pichola",
    slug: "lake-pichola",
    category: "Nature",
    description:
      "A beautiful artificial lake surrounded by palaces, temples, hills, and historic waterfront views.",
    bestTime: "September to March",
    entryFee: "Varies",
    timings: "8:00 AM - 6:00 PM",
    location: "Udaipur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800",
  },

  {
    id: 125,
    citySlug: "jodhpur",
    name: "Mehrangarh Fort",
    slug: "mehrangarh-fort",
    category: "Heritage",
    description:
      "One of India's grandest forts, rising above Jodhpur with massive walls, palaces, museums, and city views.",
    bestTime: "October to March",
    entryFee: "₹100",
    timings: "9:00 AM - 5:00 PM",
    location: "Jodhpur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 126,
    citySlug: "jodhpur",
    name: "Jaswant Thada",
    slug: "jaswant-thada",
    category: "Heritage",
    description:
      "An elegant white marble memorial built in memory of Maharaja Jaswant Singh II.",
    bestTime: "October to March",
    entryFee: "₹30",
    timings: "9:00 AM - 5:00 PM",
    location: "Jodhpur, Rajasthan",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  // ============================================================
  // SIKKIM
  // ============================================================

  {
    id: 127,
    citySlug: "gangtok",
    name: "Rumtek Monastery",
    slug: "rumtek-monastery",
    category: "Religious",
    description:
      "A beautiful Buddhist monastery surrounded by Himalayan scenery and one of Sikkim's most important monasteries.",
    bestTime: "March to May",
    entryFee: "₹10",
    timings: "9:00 AM - 6:00 PM",
    location: "Gangtok, Sikkim",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 128,
    citySlug: "gangtok",
    name: "Tsomgo Lake",
    slug: "tsomgo-lake",
    category: "Nature",
    description:
      "A spectacular high-altitude glacial lake surrounded by snow-covered Himalayan mountains.",
    bestTime: "March to May",
    entryFee: "Permit Required",
    timings: "Daytime recommended",
    location: "Gangtok, Sikkim",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },

  {
    id: 129,
    citySlug: "pelling",
    name: "Pemayangtse Monastery",
    slug: "pemayangtse-monastery",
    category: "Religious",
    description:
      "One of Sikkim's oldest monasteries, known for its peaceful setting and views of the Himalayan peaks.",
    bestTime: "March to May",
    entryFee: "₹20",
    timings: "9:00 AM - 6:00 PM",
    location: "Pelling, Sikkim",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 130,
    citySlug: "pelling",
    name: "Khecheopalri Lake",
    slug: "khecheopalri-lake",
    category: "Nature",
    description:
      "A sacred lake surrounded by dense forests and mountains, revered by both Buddhists and Hindus.",
    bestTime: "March to May",
    entryFee: "₹20",
    timings: "6:00 AM - 6:00 PM",
    location: "Pelling, Sikkim",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },

  {
    id: 131,
    citySlug: "lachung",
    name: "Yumthang Valley",
    slug: "yumthang-valley",
    category: "Nature",
    description:
      "A stunning Himalayan valley famous for alpine meadows, flowers, rivers, and snow-capped mountains.",
    bestTime: "April to June",
    entryFee: "Permit Required",
    timings: "Daytime recommended",
    location: "Lachung, Sikkim",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 132,
    citySlug: "lachung",
    name: "Zero Point",
    slug: "zero-point-lachung",
    category: "Adventure",
    description:
      "A high-altitude destination near the Tibetan border known for snow-covered landscapes and dramatic mountain scenery.",
    bestTime: "March to June",
    entryFee: "Permit Required",
    timings: "Daytime recommended",
    location: "Lachung, Sikkim",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },

  // ============================================================
  // TAMIL NADU
  // ============================================================

  {
    id: 133,
    citySlug: "chennai",
    name: "Marina Beach",
    slug: "marina-beach",
    category: "Nature",
    description:
      "One of India's longest urban beaches and a major landmark along Chennai's Bay of Bengal coastline.",
    bestTime: "November to February",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Chennai, Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
  {
    id: 134,
    citySlug: "chennai",
    name: "Kapaleeshwarar Temple",
    slug: "kapaleeshwarar-temple",
    category: "Religious",
    description:
      "A famous Dravidian-style temple dedicated to Lord Shiva and one of Chennai's most important cultural landmarks.",
    bestTime: "November to February",
    entryFee: "Free",
    timings: "5:00 AM - 12:00 PM",
    location: "Chennai, Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 135,
    citySlug: "madurai",
    name: "Meenakshi Amman Temple",
    slug: "meenakshi-amman-temple",
    category: "Religious",
    description:
      "A magnificent temple complex famous for its colorful gopurams, sculptures, and rich Tamil heritage.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "5:00 AM - 10:00 PM",
    location: "Madurai, Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 136,
    citySlug: "madurai",
    name: "Thirumalai Nayakkar Palace",
    slug: "thirumalai-nayakkar-palace",
    category: "Heritage",
    description:
      "A grand seventeenth-century palace showcasing impressive arches, courtyards, and Indo-Saracenic influences.",
    bestTime: "October to March",
    entryFee: "₹50",
    timings: "9:00 AM - 5:00 PM",
    location: "Madurai, Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 137,
    citySlug: "ooty",
    name: "Ooty Botanical Gardens",
    slug: "ooty-botanical-gardens",
    category: "Nature",
    description:
      "A beautifully landscaped garden featuring rare plants, flowers, lawns, and scenic Nilgiri mountain views.",
    bestTime: "March to June",
    entryFee: "₹50",
    timings: "7:00 AM - 6:30 PM",
    location: "Ooty, Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
  },
  {
    id: 138,
    citySlug: "ooty",
    name: "Ooty Lake",
    slug: "ooty-lake",
    category: "Nature",
    description:
      "A scenic mountain lake popular for boating and relaxing beside the beautiful Nilgiri hills.",
    bestTime: "March to June",
    entryFee: "Varies",
    timings: "9:00 AM - 6:00 PM",
    location: "Ooty, Tamil Nadu",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },

  // ============================================================
  // TELANGANA
  // ============================================================

  {
    id: 139,
    citySlug: "hyderabad",
    name: "Charminar",
    slug: "charminar",
    category: "Heritage",
    description:
      "Hyderabad's iconic four-minaret monument and one of the city's most recognizable historic landmarks.",
    bestTime: "October to February",
    entryFee: "₹25",
    timings: "9:30 AM - 5:30 PM",
    location: "Hyderabad, Telangana",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 140,
    citySlug: "hyderabad",
    name: "Golconda Fort",
    slug: "golconda-fort",
    category: "Heritage",
    description:
      "A massive historic fort complex known for its architecture, acoustics, royal history, and panoramic city views.",
    bestTime: "October to February",
    entryFee: "₹25",
    timings: "9:00 AM - 5:30 PM",
    location: "Hyderabad, Telangana",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 141,
    citySlug: "warangal",
    name: "Warangal Fort",
    slug: "warangal-fort",
    category: "Heritage",
    description:
      "A historic fort complex showcasing the architectural legacy of the Kakatiya dynasty.",
    bestTime: "October to February",
    entryFee: "₹15",
    timings: "9:00 AM - 5:00 PM",
    location: "Warangal, Telangana",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 142,
    citySlug: "warangal",
    name: "Thousand Pillar Temple",
    slug: "thousand-pillar-temple",
    category: "Religious",
    description:
      "A remarkable Kakatiya-era temple known for intricate carvings, stone architecture, and its distinctive pillars.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "6:00 AM - 8:00 PM",
    location: "Warangal, Telangana",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 143,
    citySlug: "nizamabad",
    name: "Nizamabad Fort",
    slug: "nizamabad-fort",
    category: "Heritage",
    description:
      "A historic fort situated on a hill and associated with the region's medieval and royal history.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "9:00 AM - 5:00 PM",
    location: "Nizamabad, Telangana",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 144,
    citySlug: "nizamabad",
    name: "Ali Sagar Reservoir",
    slug: "ali-sagar-reservoir",
    category: "Nature",
    description:
      "A scenic reservoir surrounded by gardens and greenery, offering a peaceful escape near Nizamabad.",
    bestTime: "October to February",
    entryFee: "Free",
    timings: "8:00 AM - 6:00 PM",
    location: "Nizamabad, Telangana",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },

  // ============================================================
  // TRIPURA
  // ============================================================

  {
    id: 145,
    citySlug: "agartala",
    name: "Ujjayanta Palace",
    slug: "ujjayanta-palace",
    category: "Heritage",
    description:
      "A magnificent royal palace surrounded by gardens and water features, now home to the Tripura State Museum.",
    bestTime: "October to March",
    entryFee: "₹20",
    timings: "10:00 AM - 5:00 PM",
    location: "Agartala, Tripura",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 146,
    citySlug: "agartala",
    name: "Neermahal Palace",
    slug: "neermahal-palace",
    category: "Heritage",
    description:
      "A stunning palace built in the middle of Rudrasagar Lake, blending Mughal and Rajput architectural influences.",
    bestTime: "October to March",
    entryFee: "Varies",
    timings: "9:00 AM - 5:00 PM",
    location: "Agartala, Tripura",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 147,
    citySlug: "udaipur-tripura",
    name: "Tripura Sundari Temple",
    slug: "tripura-sundari-temple",
    category: "Religious",
    description:
      "One of the important Shakti Peethas of India, dedicated to Goddess Tripura Sundari.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "5:00 AM - 9:00 PM",
    location: "Udaipur, Tripura",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 148,
    citySlug: "udaipur-tripura",
    name: "Kalyan Sagar Lake",
    slug: "kalyan-sagar-lake",
    category: "Nature",
    description:
      "A peaceful lake beside the Tripura Sundari Temple, surrounded by greenery and local wildlife.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Udaipur, Tripura",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },

  {
    id: 149,
    citySlug: "dharmanagar",
    name: "Jampui Hills",
    slug: "jampui-hills",
    category: "Nature",
    description:
      "Tripura's highest hill range, known for pleasant weather, orange orchards, and panoramic mountain views.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Dharmanagar, Tripura",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 150,
    citySlug: "dharmanagar",
    name: "Unakoti",
    slug: "unakoti",
    category: "Heritage",
    description:
      "A remarkable archaeological site featuring enormous rock-cut sculptures and carvings dedicated to Hindu deities.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "6:00 AM - 6:00 PM",
    location: "Dharmanagar, Tripura",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  // ============================================================
  // UTTAR PRADESH
  // ============================================================

  {
    id: 151,
    citySlug: "lucknow",
    name: "Bara Imambara",
    slug: "bara-imambara",
    category: "Heritage",
    description:
      "A magnificent eighteenth-century monument famous for its grand halls, architecture, and historic maze.",
    bestTime: "October to March",
    entryFee: "₹50",
    timings: "8:00 AM - 6:00 PM",
    location: "Lucknow, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 152,
    citySlug: "lucknow",
    name: "Rumi Darwaza",
    slug: "rumi-darwaza",
    category: "Heritage",
    description:
      "An impressive eighteenth-century gateway and one of Lucknow's most recognizable architectural landmarks.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Lucknow, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 153,
    citySlug: "agra",
    name: "Taj Mahal",
    slug: "taj-mahal",
    category: "Heritage",
    description:
      "A UNESCO World Heritage Site and iconic marble monument built by Shah Jahan in memory of Mumtaz Mahal.",
    bestTime: "October to March",
    entryFee: "₹50 (Indian), ₹1,100 (Foreign)",
    timings: "Sunrise - Sunset",
    location: "Agra, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800",
  },
  {
    id: 154,
    citySlug: "agra",
    name: "Agra Fort",
    slug: "agra-fort",
    category: "Heritage",
    description:
      "A massive red sandstone fort containing palaces, halls, courtyards, and centuries of Mughal history.",
    bestTime: "October to March",
    entryFee: "₹50",
    timings: "6:00 AM - 6:00 PM",
    location: "Agra, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 155,
    citySlug: "varanasi",
    name: "Dashashwamedh Ghat",
    slug: "dashashwamedh-ghat",
    category: "Religious",
    description:
      "One of Varanasi's most famous riverfront ghats, renowned for its evening Ganga Aarti ceremony.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Varanasi, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 156,
    citySlug: "varanasi",
    name: "Kashi Vishwanath Temple",
    slug: "kashi-vishwanath-temple",
    category: "Religious",
    description:
      "One of the most sacred Shiva temples in India, located in the heart of ancient Varanasi.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "3:00 AM - 11:00 PM",
    location: "Varanasi, Uttar Pradesh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  // ============================================================
  // UTTARAKHAND
  // ============================================================

  {
    id: 157,
    citySlug: "dehradun",
    name: "Robber's Cave",
    slug: "robbers-cave",
    category: "Adventure",
    description:
      "A natural cave formation with a stream flowing through it, offering a unique outdoor experience near Dehradun.",
    bestTime: "March to June",
    entryFee: "₹35",
    timings: "6:00 AM - 5:00 PM",
    location: "Dehradun, Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 158,
    citySlug: "dehradun",
    name: "Sahastradhara",
    slug: "sahastradhara",
    category: "Nature",
    description:
      "A scenic waterfall and natural spring destination surrounded by limestone formations and lush hills.",
    bestTime: "March to June",
    entryFee: "Free",
    timings: "8:00 AM - 7:00 PM",
    location: "Dehradun, Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800",
  },

  {
    id: 159,
    citySlug: "haridwar",
    name: "Har Ki Pauri",
    slug: "har-ki-pauri",
    category: "Religious",
    description:
      "A sacred riverside ghat on the Ganges and one of India's most important pilgrimage landmarks.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Haridwar, Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 160,
    citySlug: "haridwar",
    name: "Mansa Devi Temple",
    slug: "mansa-devi-temple-haridwar",
    category: "Religious",
    description:
      "A hilltop temple dedicated to Goddess Mansa Devi, accessible by a scenic ropeway overlooking Haridwar.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "6:00 AM - 8:00 PM",
    location: "Haridwar, Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  {
    id: 161,
    citySlug: "nainital",
    name: "Naini Lake",
    slug: "naini-lake",
    category: "Nature",
    description:
      "A picturesque mountain lake surrounded by hills and one of Nainital's most popular attractions.",
    bestTime: "March to June",
    entryFee: "Varies",
    timings: "6:00 AM - 6:00 PM",
    location: "Nainital, Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },
  {
    id: 162,
    citySlug: "nainital",
    name: "Naina Devi Temple",
    slug: "naina-devi-temple",
    category: "Religious",
    description:
      "A revered temple dedicated to Goddess Naina Devi situated beside the beautiful Naini Lake.",
    bestTime: "March to June",
    entryFee: "Free",
    timings: "6:00 AM - 10:00 PM",
    location: "Nainital, Uttarakhand",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  // ============================================================
  // WEST BENGAL
  // ============================================================

  {
    id: 163,
    citySlug: "kolkata",
    name: "Victoria Memorial",
    slug: "victoria-memorial",
    category: "Heritage",
    description:
      "A grand marble monument and museum surrounded by gardens, showcasing Kolkata's colonial-era history.",
    bestTime: "October to March",
    entryFee: "₹50",
    timings: "10:00 AM - 5:00 PM",
    location: "Kolkata, West Bengal",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 164,
    citySlug: "kolkata",
    name: "Howrah Bridge",
    slug: "howrah-bridge",
    category: "Heritage",
    description:
      "An iconic cantilever bridge over the Hooghly River and one of Kolkata's most recognizable landmarks.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Kolkata, West Bengal",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 165,
    citySlug: "darjeeling",
    name: "Tiger Hill",
    slug: "tiger-hill-darjeeling",
    category: "Nature",
    description:
      "A famous sunrise viewpoint offering spectacular views of Kanchenjunga and surrounding Himalayan peaks.",
    bestTime: "October to April",
    entryFee: "₹50",
    timings: "Early Morning",
    location: "Darjeeling, West Bengal",
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
  },
  {
    id: 166,
    citySlug: "darjeeling",
    name: "Darjeeling Himalayan Railway",
    slug: "darjeeling-himalayan-railway",
    category: "Heritage",
    description:
      "A UNESCO World Heritage railway famous for its historic toy train journey through the Himalayan hills.",
    bestTime: "October to April",
    entryFee: "Varies",
    timings: "Varies by Train",
    location: "Darjeeling, West Bengal",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  {
    id: 167,
    citySlug: "siliguri",
    name: "Mahananda Wildlife Sanctuary",
    slug: "mahananda-wildlife-sanctuary",
    category: "Nature",
    description:
      "A forest sanctuary near Siliguri known for elephants, birds, deer, and diverse Himalayan foothill ecosystems.",
    bestTime: "October to April",
    entryFee: "Permit Required",
    timings: "Morning - Evening",
    location: "Siliguri, West Bengal",
    image:
      "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800",
  },
  {
    id: 168,
    citySlug: "siliguri",
    name: "Salugara Monastery",
    slug: "salugara-monastery",
    category: "Religious",
    description:
      "A peaceful Buddhist monastery near Siliguri featuring a large stupa and tranquil surroundings.",
    bestTime: "October to April",
    entryFee: "Free",
    timings: "6:00 AM - 6:00 PM",
    location: "Siliguri, West Bengal",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },

  // ============================================================
  // UNION TERRITORIES
  // ============================================================

  // Andaman and Nicobar Islands
  {
    id: 169,
    citySlug: "port-blair",
    name: "Cellular Jail",
    slug: "cellular-jail",
    category: "Heritage",
    description:
      "A historic colonial-era prison and national memorial that played a significant role in India's freedom struggle.",
    bestTime: "November to March",
    entryFee: "₹30",
    timings: "9:00 AM - 5:00 PM",
    location: "Port Blair, Andaman and Nicobar Islands",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 170,
    citySlug: "port-blair",
    name: "Corbyn's Cove Beach",
    slug: "corbyns-cove-beach",
    category: "Nature",
    description:
      "A scenic tropical beach near Port Blair surrounded by palm trees and calm coastal waters.",
    bestTime: "November to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Port Blair, Andaman and Nicobar Islands",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },

  // Chandigarh
  {
    id: 171,
    citySlug: "chandigarh-city",
    name: "Rock Garden",
    slug: "rock-garden-chandigarh",
    category: "Heritage",
    description:
      "A unique open-air art garden created from recycled materials and one of Chandigarh's most famous attractions.",
    bestTime: "October to March",
    entryFee: "₹30",
    timings: "9:00 AM - 6:00 PM",
    location: "Chandigarh",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
  },
  {
    id: 172,
    citySlug: "chandigarh-city",
    name: "Sukhna Lake",
    slug: "sukhna-lake",
    category: "Nature",
    description:
      "A peaceful man-made lake popular for boating, walking, birdwatching, and beautiful sunsets.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "5:00 AM - 9:00 PM",
    location: "Chandigarh",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },

  // Dadra and Nagar Haveli and Daman and Diu
  {
    id: 173,
    citySlug: "daman",
    name: "Daman Fort",
    slug: "daman-fort",
    category: "Heritage",
    description:
      "A historic Portuguese fort overlooking the Arabian Sea and reflecting Daman's colonial past.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "8:00 AM - 6:00 PM",
    location: "Daman, Dadra and Nagar Haveli and Daman and Diu",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 174,
    citySlug: "daman",
    name: "Devka Beach",
    slug: "devka-beach",
    category: "Nature",
    description:
      "A popular seaside destination known for its rocky shoreline, promenade, and relaxed coastal atmosphere.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Daman, Dadra and Nagar Haveli and Daman and Diu",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },

  // Delhi
  {
    id: 175,
    citySlug: "new-delhi",
    name: "India Gate",
    slug: "india-gate",
    category: "Heritage",
    description:
      "A monumental war memorial and one of New Delhi's most recognizable landmarks.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "New Delhi, Delhi",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },
  {
    id: 176,
    citySlug: "new-delhi",
    name: "Red Fort",
    slug: "red-fort-delhi",
    category: "Heritage",
    description:
      "A UNESCO World Heritage Site and magnificent Mughal-era fort complex in the heart of Old Delhi.",
    bestTime: "October to March",
    entryFee: "₹35",
    timings: "9:30 AM - 4:30 PM",
    location: "New Delhi, Delhi",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  // Jammu and Kashmir
  {
    id: 177,
    citySlug: "srinagar",
    name: "Dal Lake",
    slug: "dal-lake",
    category: "Nature",
    description:
      "A spectacular Himalayan lake famous for houseboats, shikaras, floating gardens, and mountain views.",
    bestTime: "April to October",
    entryFee: "Varies",
    timings: "Open All Day",
    location: "Srinagar, Jammu and Kashmir",
    image:
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=800",
  },
  {
    id: 178,
    citySlug: "srinagar",
    name: "Mughal Gardens",
    slug: "mughal-gardens-srinagar",
    category: "Nature",
    description:
      "A collection of beautifully landscaped historic gardens showcasing fountains, terraces, and Himalayan scenery.",
    bestTime: "March to June",
    entryFee: "₹30",
    timings: "9:00 AM - 7:00 PM",
    location: "Srinagar, Jammu and Kashmir",
    image:
      "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=800",
  },

  // Ladakh
  {
    id: 179,
    citySlug: "leh",
    name: "Shanti Stupa",
    slug: "shanti-stupa",
    category: "Religious",
    description:
      "A beautiful white-domed Buddhist stupa offering panoramic views over Leh and the surrounding mountains.",
    bestTime: "May to September",
    entryFee: "Free",
    timings: "5:00 AM - 9:00 PM",
    location: "Leh, Ladakh",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
  {
    id: 180,
    citySlug: "leh",
    name: "Leh Palace",
    slug: "leh-palace",
    category: "Heritage",
    description:
      "A historic royal palace overlooking Leh, known for traditional Tibetan architecture and mountain views.",
    bestTime: "May to September",
    entryFee: "₹25",
    timings: "7:00 AM - 4:00 PM",
    location: "Leh, Ladakh",
    image:
      "https://images.unsplash.com/photo-1532664189809-02133fee698d?w=800",
  },

  // Lakshadweep
  {
    id: 181,
    citySlug: "kavaratti",
    name: "Kavaratti Beach",
    slug: "kavaratti-beach",
    category: "Nature",
    description:
      "A pristine tropical beach surrounded by turquoise lagoons and coral reefs in Lakshadweep.",
    bestTime: "October to March",
    entryFee: "Permit Required",
    timings: "Open All Day",
    location: "Kavaratti, Lakshadweep",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
  {
    id: 182,
    citySlug: "kavaratti",
    name: "Kavaratti Aquarium",
    slug: "kavaratti-aquarium",
    category: "Nature",
    description:
      "An aquarium showcasing marine life and coral ecosystems found around the Lakshadweep islands.",
    bestTime: "October to March",
    entryFee: "₹10",
    timings: "9:00 AM - 5:00 PM",
    location: "Kavaratti, Lakshadweep",
    image:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800",
  },

  // Puducherry
  {
    id: 183,
    citySlug: "puducherry-city",
    name: "Promenade Beach",
    slug: "promenade-beach",
    category: "Nature",
    description:
      "A beautiful waterfront promenade known for seaside walks, colonial surroundings, and peaceful evening views.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "Open All Day",
    location: "Puducherry",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
  },
  {
    id: 184,
    citySlug: "puducherry-city",
    name: "Sri Aurobindo Ashram",
    slug: "sri-aurobindo-ashram",
    category: "Religious",
    description:
      "A renowned spiritual center in Puducherry associated with Sri Aurobindo and the Mother.",
    bestTime: "October to March",
    entryFee: "Free",
    timings: "8:00 AM - 12:00 PM",
    location: "Puducherry",
    image:
      "https://images.unsplash.com/photo-1548013146-72479768bada?w=800",
  },
];

export default places;