import {
  FaLandmark,
  FaLeaf,
  FaPlaceOfWorship,
  FaMountain,
} from "react-icons/fa";

const categories = [
  {
    id: 1,
    name: "Heritage",
    icon: FaLandmark,
    description: "Explore forts, palaces, monuments, and UNESCO heritage sites.",
  },
  {
    id: 2,
    name: "Nature",
    icon: FaLeaf,
    description: "Discover forests, waterfalls, lakes, and breathtaking landscapes.",
  },
  {
    id: 3,
    name: "Religious",
    icon: FaPlaceOfWorship,
    description: "Visit famous temples, mosques, churches, and spiritual destinations.",
  },
  {
    id: 4,
    name: "Adventure",
    icon: FaMountain,
    description: "Experience trekking, rafting, camping, and mountain adventures.",
  },
];

export default categories;