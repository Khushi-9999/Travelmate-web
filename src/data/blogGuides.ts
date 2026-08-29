/**
 * Structured, destination-specific travel-guide data for blog detail pages.
 *
 * Each guide contains destination-specific practical details:
 * - Overview
 * - How to reach
 * - Nearest railway stations & airports
 * - Best time to visit
 * - Opening / closing timings
 * - Ticket information & fees
 * - Important rules, dress codes & restrictions
 * - Things to carry & things to avoid
 * - Safety tips
 * - Local transportation
 * - Approximate travel time
 * - Nearby attractions & places
 * - Food & local specialties
 * - Common mistakes to avoid
 * - Useful tips for saving time & avoiding crowds
 */

export interface BlogGuide {
  slug: string;
  overview: string;
  reach: string[];
  stations: string[];
  bestTime: string[];
  timings: string[];
  tickets: string[];
  entryRules: string[];
  carry: string[];
  avoid: string[];
  safety: string[];
  localTransport: string[];
  travelTime: string[];
  nearby: string[];
  food: string[];
  mistakes: string[];
  tips: string[];
}

export interface TravelBlogMeta {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author_name: string;
  author_avatar: string;
  cover_image: string;
  category: string;
  tags: string[];
  read_time: number;
  published_at: string;
  featured: boolean;
}

export const FALLBACK_BLOGS: TravelBlogMeta[] = [
  {
    id: "blog-1",
    slug: "taj-mahal-sunrise-guide",
    title: "Seeing the Taj Mahal at Sunrise: A Practical Guide",
    excerpt: "How to plan a sunrise visit to the Taj Mahal — tickets, gates, timings and the details most first-timers miss.",
    content: "The Taj Mahal changes colour through the day, and at sunrise the marble shifts from a soft grey-pink to warm ivory in about twenty minutes. That short window is the single best reason to set an alarm for 5 am in Agra.\n\nBuy tickets online in advance. The East Gate usually has the shortest queue at dawn, and the ticket counter there opens before the monument itself. Remember the Taj Mahal is closed every Friday, so build your Agra itinerary around that.\n\nCarry as little as possible. Tripods, drones, food, large bags and anything sharp are not allowed inside, and the cloakroom queue can cost you the light. A phone, a water bottle and your ticket are enough.\n\nAfter the Taj, most visitors head straight to Agra Fort, but Mehtab Bagh across the river is the quieter choice — it frames the mausoleum from the north bank with almost no crowd. Round the morning off with bedai and jalebi in the old city, and pick up a box of Agra petha before you leave.",
    author_name: "Ananya Sharma",
    author_avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Taj_Mahal_%28Edited%29.jpeg",
    category: "Guides",
    tags: ["Agra", "Taj Mahal", "Uttar Pradesh", "Heritage"],
    read_time: 6,
    published_at: "2026-08-23T06:00:00.000Z",
    featured: true,
  },
  {
    id: "blog-2",
    slug: "varanasi-ghats-first-timer",
    title: "A First-Timer's Morning on the Ghats of Varanasi",
    excerpt: "Boat rides, aarti timings, temple etiquette and where to eat in the oldest living city on the Ganga.",
    content: "Varanasi rewards early risers. Book a boat at Assi Ghat for around 5:30 am and drift north as the city wakes: pilgrims bathing, wrestlers training on the steps, laundry snapping in the wind at Dhobi Ghat.\n\nAgree the boat fare before you step in, and expect to pay per boat rather than per person. A shared boat at dawn is one of the cheapest great experiences in India.\n\nIn the evening, the Ganga Aarti at Dashashwamedh Ghat draws a big crowd. Arrive 45 minutes early for a seat on the steps, or hire a boat and watch from the water. At Kashi Vishwanath, phones and bags are not permitted inside, and the free lockers fill up quickly.\n\nEat well between the two: kachori-sabzi for breakfast near Godowlia, tamatar chaat in the afternoon, and a clay-cup lassi you will still be thinking about weeks later. If you have half a day spare, Sarnath is only about 10 km away and is peaceful in a way the ghats never are.",
    author_name: "Rohit Verma",
    author_avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1600px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg",
    category: "City Guides",
    tags: ["Varanasi", "Ganga", "Uttar Pradesh", "Spiritual"],
    read_time: 7,
    published_at: "2026-08-18T06:00:00.000Z",
    featured: true,
  },
  {
    id: "blog-3",
    slug: "rajasthan-golden-triangle-week",
    title: "Delhi, Agra, Jaipur: A Realistic One-Week Golden Triangle",
    excerpt: "A week-long route through India's most famous circuit that leaves room to actually enjoy it.",
    content: "The Golden Triangle can be rushed in four days, but a week turns it from a checklist into a trip.\n\nDays 1-2, Delhi. Split the city into old and new: Jama Masjid, Chandni Chowk and the Red Fort on one day; Humayun's Tomb, Qutub Minar and Lodhi Garden on the next. Use the Metro — it is faster than any cab in peak hours.\n\nDays 3-4, Agra. Take an early train down the Yamuna Expressway line, see the Taj at sunrise the next morning, then Agra Fort, Itmad-ud-Daulah and Mehtab Bagh. If you have an extra half day, Fatehpur Sikri is worth the 40 km detour.\n\nDays 5-7, Jaipur. Amber Fort early in the morning, then City Palace, Jantar Mantar and Hawa Mahal at your own pace. Buy the composite ticket — it covers most of these and pays for itself. Keep the last evening free for Johari Bazaar and a proper Rajasthani thali.\n\nTravel between cities by train where you can. It is cheaper, more comfortable and far more punctual than the highway in fog season.",
    author_name: "Meera Iyer",
    author_avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1600px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
    category: "Itineraries",
    tags: ["Delhi", "Agra", "Jaipur", "Rajasthan"],
    read_time: 8,
    published_at: "2026-08-12T06:00:00.000Z",
    featured: true,
  },
  {
    id: "blog-4",
    slug: "rishikesh-rafting-yoga",
    title: "Rishikesh: Rafting in the Morning, Yoga by Evening",
    excerpt: "How to combine white water on the Ganga with an ashram stay, and when to go.",
    content: "Rishikesh manages to be two towns at once. North of Lakshman Jhula it is cafés, drum circles and rafting agencies; around Parmarth Niketan it is bells, chanting and the evening Ganga Aarti at Triveni Ghat.\n\nRafting runs roughly from September to June and shuts during the monsoon. The standard 16 km stretch from Shivpuri is the sweet spot for first-timers, with rapids graded up to III. Only book with an operator registered with the Uttarakhand tourism department, and check that helmets and life jackets are properly fitted.\n\nFor yoga, decide whether you want a drop-in class or a residential course. Ashrams generally expect early mornings, simple vegetarian food and a no-alcohol rule that applies across the town anyway.\n\nLeave a morning for the ride up to Neelkanth Mahadev, and an evening free for nothing at all except sitting on the steps and watching the river go by.",
    author_name: "Kabir Rawat",
    author_avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg/1600px-Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg",
    category: "Adventure",
    tags: ["Rishikesh", "Uttarakhand", "Rafting", "Yoga"],
    read_time: 6,
    published_at: "2026-08-06T06:00:00.000Z",
    featured: false,
  },
  {
    id: "blog-5",
    slug: "kerala-backwaters-houseboat",
    title: "Kerala Backwaters: Choosing the Right Houseboat",
    excerpt: "What to check before you book a kettuvallam in Alappuzha, and how to spend the 24 hours on board.",
    content: "A houseboat night on the Vembanad backwaters is Kerala's signature experience, and the difference between a great one and a disappointing one comes down to a few practical choices.\n\nCheck the licence. Registered boats display a green or gold certification for waste handling. Ask whether the boat anchors overnight in an open lake or beside a village — the second is quieter and gets you closer to daily backwater life.\n\nMost cruises run from around noon to 9 am the next morning. Meals are usually included and cooked on board: karimeen fried in banana leaf, red rice, thoran and a fish curry that will spoil you for the rest of the trip.\n\nIf a full houseboat is beyond budget, take the government ferry from Alappuzha to Kottayam. It is a few hours through the same canals for the price of a coffee.\n\nKumarakom, about 35 km away, makes a good second base, especially for the bird sanctuary in the early morning.",
    author_name: "Nisha Menon",
    author_avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/e/ee/House_Boat_DSW.jpg",
    category: "Guides",
    tags: ["Kerala", "Alappuzha", "Backwaters", "Houseboat"],
    read_time: 7,
    published_at: "2026-07-30T06:00:00.000Z",
    featured: false,
  },
  {
    id: "blog-6",
    slug: "amritsar-golden-temple-langar",
    title: "Amritsar in 48 Hours: Golden Temple, Langar and Wagah",
    excerpt: "A short, well-paced two days in Amritsar, including the world's largest free community kitchen.",
    content: "Two days is enough for Amritsar if you plan around three fixed points: the Golden Temple at night, the Wagah ceremony at sunset, and one long slow meal.\n\nStart at Harmandir Sahib after dark, when the gilded sanctum reflects in the sarovar and the crowds thin. Heads must be covered and shoes left at the free counters. Come back at dawn for a completely different mood.\n\nDo not skip the langar. Volunteers serve tens of thousands of free meals every day, and joining the queue, eating on the floor and washing your own steel plate is as much a part of the visit as the architecture.\n\nGive the afternoon to Jallianwala Bagh and the Partition Museum, which sit minutes apart and are heavy in the way they should be.\n\nFor Wagah, leave by mid-afternoon and reach two hours before the ceremony for a decent seat. Then come back and eat an Amritsari kulcha with white butter, followed by lassi in a glass you can barely lift.",
    author_name: "Simran Kaur",
    author_avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/1600px-The_Golden_Temple_of_Amrithsar_7.jpg",
    category: "City Guides",
    tags: ["Amritsar", "Punjab", "Golden Temple", "Food"],
    read_time: 6,
    published_at: "2026-07-23T06:00:00.000Z",
    featured: false,
  },
  {
    id: "blog-7",
    slug: "himachal-manali-shimla-road-trip",
    title: "Shimla to Manali by Road: What to Expect",
    excerpt: "Route notes, stops and seasonal warnings for one of India's most popular mountain drives.",
    content: "The drive from Shimla to Manali is about 250 km and takes seven to nine hours depending on the season and the state of the roads. It is not a distance problem; it is a mountain-road problem.\n\nTwo routes are common. Via Mandi on NH-3 is faster and better surfaced. Via Kullu's older road is slower but prettier through the apple belt around Narkanda.\n\nBreak the drive. Narkanda for Hatu Peak, Sundernagar or Mandi for lunch, and Kullu for the river valley. Aim to start before 7 am so you are not driving the last stretch in the dark.\n\nIn winter, snow can close sections beyond Narkanda with little notice, and in the monsoon landslides are a genuine risk on this corridor. Check road status the night before, keep a buffer day, and do not plan to arrive on a tight schedule.\n\nOnce in Manali, the Atal Tunnel puts Lahaul within a day trip, and Solang Valley is 13 km up the road for paragliding.",
    author_name: "Aditya Thakur",
    author_avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/0/03/Manali_City.jpg",
    category: "Road Trips",
    tags: ["Himachal Pradesh", "Manali", "Shimla", "Mountains"],
    read_time: 7,
    published_at: "2026-07-16T06:00:00.000Z",
    featured: false,
  },
  {
    id: "blog-8",
    slug: "india-budget-travel-tips",
    title: "Travelling India on a Real Budget: Trains, Stays and Food",
    excerpt: "Honest numbers and habits that keep an Indian trip affordable without making it miserable.",
    content: "India can be travelled cheaply, but the savings come from a few structural decisions rather than from haggling over every rupee.\n\nTrains are the biggest lever. Sleeper and 3AC classes on overnight routes save you both a night's accommodation and a day of travel time. Book as early as the reservation window opens — fares are fixed, but availability is not.\n\nFor stays, guesthouses and government tourism lodges are consistently better value than mid-range hotels, especially in pilgrimage towns where the competition is fierce. Rooms are often cheaper if you book directly by phone.\n\nEat where there is a queue of locals. A thali is usually the cheapest complete meal on any menu and the most reliably fresh.\n\nBudget separately for transport and for daily spending. Travel between cities is a one-off cost driven by distance and mode; food, stay and local transport are per-day costs driven by how you live. Mixing them up is the fastest way to get an unrealistic trip estimate.",
    author_name: "Priya Nair",
    author_avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/7/75/India_Gate_%28All_India_War_Memorial%29.jpg",
    category: "Tips",
    tags: ["Budget", "Trains", "Food", "Planning"],
    read_time: 8,
    published_at: "2026-07-08T06:00:00.000Z",
    featured: false,
  },
  {
    id: "blog-9",
    slug: "udaipur-lake-palace-guide",
    title: "Udaipur: City of Lakes, Heritage Havelis & Royal Ghats",
    excerpt: "Complete guide to exploring Lake Pichola, City Palace, Jag Mandir island, and sunset vantage points in Udaipur.",
    content: "Udaipur is Rajasthan's most romantic and scenic destination. Centered around Lake Pichola, the city offers magnificent marble palaces, narrow heritage haveli alleys, and breathtaking sunset reflections over the Aravalli hills.\n\nStart your morning at the sprawling City Palace complex before the tour groups arrive. In the afternoon, board a boat to Jag Mandir island where Mughal Prince Khurram sought refuge in 1623. In the evening, head to Gangaur Ghat or Ambrai Ghat to watch the palace facades light up against the dark water.\n\nTry authentic Dal Baati Churma at Natraj Dining Hall and sample Mirchi Vada near Jagdish Chowk.",
    author_name: "Karan Singh Mewar",
    author_avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Lake_Pichola%2C_Udaipur.jpg/1280px-Lake_Pichola%2C_Udaipur.jpg",
    category: "City Guides",
    tags: ["Udaipur", "Rajasthan", "Lakes", "Palaces", "Heritage"],
    read_time: 7,
    published_at: "2026-08-20T06:00:00.000Z",
    featured: true,
  },
  {
    id: "blog-10",
    slug: "goa-beaches-heritage-guide",
    title: "Goa Beyond the Tourist Shacks: North vs South Goa",
    excerpt: "How to choose between North Goa's vibrant nightlife and South Goa's pristine calm, plus heritage Latin quarter walks.",
    content: "Goa is far more than crowded beach shacks. Splitting your trip between North and South Goa reveals two distinct worlds.\n\nSouth Goa (Palolem, Agonda, Cavelossim) offers peaceful white sand coves, dolphin boat trips, and eco-cottages surrounded by swaying coconut palms.\n\nNorth Goa (Anjuna, Vagator, Assagao) is the hub for clifftop sunset bars, vibrant night markets, and heritage Portuguese villas turned into gourmet fusion cafés.\n\nDo not miss the UNESCO-listed Basilica of Bom Jesus in Old Goa and a heritage walking tour through Fontainhas, the colorful Latin Quarter of Panaji.",
    author_name: "Francis D'Souza",
    author_avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    cover_image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Goa_Beach.jpg/1280px-Goa_Beach.jpg",
    category: "Guides",
    tags: ["Goa", "Beaches", "Heritage", "South Goa", "North Goa"],
    read_time: 7,
    published_at: "2026-08-15T06:00:00.000Z",
    featured: true,
  },
];

export const DESTINATION_BLOG_SLUG_MAP: Record<string, string> = {
  "varanasi": "varanasi-ghats-first-timer",
  "banaras": "varanasi-ghats-first-timer",
  "kashi": "varanasi-ghats-first-timer",
  "taj-mahal-agra": "taj-mahal-sunrise-guide",
  "agra": "taj-mahal-sunrise-guide",
  "taj-mahal": "taj-mahal-sunrise-guide",
  "jaipur": "rajasthan-golden-triangle-week",
  "delhi": "rajasthan-golden-triangle-week",
  "rajasthan": "rajasthan-golden-triangle-week",
  "rishikesh": "rishikesh-rafting-yoga",
  "kerala": "kerala-backwaters-houseboat",
  "alleppey": "kerala-backwaters-houseboat",
  "alappuzha": "kerala-backwaters-houseboat",
  "amritsar": "amritsar-golden-temple-langar",
  "golden-temple": "amritsar-golden-temple-langar",
  "manali": "himachal-manali-shimla-road-trip",
  "shimla": "himachal-manali-shimla-road-trip",
  "himachal": "himachal-manali-shimla-road-trip",
  "budget": "india-budget-travel-tips",
  "budget-travel": "india-budget-travel-tips",
  "udaipur": "udaipur-lake-palace-guide",
  "goa": "goa-beaches-heritage-guide",
  "kashmir": "kashmir-valley-dal-lake-guide",
  "mumbai": "mumbai-heritage-coastal-guide",
  "hyderabad": "hyderabad-nizami-heritage-guide",
  "kolkata": "kolkata-colonial-cultural-guide",
  "bengaluru": "bengaluru-gardens-food-guide",
  "haridwar": "haridwar-ganga-aarti-guide",
  "ayodhya": "ayodhya-sacred-saryu-guide",
  "mathura": "mathura-vrindavan-pilgrimage-guide",
  "vrindavan": "mathura-vrindavan-pilgrimage-guide",
};

export const BLOG_GUIDES: Record<string, BlogGuide> = {
  "taj-mahal-sunrise-guide": {
    slug: "taj-mahal-sunrise-guide",
    overview:
      "The Taj Mahal changes colour through the day — at sunrise the white Makrana marble shifts from soft grey-pink to warm ivory in about twenty minutes. That short dawn window offers cooler temperatures, softer lighting for photography, and the smallest crowds before tourist buses arrive.",
    reach: [
      "By Train: Take the Gatimaan Express (departs Delhi Nizamuddin at 08:10 AM) or Shatabdi Express from New Delhi — high-speed trains reach Agra Cantt in ~1.5 to 2 hours.",
      "From Agra Cantt station: Take a 10–15 minute prepaid auto-rickshaw, battery cab, or taxi to the East Gate.",
      "By Road: The 6-lane Yamuna Expressway links Delhi to Agra (230 km) in ~3.5 hours by car or Volvo interstate bus.",
      "By Air: Agra Kheria Airport (AGR) has select flights; Delhi's Indira Gandhi International (DEL) is the primary international gateway (230 km away).",
    ],
    stations: [
      "Agra Cantt Railway Station (AGC) — 5 km from Taj Mahal (main railway hub)",
      "Agra Fort Railway Station (AF) — 3 km from Taj Mahal",
      "Agra Kheria Airport (AGR) — 9 km from monument",
      "Indira Gandhi International Airport (DEL), New Delhi — 230 km via Yamuna Expressway",
    ],
    bestTime: [
      "October to March: Pleasant, cool daytime temperatures (12°C to 26°C) ideal for sightseeing.",
      "Dawn / Sunrise (05:30 AM – 07:00 AM): Soft golden light, minimal queues, and tranquil ambiance.",
      "Full Moon Nights: Night viewing permitted 5 nights each month (except Fridays and Ramadan).",
    ],
    timings: [
      "Open 30 minutes before sunrise to 30 minutes before sunset.",
      "Closed EVERY FRIDAY for regular visitors (open only for afternoon Friday prayers for local worshippers).",
    ],
    tickets: [
      "Indian Citizens: ₹50 entry + optional ₹200 for main mausoleum dome chamber.",
      "Foreign Tourists: ₹1,100 entry + optional ₹200 for main dome access (includes shoe covers and bottled water).",
      "SAARC / BIMSTEC Citizens: ₹540 + ₹200 for main dome.",
      "Children below 15 years: Free entry.",
      "Book tickets online exclusively at asi.nic.in or the official ASI counter at gates.",
    ],
    entryRules: [
      "Strict Security Check: Electronics like laptops, chargers, drones, tripods, selfie sticks, and tobacco/lighters are strictly prohibited inside.",
      "Mobile phones, cameras (without external stands), and small wallets are permitted.",
      "Shoe covers must be worn or shoes removed before stepping onto the main marble plinth.",
      "Smoking, eating, and carrying chewing gum or snacks inside monument grounds is forbidden.",
    ],
    carry: [
      "Valid Government Photo ID / Original Passport (mandatory for entry verification)",
      "Digital or printed ticket with QR code",
      "Shoe covers (provided with foreign ticket, or ₹10 at counter)",
      "Small water bottle and sunglasses / sun hat",
      "Wide-angle camera or smartphone for dawn architecture photography",
    ],
    avoid: [
      "Do NOT bring tripods, monopods, drones, or gimbal stabilizers (they will be confiscated at the gate locker)",
      "Do NOT carry food, snacks, chewing gum, cigarettes, lighters, or pocket knives",
      "Avoid large backpacks or luggage (rent a cloakroom locker outside the gate if carrying luggage)",
      "Avoid unofficial guides outside the gates; hire only government-certified ASI guides with badges",
    ],
    safety: [
      "Beware of persistent touts selling overpriced marble souvenirs or offering unauthorized skip-the-line VIP entry.",
      "Keep valuables zipped; monument entry gates can experience brief morning surges.",
      "Use only prepaid auto stands or app cabs (Uber/Ola) at Agra Cantt station.",
    ],
    localTransport: [
      "Eco-friendly Electric Auto-Rickshaws and battery golf carts operate within the 500m pollution-free zone around the gates.",
      "App cabs (Uber & Ola) operate widely across Agra.",
      "Bicycle rentals available near East Gate for riding around the Tajganj heritage quarter.",
    ],
    travelTime: [
      "Delhi to Agra: ~1.5 to 2 hours by Gatimaan/Shatabdi train; ~3.5 hours by Yamuna Expressway road.",
      "Agra Cantt station to Taj Mahal East Gate: ~15 minutes.",
      "Time spent inside Taj Mahal complex: 2 to 3 hours.",
    ],
    nearby: [
      "Agra Fort (UNESCO World Heritage Site, 2.5 km away)",
      "Mehtab Bagh (Moonlight Garden with sunset riverfront views across Yamuna, 4 km away)",
      "Itmad-ud-Daulah / 'Baby Taj' (exquisite pietra dura marble inlay, 6 km away)",
      "Fatehpur Sikri (Akbar's 16th-century ghost city, 40 km west)",
      "Akbar's Tomb at Sikandra (12 km north-west)",
    ],
    food: [
      "Agra Petha — sample Angoori, Kesar, and Chocolate petha from authentic Panchhi Petha stores",
      "Breakfast Bedai with spicy Hing Aloo Sabzi and sweet curd in Tajganj old market",
      "Fresh hot Jalebis with creamy rabri near Sadar Bazaar",
      "Mughlai kebabs and slow-cooked Awadhi mutton biryani at traditional Sadar eateries",
      "Dalmoth — spiced crispy lentil snack ideal for carrying home",
    ],
    mistakes: [
      "Planning a visit on a Friday (Taj Mahal is closed every Friday).",
      "Entering through the West Gate during peak morning hours (East Gate is significantly faster).",
      "Bringing prohibited items like power banks, tripods, or large bags that delay gate entry.",
      "Leaving Agra without viewing the Taj Mahal sunset silhouette from Mehtab Bagh across the river.",
    ],
    tips: [
      "Arrive at the East Gate ticket barrier 20 minutes before sunrise for the fastest entry.",
      "Book the ₹200 additional dome ticket online to access the interior cenotaph chamber.",
      "Combine your trip with Agra Fort and Mehtab Bagh on the same day ticket.",
    ],
  },

  "varanasi-ghats-first-timer": {
    slug: "varanasi-ghats-first-timer",
    overview:
      "Varanasi (Kashi / Banaras) is the world's oldest continuously inhabited spiritual city on the sacred Ganga River. Experiencing the riverfront ghats at dawn, the resonant evening Ganga Aarti, and navigating the ancient labyrinthine galis is a profound cultural journey.",
    reach: [
      "By Train: Frequent express, Rajdhani, and Vande Bharat trains connect Varanasi Junction (BSB) and Banaras (BSBS) from Delhi (8 hrs), Kolkata (9 hrs), and Kanpur (4.5 hrs).",
      "By Air: Lal Bahadur Shastri International Airport (VNS) at Babatpur has daily direct flights from Delhi, Mumbai, Bengaluru, Hyderabad, and Kolkata.",
      "By Road: National Highway 19 (Grand Trunk Road) and Purvanchal Expressway link Varanasi with Lucknow, Kanpur, and Patna.",
    ],
    stations: [
      "Varanasi Junction / Varanasi Cantt (BSB) — 4 km from Godowlia / Ghats",
      "Banaras Railway Station / Manduadih (BSBS) — 4.5 km from Ghats",
      "Pt. Deen Dayal Upadhyaya Junction (DDU / Mughal Sarai) — 16 km (major hub on Delhi-Kolkata line)",
      "Lal Bahadur Shastri Airport (VNS), Babatpur — 24 km from city center",
    ],
    bestTime: [
      "October to March: Pleasant winter weather (10°C to 24°C) ideal for morning boat rides and walking the ghats.",
      "November (Dev Deepawali): Millions of earthen diyas light up all 84 ghats on Kartik Purnima.",
      "Dawn (05:00 AM – 06:30 AM): The Subah-e-Banaras morning chants and sunrise boat rides.",
    ],
    timings: [
      "Ghats: Open 24 hours daily.",
      "Evening Ganga Aarti at Dashashwamedh Ghat: ~06:30 PM (Winter) / ~07:00 PM (Summer).",
      "Kashi Vishwanath Temple: 03:00 AM to 11:00 PM (Mangala Aarti at 03:00 AM; Shringar Aarti at 09:00 PM).",
    ],
    tickets: [
      "Ghats & Ganga Aarti: Free public viewing from the stone steps.",
      "Sunrise Boat Ride: Shared wooden boat ₹100–₹150 per person; Private boat ₹800–₹1,500 (bargain before boarding).",
      "Kashi Vishwanath Temple: General entry is free; Sugam Darshan fast-track pass is ₹300 (book online).",
    ],
    entryRules: [
      "Kashi Vishwanath Temple: Mobile phones, bags, leather belts, shoes, and electronic gadgets are strictly banned inside (free locker facilities available at corridor entrance).",
      "Modest Dress: Wear clothing covering shoulders and knees out of respect for sacred sites.",
      "Cremation Ghats (Manikarnika & Harishchandra): Photography is strictly prohibited near burning ghats.",
    ],
    carry: [
      "Slip-on comfortable walking shoes (you will remove shoes frequently at temples and ghats)",
      "Modest, breathable cotton clothing and light shawl/scarf",
      "Cash in small denominations (₹10, ₹20, ₹50, ₹100) for boat rides, tea, and street food",
      "Hand sanitizer and reusable water bottle",
    ],
    avoid: [
      "Do NOT take photos or videos at Manikarnika or Harishchandra cremation ghats",
      "Avoid touts asking for 'wood donations' or offering fake vip passes at Manikarnika Ghat",
      "Do not step into the holy river with footwear on",
      "Avoid large vehicles in Old Varanasi (narrow alleys are accessible only on foot or two-wheelers)",
    ],
    safety: [
      "Ghat steps can be slippery with moss in the morning — step carefully near the water line.",
      "Keep money and phone in front pockets in crowded Godowlia Chowk market.",
      "Agree on boat fares clearly (confirm duration and route, e.g., Assi to Manikarnika and back) before stepping into the boat.",
    ],
    localTransport: [
      "Auto-rickshaws and E-rickshaws operate from railway stations to Godowlia Chowk.",
      "Inside the Old City galis: Walking is the only way to navigate the ancient alleys.",
      "Hand-rowed wooden boats and motor boats for cross-river and ghat transit.",
    ],
    travelTime: [
      "Airport to Godowlia / Ghats: ~45–60 minutes by taxi.",
      "Varanasi Junction to Dashashwamedh Ghat: ~20 minutes by auto.",
      "Sunrise boat tour: 1.5 to 2 hours.",
    ],
    nearby: [
      "Sarnath (10 km north-east — Dhamek Stupa, Ashoka Pillar, and Archaeological Museum)",
      "Ramnagar Fort (14 km across the river — 18th-century palace museum of Kashi Naresh)",
      "Chunar Fort (42 km south along the Ganges)",
      "Vindhyachal Temple (70 km)",
      "Prayagraj Sangam (125 km — 2.5 hours via NH-19)",
    ],
    food: [
      "Banarasi Kachori-Sabzi and hot Jalebi breakfast at Ram Bhandar (Thatheri Bazaar)",
      "Tamatar Chaat and Palak Patta Chaat at Kashi Chaat Bhandar (Godowlia)",
      "Creamy Rabri Lassi in earthen kulhads at Blue Lassi Shop and Pehlwan Lassi",
      "Malaiyyo (saffron milk foam infused with pistachios — available in winter mornings)",
      "Authentic Banarasi Meetha Paan at Keshav Tambool Bhandar",
      "Traditional Baati Chokha with smoky roasted brinjal mash",
    ],
    mistakes: [
      "Arriving at Dashashwamedh Ghat at 06:45 PM when seating is already filled (arrive by 05:45 PM).",
      "Failing to book Kashi Vishwanath Sugam Darshan during festive or Shravan peak days.",
      "Taking taxis into Godowlia instead of walking the final 500m.",
    ],
    tips: [
      "Start your boat ride from Assi Ghat at 05:30 AM to catch the Subah-e-Banaras music and sunrise.",
      "Watch the evening Ganga Aarti from a boat moored directly in front of Dashashwamedh Ghat.",
      "Spend an afternoon getting lost in the silk-weaving alleys of Madanpura and Chowk.",
    ],
  },

  "udaipur-lake-palace-guide": {
    slug: "udaipur-lake-palace-guide",
    overview:
      "Udaipur, the 'City of Lakes' and crown jewel of Mewar, is celebrated for its shimmering freshwater lakes, opulent marble palaces, Aravalli hill views, and rich Rajputana warrior heritage.",
    reach: [
      "By Train: Udaipur City Railway Station (UDZ) connects directly with Delhi (Chetak Express), Jaipur, Mumbai, and Ahmedabad.",
      "By Air: Maharana Pratap Airport (UDR) at Dabok (22 km) offers direct flights from Delhi, Mumbai, Jaipur, Bengaluru, and Hyderabad.",
      "By Road: Well-paved 4-lane highways connect Udaipur from Jaipur (390 km / 6 hrs) and Ahmedabad (260 km / 4.5 hrs) via NH-48.",
    ],
    stations: [
      "Udaipur City Railway Station (UDZ) — 2.5 km from City Palace / Old City",
      "Rana Pratap Nagar Station (RPZ) — 4 km from city centre",
      "Maharana Pratap Airport (UDR), Dabok — 22 km from Old City",
    ],
    bestTime: [
      "September to March: Sunny days and cool evenings (12°C to 28°C); lakes are full after monsoon rains.",
      "July to August: Lush green Aravalli hills and scenic waterfall day drives.",
    ],
    timings: [
      "City Palace: 09:00 AM – 09:00 PM daily (Museum entries until 05:30 PM).",
      "Jag Mandir Boat Rides: 10:00 AM – 06:00 PM from Rameshwar Ghat / City Palace jetty.",
      "Saheliyon Ki Bari: 09:00 AM – 07:00 PM.",
      "Monsoon Palace (Sajjangarh): 09:00 AM – 06:00 PM (Sunset timing ~05:30 PM).",
      "Bagore Ki Haveli Dharohar Dance Show: 07:00 PM – 08:00 PM daily.",
    ],
    tickets: [
      "City Palace Museum: ₹300 (Adults), ₹100 (Children).",
      "Lake Pichola Boat Ride + Jag Mandir: ₹450–₹800 (Regular / Sunset boat from City Palace jetty).",
      "Saheliyon Ki Bari: ₹20 (Indians), ₹100 (Foreigners).",
      "Bagore Ki Haveli Folk Dance: ₹100 (Indians), ₹200 (Foreigners) + ₹50 camera.",
    ],
    entryRules: [
      "Modest clothing for visiting active shrines inside City Palace and Jagdish Temple.",
      "Boat boarding requires wearing life jackets at all times.",
      "Buy Bagore Ki Haveli dance tickets by 05:30 PM as seats are limited.",
    ],
    carry: [
      "Camera for panoramic lake and palace photography",
      "Comfortable footwear for walking steep palace ramps and courtyards",
      "Light jacket or shawl for breezy lakeside evenings and boat cruises",
      "Sunglasses and sunscreen",
    ],
    avoid: [
      "Avoid driving large SUVs inside the narrow Old City lanes near Gangaur Ghat",
      "Avoid private unlicensed boat operators without life jackets",
      "Do not feed lake fish with plastic packets",
    ],
    safety: [
      "Lakeside ghat steps have no railings in some sections; watch children carefully.",
      "Use metered or agreed auto-rickshaws when traveling from outer hotels to Old City.",
    ],
    localTransport: [
      "Auto-rickshaws are the most practical transport inside the Old City.",
      "Two-wheeler / scooty rentals available at ₹400–₹500/day.",
      "Solar and motor boats for lake transit.",
    ],
    travelTime: [
      "Airport to Old City: ~35 minutes by cab.",
      "City Palace tour: 2.5 to 3 hours.",
      "Boat ride to Jag Mandir: 15 minutes boat ride + 1 hour on island.",
    ],
    nearby: [
      "Kumbhalgarh Fort (85 km — world's second longest continuous wall)",
      "Ranakpur Jain Temple (90 km — 1,444 uniquely carved marble pillars)",
      "Chittorgarh Fort (115 km — legendary Rajput fortress)",
      "Haldighati & Maharana Pratap Memorial (40 km)",
      "Nathdwara Shrinathji Temple (45 km)",
    ],
    food: [
      "Authentic Dal Baati Churma with pure ghee at Natraj Dining Hall",
      "Spicy Mirchi Vada and Pyaaz Kachori at Jagdish Chowk",
      "Gatte ki Sabzi and Ker Sangri traditional Rajasthani thali",
      "Lakeside romantic dinners overlooking illuminated palaces at Ambrai and Upre",
    ],
    mistakes: [
      "Missing the sunset view from Sajjangarh Monsoon Palace or Ambrai Ghat.",
      "Not booking Bagore Ki Haveli folk dance tickets in advance.",
      "Rushing City Palace in under an hour.",
    ],
    tips: [
      "Take the 04:30 PM boat to Jag Mandir to witness the sunset over Lake Pichola.",
      "Dine at a rooftop restaurant near Lal Ghat for stunning views of the floating Lake Palace.",
      "Combine Kumbhalgarh Fort and Ranakpur Temple into a single full-day day trip.",
    ],
  },

  "rajasthan-golden-triangle-week": {
    slug: "rajasthan-golden-triangle-week",
    overview:
      "The Golden Triangle (Delhi, Agra, Jaipur) is India's most celebrated heritage trail, uniting Mughal architectural grandeur, royal Rajput fortresses, and vibrant bazaars across a 7-day loop.",
    reach: [
      "By Train: Vande Bharat & Shatabdi Express connect Delhi, Agra, and Jaipur in ~2 to 4 hours per leg.",
      "By Road: Delhi-Mumbai Expressway (NE-4) links Delhi to Jaipur in ~3.5 hours; Yamuna Expressway links Delhi to Agra in ~3.5 hours.",
      "By Air: Indira Gandhi International (DEL) in Delhi and Jaipur International (JAI) offer complete domestic and global connectivity.",
    ],
    stations: [
      "New Delhi (NDLS) / Hazrat Nizamuddin (NZM) — Delhi hub",
      "Agra Cantt (AGC) — Agra hub",
      "Jaipur Junction (JP) — Jaipur hub",
    ],
    bestTime: [
      "October to March: Cool, crisp desert winter days (12°C to 25°C) ideal for exploring expansive open-air forts.",
      "Avoid May and June due to intense desert heat.",
    ],
    timings: [
      "Amber Fort: 08:00 AM – 05:30 PM (Night viewing 06:30 PM – 09:15 PM).",
      "Hawa Mahal: 09:00 AM – 05:00 PM.",
      "City Palace Jaipur: 09:30 AM – 05:00 PM.",
      "Jantar Mantar: 09:00 AM – 05:00 PM.",
    ],
    tickets: [
      "Jaipur Composite Ticket: ₹300 (Indians), ₹1,000 (Foreigners) — covers Amber Fort, Hawa Mahal, Jantar Mantar, Nahargarh Fort, and Albert Hall.",
      "City Palace Jaipur: ₹300 (standard museum courtyard).",
    ],
    entryRules: [
      "Composite ticket is valid for 2 consecutive days across all listed monuments.",
      "Dress comfortably for walking up the cobbled ramps of Amber Fort.",
    ],
    carry: [
      "Comfortable walking shoes with rubber soles for stone fort ramps",
      "Sun hat, sunglasses, and high-SPF sunscreen",
      "Composite ticket printed/saved on phone",
    ],
    avoid: [
      "Do NOT rush all three cities in under 4 days",
      "Avoid overpriced gem shops without verified government hallmark certification",
    ],
    safety: [
      "Use prepaid auto booths at Jaipur Junction and Agra Cantt.",
      "Keep bags zipped in crowded Bapu Bazaar and Chandni Chowk markets.",
    ],
    localTransport: [
      "Jaipur Metro connects Railway Station to Pink City (Badi Choupad).",
      "Auto-rickshaws and app cabs (Uber/Ola) operate across all three cities.",
    ],
    travelTime: [
      "Delhi to Agra: ~1.5 to 2 hrs by train.",
      "Agra to Jaipur: ~4 hrs by train (or 4.5 hrs via Bharatpur/Fatehpur Sikri).",
      "Jaipur to Delhi: ~3.5 hrs by Vande Bharat train or Expressway.",
    ],
    nearby: [
      "Fatehpur Sikri (between Agra and Jaipur)",
      "Keoladeo Ghana Bird Sanctuary, Bharatpur",
      "Chand Baori Stepwell, Abhaneri (between Jaipur and Agra)",
    ],
    food: [
      "Pyaaz Kachori and Mawa Kachori at Rawat Mishtan Bhandar (Jaipur)",
      "Dal Baati Churma and Laal Maas at LMB and 1135 AD",
      "Creamy Lassi in kulhad at Lassiwala (MI Road Jaipur since 1944)",
      "Agra Petha and Bedai breakfast in Agra",
    ],
    mistakes: [
      "Skipping the Sheesh Mahal (Mirror Palace) inside Amber Fort.",
      "Taking highway buses instead of fast Vande Bharat/Shatabdi trains.",
    ],
    tips: [
      "Buy the Jaipur Composite Ticket at your first monument to save up to 40% on entry fees.",
      "Visit Nahargarh Fort at sunset for a panorama of the entire illuminated Pink City.",
    ],
  },

  "rishikesh-rafting-yoga": {
    slug: "rishikesh-rafting-yoga",
    overview:
      "Rishikesh, nestled at the foothills of the Himalayas where the holy Ganga descends into the plains, is the Yoga Capital of the World and India's premier adventure sports capital.",
    reach: [
      "By Train: Yog Nagari Rishikesh (YNRK) & Haridwar Junction (HW, 25 km away) connect directly with Delhi (4 hrs).",
      "By Air: Jolly Grant Airport Dehradun (DED) is just 21 km from Rishikesh (30 mins drive).",
      "By Road: Delhi-Meerut Expressway and NH-334 link Delhi to Rishikesh (240 km) in ~4.5 hours.",
    ],
    stations: [
      "Yog Nagari Rishikesh (YNRK) — 3 km from Tapovan",
      "Haridwar Junction (HW) — 25 km (major rail hub)",
      "Jolly Grant Airport (DED), Dehradun — 21 km",
    ],
    bestTime: [
      "September to November & March to May: Peak rafting and trekking season with pleasant weather.",
      "Monsoon (July to August): Rafting and water sports are closed for safety.",
    ],
    timings: [
      "White-Water Rafting: 08:00 AM – 04:00 PM (seasonal).",
      "Parmarth Niketan & Triveni Ghat Ganga Aarti: ~06:00 PM daily.",
      "The Beatles Ashram: 09:00 AM – 04:30 PM.",
    ],
    tickets: [
      "Rafting (16 km Shivpuri to NIM Beach): ₹1,000–₹1,500 per person.",
      "Beatles Ashram (Chaurasi Kutia): ₹150 (Indians), ₹600 (Foreigners).",
      "Bungee Jumping at Mohan Chatti: ~₹3,500 per jump.",
    ],
    entryRules: [
      "Rafting is permitted only for persons aged 14 to 60 with good physical fitness.",
      "Alcohol and non-vegetarian food are strictly prohibited in holy Rishikesh municipal limits.",
    ],
    carry: [
      "Quick-dry clothing and waterproof phone pouch for river rafting",
      "Yoga mat and comfortable loose clothing for ashram sessions",
      "Trekking sandals or water shoes with good grip",
    ],
    avoid: [
      "Do NOT raft with unregistered or uncertified operators",
      "Avoid swimming in deep rapid currents without life jackets",
    ],
    safety: [
      "Always inspect life jackets and helmets before boarding rafting rafts.",
      "Listen carefully to the river guide's safety briefing and paddle commands.",
    ],
    localTransport: [
      "Shared Vikram autos run frequently between Haridwar, Rishikesh town, and Tapovan.",
      "Scooty rentals available at ₹350–₹500/day across Tapovan.",
    ],
    travelTime: [
      "Dehradun Airport to Rishikesh: ~30 minutes.",
      "Delhi to Rishikesh: ~4.5 hours by road or Shatabdi train.",
    ],
    nearby: [
      "Haridwar (25 km — Har Ki Pauri Ganga Aarti)",
      "Neelkanth Mahadev Temple (32 km mountain shrine)",
      "Kunjapuri Temple Sunrise Point (28 km Himalayan view)",
      "Rajaji National Park (18 km jungle safari)",
    ],
    food: [
      "Sattvic organic thali and herbal teas at Tapovan cafés",
      "Wood-fired thin crust pizza and lemon cakes at German Bakery",
      "Traditional Ayurvedic ashram meals at Parmarth Niketan",
      "Fresh fruit salad and ginger-lemon-honey tea along the Ganga banks",
    ],
    mistakes: [
      "Visiting in July or August expecting river rafting (rafting is closed in monsoon).",
      "Booking rafting with unlicensed street agents.",
    ],
    tips: [
      "Do the 16 km Shivpuri rafting stretch for the best mix of grade III rapids (Roller Coaster, Golf Course).",
      "Attend the soul-stirring Ganga Aarti at Parmarth Niketan at 06:00 PM.",
    ],
  },

  "kerala-backwaters-houseboat": {
    slug: "kerala-backwaters-houseboat",
    overview:
      "A serene voyage through Kerala's emerald backwaters on a traditional thatched kettuvallam (houseboat) in Alappuzha (Alleppey), cruising past paddy fields, coconut groves, and tranquil lagoons.",
    reach: [
      "By Train: Alappuzha Railway Station (ALLP) and Ernakulam Junction (ERS, 60 km) connect with all major Indian metros.",
      "By Air: Cochin International Airport (COK) is 85 km from Alleppey (~2 hrs drive).",
      "By Road: National Highway 66 connects Alleppey with Kochi, Trivandrum, and Marari Beach.",
    ],
    stations: [
      "Alappuzha Railway Station (ALLP) — 3 km from boat jetty",
      "Ernakulam Junction (ERS), Kochi — 60 km",
      "Cochin International Airport (COK) — 85 km",
    ],
    bestTime: [
      "September to March: Cool, dry weather and pleasant breezes over the backwaters.",
      "June to August (Monsoon): Rejuvenating Ayurvedic monsoon retreats and snake boat races (Nehru Trophy in August).",
    ],
    timings: [
      "Standard Houseboat Cruise: Check-in at 12:00 PM; check-out at 09:00 AM next morning.",
      "Overnight anchoring: 05:30 PM to 08:00 AM next morning (AC operates 09:00 PM – 06:00 AM on standard boats; 24h AC on luxury boats).",
    ],
    tickets: [
      "1-Bedroom Private Houseboat (Day + Night with all meals): ₹8,000–₹14,000.",
      "2-Bedroom Private Houseboat: ₹12,000–₹20,000.",
      "Government Water Transport Ferry (budget cruise): ₹20–₹50.",
    ],
    entryRules: [
      "Verify DTPC / Kerala Tourism green/gold accreditation seal on the boat.",
      "Follow life jacket guidelines during open lake cruising on Vembanad Lake.",
    ],
    carry: [
      "Mosquito / insect repellent lotion for evening canal anchoring",
      "Sun hat, sunglasses, and light cotton linen wear",
      "Camera with telephoto lens for migratory bird photography",
    ],
    avoid: [
      "Avoid booking unverified houseboats through roadside touts at the bus stand",
      "Do NOT throw plastic waste or bottles into the backwater canals",
    ],
    safety: [
      "Check that the boat is equipped with life jackets and fire extinguishers.",
      "Ensure food preferences (vegetarian, non-spicy, seafood allergies) are communicated to the onboard chef before departure.",
    ],
    localTransport: [
      "Government public water taxis and passenger ferries for budget canal travel.",
      "Auto-rickshaws and cabs in Alappuzha town.",
    ],
    travelTime: [
      "Kochi Airport to Alleppey Jetty: ~2 hours by cab.",
      "Overnight cruise duration: 21 hours (with onboard meals and sunset anchoring).",
    ],
    nearby: [
      "Marari Beach (14 km — pristine white sand fishing beach)",
      "Kumarakom Bird Sanctuary (35 km on Vembanad Lake)",
      "Fort Kochi (55 km — colonial heritage, Chinese fishing nets)",
      "Munnar (165 km — tea garden hill station)",
    ],
    food: [
      "Fresh Karimeen Pollichathu (pearl spot fish wrapped in banana leaf and spices)",
      "Traditional Kerala Sadya feast served on fresh plantain leaf with red matta rice",
      "Appam with delicate coconut-milk Vegetable or Chicken Stew",
      "Puttu with spicy Kadala (black chickpea) Curry",
      "Fresh tender coconut water straight from palms",
    ],
    mistakes: [
      "Booking a boat without confirming if AC runs during daytime or only at night.",
      "Failing to check whether the boat anchors in a peaceful rural cove or a noisy jetty.",
    ],
    tips: [
      "Request the boat captain to stop at a local toddy shop for fresh fried prawns and tapioca.",
      "Combine your Alleppey houseboat night with 2 relaxing days at nearby Marari Beach.",
    ],
  },

  "amritsar-golden-temple-langar": {
    slug: "amritsar-golden-temple-langar",
    overview:
      "Amritsar, the spiritual and cultural heart of Sikhism, is home to the radiant Sri Harmandir Sahib (Golden Temple), the world's largest free community kitchen (Guru ka Langar), and the patriotic Wagah Border ceremony.",
    reach: [
      "By Train: Amritsar Junction (ASR) connects via Shatabdi, Vande Bharat, and Superfast express trains from New Delhi (6 hrs).",
      "By Air: Sri Guru Ram Dass Jee International Airport (ATQ) has direct domestic and international flights (London, Dubai, Singapore).",
      "By Road: Grand Trunk Road (NH-3) links Amritsar with Delhi (450 km / 7.5 hrs) via Chandigarh and Ludhiana.",
    ],
    stations: [
      "Amritsar Junction (ASR) — 2.5 km from Golden Temple",
      "Sri Guru Ram Dass Jee International Airport (ATQ) — 12 km from city centre",
    ],
    bestTime: [
      "October to March: Cool and pleasant weather (8°C to 24°C).",
      "Gurpurab festivals & Baisakhi (April): Dazzling fireworks and floral temple decorations.",
    ],
    timings: [
      "Golden Temple: Open 24 hours daily.",
      "Guru ka Langar: Operates 24 hours, serving 100,000+ free hot meals every day.",
      "Wagah Border Parade: 04:30 PM (Winter) / 05:30 PM (Summer) — arrive 2 hours early.",
      "Jallianwala Bagh Memorial: 06:30 AM – 07:30 PM.",
      "Partition Museum: 10:00 AM – 06:00 PM (Closed Mondays).",
    ],
    tickets: [
      "Golden Temple & Langar: Free entry for all people regardless of faith, caste, or background.",
      "Wagah Border Ceremony: Free public grandstand seating (first-come, first-served).",
      "Partition Museum: ₹10 (Indians), ₹250 (Foreigners).",
    ],
    entryRules: [
      "Head must be covered at all times inside the temple complex (free headscarves available at entry).",
      "Shoes, socks, and leather items must be deposited at the free shoe cloakroom counters.",
      "Wash feet in the shallow cleansing pool before stepping into the marble parikrama.",
      "Tobacco, alcohol, and intoxicating substances are strictly prohibited.",
    ],
    carry: [
      "Headscarf / bandana (or buy for ₹10 outside gate)",
      "Modest clothing covering shoulders and knees",
      "Slip-on shoes for quick removal at shoe counters",
    ],
    avoid: [
      "Do NOT enter temple grounds with uncovered head or footwear on",
      "Avoid stepping on the holy sarovar edge with footwear",
      "Do not bring large backpacks to the Wagah Border spectator gallery (bags are not permitted inside)",
    ],
    safety: [
      "Keep wallets secure in crowded parikrama during evening aarti and Palki Sahib ceremony.",
      "Hire taxis for Wagah Border from official hotel desks or prepaid stands.",
    ],
    localTransport: [
      "Free SGPC shuttle buses run between Amritsar Railway Station and Golden Temple.",
      "E-rickshaws and auto-rickshaws operate throughout the Heritage Street zone.",
      "Shared taxis to Wagah Border (₹150–₹200 per seat return).",
    ],
    travelTime: [
      "Airport to Golden Temple: ~25 minutes by cab.",
      "Golden Temple to Wagah Border: ~45 minutes drive (30 km).",
    ],
    nearby: [
      "Wagah Border (30 km west at India-Pakistan border)",
      "Jallianwala Bagh (200m from Golden Temple)",
      "Partition Museum at Town Hall (500m along Heritage Street)",
      "Gobindgarh Fort (3 km — martial arts and laser light show)",
    ],
    food: [
      "Authentic Amritsari Kulcha with white butter and chole at Kulcha Land and Bhai Kulwant Singh",
      "Guru ka Langar hot dal, roti, and kheer served with devotion",
      "Towering glasses of thick Malai Lassi at Ahuja Milk Centre",
      "Crispy hot Jalebis at Gurdas Ram Jalebi Wale (near Katra Ahluwalia)",
      "Slow-simmered Maa ki Dal at legendary Kesar Da Dhaba",
    ],
    mistakes: [
      "Arriving at Wagah Border past 04:30 PM (stadium gates close once capacity is reached).",
      "Visiting the Golden Temple only during daytime (the illuminated night view at 09:00 PM is breathtaking).",
    ],
    tips: [
      "Witness the sacred Palki Sahib ceremony (carrying the Guru Granth Sahib) at 09:30 PM or 04:30 AM.",
      "Volunteer for 30 minutes in the langar kitchen or dishwashing hall for a memorable experience.",
    ],
  },

  "himachal-manali-shimla-road-trip": {
    slug: "himachal-manali-shimla-road-trip",
    overview:
      "A mountain highway journey through Himachal Pradesh, connecting colonial summer capital Shimla with alpine pine valleys, apple orchards, and snow-capped peaks in Manali.",
    reach: [
      "By Road: The scenic Kiratpur-Manali 4-lane Highway and NH-3 connect Delhi to Manali (530 km) in ~10–11 hrs via Volvo bus or car.",
      "By Train: Kalka Shatabdi Express from Delhi connects to Kalka (for the UNESCO Shimla Toy Train); Chandigarh is the broad-gauge railhead for Manali.",
      "By Air: Bhuntar Airport (KUU) at Kullu (50 km from Manali) and Jubbarhatti Airport (SLV) at Shimla.",
    ],
    stations: [
      "Chandigarh Junction (CDG) — 310 km from Manali",
      "Kalka (KLK) — 90 km from Shimla (Toy Train terminus)",
      "Bhuntar Airport (KUU), Kullu — 50 km from Manali",
    ],
    bestTime: [
      "April to June: Pleasant summer escape (15°C to 28°C) with active paragliding, river rafting, and camping.",
      "December to February: Snowfall, skiing, and winter snowscapes in Solang Valley and Sissu.",
    ],
    timings: [
      "Solang Valley adventure sports: 09:00 AM – 05:00 PM.",
      "Atal Tunnel: Open daily (subject to winter weather & snow clearance).",
      "Hadimba Temple: 08:00 AM – 06:00 PM.",
      "Shimla Mall Road & Ridge: Open 24 hours (shops open 10:00 AM – 09:00 PM).",
    ],
    tickets: [
      "Hadimba Temple: Free entry.",
      "Solang Valley Paragliding: ₹1,500–₹3,200 per flight.",
      "Shimla Toy Train (Kalka to Shimla): ₹50 (General) to ₹300 (Chair Car).",
      "Rohtang Pass Permit (Green Fee): ₹550 (mandatory for vehicles, book online).",
    ],
    entryRules: [
      "Rohtang Pass requires advance online permit from Himachal Tourism portal (limited daily vehicle quota).",
      "Vehicles driving into Lahaul via Atal Tunnel must obey speed limits (60 km/h inside tunnel).",
    ],
    carry: [
      "Warm thermals, fleece jackets, and windproof waterproof coats in winter",
      "Comfortable trekking shoes with strong rubber treads",
      "Motion sickness tablets for winding mountain ghat roads",
      "Valid driving licence and vehicle permit if driving private car",
    ],
    avoid: [
      "Do NOT overtake on blind mountain hairpin bends",
      "Avoid traveling through landslide zones during heavy monsoon downpours in July/August",
      "Do not litter plastic bottles along mountain streams or trails",
    ],
    safety: [
      "Check highway weather reports and road status before crossing high mountain passes.",
      "Hire experienced mountain drivers for snow driving on ice patches.",
    ],
    localTransport: [
      "Himachal Roadways (HRTC) Volvo and ordinary buses link all hill stations.",
      "Local taxis available through Manali and Shimla Taxi Operators Union.",
    ],
    travelTime: [
      "Shimla to Manali road drive: 7 to 8 hours via Mandi & Kullu.",
      "Manali to Solang Valley: 30 minutes (13 km).",
      "Manali to Sissu (Lahaul) via Atal Tunnel: 50 minutes (38 km).",
    ],
    nearby: [
      "Atal Tunnel & Sissu Waterfall (Lahaul Valley, 38 km from Manali)",
      "Solang Valley (13 km from Manali)",
      "Naggar Castle & Roerich Art Gallery (20 km from Manali)",
      "Kasol & Manikaran Hot Springs in Parvati Valley (75 km)",
      "Kufri & Narkanda snow slopes (16 km from Shimla)",
    ],
    food: [
      "Traditional Siddu (steamed walnut/poppy-seed bread) served with pure ghee",
      "Fresh Himalayan Rainbow Trout fish pan-fried with herbs",
      "Hot Thukpa and steamed Tibetan momos in Old Manali",
      "Himachali Dham traditional festive banquet",
      "Fresh crisp apples and hot apple cider from local orchards",
    ],
    mistakes: [
      "Not booking Rohtang Pass permit in advance during peak May-June season.",
      "Scheduling tight driving times without accounting for mountain traffic or road work.",
    ],
    tips: [
      "Drive through the engineering marvel of Atal Tunnel (9.02 km) into the moonscape of Lahaul Valley.",
      "Stay in Old Manali near the wooden bridge for mountain café culture away from highway noise.",
    ],
  },

  "india-budget-travel-tips": {
    slug: "india-budget-travel-tips",
    overview:
      "A comprehensive, tested guide to traveling across India on a smart budget without compromising safety, authentic cultural experiences, or comfort.",
    reach: [
      "By Train: Indian Railways (IRCTC) offers the world's most affordable extensive long-distance transport (Sleeper & 3AC classes).",
      "By State Transport Buses: Reliable government RTC buses connect remote villages and pilgrimage towns for ₹1 to ₹1.50 per km.",
    ],
    stations: [
      "Major interchange hubs: New Delhi (NDLS), Howrah (HWH), Mumbai CSMT, Chennai Central (MAS), Bengaluru (SBC)",
    ],
    bestTime: [
      "Shoulder Seasons (September to November & February to March): Lower hotel tariffs and smaller crowds compared to peak holiday weeks.",
    ],
    timings: [
      "IRCTC Tatkal booking opens at 10:00 AM (AC classes) and 11:00 AM (Non-AC) one day prior to departure.",
    ],
    tickets: [
      "Sleeper Class (500–1000 km train journey): ₹300–₹500.",
      "3-Tier AC Class (500–1000 km journey): ₹800–₹1,300.",
      "Dormitory Beds in Hostels (Zostel, Moustache): ₹600–₹1,000 per night.",
      "Budget Heritage Guesthouses: ₹1,200–₹2,000 per room.",
    ],
    entryRules: [
      "Carry original Aadhaar card or Passport for train ticket verification by TTE.",
    ],
    carry: [
      "Universal padlock for sleeper class under-seat luggage chains",
      "Power bank and multi-plug adapter for overnight train journeys",
      "Reusable insulated water bottle to refill at verified RO water stations",
    ],
    avoid: [
      "Avoid dynamic-fare emergency flights booked at the last minute",
      "Do NOT eat at empty tourist-trap restaurants near monument parking lots",
    ],
    safety: [
      "Lock bags to train berths using steel chains on overnight journeys.",
      "Drink only sealed packaged water or verified filtered water.",
    ],
    localTransport: [
      "City Metro systems (Delhi, Bengaluru, Kolkata, Mumbai) are 3x faster and 5x cheaper than peak-hour road cabs.",
      "State RTC buses and shared auto-rickshaws for short 5–15 km commutes.",
    ],
    travelTime: [
      "Overnight trains save a daytime transit day and a full night's hotel bill.",
    ],
    nearby: [
      "All major Indian circuits: Golden Triangle, Spiritual Ganga, Rajasthan Royal, Kerala Backwaters, and Himalayan Valleys.",
    ],
    food: [
      "Thalis at crowded local eateries — authentic, freshly cooked, and economical (₹80–₹150)",
      "Street food stalls with high turnover of local families",
      "Guru ka Langar and temple prasad kitchens offering free, wholesome meals",
    ],
    mistakes: [
      "Taking private taxis between cities when fast direct trains exist on the same corridor.",
      "Booking hotels on the spot without checking location proximity to public transit.",
    ],
    tips: [
      "Book overnight train journeys in 3AC or Sleeper to eliminate hotel accommodation costs for that night.",
      "Use UPI (Google Pay, PhonePe, Paytm) for cashless, exact-change payments across all of India.",
    ],
  },

  "goa-beaches-heritage-guide": {
    slug: "goa-beaches-heritage-guide",
    overview:
      "Goa is two distinct worlds separated by about 70 km of coastline. South Goa (Palolem, Agonda, Cavelossim) is all serene white-sand coves, eco-cottages and dolphin-spotting boat trips, while North Goa (Anjuna, Vagator, Assagao) buzzes with clifftop sunset bars, night markets and Portuguese-villa cafés. Tying them together is the UNESCO-listed heritage of Old Goa and the colourful Latin Quarter of Fontainhas in Panaji.",
    reach: [
      "By Air: Dabolim Airport (GOI) serves South Goa (~26 km from Panaji); the newer Manohar International Airport at Mopa (GOX) serves North Goa (Anjuna/Vagator ~25 km).",
      "By Train: Madgaon (MAO) railway station is best for South Goa; Thivim (THVM) is best for North Goa — both connect to Mumbai, Bengaluru and Delhi.",
      "By Road: NH66 runs the length of the coast; Kadamba and private Volvo buses connect Panaji with Mumbai, Pune and Bengaluru overnight.",
    ],
    stations: [
      "Madgaon Junction (MAO) — 2 km from Margao, ideal base for South Goa beaches",
      "Thivim (THVM) — 20 km from Anjuna/Assagao in North Goa",
      "Dabolim Airport (GOI) — 26 km from Panaji",
      "Manohar International Airport, Mopa (GOX) — 28 km from Anjuna",
    ],
    bestTime: [
      "November to February: Dry, breezy weather, full beach-shack season and the Christmas-New Year festivities.",
      "June to September (Monsoon): Dramatic seas, lush green countryside, waterfalls at full flow and off-season prices — but most beach shacks close and swimming is unsafe.",
      "March to May: Hot and humid; good for quiet heritage walks and discounted stays.",
    ],
    timings: [
      "Basilica of Bom Jesus, Old Goa: 9:00 AM – 6:30 PM (Monday to Saturday); Sunday Masses from 9:00 AM.",
      "Se Cathedral & Church of St. Francis of Assisi: 8:30 AM – 6:00 PM, closed Sundays for sightseeing.",
      "Anjuna Flea Market (Wednesday) and Arpora Saturday Night Market: roughly 4:00 PM – 11:30 PM in season.",
      "Fontainhas heritage walks: best between 8:00 AM – 10:00 AM or 4:30 PM – 6:30 PM to avoid the afternoon heat.",
    ],
    tickets: [
      "Basilica of Bom Jesus and most Old Goa churches: Free entry.",
      "Archaeological Museum & Portrait Gallery, Old Goa: ₹10–₹25 for Indian adults.",
      "Dolphin-spotting boat trips at Palolem/Agonda: ₹500–₹1,000 per person for a 90-minute ride.",
      "Water sports at Baga/Calangute (parasailing, jet ski, banana boat): ₹500–₹1,500 per activity — negotiate and insist on safety gear.",
    ],
    entryRules: [
      "Single-use plastic is banned across Goa; carrying plastic bags to beaches can attract fines.",
      "Alcohol is prohibited on public beaches; consumption is allowed only inside licensed shacks and premises.",
      "Modest dress (covered shoulders and knees) is required inside churches in Old Goa and Fontainhas.",
      "Drone flying near beaches, churches and the airport corridor needs prior DGCA/police permission.",
    ],
    carry: [
      "Reef-safe sunscreen (SPF 50+), wide-brim hat and polarised sunglasses for strong coastal sun",
      "Light cotton clothing, swimwear and a quick-dry towel for beach days",
      "Photocopy of your driving licence and a helmet if renting a scooter for the North Goa café circuit",
    ],
    avoid: [
      "Do NOT book water sports with unlicensed beach vendors without life jackets and a safety briefing.",
      "Avoid swimming during monsoon or on stretches flagged with red warnings — rip currents off Goa's beaches are deadly.",
      "Do not rent a scooter/bike without checking insurance, brakes and a valid licence; police checks are frequent.",
      "Avoid staying only in the north — skipping South Goa's calm beaches misses half of what this guide covers.",
    ],
    safety: [
      "Swim only between the yellow-and-red patrol flags and never after dark; lifeguard towers operate on major beaches in season.",
      "Keep valuables in your shack's lockable cupboard; petty theft on crowded beaches rises during peak season.",
      "Agree taxi/scooter-taxi fares or use app-based cabs before starting the ride — unmetered fares inflate for tourists.",
    ],
    localTransport: [
      "Rented scooters/activas (₹300–₹500 per day) are the most flexible way to hop between North Goa beaches and cafés.",
      "App-based cabs work in Panaji, at both airports and across the beach belts; local yellow-black taxis remain pricier.",
      "Kadamba Transport Corporation buses connect Panaji, Mapusa, Margao and beach villages for ₹15–₹60 per hop.",
      "Pilot (pillion) motorbike taxis are a quick, cheap option for short hops in Panaji and Margao.",
    ],
    travelTime: [
      "Dabolim Airport (GOI) to Palolem/Agonda (South Goa): ~1 hour 15 minutes by taxi.",
      "Mopa Airport (GOX) to Anjuna/Vagator (North Goa): ~45 minutes.",
      "North Goa (Anjuna) to South Goa (Palolem): ~1 hour 45 minutes via NH66 — plan a full transfer day.",
      "Panaji to Old Goa heritage cluster: ~30 minutes.",
    ],
    nearby: [
      "Basilica of Bom Jesus & Se Cathedral, Old Goa (UNESCO heritage cluster, 10 km from Panaji)",
      "Fontainhas Latin Quarter, Panaji (Portuguese-era azulejo-tiled houses and heritage bakeries)",
      "Chapora Fort & Vagator cliff views (North Goa sunset spot)",
      "Divar & Chorao Islands (ferry rides, Salim Ali Bird Sanctuary, mangrove backwaters)",
      "Dudhsagar Falls & Ponda spice plantations (day trip, ~70 km)",
    ],
    food: [
      "Goan fish curry rice (xitti kodi) with kingfish rava fry at village lunch homes",
      "Chicken xacuti and pork vindaloo — the classic Portuguese-influenced curries",
      "Prawn balchão and Goan sausage (chorizo) pav from Mapusa market stalls",
      "Bebinca (layered Goan pudding) with kokum sherbet or a glass of feni",
      "Fresh coconut water and grilled seafood straight off the boat at Agonda and Cavelossim shacks",
    ],
    mistakes: [
      "Booking the whole week in the north and day-tripping the south — the 70 km haul wastes hours; split the stay instead.",
      "Visiting Old Goa churches on a Sunday afternoon, when Mass crowds and parking chaos take over.",
      "Assuming everything stays open in monsoon — most shacks, flea markets and water sports shut June to September.",
      "Relying only on cards — many beach shacks, ferries and market stalls are cash or UPI only.",
    ],
    tips: [
      "Split the trip: 3 nights in South Goa (Palolem/Agonda) for the quiet coves, then 3 nights North (Assagao/Anjuna) for cafés, markets and nightlife.",
      "Do the Fontainhas heritage walk at 8 AM — golden light on the yellow-and-blue Latin Quarter lanes before the heat and traffic.",
      "Take the sunrise slot for the Basilica of Bom Jesus in Old Goa, then pair it with Se Cathedral before the tour buses arrive.",
    ],
  },
};

/**
 * Resolve any blog slug or destination name to its corresponding blog and rich guide.
 */
export function resolveBlog(rawSlug: string): { blog: TravelBlogMeta; guide?: BlogGuide } {
  const norm = (rawSlug || "").toLowerCase().trim();

  // 1. Exact match in FALLBACK_BLOGS
  const exact = FALLBACK_BLOGS.find((b) => b.slug === norm);
  if (exact) {
    return { blog: exact, guide: BLOG_GUIDES[exact.slug] };
  }

  // 2. Mapped destination slug
  const mappedSlug = DESTINATION_BLOG_SLUG_MAP[norm];
  if (mappedSlug) {
    const matched = FALLBACK_BLOGS.find((b) => b.slug === mappedSlug);
    if (matched) {
      return { blog: matched, guide: BLOG_GUIDES[matched.slug] };
    }
  }

  // 3. Partial keyword match (e.g. "varanasi" matches "varanasi-ghats-first-timer")
  const partial = FALLBACK_BLOGS.find((b) => b.slug.includes(norm) || norm.includes(b.slug));
  if (partial) {
    return { blog: partial, guide: BLOG_GUIDES[partial.slug] };
  }

  // 4. Default to first blog
  return { blog: FALLBACK_BLOGS[0]!, guide: BLOG_GUIDES[FALLBACK_BLOGS[0]!.slug] };
}