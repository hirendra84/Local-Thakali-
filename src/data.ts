import { MenuItem, Review, GalleryItem, WhyChooseUsItem } from "./types";

export const BRAND_NAME = "Local Thakali";
export const BRAND_TAGLINE = "Heritage Cuisine of Thak-Khola";
export const RESTAURANT_COORD = { lat: 27.7174993, lng: 85.3289087 };
export const PHYSICAL_ADDRESS = "Gairidhara Road, Ward No. 2, Kathmandu, Nepal";
export const PHONE_NUMBER = "+977-1-4428900";
export const RESERVATION_EMAIL = "hospitality@localthakali.com";

export const BUSINESS_HOURS = [
  { days: "Sunday - Thursday", hours: "11:00 AM - 10:00 PM" },
  { days: "Friday - Saturday", hours: "11:00 AM - 11:00 PM" },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "mutton-thali",
    name: "Himalayan Mutton Thali Set",
    nativeName: "Lyang Thakali Set",
    description: "Premium hand-beaten kanchako thala featuring local bone-in mutton slow-cooked in a rich gravy of traditional spices. Served with long-grain basmati rice, Jimbu-tempered black lentil broth, fried baby potatoes (aloo tara), seasonal organic mustard greens (saag), fermented gundruk chutney, house radish pickles (mulako achar), kanchako papad, house curd, and dynamic pours of warm, liquid-gold clarified butter (Khaso Ghyu).",
    price: 890,
    category: "thali",
    tags: ["Signature", "Refillable Bhat & Dal", "Pure Ghee"],
    spicyLevel: 2,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600",
    isSignature: true,
    isGlutenFree: false, // rice is gluten free but thali items may have tiny traces
    isVegetarian: false
  },
  {
    id: "chicken-thali",
    name: "Heritage Village Chicken Thali Set",
    nativeName: "Syang Thakali Set",
    description: "Authentic free-range chicken cooked over moderate embers in traditional Thakali spices from the Mustang trade route. Served alongside premium basmati rice, rich Jimbu kaalo daal in brass serveware, crispy potato fries, fresh radish pickle, gundruk chutney, local saag, sweet curd, and endless pours of aromatic cow ghee.",
    price: 750,
    category: "thali",
    tags: ["Refillable Bhat & Dal", "Staff Choice"],
    spicyLevel: 2,
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=600",
    isSignature: false,
    isGlutenFree: false,
    isVegetarian: false
  },
  {
    id: "veg-thali",
    name: "Mustang Organic Vegetarian Thali",
    nativeName: "Traditional Veg Set",
    description: "A gourmet vegetarian feast centered on our artisanal Kaalo Daal, boiled in traditional copper vessels and tempered with Jimbu wild chives. Served in a shiny brass tray with fine grain basmati rice, seasonal vegetable curry (tarkari), spiced radish-sesame pickles, fermented mustard leaf chutney, butter-sautéed local greens, glass of freshly prepared spiced buttermilk (Mahi), and premium cow ghee.",
    price: 580,
    category: "thali",
    tags: ["Vegetarian", "Refillable", "Organic"],
    spicyLevel: 1,
    image: "https://images.unsplash.com/photo-1585938338392-50a59970d2ee?auto=format&fit=crop&q=80&w=600",
    isSignature: false,
    isGlutenFree: false,
    isVegetarian: true
  },
  {
    id: "mutton-dhido",
    name: "Buckwheat Dhido & Mutton Feast",
    nativeName: "Lyang Fapar Ko Dhido Set",
    description: "An authentic, heart-warming high-altitude delicacy. Organic buckwheat and finger millet flour, hand-kneaded dynamically in boiling water to create a steaming, velvety Dhido mold. Served with a golden pool of warm cow ghee centered in the dhido, slow-simmered bone-in mutton curry, Jimbu-spiced black lentils, traditional local pickles, and roasted green chili dip.",
    price: 950,
    category: "dhido",
    tags: ["Signature", "Gluten-Free Flour", "Traditional Floor Seating Favorite"],
    spicyLevel: 3,
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600",
    isSignature: true,
    isGlutenFree: true,
    isVegetarian: false
  },
  {
    id: "veg-dhido",
    name: "Highland Organic Millet Dhido Set",
    nativeName: "Kodo Ko Dhido Veg Set",
    description: "Rich and mineral-dense organic finger millet Dhido set, steamed to perfection. Served on a brass tray with handcrafted cold-churned cow ghee, Jimbu-aromatized kaalo daal cooked in heavy flat-bottom vessels, seasonal mountain potato curry, local greens, fermented radish pickle, and fresh roasted hempseed chutney.",
    price: 650,
    category: "dhido",
    tags: ["Vegetarian", "Gluten-Free Flour", "High Fiber"],
    spicyLevel: 1,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600",
    isSignature: false,
    isGlutenFree: true,
    isVegetarian: true
  },
  {
    id: "kanchhyem",
    name: "Crispy Buckwheat Fritters",
    nativeName: "Kanchhyem Buckwheat Bites",
    description: "A rare and traditional Thakali snack made of organic local bitter buckwheat. Shredded and pan-fried to form premium golden crusted patties that are delightfully crispy on the outside, soft and savory on the inside. Served with a spicy Sichuan pepper (timur) tomoto-garlic chutney.",
    price: 320,
    category: "appetizers",
    tags: ["Rare Tradition", "Vegetarian", "Gluten-Free"],
    spicyLevel: 1,
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600",
    isSignature: true,
    isGlutenFree: true,
    isVegetarian: true
  },
  {
    id: "sukuti-sadheko",
    name: "Charcoal-Grilled Mutton Sukuti Sadheko",
    nativeName: "Mutton Sukuti Sadheko",
    description: "Aromatic dried lean mutton strips smoke-cured over copper braziers, shredded and vigorously hand-carved with red hot green chilies, wild scallions, crushed garlic cloves, Mustang timur (Sichuan pepper), ginger juliennes, and a drizzle of unrefined pure mustard oil.",
    price: 490,
    category: "appetizers",
    tags: ["Spicy Accent", "Must-Try Snacking"],
    spicyLevel: 3,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600",
    isSignature: false,
    isGlutenFree: true,
    isVegetarian: false
  },
  {
    id: "alu-tarare",
    name: "Spiced Mountain Aloo Fry",
    nativeName: "Mustang Alu Tara",
    description: "Crispy boiled baby potatoes sourced directly from Mustang, slightly smashed and shallow-fried in pure mustard oil with mountain cumin seeds, turmeric, and local dry mountain chili. A staple of Himalayan snacking.",
    price: 280,
    category: "appetizers",
    tags: ["Vegetarian", "Crowd Favorite"],
    spicyLevel: 1,
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&q=80&w=600",
    isSignature: false,
    isGlutenFree: true,
    isVegetarian: true
  },
  {
    id: "jhol-momo",
    name: "Traditional Jhol Momo (Chicken)",
    nativeName: "Jhol Syang Momo",
    description: "Hand-folded dumplings packed with minced lean chicken and local mountain onions, served resting in a deep, cold sesame-peanut and roasted tomato infusion soup that is balanced with tangy lemon and spicy wild herbs.",
    price: 360,
    category: "appetizers",
    tags: ["Local Sensation"],
    spicyLevel: 2,
    image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=600",
    isSignature: false,
    isGlutenFree: false,
    isVegetarian: false
  },
  {
    id: "butter-tea",
    name: "Salted Yak Butter Tea",
    nativeName: "Bhote Chiyha",
    description: "Authentic Tibetan-style salty tea prepared by churning brick tea leaves, fresh whole milk, high-altitude salt, and golden home-made yak butter in traditional long wooden cylinders (Dongmo). Highly comforting and warm.",
    price: 180,
    category: "himalayan-elixirs",
    tags: ["Traditional Drink", "Warm Hearth"],
    spicyLevel: 0,
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600",
    isSignature: true,
    isGlutenFree: true,
    isVegetarian: true
  },
  {
    id: "mahi",
    name: "Mustang Spiced Buttermilk",
    nativeName: "Local Mahi",
    description: "Freshly churned whole-milk buttermilk served cold, subtly sweetened and accented with crushed roasted cumin seeds, crushed dry ginger, and dynamic Himalayan black salt. Highly refreshing digestif.",
    price: 140,
    category: "himalayan-elixirs",
    tags: ["Probiotic", "Digestive Helper", "Cooling"],
    spicyLevel: 0,
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=600",
    isSignature: false,
    isGlutenFree: true,
    isVegetarian: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: "review-1",
    author: "Prabin Shrestha",
    rating: 5,
    text: "Unequivocally the most authentic Thakali dining experience in Gairidhara! The mutton thali was spectacular – the mutton gravy is cooked to absolute perfection, rich and flavorfully thickened with local spices. What blows me away is the hospitality. Waiters walk around and refill your rice, soup, black dal, and even offer extra mutton gravy without you even asking. It feels like eating at a family hearth. The outdoor garden is wonderful for a relaxed evening.",
    date: "2 weeks ago",
    sentiment: "authentic",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    highlights: ["Mutton Thali", "Refill Generosity", "Beautiful Garden"]
  },
  {
    id: "review-2",
    author: "Sita Gurung",
    rating: 5,
    text: "Having grown up in the Thak Khola Mustang region, my standards for Dhido and Jimbu Dal are ridiculously high. Local Thakali is the only spot in Kathmandu that gets the Dhido texture spot on! It's delightfully sticky, smooth, cooked thoroughly, and served with true clarified Ghyu (butter). The Kakra ko Achar was spectacular, and the server was so respectful, dressed in traditional attire. Highly recommend the garden terrace seats at lunch.",
    date: "1 month ago",
    sentiment: "excellent",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    highlights: ["Millet Dhido", "Mustang Jimbu Dal", "Serene Garden"]
  },
  {
    id: "review-3",
    author: "Elena Petrova",
    rating: 5,
    text: "An absolute gem in Gairidhara. The layout is beautiful, blending warm rustic wood benches with a green open-air garden courtyard. Our waiter explained the proper way to eat Thakali thali with our hands — mixing the black lentils, the ghee, and the mutton gravy with rice. The sensory combination of flavors (gundruk chutney, Sichuan Timur, and fresh river-cooked spices) is unparalleled. A memorable high-density cultural experience!",
    date: "3 days ago",
    sentiment: "cozy",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    highlights: ["Hospitality", "Wood Interiors", "Gundruk Chutney"]
  },
  {
    id: "review-4",
    author: "Rohan Adhikari",
    rating: 4,
    text: "We had our family gathering of 15 members here and opted for the Traditional Floor Seating on comfortable woven carpets. The service was flawless. The pure Ghee poured right in front of us raised the whole meal to another level. The chicken thali was delicious and so was the Bhote Chiyha (Butter Tea). Extremely hygienic, beautiful brassware cutlery, and a very premium, cozy atmosphere. Easily 5 stars for value!",
    date: "3 weeks ago",
    sentiment: "hospitable",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    highlights: ["Floor Seating", "Traditional Ghee Pours", "Family Gathering"]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=800",
    caption: "The signature Lyang Thakali Mutton Set served in authentic hand-made brass cutlery.",
    category: "food"
  },
  {
    id: "gal-2",
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800",
    caption: "Our main wooden dining hall at Gairidhara featuring warm, earthy minimalism and ambient hanging lights.",
    category: "ambiance"
  },
  {
    id: "gal-3",
    url: "https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?auto=format&fit=crop&q=80&w=800",
    caption: "The snow-covered peaks of Mustang, Thakkhola - the geographical root of our culinary heritage.",
    category: "heritage"
  },
  {
    id: "gal-4",
    url: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&q=80&w=800",
    caption: "Our serene open-air garden courtyard, perfect for relaxed evening dining with friends and family.",
    category: "ambiance"
  },
  {
    id: "gal-5",
    url: "https://images.unsplash.com/photo-1596790011462-b36011181f1d?auto=format&fit=crop&q=80&w=800",
    caption: "Artisanal dry ingredients, kaalo daal grains, and organic local mustard greens sourced directly from mountain farms.",
    category: "heritage"
  },
  {
    id: "gal-6",
    url: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=800",
    caption: "Authentic, slow-simmered village chicken curry with hand-ground Himalayan herbs.",
    category: "food"
  }
];

export const WHY_CHOOSE_US_ITEMS: WhyChooseUsItem[] = [
  {
    id: "why-1",
    title: "Endless Refills (Bhat & Dal)",
    description: "In line with traditional hospitality, we offer continuous, warm refills of the central basmati rice, copper-boiled Jimbu kaalo daal soup, spiced vegetable curries, and rich gravies. No guest leaves hungry.",
    iconName: "FlameKindling", // Will match with Lucide Icons
    stat: "Unbounded Refills"
  },
  {
    id: "why-2",
    title: "Hand-Beaten Brass Cutlery",
    description: "Every single dish is served in authentic, heavy Kanchako plates, bowls, and spoons hand-crafted by master brass metal-smiths of Nepal, conserving temperature and infusing age-old copper-zinc dining minerals.",
    iconName: "Sparkles",
    stat: "100% Brass-ware"
  },
  {
    id: "why-3",
    title: "Highland Terroir Sourcing",
    description: "Our wild Jimbu chives, Timur berries, finger millet (Kodo), and bitter buckwheat (Fapar) are sourced directly from our cooperative farms in Mustang and Thak Khola, ensuring pure mountain flavors free from fertilizers.",
    iconName: "Mountain",
    stat: "Mustang Cooperatives"
  },
  {
    id: "why-4",
    title: "Pure 'Khaso' Curd & Ghee",
    description: "Our clarified butter (Ghyu) is hand-churned in traditional wooden cylinders and poured in liquid gold streams right over your warm rice. Paired with sweet, dense local curd as a refreshing final touch.",
    iconName: "Droplet",
    stat: "Artisanal Ghee"
  }
];
