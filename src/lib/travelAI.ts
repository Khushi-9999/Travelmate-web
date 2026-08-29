/**
 * TravelMate AI — Advanced natural language travel engine for Indian trips.
 *
 * Answers EXACT questions directly with precise figures and practical advice:
 * - Distance calculation between any Indian cities/places (e.g. Kanpur -> Varanasi)
 * - How to reach / Route options (Train, Road/Car, Bus, Flight)
 * - Travel time estimates across all transport modes
 * - Cost & budget estimates (itemized by Stay, Food, Travel, Activities)
 * - Places to visit & specific attraction details (e.g. Jag Mandir, Amber Fort)
 * - Hotels & recommended stay areas
 * - Authentic local food specialties
 * - Best time to visit & seasonal weather
 * - Customized day-wise itineraries
 */

import { hotelsNearUrl, mapsPlaceUrl, mapsSearchUrl } from "@/lib/maps";
import { getAttractionDetails } from "@/data/nearbyAttractions";

export type AIMessageBlock =
  | { type: "text"; text: string }
  | { type: "list"; title?: string; items: string[] }
  | { type: "itinerary"; days: Array<{ title: string; items: string[] }> }
  | { type: "budget"; rows: Array<{ label: string; value: string }>; total?: string; note?: string }
  | {
      type: "links";
      links: Array<
        | { kind: "destination"; label: string; slug: string }
        | { kind: "anchor"; label: string; href: string }
        | { kind: "planner"; label: string }
        | { kind: "maps"; label: string; href: string }
      >;
    };

export interface AIReply {
  blocks: AIMessageBlock[];
  suggestions?: string[];
  spokenText?: string;
}

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

// ---------------------------------------------------------------------------
// 1. Comprehensive Indian Cities & Locations Database (70+ Hubs)
// ---------------------------------------------------------------------------

export interface CityLocation {
  name: string;
  aliases: string[];
  state: string;
  lat: number;
  lon: number;
  railStation?: string;
  airport?: string;
  highway?: string;
  destSlug?: string;
}

export const CITIES_DB: CityLocation[] = [
  // Uttar Pradesh
  { name: "Kanpur", aliases: ["kanpur", "cawnpore"], state: "Uttar Pradesh", lat: 26.4499, lon: 80.3319, railStation: "Kanpur Central (CNB)", airport: "Chakeri Airport (KNU)", highway: "NH-19 / GT Road" },
  { name: "Varanasi", aliases: ["varanasi", "banaras", "kashi", "benaras"], state: "Uttar Pradesh", lat: 25.3176, lon: 82.9739, railStation: "Varanasi Junction (BSB) / Banaras (BSBS)", airport: "Lal Bahadur Shastri Airport (VNS)", highway: "NH-19 / Purvanchal Expressway", destSlug: "varanasi" },
  { name: "Lucknow", aliases: ["lucknow", "lakhnau"], state: "Uttar Pradesh", lat: 26.8467, lon: 80.9462, railStation: "Lucknow Charbagh (LKO)", airport: "Chaudhary Charan Singh Airport (LKO)", highway: "Agra-Lucknow / Purvanchal Expressway" },
  { name: "Prayagraj", aliases: ["prayagraj", "allahabad", "illhabad"], state: "Uttar Pradesh", lat: 25.4358, lon: 81.8463, railStation: "Prayagraj Junction (PRYJ)", airport: "Prayagraj Airport (IXD)", highway: "NH-19" },
  { name: "Agra", aliases: ["agra", "taj mahal", "taj"], state: "Uttar Pradesh", lat: 27.1767, lon: 78.0081, railStation: "Agra Cantt (AGC)", airport: "Agra Kheria (AGR)", highway: "Yamuna Expressway / NH-19", destSlug: "taj-mahal-agra" },
  { name: "Ayodhya", aliases: ["ayodhya", "faizabad", "ram mandir"], state: "Uttar Pradesh", lat: 26.7922, lon: 82.1998, railStation: "Ayodhya Dham (AY)", airport: "Maharishi Valmiki Airport (AYJ)", highway: "NH-27", destSlug: "ayodhya" },
  { name: "Mathura", aliases: ["mathura"], state: "Uttar Pradesh", lat: 27.4924, lon: 77.6737, railStation: "Mathura Junction (MTJ)", airport: "Agra / Delhi IGI", highway: "Yamuna Expressway", destSlug: "mathura" },
  { name: "Vrindavan", aliases: ["vrindavan", "brindavan"], state: "Uttar Pradesh", lat: 27.5820, lon: 77.7000, railStation: "Mathura Junction (12 km)", airport: "Agra / Delhi IGI", highway: "Yamuna Expressway", destSlug: "vrindavan" },
  { name: "Noida", aliases: ["noida", "greater noida"], state: "Uttar Pradesh", lat: 28.5355, lon: 77.3910, railStation: "New Delhi / Anand Vihar", airport: "Delhi IGI Airport (DEL)", highway: "Yamuna Expressway" },
  { name: "Ghaziabad", aliases: ["ghaziabad"], state: "Uttar Pradesh", lat: 28.6692, lon: 77.4538, railStation: "Ghaziabad (GZB)", airport: "Hindon / Delhi IGI", highway: "NH-9 / Delhi-Meerut Expressway" },
  { name: "Gorakhpur", aliases: ["gorakhpur"], state: "Uttar Pradesh", lat: 26.7606, lon: 83.3732, railStation: "Gorakhpur Junction (GKP)", airport: "Gorakhpur Airport (GOP)", highway: "NH-27" },
  { name: "Jhansi", aliases: ["jhansi"], state: "Uttar Pradesh", lat: 25.4484, lon: 78.5685, railStation: "VGL Jhansi (VGLJ)", airport: "Gwalior (GWL)", highway: "NH-44" },
  { name: "Bareilly", aliases: ["bareilly"], state: "Uttar Pradesh", lat: 28.3670, lon: 79.4304, railStation: "Bareilly Junction (BE)", airport: "Bareilly Airport (BEK)", highway: "NH-30" },

  // Delhi NCR
  { name: "Delhi", aliases: ["delhi", "new delhi", "dilli", "ncr"], state: "Delhi", lat: 28.6139, lon: 77.2090, railStation: "New Delhi (NDLS) / Old Delhi (DLI) / Nizamuddin (NZM)", airport: "Indira Gandhi International Airport (DEL)", highway: "NH-44 / Yamuna Expressway / DME", destSlug: "delhi" },
  { name: "Gurugram", aliases: ["gurugram", "gurgaon"], state: "Haryana", lat: 28.4595, lon: 77.0266, railStation: "Gurgaon (GGN) / New Delhi", airport: "Delhi IGI Airport (DEL)", highway: "NH-48 / Delhi-Mumbai Expressway" },
  { name: "Faridabad", aliases: ["faridabad"], state: "Haryana", lat: 28.4089, lon: 77.3178, railStation: "Faridabad (FDB)", airport: "Delhi IGI Airport (DEL)", highway: "NH-19" },

  // Rajasthan
  { name: "Jaipur", aliases: ["jaipur", "pink city"], state: "Rajasthan", lat: 26.9124, lon: 75.7873, railStation: "Jaipur Junction (JP)", airport: "Jaipur International Airport (JAI)", highway: "NH-48 / Delhi-Mumbai Expressway", destSlug: "jaipur" },
  { name: "Udaipur", aliases: ["udaipur", "city of lakes"], state: "Rajasthan", lat: 24.5854, lon: 73.7125, railStation: "Udaipur City (UDZ)", airport: "Maharana Pratap Airport (UDR)", highway: "NH-48 / NH-58", destSlug: "udaipur" },
  { name: "Jodhpur", aliases: ["jodhpur", "blue city"], state: "Rajasthan", lat: 26.2389, lon: 73.0243, railStation: "Jodhpur Junction (JU)", airport: "Jodhpur Airport (JDH)", highway: "NH-62" },
  { name: "Jaisalmer", aliases: ["jaisalmer", "golden city"], state: "Rajasthan", lat: 26.9157, lon: 70.9083, railStation: "Jaisalmer (JSM)", airport: "Jaisalmer Airport (JSA)", highway: "NH-11" },
  { name: "Ajmer", aliases: ["ajmer"], state: "Rajasthan", lat: 26.4499, lon: 74.6399, railStation: "Ajmer Junction (AII)", airport: "Kishangarh Airport (KQH)", highway: "NH-48" },
  { name: "Pushkar", aliases: ["pushkar"], state: "Rajasthan", lat: 26.4899, lon: 74.5511, railStation: "Ajmer Junction (14 km)", airport: "Kishangarh (KQH)", highway: "NH-48" },
  { name: "Bikaner", aliases: ["bikaner"], state: "Rajasthan", lat: 28.0229, lon: 73.3119, railStation: "Bikaner Junction (BKN)", airport: "Bikaner Nal (BKB)", highway: "NH-11" },

  // Uttarakhand
  { name: "Haridwar", aliases: ["haridwar", "hardwar"], state: "Uttarakhand", lat: 29.9457, lon: 78.1642, railStation: "Haridwar Junction (HW)", airport: "Jolly Grant Dehradun (DED, 35 km)", highway: "NH-334 / Delhi-Meerut Expressway", destSlug: "haridwar" },
  { name: "Rishikesh", aliases: ["rishikesh"], state: "Uttarakhand", lat: 30.0869, lon: 78.2676, railStation: "Yog Nagari Rishikesh (YNRK) / Haridwar (25 km)", airport: "Jolly Grant Dehradun (DED, 21 km)", highway: "NH-7", destSlug: "rishikesh" },
  { name: "Dehradun", aliases: ["dehradun", "doon"], state: "Uttarakhand", lat: 30.3165, lon: 78.0322, railStation: "Dehradun (DDN)", airport: "Jolly Grant Airport (DED)", highway: "Delhi-Dehradun Expressway" },
  { name: "Mussoorie", aliases: ["mussoorie", "queen of hills"], state: "Uttarakhand", lat: 30.4598, lon: 78.0644, railStation: "Dehradun (35 km)", airport: "Dehradun (60 km)", highway: "Mall Road / Mussoorie Hill Road" },
  { name: "Nainital", aliases: ["nainital"], state: "Uttarakhand", lat: 29.3919, lon: 79.4542, railStation: "Kathgodam (KGM, 35 km)", airport: "Pantnagar (PGH, 70 km)", highway: "NH-109" },

  // Himachal Pradesh
  { name: "Shimla", aliases: ["shimla", "simla"], state: "Himachal Pradesh", lat: 31.1048, lon: 77.1734, railStation: "Kalka (KLK, 90 km) / Shimla Toy Train", airport: "Shimla Jubbarhatti (SLV, 22 km)", highway: "NH-5 / Himalayan Expressway", destSlug: "shimla" },
  { name: "Manali", aliases: ["manali", "solang", "kullu manali"], state: "Himachal Pradesh", lat: 32.2396, lon: 77.1887, railStation: "Chandigarh (310 km) / Kalka", airport: "Bhuntar Kullu (KUU, 50 km)", highway: "NH-3 / Kiratpur-Manali Expressway", destSlug: "manali" },
  { name: "Dharamshala", aliases: ["dharamshala", "mcleodganj", "mcleod ganj"], state: "Himachal Pradesh", lat: 32.2190, lon: 76.3234, railStation: "Pathankot (PTK, 85 km)", airport: "Gaggal Kangra (DHM, 15 km)", highway: "NH-503" },
  { name: "Kalka", aliases: ["kalka"], state: "Haryana", lat: 30.8347, lon: 76.9360, railStation: "Kalka (KLK)", airport: "Chandigarh (IXC)", highway: "Himalayan Expressway" },

  // Punjab & Chandigarh
  { name: "Amritsar", aliases: ["amritsar", "golden temple"], state: "Punjab", lat: 31.6340, lon: 74.8723, railStation: "Amritsar Junction (ASR)", airport: "Sri Guru Ram Dass Jee International Airport (ATQ)", highway: "NH-3 / GT Road", destSlug: "amritsar" },
  { name: "Chandigarh", aliases: ["chandigarh", "mohali", "panchkula"], state: "Chandigarh", lat: 30.7333, lon: 76.7794, railStation: "Chandigarh Junction (CDG)", airport: "Shaheed Bhagat Singh Airport (IXC)", highway: "NH-44 / Himalayan Expressway" },
  { name: "Ludhiana", aliases: ["ludhiana"], state: "Punjab", lat: 30.9010, lon: 75.8573, railStation: "Ludhiana Junction (LDH)", airport: "Chandigarh / Sahnewal", highway: "NH-44" },

  // Jammu & Kashmir
  { name: "Srinagar", aliases: ["srinagar", "kashmir", "dal lake"], state: "Jammu and Kashmir", lat: 34.0837, lon: 74.7973, railStation: "Banihal / Katra / Udhampur", airport: "Sheikh ul-Alam International Airport (SXR)", highway: "NH-44", destSlug: "kashmir" },
  { name: "Gulmarg", aliases: ["gulmarg"], state: "Jammu and Kashmir", lat: 34.0484, lon: 74.3805, railStation: "Srinagar (50 km)", airport: "Srinagar (SXR, 56 km)", highway: "Gulmarg Road", destSlug: "kashmir" },
  { name: "Pahalgam", aliases: ["pahalgam"], state: "Jammu and Kashmir", lat: 34.0163, lon: 75.3150, railStation: "Srinagar (90 km)", airport: "Srinagar (SXR, 92 km)", highway: "NH-501", destSlug: "kashmir" },
  { name: "Jammu", aliases: ["jammu", "katra", "vaishno devi"], state: "Jammu and Kashmir", lat: 32.7266, lon: 74.8570, railStation: "Jammu Tawi (JAT) / Shri Mata Vaishno Devi Katra (SVDK)", airport: "Jammu Airport (IXJ)", highway: "NH-44" },

  // Maharashtra & Goa
  { name: "Mumbai", aliases: ["mumbai", "bombay"], state: "Maharashtra", lat: 19.0760, lon: 72.8777, railStation: "Mumbai CSMT / Mumbai Central / Bandra Terminus", airport: "Chhatrapati Shivaji Maharaj Airport (BOM)", highway: "Mumbai-Pune Expressway / NH-48 / Samruddhi Mahamarg", destSlug: "mumbai" },
  { name: "Pune", aliases: ["pune", "poona"], state: "Maharashtra", lat: 18.5204, lon: 73.8567, railStation: "Pune Junction (PUNE)", airport: "Pune International Airport (PNQ)", highway: "Mumbai-Pune Expressway / NH-48" },
  { name: "Goa", aliases: ["goa", "panaji", "palolem", "baga", "calangute"], state: "Goa", lat: 15.2993, lon: 74.1240, railStation: "Madgaon (MAO) / Thivim (THVM)", airport: "Manohar International Mopa (GOX) / Dabolim (GOI)", highway: "NH-66", destSlug: "goa" },
  { name: "Lonavala", aliases: ["lonavala", "khandala"], state: "Maharashtra", lat: 18.7557, lon: 73.4091, railStation: "Lonavala (LNL)", airport: "Pune / Mumbai", highway: "Mumbai-Pune Expressway" },
  { name: "Mahabaleshwar", aliases: ["mahabaleshwar"], state: "Maharashtra", lat: 17.9237, lon: 73.6586, railStation: "Pune (120 km) / Satara", airport: "Pune (PNQ, 120 km)", highway: "NH-48" },
  { name: "Shirdi", aliases: ["shirdi", "sai baba"], state: "Maharashtra", lat: 19.7645, lon: 74.4762, railStation: "Sainagar Shirdi (SNSI)", airport: "Shirdi Airport (SAG)", highway: "Samruddhi Mahamarg" },
  { name: "Nagpur", aliases: ["nagpur"], state: "Maharashtra", lat: 21.1458, lon: 79.0882, railStation: "Nagpur Junction (NGP)", airport: "Dr. Babasaheb Ambedkar Airport (NAG)", highway: "Samruddhi Mahamarg / NH-44" },
  { name: "Nashik", aliases: ["nashik", "nasik"], state: "Maharashtra", lat: 19.9975, lon: 73.7898, railStation: "Nashik Road (NK)", airport: "Nashik Ozar (ISK)", highway: "Samruddhi Mahamarg / NH-160" },

  // Gujarat
  { name: "Ahmedabad", aliases: ["ahmedabad", "amdavad"], state: "Gujarat", lat: 23.0225, lon: 72.5714, railStation: "Ahmedabad Junction (ADI)", airport: "Sardar Vallabhbhai Patel Airport (AMD)", highway: "NE-1 / NH-48" },
  { name: "Surat", aliases: ["surat"], state: "Gujarat", lat: 21.1702, lon: 72.8311, railStation: "Surat (ST)", airport: "Surat International Airport (STV)", highway: "NH-48" },
  { name: "Vadodara", aliases: ["vadodara", "baroda"], state: "Gujarat", lat: 22.3072, lon: 73.1812, railStation: "Vadodara Junction (BRC)", airport: "Vadodara Airport (BDQ)", highway: "NE-1" },

  // Karnataka & South
  { name: "Bengaluru", aliases: ["bengaluru", "bangalore"], state: "Karnataka", lat: 12.9716, lon: 77.5946, railStation: "KSR Bengaluru (SBC) / Yesvantpur (YPR)", airport: "Kempegowda International Airport (BLR)", highway: "NH-44 / NH-48 / Bengaluru-Mysuru Expressway", destSlug: "bengaluru" },
  { name: "Mysuru", aliases: ["mysuru", "mysore"], state: "Karnataka", lat: 12.2958, lon: 76.6394, railStation: "Mysuru Junction (MYS)", airport: "Mysore Airport (MYQ)", highway: "Bengaluru-Mysuru Expressway (NH-275)" },
  { name: "Coorg", aliases: ["coorg", "madikeri"], state: "Karnataka", lat: 12.4244, lon: 75.7382, railStation: "Mysuru (120 km)", airport: "Kannur (CNN, 90 km) / Mangalore", highway: "NH-275" },
  { name: "Hampi", aliases: ["hampi", "hosapete"], state: "Karnataka", lat: 15.3350, lon: 76.4600, railStation: "Hosapete Junction (HPT, 13 km)", airport: "Jindal Vijayanagar (VDY, 35 km) / Hubballi", highway: "NH-67" },
  { name: "Hyderabad", aliases: ["hyderabad", "secunderabad"], state: "Telangana", lat: 17.3850, lon: 78.4867, railStation: "Secunderabad (SC) / Hyderabad Deccan (HYB)", airport: "Rajiv Gandhi International Airport (HYD)", highway: "NH-44 / NH-65", destSlug: "hyderabad" },
  { name: "Chennai", aliases: ["chennai", "madras"], state: "Tamil Nadu", lat: 13.0827, lon: 80.2707, railStation: "Chennai Central (MAS) / Egmore (MS)", airport: "Chennai International Airport (MAA)", highway: "NH-16 / NH-48" },
  { name: "Madurai", aliases: ["madurai"], state: "Tamil Nadu", lat: 9.9252, lon: 78.1198, railStation: "Madurai Junction (MDU)", airport: "Madurai Airport (IXM)", highway: "NH-44" },
  { name: "Ooty", aliases: ["ooty", "udhagamandalam"], state: "Tamil Nadu", lat: 11.4102, lon: 76.6950, railStation: "Mettupalayam (MTP) / Nilgiri Toy Train", airport: "Coimbatore (CJB, 88 km)", highway: "NH-181" },

  // Kerala
  { name: "Kerala", aliases: ["kerala", "alleppey", "alappuzha"], state: "Kerala", lat: 9.4981, lon: 76.3388, railStation: "Alappuzha (ALLP) / Ernakulam (ERS)", airport: "Cochin International (COK, 85 km)", highway: "NH-66", destSlug: "kerala" },
  { name: "Kochi", aliases: ["kochi", "cochin", "ernakulam"], state: "Kerala", lat: 9.9312, lon: 76.2673, railStation: "Ernakulam Junction (ERS)", airport: "Cochin International Airport (COK)", highway: "NH-66 / NH-544" },
  { name: "Munnar", aliases: ["munnar"], state: "Kerala", lat: 10.0889, lon: 77.0595, railStation: "Aluva (110 km) / Ernakulam", airport: "Cochin (COK, 110 km)", highway: "NH-85 (Kochi-Dhanushkodi)" },
  { name: "Trivandrum", aliases: ["trivandrum", "thiruvananthapuram", "kovalam", "varkala"], state: "Kerala", lat: 8.5241, lon: 76.9366, railStation: "Thiruvananthapuram Central (TVC)", airport: "Trivandrum International Airport (TRV)", highway: "NH-66" },

  // West Bengal & East
  { name: "Kolkata", aliases: ["kolkata", "calcutta"], state: "West Bengal", lat: 22.5726, lon: 88.3639, railStation: "Howrah (HWH) / Sealdah (SDAH)", airport: "Netaji Subhash Chandra Bose Airport (CCU)", highway: "NH-16 / NH-19 (GT Road)", destSlug: "kolkata" },
  { name: "Darjeeling", aliases: ["darjeeling"], state: "West Bengal", lat: 27.0410, lon: 88.2663, railStation: "New Jalpaiguri (NJP, 70 km) / DHR Toy Train", airport: "Bagdogra (IXB, 68 km)", highway: "NH-110" },
  { name: "Siliguri", aliases: ["siliguri", "bagdogra"], state: "West Bengal", lat: 26.7271, lon: 88.3953, railStation: "New Jalpaiguri (NJP)", airport: "Bagdogra Airport (IXB)", highway: "NH-27" },
  { name: "Bhubaneswar", aliases: ["bhubaneswar", "puri"], state: "Odisha", lat: 20.2961, lon: 85.8245, railStation: "Bhubaneswar (BBS) / Puri (PURI)", airport: "Biju Patnaik Airport (BBI)", highway: "NH-16" },
  { name: "Patna", aliases: ["patna", "patliputra"], state: "Bihar", lat: 25.5941, lon: 85.1376, railStation: "Patna Junction (PNBE)", airport: "Jay Prakash Narayan Airport (PAT)", highway: "NH-31" },
  { name: "Gaya", aliases: ["gaya", "bodh gaya", "bodhgaya"], state: "Bihar", lat: 24.7914, lon: 85.0002, railStation: "Gaya Junction (GAYA)", airport: "Gaya Airport (GAY)", highway: "NH-83" },
  { name: "Bhopal", aliases: ["bhopal"], state: "Madhya Pradesh", lat: 23.2599, lon: 77.4126, railStation: "Bhopal Junction (BPL) / Rani Kamlapati (RKMP)", airport: "Raja Bhoj Airport (BHO)", highway: "NH-46" },
  { name: "Indore", aliases: ["indore", "ujjain"], state: "Madhya Pradesh", lat: 22.7196, lon: 75.8577, railStation: "Indore Junction (INDB)", airport: "Devi Ahilyabai Holkar Airport (IDR)", highway: "NH-52" },
  { name: "Gwalior", aliases: ["gwalior"], state: "Madhya Pradesh", lat: 26.2183, lon: 78.1828, railStation: "Gwalior Junction (GWL)", airport: "Rajmata Vijaya Raje Scindia Airport (GWL)", highway: "NH-44" },
  { name: "Guwahati", aliases: ["guwahati", "kamakhya"], state: "Assam", lat: 26.1445, lon: 91.7362, railStation: "Guwahati (GHY)", airport: "Lokpriya Gopinath Bordoloi Airport (GAU)", highway: "NH-27" },
  { name: "Shillong", aliases: ["shillong", "meghalaya"], state: "Meghalaya", lat: 25.5788, lon: 91.8933, railStation: "Guwahati (100 km)", airport: "Umroi (SHL, 30 km) / Guwahati", highway: "NH-6" },
  { name: "Leh", aliases: ["leh", "ladakh"], state: "Ladakh", lat: 34.1526, lon: 77.5771, railStation: "Jammu (670 km) / Chandigarh", airport: "Kushok Bakula Rimpochee Airport (IXL)", highway: "Manali-Leh / Srinagar-Leh Highway" },
];

/**
 * Find city in the 70+ location database.
 */
export function findCity(text: string): CityLocation | null {
  const norm = ` ${text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ")} `;
  let best: { city: CityLocation; matchLen: number } | null = null;
  for (const city of CITIES_DB) {
    for (const alias of [city.name.toLowerCase(), ...city.aliases]) {
      if (norm.includes(` ${alias} `) && (!best || alias.length > best.matchLen)) {
        best = { city, matchLen: alias.length };
      }
    }
  }
  return best?.city ?? null;
}

/**
 * Calculate straight-line Haversine distance in KM.
 */
function haversineKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLon = ((b.lon - a.lon) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((a.lat * Math.PI) / 180) * Math.cos((b.lat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

/**
 * Calculate realistic road distance (km) and travel durations for India.
 */
export function calculateIndianRoute(fromCity: CityLocation, toCity: CityLocation) {
  const straightKm = haversineKm(fromCity, toCity);
  // Indian road factor: winding roads / highway bypass factor is typically 1.22–1.28
  let roadKm = Math.round(straightKm * 1.25);
  if (straightKm < 15) roadKm = Math.max(Math.round(straightKm * 1.15), 5);

  // Exact known intercity distances for high-frequency pairs:
  const pairKey = `${fromCity.name.toLowerCase()}-${toCity.name.toLowerCase()}`;
  const reverseKey = `${toCity.name.toLowerCase()}-${fromCity.name.toLowerCase()}`;

  const EXACT_DISTANCES: Record<string, { km: number; highway: string; carHrs: number; trainHrs: string; busHrs: number }> = {
    "kanpur-varanasi": { km: 330, highway: "NH-19 (Grand Trunk Road) via Prayagraj Bypass", carHrs: 5.5, trainHrs: "4 to 5 hours", busHrs: 6.5 },
    "varanasi-kanpur": { km: 330, highway: "NH-19 (Grand Trunk Road) via Prayagraj Bypass", carHrs: 5.5, trainHrs: "4 to 5 hours", busHrs: 6.5 },
    "kanpur-lucknow": { km: 85, highway: "NH-27 / Lucknow-Kanpur Expressway", carHrs: 1.5, trainHrs: "1 to 1.5 hours", busHrs: 2 },
    "lucknow-kanpur": { km: 85, highway: "NH-27 / Lucknow-Kanpur Expressway", carHrs: 1.5, trainHrs: "1 to 1.5 hours", busHrs: 2 },
    "lucknow-varanasi": { km: 300, highway: "Purvanchal Expressway / NH-31", carHrs: 4.5, trainHrs: "4 to 5 hours", busHrs: 5.5 },
    "varanasi-lucknow": { km: 300, highway: "Purvanchal Expressway / NH-31", carHrs: 4.5, trainHrs: "4 to 5 hours", busHrs: 5.5 },
    "delhi-agra": { km: 230, highway: "Yamuna Expressway (6-lane access controlled)", carHrs: 3.5, trainHrs: "1.5 to 2 hours (Gatimaan / Shatabdi)", busHrs: 4 },
    "agra-delhi": { km: 230, highway: "Yamuna Expressway", carHrs: 3.5, trainHrs: "1.5 to 2 hours", busHrs: 4 },
    "delhi-jaipur": { km: 280, highway: "Delhi-Mumbai Expressway (NE-4) / NH-48", carHrs: 4, trainHrs: "3.5 to 4 hours (Vande Bharat)", busHrs: 5 },
    "jaipur-delhi": { km: 280, highway: "Delhi-Mumbai Expressway / NH-48", carHrs: 4, trainHrs: "3.5 to 4 hours", busHrs: 5 },
    "delhi-haridwar": { km: 220, highway: "Delhi-Meerut Expressway / NH-334", carHrs: 4, trainHrs: "4 to 4.5 hours (Shatabdi)", busHrs: 5 },
    "delhi-rishikesh": { km: 240, highway: "Delhi-Meerut Expressway / NH-334 / NH-7", carHrs: 4.5, trainHrs: "4.5 to 5 hours", busHrs: 5.5 },
    "delhi-manali": { km: 530, highway: "NH-44 to Chandigarh -> Kiratpur-Manali 4-lane Highway (NH-3)", carHrs: 10, trainHrs: "Train till Chandigarh (3.5 hrs) then 7 hrs cab", busHrs: 12 },
    "delhi-shimla": { km: 345, highway: "NH-44 -> Himalayan Expressway (NH-5)", carHrs: 7, trainHrs: "Kalka Shatabdi (4 hrs) + Toy Train (5 hrs)", busHrs: 8 },
    "mumbai-pune": { km: 150, highway: "Mumbai-Pune Expressway (6-lane Yashwantrao Chavan Expressway)", carHrs: 2.5, trainHrs: "2.5 to 3 hours (Vande Bharat / Deccan Queen)", busHrs: 3.5 },
    "mumbai-goa": { km: 580, highway: "NH-66 (Mumbai-Goa Highway) / via Pune-Kolhapur NH-48", carHrs: 10, trainHrs: "7.5 to 9 hours (Vande Bharat / Tejas Express)", busHrs: 12 },
    "bengaluru-mysuru": { km: 145, highway: "Bengaluru-Mysuru 10-lane Access-Controlled Expressway (NH-275)", carHrs: 2, trainHrs: "1.5 to 2 hours (Vande Bharat / Shatabdi)", busHrs: 2.5 },
    "kanpur-agra": { km: 280, highway: "NH-19 / Agra-Lucknow Expressway link", carHrs: 4.5, trainHrs: "3.5 to 4.5 hours", busHrs: 5.5 },
    "kanpur-delhi": { km: 490, highway: "NH-19 (via Agra / Yamuna Expressway)", carHrs: 7, trainHrs: "4 to 5 hours (Vande Bharat / Rajdhani)", busHrs: 8.5 },
    "delhi-kanpur": { km: 490, highway: "Yamuna Expressway -> NH-19", carHrs: 7, trainHrs: "4 to 5 hours (Vande Bharat / Rajdhani)", busHrs: 8.5 },
  };

  const exact = EXACT_DISTANCES[pairKey] || EXACT_DISTANCES[reverseKey];
  if (exact) {
    return {
      distanceKm: exact.km,
      highway: exact.highway,
      carDurationHours: exact.carHrs,
      trainDuration: exact.trainHrs,
      busDurationHours: exact.busHrs,
      mapsUrl: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(fromCity.name + ", " + fromCity.state)}&destination=${encodeURIComponent(toCity.name + ", " + toCity.state)}`,
    };
  }

  // Calculated estimates
  const carSpeed = roadKm > 250 ? 55 : 45; // average highway km/h in India
  const carDurationHours = Math.round((roadKm / carSpeed) * 10) / 10;
  const busDurationHours = Math.round((roadKm / 40) * 10) / 10;
  const trainHours = roadKm > 600 ? `${Math.round(roadKm / 65)} to ${Math.round(roadKm / 55)} hours` : `${Math.round((roadKm / 60) * 10) / 10} hours`;

  const highway = toCity.highway || fromCity.highway || "National Highway network";

  return {
    distanceKm: roadKm,
    highway,
    carDurationHours,
    trainDuration: trainHours,
    busDurationHours,
    mapsUrl: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(fromCity.name + ", " + fromCity.state)}&destination=${encodeURIComponent(toCity.name + ", " + toCity.state)}`,
  };
}

// ---------------------------------------------------------------------------
// 2. Intent Parsing & Entity Extraction
// ---------------------------------------------------------------------------

export interface RouteExtraction {
  fromCity: CityLocation | null;
  toCity: CityLocation | null;
}

export function extractOriginAndDestination(text: string): RouteExtraction {
  const t = text.toLowerCase();

  // Pattern: "from X to Y" or "X to Y" or "between X and Y" or "X se Y"
  const fromToMatch = /\bfrom\s+([a-zA-Z\s]+?)\s+to\s+([a-zA-Z\s]+?)(?:\?|$|\s+distance|\s+by|\s+how|\s+route|\s+train|\s+cost)/i.exec(t);
  if (fromToMatch && fromToMatch[1] && fromToMatch[2]) {
    const c1 = findCity(fromToMatch[1]);
    const c2 = findCity(fromToMatch[2]);
    if (c1 && c2 && c1.name !== c2.name) return { fromCity: c1, toCity: c2 };
  }

  const betweenMatch = /\bbetween\s+([a-zA-Z\s]+?)\s+and\s+([a-zA-Z\s]+?)(?:\?|$)/i.exec(t);
  if (betweenMatch && betweenMatch[1] && betweenMatch[2]) {
    const c1 = findCity(betweenMatch[1]);
    const c2 = findCity(betweenMatch[2]);
    if (c1 && c2 && c1.name !== c2.name) return { fromCity: c1, toCity: c2 };
  }

  const seMatch = /\b([a-zA-Z\s]+?)\s+se\s+([a-zA-Z\s]+?)(?:\s+kaise|\s+kitna|\s+distance|\?|$)/i.exec(t);
  if (seMatch && seMatch[1] && seMatch[2]) {
    const c1 = findCity(seMatch[1]);
    const c2 = findCity(seMatch[2]);
    if (c1 && c2 && c1.name !== c2.name) return { fromCity: c1, toCity: c2 };
  }

  const simpleToMatch = /\b([a-zA-Z]+(?:\s+[a-zA-Z]+)?)\s+(?:to|->|—|-)\s+([a-zA-Z]+(?:\s+[a-zA-Z]+)?)/i.exec(t);
  if (simpleToMatch && simpleToMatch[1] && simpleToMatch[2]) {
    const c1 = findCity(simpleToMatch[1]);
    const c2 = findCity(simpleToMatch[2]);
    if (c1 && c2 && c1.name !== c2.name) return { fromCity: c1, toCity: c2 };
  }

  // Scan all cities found in text
  const foundCities: CityLocation[] = [];
  for (const c of CITIES_DB) {
    for (const alias of [c.name.toLowerCase(), ...c.aliases]) {
      const regex = new RegExp(`\\b${alias}\\b`, "i");
      if (regex.test(t) && !foundCities.some((fc) => fc.name === c.name)) {
        foundCities.push(c);
      }
    }
  }

  if (foundCities.length >= 2 && foundCities[0] && foundCities[1]) {
    return { fromCity: foundCities[0], toCity: foundCities[1] };
  }

  return { fromCity: null, toCity: foundCities[0] ?? null };
}

// ---------------------------------------------------------------------------
// 3. Specialized Exact Handlers
// ---------------------------------------------------------------------------

/**
 * Handle: "How many kilometers from Kanpur to Varanasi?" / "Distance between X and Y"
 */
function handleDistanceQuery(from: CityLocation, to: CityLocation): AIReply {
  const route = calculateIndianRoute(from, to);
  const spoken = `The approximate road distance from ${from.name} to ${to.name} is ${route.distanceKm} kilometers, taking about ${route.carDurationHours} hours by car via ${route.highway}. Train travel takes around ${route.trainDuration}.`;

  return {
    blocks: [
      {
        type: "text",
        text: `📍 Distance from **${from.name}** (${from.state}) to **${to.name}** (${to.state}):\n\n• **Road Distance:** **~${route.distanceKm} km**\n• **Primary Route:** ${route.highway}`,
      },
      {
        type: "list",
        title: "⏱️ Travel Time by Mode",
        items: [
          `🚆 **By Train:** ~${route.trainDuration} (${from.railStation || from.name} → ${to.railStation || to.name})`,
          `🚗 **By Car / Cab:** ~${route.carDurationHours} hours via ${route.highway}`,
          `🚌 **By Bus:** ~${route.busDurationHours} hours (State / Private AC Sleeper buses)`,
          ...(from.airport && to.airport && route.distanceKm > 400
            ? [`✈️ **By Flight:** Available connecting/direct via ${from.airport} → ${to.airport}`]
            : []),
        ],
      },
      {
        type: "links",
        links: [
          { kind: "maps", label: `🗺️ Open ${from.name} → ${to.name} Route on Google Maps`, href: route.mapsUrl },
          ...(to.destSlug ? [{ kind: "destination" as const, label: `Explore ${to.name} Guide`, slug: to.destSlug }] : []),
          { kind: "planner", label: "🧮 Calculate Full Trip Cost & Itinerary" },
        ],
      },
    ],
    suggestions: [
      `How to reach ${to.name} from ${from.name}?`,
      `Cost of ${to.name} trip for 2 days`,
      `Places to visit in ${to.name}`,
      `Hotels in ${to.name}`,
    ],
    spokenText: spoken,
  };
}

/**
 * Handle: "How can I reach Varanasi from Kanpur?" / "How to go to Agra from Delhi?"
 */
function handleHowToReachQuery(from: CityLocation, to: CityLocation): AIReply {
  const route = calculateIndianRoute(from, to);
  const spoken = `To reach ${to.name} from ${from.name}, the distance is approximately ${route.distanceKm} km. You can take a train in about ${route.trainDuration}, drive by car in ${route.carDurationHours} hours via ${route.highway}, or take an interstate bus.`;

  return {
    blocks: [
      {
        type: "text",
        text: `🧭 How to reach **${to.name}** from **${from.name}** (~${route.distanceKm} km):\n\nHere are the most convenient travel options:`,
      },
      {
        type: "list",
        title: "1. 🚆 By Train (Fastest & Most Reliable)",
        items: [
          `Board at **${from.railStation || from.name + " Station"}** → Alight at **${to.railStation || to.name + " Station"}**.`,
          `Duration: **~${route.trainDuration}**.`,
          `Express, Superfast, and Vande Bharat trains connect frequently on this corridor.`,
          `Book tickets in advance on IRCTC (irctc.co.in).`,
        ],
      },
      {
        type: "list",
        title: "2. 🚗 By Road / Private Cab (Flexible)",
        items: [
          `Route: Follow **${route.highway}**.`,
          `Driving Time: **~${route.carDurationHours} hours** (depending on traffic and toll plazas).`,
          `Approximate one-way cab fare: ₹${Math.round(route.distanceKm * 11 + 250).toLocaleString("en-IN")} (Sedan) / ₹${Math.round(route.distanceKm * 15 + 350).toLocaleString("en-IN")} (SUV).`,
        ],
      },
      {
        type: "list",
        title: "3. 🚌 By Bus (Budget Friendly)",
        items: [
          `Regular government (State RTC) and private AC sleeper buses operate day and night.`,
          `Travel Time: **~${route.busDurationHours} hours**.`,
          `Ticket Fare: ₹${Math.round(route.distanceKm * 1.3).toLocaleString("en-IN")} to ₹${Math.round(route.distanceKm * 2.2).toLocaleString("en-IN")} per seat.`,
        ],
      },
      ...(from.airport && to.airport && route.distanceKm > 400
        ? [{
            type: "list" as const,
            title: "4. ✈️ By Flight",
            items: [
              `Fly from ${from.airport} to ${to.airport}.`,
              `Ideal for long-distance routes across states.`,
            ],
          }]
        : []),
      {
        type: "links",
        links: [
          { kind: "maps", label: `🗺️ View Driving Directions on Google Maps`, href: route.mapsUrl },
          ...(to.destSlug ? [{ kind: "destination" as const, label: `Explore ${to.name} Destination Page`, slug: to.destSlug }] : []),
          { kind: "planner", label: "🧮 AI Trip Cost & Route Planner" },
        ],
      },
    ],
    suggestions: [
      `Distance from ${from.name} to ${to.name}`,
      `Places to visit in ${to.name}`,
      `Hotels in ${to.name}`,
      `Food in ${to.name}`,
    ],
    spokenText: spoken,
  };
}

/**
 * Handle: "How long does it take from Kanpur to Varanasi?"
 */
function handleTravelTimeQuery(from: CityLocation, to: CityLocation): AIReply {
  const route = calculateIndianRoute(from, to);
  const spoken = `Travel time from ${from.name} to ${to.name} is about ${route.trainDuration} by train, approximately ${route.carDurationHours} hours by car via ${route.highway}, and around ${route.busDurationHours} hours by bus covering ${route.distanceKm} kilometers.`;

  return {
    blocks: [
      {
        type: "text",
        text: `⏱️ Estimated Travel Time from **${from.name}** to **${to.name}** (~${route.distanceKm} km):`,
      },
      {
        type: "list",
        title: "Breakdown by Transport Mode",
        items: [
          `🚆 **Train:** **~${route.trainDuration}** (${from.railStation || from.name} → ${to.railStation || to.name})`,
          `🚗 **Driving / Taxi:** **~${route.carDurationHours} hours** via ${route.highway}`,
          `🚌 **Bus:** **~${route.busDurationHours} hours** via interstate highways`,
          ...(from.airport && to.airport && route.distanceKm > 400
            ? [`✈️ **Flight:** ~1 to 2 hours flight time + airport check-in`]
            : []),
        ],
      },
      {
        type: "links",
        links: [
          { kind: "maps", label: `🗺️ Open Navigation Route on Google Maps`, href: route.mapsUrl },
          ...(to.destSlug ? [{ kind: "destination" as const, label: `View ${to.name} Guide`, slug: to.destSlug }] : []),
        ],
      },
    ],
    suggestions: [
      `How can I reach ${to.name} from ${from.name}?`,
      `Distance from ${from.name} to ${to.name}`,
      `Hotels in ${to.name}`,
    ],
    spokenText: spoken,
  };
}

/**
 * Handle specific attraction questions (e.g. "Tell me about Jag Mandir", "Amber Fort info")
 */
function handleSpecificAttraction(attractionName: string, cityOrDest?: CityLocation | null): AIReply {
  const details = getAttractionDetails(attractionName, cityOrDest ? { name: cityOrDest.name, city: cityOrDest.name, state: cityOrDest.state, slug: cityOrDest.destSlug } : undefined);
  const spoken = `${details.name} is located in ${cityOrDest?.name || "the region"}. ${details.description} Key highlight: ${details.why}`;

  return {
    blocks: [
      {
        type: "text",
        text: `🏛️ **${details.name}**${cityOrDest ? ` — ${cityOrDest.name}, ${cityOrDest.state}` : ""}\n\n${details.description}`,
      },
      ...(details.why ? [{ type: "list" as const, title: "✨ Why Visit", items: [details.why] }] : []),
      {
        type: "list",
        title: "📌 Practical Visitor Details",
        items: [
          `📍 **Location / Distance:** ${details.distance}`,
          `⏱️ **Travel Time:** ${details.travelTime}`,
          `🚌 **How to Reach:** ${details.howToReach || details.travelInfo}`,
          ...(details.timings ? [`🕒 **Timings:** ${details.timings}`] : []),
        ],
      },
      ...(details.tips && details.tips.length > 0
        ? [{ type: "list" as const, title: "💡 Visitor Tips", items: details.tips }]
        : []),
      {
        type: "links",
        links: [
          { kind: "maps", label: `🗺️ View ${details.name} on Google Maps`, href: mapsSearchUrl(details.mapsQuery || `${details.name}, India`) },
          ...(cityOrDest?.destSlug ? [{ kind: "destination" as const, label: `Explore ${cityOrDest.name} City Page`, slug: cityOrDest.destSlug }] : []),
        ],
      },
    ],
    suggestions: [
      `How to reach ${cityOrDest?.name || "there"}`,
      `Hotels near ${details.name}`,
      `Places to visit in ${cityOrDest?.name || "the city"}`,
    ],
    spokenText: spoken,
  };
}

/**
 * Handle Food queries (e.g. "Food in Amritsar", "What to eat in Jaipur")
 */
function handleFoodQuery(city: CityLocation): AIReply {
  const slug = city.destSlug || city.name.toLowerCase();
  const FOOD_SPECIALTIES: Record<string, { items: string[]; spots: string[] }> = {
    "amritsar": {
      items: ["Amritsari Kulcha with melting white butter", "Golden Temple Langar dal & kheer", "Creamy Malai Lassi in towering glasses", "Sarson da Saag with Makki di Roti", "Hot Gulab Jamun & Jalebis"],
      spots: ["Kulcha Land (Ranjit Avenue)", "Bhai Kulwant Singh Kulchian", "Ahuja Milk Centre", "Kesar Da Dhaba", "GurdasRam Jalebi Wale"],
    },
    "varanasi": {
      items: ["Banarasi Kachori-Sabzi & Jalebi breakfast", "Tamatar Chaat & Palak Patta Chaat", "Clay-cup Malai Lassi", "Winter Malaiyo (saffron milk foam)", "Royal Banarasi Meetha Paan"],
      spots: ["Ram Bhandar (Thatheri Bazaar)", "Kashi Chaat Bhandar (Godowlia)", "Blue Lassi Shop", "Pehlwan Lassi (Lanka)", "Deena Chaat Bhandar"],
    },
    "jaipur": {
      items: ["Crispy Pyaaz Kachori & Mawa Kachori", "Authentic Dal Baati Churma with pure ghee", "Royal Laal Maas (spicy mutton curry)", "Lassi in earthen kulhads", "Ghewar & Malpua"],
      spots: ["Rawat Mishtan Bhandar", "LMB (Laxmi Mishthan Bhandar, Johari Bazaar)", "Lassiwala (MI Road since 1944)", "Chokhi Dhani", "1135 AD (Amber Fort)"],
    },
    "taj-mahal-agra": {
      items: ["Famous Agra Petha (Angoori, Kesar, Paan petha)", "Breakfast Bedai with spicy Aloo Sabzi & Curd", "Mughlai Galouti Kebabs & Chicken Biryani", "Dalmoth savoury snack", "Hot Jalebis & Rabri"],
      spots: ["Panchhi Petha (Sadar Bazaar)", "Deviram Sweets (Pratap Pura)", "Peshawri (ITC Mughal)", "Dasaprakash (Sadar Bazaar)"],
    },
    "agra": {
      items: ["Famous Agra Petha (Angoori, Kesar, Paan petha)", "Breakfast Bedai with spicy Aloo Sabzi & Curd", "Mughlai Galouti Kebabs & Chicken Biryani", "Dalmoth savoury snack", "Hot Jalebis & Rabri"],
      spots: ["Panchhi Petha (Sadar Bazaar)", "Deviram Sweets (Pratap Pura)", "Peshawri (ITC Mughal)", "Dasaprakash (Sadar Bazaar)"],
    },
    "delhi": {
      items: ["Chandni Chowk Stuffed Parathas", "Butter Chicken & Dal Makhani", "Chole Bhature with spicy pickled onions", "Mughlai Kebabs & Nihari at Jama Masjid", "Street Chaat & Golgappe"],
      spots: ["Parathe Wali Gali", "Karim's & Al Jawahar (Old Delhi)", "Sita Ram Diwan Chand (Paharganj)", "Gulati (Pandara Road)", "Nizam's Kathi Kabab"],
    },
    "udaipur": {
      items: ["Traditional Rajasthani Dal Baati Churma", "Spicy Mirchi Vada & Pyaaz Kachori", "Gatte ki Sabzi & Ker Sangri", "Kadhi Pakora with Bajra Roti", "Rooftop lakeside dining pizzas & curries"],
      spots: ["Natraj Dining Hall (Bapu Bazaar)", "Ambrai (Lakeside waterfront)", "Jagdish Mishtan Bhandar", "Upre by 1559 AD"],
    },
    "goa": {
      items: ["Traditional Goan Fish Curry Rice with Kingfish / Pomfret", "Prawn Balchão & Crab Xec Xec", "Pork Vindaloo & Sorpotel", "Poi bread & Goan Chorizo Pao", "Bebinca multi-layered dessert"],
      spots: ["Fisherman's Wharf (Cavelossim)", "Vinayak Family Restaurant (Assagao)", "Ritz Classic (Panaji)", "Martin's Corner (Betalbatim)"],
    },
    "kerala": {
      items: ["Karimeen Pollichathu (Pearl spot fish in banana leaf)", "Kerala Sadya feast on banana leaf", "Appam with Vegetable or Chicken Stew", "Puttu with Kadala Curry", "Tender Coconut Pudding & Toddy-shop fish"],
      spots: ["Houseboat on-board fresh cooking", "Cassava (Kochi)", "Dhe Puttu", "Paragon Restaurant (Kozhikode/Kochi)"],
    },
    "mumbai": {
      items: ["Iconic Mumbai Vada Pav with spicy garlic chutney", "Pav Bhaji with butter-toasted pav", "Bombay Grilled Sandwich & Bhel Puri", "Malvani Fish Thali", "Irani Chai with Bun Maska"],
      spots: ["Ashok Vada Pav (Kirti College, Dadar)", "Sardar Pav Bhaji (Tardeo)", "Kyani & Co. (Marine Lines)", "Gajalee Seafood", "Bade Miya (Colaba)"],
    },
    "hyderabad": {
      items: ["Hyderabadi Dum Biryani (Mutton & Chicken)", "Rich seasonal Haleem", "Irani Chai with Osmania Biscuits", "Mirchi ka Salan & Double ka Meetha", "Pathar ka Gosht"],
      spots: ["Hotel Shadab (Old City)", "Paradise Biryani", "Café Niloufer (Lakdikapul)", "Nimrah Café (Charminar)", "Bawarchi (RTC X Roads)"],
    },
    "bengaluru": {
      items: ["Crispy Masala Dosa with red chutney & pure ghee", "Steaming Idli-Vada with hot Sambar", "Authentic Filter Coffee", "Bisi Bele Bath", "Mangalorean Ghee Roast Seafood"],
      spots: ["Vidyarthi Bhavan (Gandhi Bazaar)", "CTR Shri Sagar (Malleshwaram)", "MTR (Mavalli Tiffin Room, Lalbagh)", "Brahmin's Coffee Bar", "Toit Brewpub (Indiranagar)"],
    },
    "kolkata": {
      items: ["Kolkata Kathi Rolls (Egg & Chicken)", "Macher Jhol (Hilsa/Rohu fish curry) with rice", "Puchka with tangy tamarind water", "Kosha Mangsho with soft Lucchi", "Fresh Rosogolla, Sandesh & Mishti Doi"],
      spots: ["Nizam's (New Market)", "Kewpie's (Elgin)", "KC Das & Balaram Mullick Sweets", "Peter Cat (Park Street)", "Golbari (Shyambazar)"],
    },
  };

  const data = FOOD_SPECIALTIES[slug] || FOOD_SPECIALTIES[city.name.toLowerCase()] || {
    items: [`Authentic regional thali of ${city.state}`, `Traditional street chaat & snacks in ${city.name}`, `Local sweets & regional morning breakfast`],
    spots: [`Local Old City bazaars of ${city.name}`, `Popular heritage sweets shops in ${city.name}`],
  };

  const spoken = `In ${city.name}, must-try dishes include ${data.items.slice(0, 3).join(", ")}. Great places to eat include ${data.spots.slice(0, 2).join(" and ")}.`;

  return {
    blocks: [
      {
        type: "text",
        text: `🍽️ Must-Try Food & Famous Dishes in **${city.name}** (${city.state}):`,
      },
      {
        type: "list",
        title: "Signature Local Delicacies",
        items: data.items,
      },
      {
        type: "list",
        title: "Recommended Eateries & Food Spots",
        items: data.spots,
      },
      {
        type: "links",
        links: [
          { kind: "maps", label: `🗺️ Search Restaurants in ${city.name} on Google Maps`, href: mapsSearchUrl(`Top restaurants in ${city.name}`) },
          ...(city.destSlug ? [{ kind: "destination" as const, label: `View ${city.name} Guide`, slug: city.destSlug }] : []),
        ],
      },
    ],
    suggestions: [
      `Places to visit in ${city.name}`,
      `Hotels in ${city.name}`,
      `Best time to visit ${city.name}`,
    ],
    spokenText: spoken,
  };
}

/**
 * Handle Hotels & Where to stay queries (e.g. "Hotels in Varanasi", "Where to stay in Goa")
 */
function handleHotelsQuery(city: CityLocation): AIReply {
  const STAY_AREAS: Record<string, { areas: string[]; advice: string }> = {
    "varanasi": {
      areas: ["Godowlia / Dashashwamedh Ghat (best for walking to ghats & Ganga Aarti)", "Assi Ghat (peaceful, yoga ashrams & student cafés)", "Cantonment Area (luxury 5-star hotels like Taj Ganges, quiet)"],
      advice: "Old city lanes near ghats are walk-only; auto-rickshaws cannot enter inner galis.",
    },
    "jaipur": {
      areas: ["Bani Park / MI Road (heritage stays close to railway station & markets)", "Pink City / Badi Choupad (inside walled city, close to Hawa Mahal)", "Amer Road / Kukas (luxury heritage fort resorts)"],
      advice: "Heritage havelis in Bani Park offer the best blend of royal charm and modern amenities.",
    },
    "taj-mahal-agra": {
      areas: ["Tajganj / Fatehabad Road (closest to Taj Mahal East Gate)", "Agra Cantt / Station Road (convenient for early morning train arrivals)", "Sadar Bazaar (central shopping and dining)"],
      advice: "Choose a hotel along Fatehabad Road for easy access to electric shuttles and restaurants.",
    },
    "agra": {
      areas: ["Tajganj / Fatehabad Road (closest to Taj Mahal East Gate)", "Agra Cantt / Station Road (convenient for early morning train arrivals)", "Sadar Bazaar (central shopping and dining)"],
      advice: "Choose a hotel along Fatehabad Road for easy access to electric shuttles and restaurants.",
    },
    "udaipur": {
      areas: ["Gangaur Ghat / Lal Ghat (Old City waterfront with stunning lake-view rooftop havelis)", "Fateh Sagar Lake Road (modern resorts, peaceful lakeside drives)", "City Palace Complex (luxury heritage hotels)"],
      advice: "Book a lake-view room near Gangaur Ghat for views of illuminated palaces across Lake Pichola.",
    },
    "goa": {
      areas: ["Palolem / Agonda (South Goa — quiet scenic beaches, yoga huts, relaxed vibe)", "Candolim / Calangute / Baga (North Goa — water sports, beach shacks, nightlife)", "Assagao / Vagator / Anjuna (trendy boutique villas, sunset cliffs, fusion cafés)"],
      advice: "Choose South Goa for tranquility or North Goa for non-stop beach action and dining.",
    },
    "manali": {
      areas: ["Old Manali (wooden bridge, bohemian cafés, apple orchards, backpacker hostels)", "Aleo / Left Bank (riverside resorts overlooking the roaring Beas River)", "Mall Road (convenient for market access and central taxi stand)"],
      advice: "Old Manali offers the best mountain village charm away from highway traffic.",
    },
    "delhi": {
      areas: ["Connaught Place / Janpath (central hub with direct metro connectivity to all lines)", "Aerocity (convenient for airport layovers, luxury hotels)", "South Delhi / Hauz Khas (cafés, green parks, heritage monuments)"],
      advice: "Stay within 500m of a Delhi Metro station for the fastest transit across the city.",
    },
  };

  const data = STAY_AREAS[city.destSlug || city.name.toLowerCase()] || {
    areas: [`Central city centre near ${city.name} main transit hubs`, `Heritage / tourist zone of ${city.name}`],
    advice: `Book stays near the major attractions or railway station in ${city.name}.`,
  };

  const spoken = `In ${city.name}, the best areas to stay are ${data.areas.slice(0, 2).join(" and ")}. ${data.advice}`;

  return {
    blocks: [
      {
        type: "text",
        text: `🏨 Where to Stay in **${city.name}** (${city.state}):\n\n${data.advice}`,
      },
      {
        type: "list",
        title: "Recommended Neighborhoods & Areas",
        items: data.areas,
      },
      {
        type: "links",
        links: [
          ...(city.destSlug ? [{ kind: "anchor" as const, label: `🏨 View Sample Hotels on ${city.name} Page`, href: `/destinations/${city.destSlug}#stay-near` }] : []),
          { kind: "maps", label: `🗺️ Explore Hotels in ${city.name} on Google Maps`, href: hotelsNearUrl(`Hotels in ${city.name}`) },
        ],
      },
    ],
    suggestions: [
      `Places to visit in ${city.name}`,
      `Food in ${city.name}`,
      `Best time to visit ${city.name}`,
    ],
    spokenText: spoken,
  };
}

/**
 * Handle Places to visit / Attractions in a destination
 */
function handlePlacesToVisitQuery(city: CityLocation): AIReply {
  const ATTRACTIONS_MAP: Record<string, string[]> = {
    "udaipur": ["Jag Mandir (Lake Garden Palace on Lake Pichola)", "City Palace of Udaipur", "Lake Pichola sunset boat cruise", "Saheliyon Ki Bari (Royal Maiden Gardens)", "Monsoon Palace (Sajjangarh) hilltop viewpoint", "Bagore Ki Haveli folk dance show", "Kumbhalgarh Fort & Ranakpur Jain Temple day trips"],
    "varanasi": ["Kashi Vishwanath Temple & Corridor", "Dashashwamedh Ghat Evening Ganga Aarti", "Assi Ghat morning Subah-e-Banaras yoga", "Sunrise Boat Ride (Assi to Manikarnika Ghat)", "Sarnath Buddhist Stupas & Archaeological Museum", "Ramnagar Fort across the river"],
    "jaipur": ["Amber Fort & Sheesh Mahal (Mirror Palace)", "Hawa Mahal (Palace of Winds)", "City Palace & Jantar Mantar Observatory", "Nahargarh Fort sunset ramparts", "Jal Mahal (Water Palace)", "Johari & Bapu Bazaar shopping"],
    "taj-mahal-agra": ["Taj Mahal at Sunrise (UNESCO World Heritage Site)", "Agra Fort (Mughal royal palace complex)", "Mehtab Bagh sunset view across Yamuna", "Itmad-ud-Daulah (Baby Taj)", "Fatehpur Sikri (Akbar's ghost city, 40 km)"],
    "agra": ["Taj Mahal at Sunrise (UNESCO World Heritage Site)", "Agra Fort (Mughal royal palace complex)", "Mehtab Bagh sunset view across Yamuna", "Itmad-ud-Daulah (Baby Taj)", "Fatehpur Sikri (Akbar's ghost city, 40 km)"],
    "delhi": ["Red Fort (Lal Qila)", "Qutub Minar (world's tallest brick minaret)", "Humayun's Tomb (Mughal garden tomb)", "India Gate & Kartavya Path", "Lotus Temple & Akshardham Temple", "Chandni Chowk Old Delhi food walk"],
    "goa": ["Palolem & Agonda Beaches (South Goa)", "Baga & Calangute beach shacks", "Basilica of Bom Jesus & Old Goa Churches (UNESCO)", "Fort Aguada & Chapora Fort", "Dudhsagar Waterfalls jungle safari", "Fontainhas Latin Quarter heritage walk"],
    "manali": ["Solang Valley (paragliding & snow sports)", "Atal Tunnel drive to Sissu waterfall (Lahaul)", "Hadimba Devi Temple & Van Vihar pine forest", "Old Manali wooden bridge cafés", "Jogini Waterfall trek", "Vashisht Hot Springs"],
    "amritsar": ["Sri Harmandir Sahib (The Golden Temple & Langar)", "Jallianwala Bagh National Memorial", "Wagah Border Beating Retreat Ceremony", "Partition Museum at Town Hall", "Gobindgarh Fort laser show"],
    "rishikesh": ["16 km White-Water Rafting on the Ganges", "Triveni Ghat & Parmarth Niketan Ganga Aarti", "The Beatles Ashram (Chaurasi Kutia)", "Neelkanth Mahadev mountain shrine", "Kunjapuri Sunrise Himalayan trek", "Cliff jumping & Bungee jumping at Mohan Chatti"],
    "haridwar": ["Har Ki Pauri Evening Ganga Aarti", "Mansa Devi & Chandi Devi ropeway temples", "Rajaji National Park jungle safari", "Ancient Maya Devi Temple & Kankhal ghats"],
    "kerala": ["Alleppey (Alappuzha) Overnight Houseboat Cruise", "Marari Beach white sand palms", "Kumarakom Bird Sanctuary on Vembanad Lake", "Munnar Tea Plantations & Mattupetty Dam", "Fort Kochi Chinese Fishing Nets & Jew Town"],
  };

  const list = ATTRACTIONS_MAP[city.destSlug || city.name.toLowerCase()] || [
    `Historic monuments and heritage landmarks of ${city.name}`,
    `Scenic riverfront / natural landscapes in ${city.name}`,
    `Vibrant cultural bazaars and local food streets in ${city.name}`,
  ];

  const spoken = `Top places to visit in ${city.name} include ${list.slice(0, 3).join(", ")}.`;

  return {
    blocks: [
      {
        type: "text",
        text: `🏛️ Top Places to Visit in **${city.name}** (${city.state}):`,
      },
      {
        type: "list",
        title: "Must-See Attractions & Highlights",
        items: list,
      },
      {
        type: "links",
        links: [
          ...(city.destSlug ? [{ kind: "destination" as const, label: `Open Complete ${city.name} Guide`, slug: city.destSlug }] : []),
          { kind: "maps", label: `🗺️ View Attractions in ${city.name} on Google Maps`, href: mapsSearchUrl(`Top tourist attractions in ${city.name}`) },
        ],
      },
    ],
    suggestions: [
      `Hotels in ${city.name}`,
      `Food in ${city.name}`,
      `How to reach ${city.name}`,
    ],
    spokenText: spoken,
  };
}

/**
 * Handle Best time to visit queries
 */
function handleBestTimeQuery(city: CityLocation): AIReply {
  const BEST_TIMES: Record<string, { season: string; details: string }> = {
    "kashmir": { season: "March to October (Gardens) & Dec to Feb (Snow)", details: "Spring & summer (April–June) for blooming Mughal gardens and shikaras; December–February for snow at Gulmarg." },
    "manali": { season: "April to June (Summer) & Dec to Feb (Snow)", details: "April to June offers pleasant 15°C–25°C weather and paragliding; December to February is peak snow season in Solang and Sissu." },
    "shimla": { season: "March to June & Dec to Jan (Snow)", details: "Pleasant colonial hill weather in summer; snowfall in winter months." },
    "goa": { season: "November to February", details: "Sunny breezy beach weather with active water sports and nightlife. Monsoon (June–Aug) is lush but sea swimming is closed." },
    "jaipur": { season: "October to March", details: "Comfortable 20°C–25°C days, ideal for fort walking. Avoid May–June desert heat." },
    "udaipur": { season: "September to March", details: "Lakes are full after the monsoon and winter days are sunny and pleasant." },
    "varanasi": { season: "October to March", details: "Pleasing weather for walking the ghats. Dev Deepawali in November is spectacular." },
    "taj-mahal-agra": { season: "October to March", details: "Clear sunrise views and comfortable temperatures for monument exploration. Taj is closed on Fridays." },
    "agra": { season: "October to March", details: "Clear sunrise views and comfortable temperatures for monument exploration. Taj is closed on Fridays." },
    "kerala": { season: "September to March", details: "Calm backwaters and sunny skies. Monsoon (June–August) is popular for Ayurvedic wellness retreats." },
    "delhi": { season: "October to March", details: "Pleasant autumn and winter months for outdoor heritage sightseeing." },
    "amritsar": { season: "October to March", details: "Pleasant 10°C–25°C days for exploring the Golden Temple and Wagah Border." },
    "rishikesh": { season: "September to June", details: "Rafting is open from mid-September to June (closed in monsoon July–Aug)." },
  };

  const data = BEST_TIMES[city.destSlug || city.name.toLowerCase()] || {
    season: "October to March",
    details: `Winter months (October to March) offer the most pleasant weather for sightseeing in ${city.name}.`,
  };

  const spoken = `The best time to visit ${city.name} is ${data.season}. ${data.details}`;

  return {
    blocks: [
      {
        type: "text",
        text: `🗓️ Best Time to Visit **${city.name}** (${city.state}):\n\n• **Ideal Months:** **${data.season}**\n• **Weather Overview:** ${data.details}`,
      },
      {
        type: "links",
        links: [
          ...(city.destSlug ? [{ kind: "destination" as const, label: `Explore ${city.name} Page`, slug: city.destSlug }] : []),
        ],
      },
    ],
    suggestions: [
      `Places to visit in ${city.name}`,
      `Hotels in ${city.name}`,
      `Food in ${city.name}`,
    ],
    spokenText: spoken,
  };
}

/**
 * Handle Trip Cost & Budget questions
 */
function handleCostQuery(city: CityLocation, days: number = 3, people: number = 2, budgetLimit?: number): AIReply {
  const nights = Math.max(days - 1, 1);
  const rooms = Math.ceil(people / 2);

  const roomRate = 1400; // ₹ per room per night
  const foodPerPersonDay = 850; // ₹ per person per day
  const localTransportDay = 250; // ₹ per person per day
  const entriesDay = 300; // ₹ per person per day

  let stayCost = roomRate * rooms * nights;
  let foodCost = foodPerPersonDay * people * days;
  let localCost = localTransportDay * people * days;
  let activityCost = entriesDay * people * days;

  if (budgetLimit && budgetLimit > 0) {
    const raw = stayCost + foodCost + localCost + activityCost;
    if (raw > budgetLimit * 0.9) {
      const factor = Math.max((budgetLimit * 0.9) / raw, 0.4);
      stayCost = Math.round(stayCost * factor);
      foodCost = Math.round(foodCost * factor);
      localCost = Math.round(localCost * factor);
      activityCost = Math.round(activityCost * factor);
    }
  }

  const subtotal = stayCost + foodCost + localCost + activityCost;
  const buffer = Math.round(subtotal * 0.1);
  const total = subtotal + buffer;
  const perPerson = Math.round(total / people);

  const spoken = `An estimated ${days}-day trip to ${city.name} for ${people} traveller${people > 1 ? "s" : ""} costs approximately ${inr(total)} in total, or around ${inr(perPerson)} per person including stay, food, and local travel.`;

  return {
    blocks: [
      {
        type: "text",
        text: `💰 Estimated Budget for **${city.name}** (${days} Days · ${people} Traveller${people > 1 ? "s" : ""}):`,
      },
      {
        type: "budget",
        rows: [
          { label: `Hotel Stay (${rooms} Room${rooms > 1 ? "s" : ""} × ${nights} Night${nights > 1 ? "s" : ""})`, value: inr(stayCost) },
          { label: `Food & Meals (${people} People × ${days} Days)`, value: inr(foodCost) },
          { label: `Local Transport (Autos, Cabs, Metro)`, value: inr(localCost) },
          { label: `Monument Entries & Activities`, value: inr(activityCost) },
          { label: `Emergency / Miscellaneous Buffer (10%)`, value: inr(buffer) },
        ],
        total: `Total Estimated Cost ≈ ${inr(total)} (${inr(perPerson)} / person)`,
        note: "Note: Intercity flights or long-distance trains are separate based on your departure city.",
      },
      {
        type: "links",
        links: [
          { kind: "planner", label: "🧮 Customise Details in AI Planner (Live Route & Travel Fare)" },
          ...(city.destSlug ? [{ kind: "destination" as const, label: `View ${city.name} Guide`, slug: city.destSlug }] : []),
        ],
      },
    ],
    suggestions: [
      `Places to visit in ${city.name}`,
      `Hotels in ${city.name}`,
      `Food in ${city.name}`,
    ],
    spokenText: spoken,
  };
}

/**
 * Handle Trip Planning / Itinerary
 */
function handleItineraryQuery(city: CityLocation, days: number = 3, people: number = 2, budget?: number): AIReply {
  const places = handlePlacesToVisitQuery(city);
  const rawAttractions = places.blocks.find((b) => b.type === "list" && b.title?.includes("Must-See")) as { items: string[] } | undefined;
  const highlights = rawAttractions?.items || [`Main monument of ${city.name}`, `Heritage walk in ${city.name}`, `Local food bazaar in ${city.name}`];

  const dayRows = Array.from({ length: days }, (_, i) => {
    const dNum = i + 1;
    const items: string[] = [];
    if (dNum === 1) items.push("Arrival, hotel check-in & freshen up");
    items.push(`Visit: ${highlights[(i * 2) % highlights.length]}`);
    if ((i * 2 + 1) < highlights.length + 2) items.push(`Explore: ${highlights[(i * 2 + 1) % highlights.length]}`);
    items.push(`Evening: Sunset stroll & sample local street food`);
    if (dNum === days && days > 1) items.push("Souvenir shopping & departure");
    return { title: `Day ${dNum}${dNum === 1 ? " · Arrival" : dNum === days ? " · Departure" : ""}`, items };
  });

  const cost = handleCostQuery(city, days, people, budget);
  const costBlock = cost.blocks.find((b) => b.type === "budget");

  const spoken = `Here is a custom ${days}-day itinerary for ${city.name} for ${people} travellers. Total estimated budget is around ${costBlock && costBlock.type === "budget" ? costBlock.total : "reasonable mid-range spend"}.`;

  return {
    blocks: [
      {
        type: "text",
        text: `🧭 **${days}-Day Itinerary for ${city.name}** (${people} Traveller${people > 1 ? "s" : ""}${budget ? ` within ${inr(budget)}` : ""}):`,
      },
      { type: "itinerary", days: dayRows },
      ...(costBlock ? [costBlock] : []),
      {
        type: "links",
        links: [
          ...(city.destSlug ? [{ kind: "destination" as const, label: `Explore ${city.name} Page`, slug: city.destSlug }] : []),
          { kind: "planner", label: "🧮 Fine-tune Route & Costs in AI Planner" },
        ],
      },
    ],
    suggestions: [
      `Food in ${city.name}`,
      `Hotels in ${city.name}`,
      `Best time to visit ${city.name}`,
    ],
    spokenText: spoken,
  };
}

// ---------------------------------------------------------------------------
// 4. Main Smart Router
// ---------------------------------------------------------------------------

export const STARTERS = [
  "How many kilometers from Kanpur to Varanasi?",
  "How can I reach Varanasi from Kanpur?",
  "Places to visit in Udaipur",
  "Food in Amritsar",
  "Hotels in Jaipur",
  "Budget for 3 days in Goa for 2 people",
];

export function getTravelMateReply(rawQuery: string): AIReply {
  const query = rawQuery.trim();
  const lower = query.toLowerCase();

  // Helper matching
  const has = (...words: string[]) => words.some((w) => lower.includes(w));

  // 1. Basic greetings & capability queries
  if (/^(hi|hii+|hello+|hey|namaste|hola|yo)\b/i.test(lower) || has("good morning", "good evening")) {
    return {
      blocks: [
        { type: "text", text: "Namaste! 🙏 I'm TravelMate AI, your smart India travel assistant." },
        {
          type: "list",
          title: "Ask me anything specific",
          items: [
            "Distance & Travel Time (e.g. 'How many kilometers from Kanpur to Varanasi?')",
            "How to Reach / Routes (e.g. 'How can I reach Varanasi from Kanpur?')",
            "Places to Visit & Attractions (e.g. 'Tell me about Jag Mandir' or 'Places in Udaipur')",
            "Budget & Trip Costs (e.g. 'Cost for 3 days in Jaipur for 2 people')",
            "Local Food & Delicacies (e.g. 'Famous food in Amritsar')",
            "Where to Stay & Hotels (e.g. 'Best hotels in Varanasi')",
            "Best time to visit & Weather (e.g. 'Best time to visit Manali')",
          ],
        },
      ],
      suggestions: STARTERS.slice(0, 4),
      spokenText: "Namaste! I am TravelMate AI. Ask me about distances, routes, travel times, budgets, food, or attractions anywhere in India.",
    };
  }

  if (has("thank", "dhanyawad", "shukriya")) {
    return {
      blocks: [{ type: "text", text: "You're very welcome! 🧳 Wishing you safe and unforgettable travels across India. Feel free to ask anytime!" }],
      suggestions: STARTERS.slice(0, 3),
      spokenText: "You are very welcome! Wishing you safe and happy travels.",
    };
  }

  // 2. Extract Route Entities (from -> to)
  const routeExtraction = extractOriginAndDestination(query);
  const fromCity = routeExtraction.fromCity;
  const toCity = routeExtraction.toCity;

  // Check specific attraction names
  const KNOWN_ATTRACTIONS = [
    "jag mandir", "lake pichola", "city palace", "saheliyon ki bari", "monsoon palace", "bagore ki haveli",
    "kumbhalgarh", "ranakpur", "amber fort", "hawa mahal", "jantar mantar", "nahargarh", "jal mahal",
    "taj mahal", "agra fort", "mehtab bagh", "itmad-ud-daulah", "fatehpur sikri", "akbar's tomb",
    "kashi vishwanath", "dashashwamedh ghat", "assi ghat", "sarnath", "ramnagar fort", "manikarnika",
    "red fort", "qutub minar", "humayun's tomb", "india gate", "lotus temple", "akshardham",
    "golden temple", "jallianwala bagh", "wagah border", "partition museum",
    "solang valley", "atal tunnel", "hadimba", "rohtang pass", "jogini",
    "beatles ashram", "triveni ghat", "parmarth niketan", "neelkanth mahadev",
  ];

  const matchedAttraction = KNOWN_ATTRACTIONS.find((a) => lower.includes(a));

  // Check if query is about Distance
  const isDistanceQuery = has("kilometer", "kilometre", "km", "distance", "how far", "kitna door", "kitne km");
  // Check if query is about How to reach / Route
  const isReachQuery = has("how to reach", "how can i reach", "how to go", "how do i reach", "route", "way to reach", "transport", "train from", "bus from", "drive from", "kaise jaye", "kaise pahuche");
  // Check if query is about Travel time
  const isTimeQuery = has("how long", "travel time", "how much time", "kitna time", "kitne ghante", "duration", "driving time");
  // Check if query is about Cost / Budget
  const isCostQuery = has("cost", "budget", "price", "expense", "how much money", "kitna kharcha", "package", "fare");
  // Check if query is about Food
  const isFoodQuery = has("food", "eat", "dish", "dishes", "cuisine", "famous food", "what to eat", "street food", "khana");
  // Check if query is about Hotels / Stay
  const isHotelQuery = has("hotel", "stay", "resort", "where to stay", "hostel", "accommodation", "homestay");
  // Check if query is about Places / Attractions
  const isPlacesQuery = has("places to visit", "places in", "attraction", "what to see", "sightseeing", "top places", "famous places", "jagah", "ghoomne");
  // Check if query is about Best time / Weather
  const isBestTimeQuery = has("best time", "when to visit", "when should i go", "weather", "temperature", "season", "climate");
  // Check if query is about Plan / Itinerary
  const isPlanQuery = has("plan", "itinerary", "days trip", "day trip", "tour plan", "schedule");

  // A. If two cities are mentioned and query is Distance / Route / Time
  if (fromCity && toCity) {
    if (isDistanceQuery) return handleDistanceQuery(fromCity, toCity);
    if (isReachQuery) return handleHowToReachQuery(fromCity, toCity);
    if (isTimeQuery) return handleTravelTimeQuery(fromCity, toCity);
    // Default for two cities is Route & Distance overview
    return handleHowToReachQuery(fromCity, toCity);
  }

  // B. If one city is mentioned with a destination
  const targetCity = toCity || fromCity || (matchedAttraction ? findCity(matchedAttraction) : null);

  // If a specific famous attraction is queried (e.g. "Jag Mandir", "Tell me about Amber Fort")
  if (matchedAttraction && (!targetCity || has("about", "details", "info", "tell me", "what is", "visit", matchedAttraction))) {
    return handleSpecificAttraction(matchedAttraction, targetCity);
  }

  if (targetCity) {
    // Parse days & people if any
    let days = 3;
    const daysMatch = /(\d{1,2})\s*(?:days?|nights?|din)\b/i.exec(lower);
    if (daysMatch && daysMatch[1]) days = Math.max(1, Math.min(Number(daysMatch[1]), 21));

    let people = 2;
    const peopleMatch = /(\d{1,2})\s*(?:people|persons?|adults?|guests?|friends?|pax)\b/i.exec(lower);
    if (peopleMatch && peopleMatch[1]) people = Math.max(1, Math.min(Number(peopleMatch[1]), 20));
    if (/\b(solo|alone)\b/i.test(lower)) people = 1;
    if (/\b(couple|honeymoon|wife|husband)\b/i.test(lower)) people = 2;

    let budget: number | undefined;
    const budgetMatch = /(?:₹|rs\.?|inr)?\s*([\d,]+)\s*(k|thousand|lakh|lac)?/i.exec(lower);
    if (budgetMatch && budgetMatch[1]) {
      const num = Number(budgetMatch[1].replace(/,/g, ""));
      const unit = budgetMatch[2]?.toLowerCase();
      const mult = !unit ? 1 : unit.startsWith("k") || unit.startsWith("thous") ? 1000 : 100000;
      if (num * mult > 500 && (num * mult < 1900 || num * mult > 2100)) budget = num * mult;
    }

    if (isFoodQuery) return handleFoodQuery(targetCity);
    if (isHotelQuery) return handleHotelsQuery(targetCity);
    if (isBestTimeQuery) return handleBestTimeQuery(targetCity);
    if (isPlacesQuery) return handlePlacesToVisitQuery(targetCity);
    if (isCostQuery && !isPlanQuery) return handleCostQuery(targetCity, days, people, budget);
    if (isPlanQuery || isCostQuery) return handleItineraryQuery(targetCity, days, people, budget);
    if (isReachQuery || isDistanceQuery) {
      return {
        blocks: [
          {
            type: "text",
            text: `🚌 Connectivity to **${targetCity.name}** (${targetCity.state}):\n\n• **Main Railway Station:** ${targetCity.railStation || targetCity.name + " Junction"}\n• **Nearest Airport:** ${targetCity.airport || "Connected via nearby major hubs"}\n• **Major Highway:** ${targetCity.highway || "National Highway network"}`,
          },
          {
            type: "text",
            text: "💡 *Tip: Tell me your starting city (e.g. 'How to reach " + targetCity.name + " from Kanpur') and I'll calculate exact distance, driving time, and train routes!*",
          },
          {
            type: "links",
            links: [
              ...(targetCity.destSlug ? [{ kind: "destination" as const, label: `Open ${targetCity.name} Full Guide`, slug: targetCity.destSlug }] : []),
              { kind: "planner", label: "🧮 Open AI Route & Cost Planner" },
            ],
          },
        ],
        suggestions: [
          `Places to visit in ${targetCity.name}`,
          `Hotels in ${targetCity.name}`,
          `Food in ${targetCity.name}`,
        ],
        spokenText: `${targetCity.name} is well connected by rail through ${targetCity.railStation || targetCity.name} and by road. Tell me your starting location for exact travel routes.`,
      };
    }

    // Default overview for the city
    return handlePlacesToVisitQuery(targetCity);
  }

  // Fallback for general travel exploration
  const topPicks = ["Udaipur", "Varanasi", "Jaipur", "Agra", "Goa", "Kashmir", "Kerala", "Manali"];
  return {
    blocks: [
      {
        type: "text",
        text: `I'm here to help with your India travel plans! 🗺️ Try asking specific questions like:\n\n• **"How many kilometers from Kanpur to Varanasi?"**\n• **"How can I reach Varanasi from Kanpur?"**\n• **"Tell me about Jag Mandir in Udaipur"**\n• **"Famous food in Amritsar"**\n• **"Budget for 3 days in Jaipur for 2 people"**`,
      },
      {
        type: "list",
        title: "Featured Destinations",
        items: topPicks.map((p) => `Explore ${p}`),
      },
    ],
    suggestions: STARTERS.slice(0, 4),
    spokenText: "I can help you calculate distances, find train and road routes, recommend hotels, food, and attractions across India. What would you like to know?",
  };
}
