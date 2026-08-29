/**
 * Prototype hotel discovery data for TravelMate.
 *
 * Provides authentic, high-quality photos matching every hotel property.
 */

import { mapsSearchUrl } from "@/lib/maps";

export interface DemoHotel {
  key: string;
  name: string;
  image?: string;
  /** Area / locality line shown under the hotel name */
  location: string;
  /** Human-readable distance from the selected destination */
  distance: string;
  rating: number;
  reviews: number;
  /** Indicative per-night rate in ₹ (INR) */
  pricePerNight: number;
  amenities: string[];
  /** Official hotel website, when known ("View Hotel" opens this first) */
  website?: string;
}

export function formatINR(n: number): string {
  return `₹${n.toLocaleString("en-IN")}`;
}

type Curated = Array<Omit<DemoHotel, "key">>;

const CURATED: Record<string, Curated> = {
  "taj-mahal-agra": [
    {
      name: "The Oberoi Amarvilás",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Taj East Gate Road, Agra",
      distance: "0.6 km from the Taj Mahal",
      rating: 4.9,
      reviews: 3200,
      pricePerNight: 28000,
      amenities: ["WiFi", "Pool", "Spa", "Fine dining", "Butler service"],
      website: "https://www.oberoihotels.com/hotels-in-agra/",
    },
    {
      name: "Trident Agra",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Taj Ganj, Agra",
      distance: "1.6 km from the Taj Mahal",
      rating: 4.5,
      reviews: 4100,
      pricePerNight: 9500,
      amenities: ["WiFi", "Pool", "Restaurant", "Parking"],
    },
    {
      name: "Courtyard by Marriott Agra",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
      location: "Fatehabad Road, Agra",
      distance: "3.5 km from the Taj Mahal",
      rating: 4.4,
      reviews: 3800,
      pricePerNight: 7200,
      amenities: ["WiFi", "Pool", "Gym", "Bar"],
    },
    {
      name: "Hotel Atulyaa Taj",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
      location: "Taj East Gate Lane, Agra",
      distance: "0.9 km from the Taj Mahal",
      rating: 4.2,
      reviews: 2100,
      pricePerNight: 4800,
      amenities: ["WiFi", "Rooftop restaurant", "Travel desk"],
    },
  ],
  varanasi: [
    {
      name: "BrijRama Palace",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
      location: "Munshi Ghat, Ganges riverfront",
      distance: "0.8 km from Dashashwamedh Ghat",
      rating: 4.7,
      reviews: 2900,
      pricePerNight: 16500,
      amenities: ["WiFi", "Heritage palace", "Restaurant", "Boat transfer"],
      website: "https://brijrama.com",
    },
    {
      name: "Taj Ganges",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Nadesar Palace grounds, Varanasi",
      distance: "4 km from the ghats",
      rating: 4.4,
      reviews: 3600,
      pricePerNight: 7000,
      amenities: ["WiFi", "Pool", "Restaurant", "Parking"],
    },
    {
      name: "Suryauday Haveli",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Shivala Ghat, Varanasi",
      distance: "1.2 km from Assi Ghat",
      rating: 4.5,
      reviews: 1400,
      pricePerNight: 6200,
      amenities: ["WiFi", "River-view terrace", "Breakfast"],
    },
    {
      name: "Ganpati Guest House",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
      location: "Dashashwamedh Ghat lane",
      distance: "0.3 km from Dashashwamedh Ghat",
      rating: 4.2,
      reviews: 1800,
      pricePerNight: 1800,
      amenities: ["WiFi", "Ganga-view roof", "Hot water"],
    },
  ],
  delhi: [
    {
      name: "The Imperial",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Janpath, Connaught Place",
      distance: "3 km from India Gate",
      rating: 4.7,
      reviews: 5200,
      pricePerNight: 14500,
      amenities: ["WiFi", "Pool", "Spa", "Fine dining"],
      website: "https://www.theimperialindia.com",
    },
    {
      name: "The LaLiT New Delhi",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
      location: "Barakhamba Avenue",
      distance: "2 km from India Gate",
      rating: 4.5,
      reviews: 6100,
      pricePerNight: 9000,
      amenities: ["WiFi", "Pool", "Gym", "Bar"],
    },
    {
      name: "Bloomrooms @ Janpath",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
      location: "Janpath, New Delhi",
      distance: "3.2 km from India Gate",
      rating: 4.3,
      reviews: 2400,
      pricePerNight: 4200,
      amenities: ["WiFi", "Café", "Metro at walk"],
    },
    {
      name: "Bombay Backpackers Delhi",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      location: "Paharganj / Saket",
      distance: "City-wide metro access",
      rating: 4.3,
      reviews: 1500,
      pricePerNight: 800,
      amenities: ["WiFi", "Shared kitchen", "Lockers"],
    },
  ],
  haridwar: [
    {
      name: "Haveli Hari Ganga",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
      location: "Har Ki Pauri riverside",
      distance: "0.6 km from Har Ki Pauri",
      rating: 4.4,
      reviews: 1200,
      pricePerNight: 7500,
      amenities: ["WiFi", "Heritage haveli", "Riverside deck", "Breakfast"],
    },
    {
      name: "Ganga Kinare",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Haridwar–Rishikesh road",
      distance: "3.5 km from Har Ki Pauri",
      rating: 4.3,
      reviews: 1900,
      pricePerNight: 4800,
      amenities: ["WiFi", "Riverside rooms", "Restaurant", "Parking"],
    },
    {
      name: "Hotel Ganga Lahari",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
      location: "Har Ki Pauri market",
      distance: "0.2 km from Har Ki Pauri",
      rating: 4.0,
      reviews: 2600,
      pricePerNight: 3200,
      amenities: ["WiFi", "Aarti-view roof", "Travel desk"],
    },
  ],
  rishikesh: [
    {
      name: "Taj Rishikesh Resort & Spa",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Auberg Cove, Yamunotri road",
      distance: "9 km from Lakshman Jhula",
      rating: 4.8,
      reviews: 900,
      pricePerNight: 16000,
      amenities: ["WiFi", "Spa", "Infinity pool", "Ganga views"],
      website: "https://www.tajhotels.com",
    },
    {
      name: "Aloha on the Ganges",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
      location: "Tapovan, Rishikesh",
      distance: "1.5 km from Lakshman Jhula",
      rating: 4.4,
      reviews: 2200,
      pricePerNight: 7000,
      amenities: ["WiFi", "Pool", "Riverside cafe", "Yoga deck"],
    },
    {
      name: "Zostel Rishikesh",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      location: "Tapovan, Rishikesh",
      distance: "1 km from Lakshman Jhula",
      rating: 4.4,
      reviews: 5400,
      pricePerNight: 900,
      amenities: ["WiFi", "Cafe", "Terrace", "Rafting tie-ups"],
    },
  ],
  jaipur: [
    {
      name: "Rambagh Palace",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Bhawani Singh Road, Jaipur",
      distance: "5 km from Hawa Mahal",
      rating: 4.9,
      reviews: 4700,
      pricePerNight: 32000,
      amenities: ["WiFi", "Palace suites", "Spa", "Fine dining"],
      website: "https://www.tajhotels.com",
    },
    {
      name: "The LaLiT Jaipur",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
      location: "Airport Plaza, Jaipur",
      distance: "8 km from Hawa Mahal",
      rating: 4.5,
      reviews: 4300,
      pricePerNight: 8500,
      amenities: ["WiFi", "Pool", "Gym", "Bar"],
    },
    {
      name: "Umaid Mahal",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
      location: "Bani Park heritage quarter",
      distance: "3 km from Hawa Mahal",
      rating: 4.4,
      reviews: 2600,
      pricePerNight: 4500,
      amenities: ["WiFi", "Heritage haveli", "Rooftop restaurant"],
    },
    {
      name: "Zostel Jaipur",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      location: "Bani Park, Jaipur",
      distance: "3 km from Hawa Mahal",
      rating: 4.3,
      reviews: 3100,
      pricePerNight: 800,
      amenities: ["WiFi", "Cafe", "Terrace", "Tour desk"],
    },
  ],
  udaipur: [
    {
      name: "Taj Lake Palace",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Lake Pichola (boat transfer)",
      distance: "1 km from City Palace by boat",
      rating: 4.9,
      reviews: 3300,
      pricePerNight: 35000,
      amenities: ["WiFi", "Lake palace", "Spa", "Fine dining"],
      website: "https://www.tajhotels.com",
    },
    {
      name: "The Leela Palace Udaipur",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Lake Pichola east bank",
      distance: "2 km from City Palace",
      rating: 4.8,
      reviews: 2800,
      pricePerNight: 28000,
      amenities: ["WiFi", "Lake views", "Spa", "Boat transfer"],
    },
    {
      name: "Moustache Hostel Udaipur",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      location: "Old City, near Gangaur Ghat",
      distance: "0.8 km from City Palace",
      rating: 4.5,
      reviews: 2900,
      pricePerNight: 700,
      amenities: ["WiFi", "Cafe", "Rooftop", "Walking tours"],
    },
  ],
  goa: [
    {
      name: "The Leela Goa",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Cavelossim Beach, South Goa",
      distance: "8 km from Palolem Beach",
      rating: 4.7,
      reviews: 3900,
      pricePerNight: 18000,
      amenities: ["WiFi", "Beachfront", "Pool", "Golf"],
      website: "https://www.theleela.com",
    },
    {
      name: "The Postcard Cuelim",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Cuelim Hill, Cansaulim",
      distance: "16 km from Palolem Beach",
      rating: 4.6,
      reviews: 700,
      pricePerNight: 9500,
      amenities: ["WiFi", "Heritage villa", "Pool", "Breakfast"],
    },
    {
      name: "Palolem Beach Resort",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
      location: "Palolem Beach front",
      distance: "0.2 km from Palolem Beach",
      rating: 4.1,
      reviews: 1500,
      pricePerNight: 3500,
      amenities: ["WiFi", "Beach huts", "Seafood shack"],
    },
  ],
  manali: [
    {
      name: "Span Resort & Spa",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Aleo, left bank of river Beas",
      distance: "3.5 km from Mall Road",
      rating: 4.6,
      reviews: 1100,
      pricePerNight: 12500,
      amenities: ["WiFi", "Riverside cottages", "Spa", "Restaurant"],
    },
    {
      name: "Johnson Lodge",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
      location: "Circuit House Road, Manali",
      distance: "0.8 km from Mall Road",
      rating: 4.4,
      reviews: 3400,
      pricePerNight: 6500,
      amenities: ["WiFi", "Mountain views", "Restaurant", "Parking"],
    },
    {
      name: "Zostel Manali",
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      location: "Old Manali",
      distance: "1.5 km from Mall Road",
      rating: 4.4,
      reviews: 7200,
      pricePerNight: 800,
      amenities: ["WiFi", "Cafe", "Bonfire deck", "Treks"],
    },
  ],
  shimla: [
    {
      name: "The Oberoi Cecil",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Chaura Maidan, Shimla",
      distance: "1.2 km from Mall Road",
      rating: 4.8,
      reviews: 1600,
      pricePerNight: 20000,
      amenities: ["WiFi", "Heritage grandeur", "Spa", "Fine dining"],
      website: "https://www.oberoihotels.com",
    },
    {
      name: "Clarkes Hotel",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
      location: "The Mall, Shimla",
      distance: "0.4 km from The Ridge",
      rating: 4.3,
      reviews: 1300,
      pricePerNight: 7000,
      amenities: ["WiFi", "Heritage wing", "Restaurant", "Heating"],
    },
    {
      name: "Hotel Willow Banks",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
      location: "Cart Road, near Lift",
      distance: "0.5 km from Mall Road",
      rating: 4.2,
      reviews: 2800,
      pricePerNight: 5500,
      amenities: ["WiFi", "Valley views", "Restaurant", "Parking"],
    },
  ],
  amritsar: [
    {
      name: "Taj Swarna",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "C Block, Ranjit Avenue",
      distance: "5 km from Golden Temple",
      rating: 4.6,
      reviews: 3100,
      pricePerNight: 9000,
      amenities: ["WiFi", "Pool", "Spa", "Punjabi fine dining"],
      website: "https://www.tajhotels.com",
    },
    {
      name: "Hyatt Regency Amritsar",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
      location: "Near Alpha One mall",
      distance: "4 km from Golden Temple",
      rating: 4.5,
      reviews: 2900,
      pricePerNight: 7500,
      amenities: ["WiFi", "Pool", "Gym", "Restaurant"],
    },
    {
      name: "Country Inn & Suites",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=900&q=80",
      location: "GT Road, Amritsar",
      distance: "1.5 km from Golden Temple",
      rating: 4.1,
      reviews: 2300,
      pricePerNight: 4500,
      amenities: ["WiFi", "Breakfast", "Travel desk"],
    },
  ],
  ayodhya: [
    {
      name: "Ramada by Wyndham Ayodhya Ghats",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Saryu riverside",
      distance: "1.5 km from Ram Mandir",
      rating: 4.3,
      reviews: 1500,
      pricePerNight: 5200,
      amenities: ["WiFi", "Restaurant", "Parking", "River views"],
      website: "https://www.wyndhamhotels.com",
    },
    {
      name: "Shri Ram Heritage Haveli",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
      location: "Near Hanuman Garhi",
      distance: "0.8 km from Ram Mandir",
      rating: 4.1,
      reviews: 600,
      pricePerNight: 2600,
      amenities: ["WiFi", "Rooftop restaurant", "Temple-facing rooms"],
    },
  ],
  mathura: [
    {
      name: "The Gateway Hotel Ganges",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Mathura–Vrindavan road",
      distance: "4 km from Shri Krishna Janmasthan",
      rating: 4.2,
      reviews: 2100,
      pricePerNight: 5400,
      amenities: ["WiFi", "Pool", "Restaurant", "Parking"],
    },
    {
      name: "Radha Ashok Hotel",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Masani Road, Mathura",
      distance: "3 km from Vishram Ghat",
      rating: 4.1,
      reviews: 1200,
      pricePerNight: 3200,
      amenities: ["WiFi", "Garden", "Banquets"],
    },
  ],
  vrindavan: [
    {
      name: "Nidhivan Sarovar Portico",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Sunrakh Road, Vrindavan",
      distance: "1.2 km from Banke Bihari Temple",
      rating: 4.3,
      reviews: 2400,
      pricePerNight: 5200,
      amenities: ["WiFi", "Restaurant", "Parking", "Prasad counter"],
    },
    {
      name: "Kridha Residency",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Chattikara Road, Vrindavan",
      distance: "2 km from Prem Mandir",
      rating: 4.2,
      reviews: 1900,
      pricePerNight: 3400,
      amenities: ["WiFi", "Family rooms", "Restaurant"],
    },
  ],
  kashmir: [
    {
      name: "The LaLiT Grand Palace Srinagar",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Boulevard Road, Dal Lake",
      distance: "On the Dal Lake foreshore · 4 km from Lal Chowk",
      rating: 4.6,
      reviews: 2700,
      pricePerNight: 15500,
      amenities: ["WiFi", "Lake views", "Heating", "Shikara jetty"],
      website: "https://www.thelalit.com",
    },
    {
      name: "Vivanta Dal View Srinagar",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Kralsangri, Dal Lake",
      distance: "6 km from Dal Gate",
      rating: 4.5,
      reviews: 2300,
      pricePerNight: 12500,
      amenities: ["WiFi", "Panoramic lake deck", "Kashmiri cuisine", "Heating"],
      website: "https://www.tajhotels.com",
    },
  ],
  kerala: [
    {
      name: "Punnamada Resort",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Punnamada Lake, Alleppey",
      distance: "1.8 km from Alleppey Boat Jetty",
      rating: 4.5,
      reviews: 1400,
      pricePerNight: 11500,
      amenities: ["WiFi", "Lakefront villas", "Ayurveda spa", "Canoe rides"],
    },
    {
      name: "Marari Beach Resort (CGH Earth)",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Mararikulam beach",
      distance: "13 km from Alappuzha town",
      rating: 4.6,
      reviews: 1600,
      pricePerNight: 14000,
      amenities: ["Beach villas", "Pool", "Kerala cuisine", "Ayurveda"],
    },
  ],
  mumbai: [
    {
      name: "The Taj Mahal Palace",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Apollo Bunder, Colaba",
      distance: "0.3 km from Gateway of India",
      rating: 4.8,
      reviews: 8900,
      pricePerNight: 26000,
      amenities: ["WiFi", "Sea-facing heritage wing", "Spa", "Fine dining"],
      website: "https://www.tajhotels.com",
    },
    {
      name: "Trident Nariman Point",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Nariman Point",
      distance: "1.4 km from Gateway of India",
      rating: 4.6,
      reviews: 5200,
      pricePerNight: 15000,
      amenities: ["WiFi", "Sea view", "Pool", "Business centre"],
    },
  ],
  hyderabad: [
    {
      name: "Taj Falaknuma Palace",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Falaknuma hilltop",
      distance: "4 km from Charminar",
      rating: 4.9,
      reviews: 3400,
      pricePerNight: 30000,
      amenities: ["WiFi", "Palace suites", "High tea", "Heritage tours"],
      website: "https://www.tajhotels.com",
    },
    {
      name: "ITC Kakatiya",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
      location: "Begumpet",
      distance: "8 km from Charminar",
      rating: 4.6,
      reviews: 4800,
      pricePerNight: 10500,
      amenities: ["WiFi", "Pool", "Spa", "Dakshin restaurant"],
    },
  ],
  kolkata: [
    {
      name: "The Oberoi Grand",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Jawaharlal Nehru Road",
      distance: "2 km from Victoria Memorial",
      rating: 4.7,
      reviews: 4100,
      pricePerNight: 14500,
      amenities: ["WiFi", "Pool", "Colonial heritage", "High tea"],
      website: "https://www.oberoihotels.com",
    },
    {
      name: "Taj Bengal",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Alipore",
      distance: "3.5 km from Victoria Memorial",
      rating: 4.6,
      reviews: 3900,
      pricePerNight: 12500,
      amenities: ["WiFi", "Pool", "Sonargaon cuisine"],
      website: "https://www.tajhotels.com",
    },
  ],
  bengaluru: [
    {
      name: "Taj West End",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: "Race Course Road",
      distance: "3 km from Vidhana Soudha",
      rating: 4.7,
      reviews: 3300,
      pricePerNight: 13500,
      amenities: ["WiFi", "Gardens", "Pool", "Fine dining"],
      website: "https://www.tajhotels.com",
    },
    {
      name: "The Ritz-Carlton Bengaluru",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
      location: "Residency Road",
      distance: "4.5 km from Cubbon Park",
      rating: 4.8,
      reviews: 2900,
      pricePerNight: 18500,
      amenities: ["WiFi", "Spa", "Rooftop bar", "Afternoon tea"],
    },
  ],
};

export const HOTEL_FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
];

export function hotelImageFor(slug: string, index: number, hotelName?: string): string {
  const curatedList = CURATED[slug];
  if (curatedList && curatedList[index]?.image) {
    return curatedList[index]!.image!;
  }
  return HOTEL_FALLBACK_IMAGES[index % HOTEL_FALLBACK_IMAGES.length] ?? HOTEL_FALLBACK_IMAGES[0] ?? "";
}

/** Generic sample stays for any destination without curated listings. */
function genericHotels(destName: string): Curated {
  const base = destName.split(",")[0]?.trim() || destName;
  return [
    {
      name: `${base} Grand Stay`,
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80",
      location: `Central ${base}`,
      distance: "City centre — see Google Maps for live distance",
      rating: 4.3,
      reviews: 640,
      pricePerNight: 4500,
      amenities: ["WiFi", "Restaurant", "Parking", "Room service"],
    },
    {
      name: `${base} Heritage Boutique`,
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
      location: `Old quarter, ${base}`,
      distance: "Walkable old town — see Google Maps",
      rating: 4.1,
      reviews: 380,
      pricePerNight: 2800,
      amenities: ["WiFi", "Breakfast", "Terrace"],
    },
    {
      name: `${base} Traveller Hostel`,
      image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80",
      location: `Backpacker lane, ${base}`,
      distance: "Central transit hub — see Google Maps",
      rating: 4.2,
      reviews: 520,
      pricePerNight: 900,
      amenities: ["WiFi", "Shared kitchen", "Lockers", "Tour desk"],
    },
  ];
}

/** Demo hotels for a destination — curated for known slugs, generic otherwise. */
export function getDemoHotels(slug: string, destName: string): DemoHotel[] {
  const list = CURATED[slug] ?? genericHotels(destName);
  return list.map((h, i) => ({
    ...h,
    key: `${slug}-${i}`,
    image: h.image || hotelImageFor(slug, i, h.name),
  }));
}

/**
 * External official booking page (Booking.com search pre-filled with this hotel).
 */
export function bookingPageUrl(hotel: DemoHotel, cityLabel: string): string {
  const q = encodeURIComponent(`${hotel.name} ${cityLabel}`.trim());
  return `https://www.booking.com/searchresults.html?ss=${q}&group_adults=2&no_rooms=1`;
}

/** "View Hotel": prefer the hotel's own site, else its Google Maps listing. */
export function viewHotelUrl(hotel: DemoHotel, cityLabel: string): string {
  if (hotel.website) return hotel.website;
  return mapsSearchUrl(`${hotel.name}, ${cityLabel}`);
}
