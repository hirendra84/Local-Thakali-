export interface MenuItem {
  id: string;
  name: string;
  nativeName?: string; // e.g. "Syang", "Lyang"
  description: string;
  price: number; // in NPR
  category: "thali" | "dhido" | "appetizers" | "himalayan-elixirs" | "all";
  tags: string[]; // e.g. ["Signature", "Veg", "Extra ghee available", "Spicy"]
  spicyLevel: 0 | 1 | 2 | 3;
  image: string;
  isSignature: boolean;
  isGlutenFree: boolean;
  isVegetarian: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number; // e.g. 5
  text: string;
  date: string;
  sentiment: "excellent" | "authentic" | "cozy" | "hospitable";
  avatar: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  category: "food" | "ambiance" | "heritage";
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  stat?: string;
}

export interface Reservation {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  diningStyle: "floor" | "bench";
  notes?: string;
}
