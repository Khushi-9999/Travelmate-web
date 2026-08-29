/**
 * Destination & Local Attractions dataset and dynamic details generator.
 *
 * Powers interactive attraction cards across destinations (e.g. Udaipur, Agra,
 * Jaipur, Varanasi, Delhi, Goa, Manali, Shimla, Haridwar, Rishikesh, Amritsar,
 * Ayodhya, Mathura, Vrindavan, Kashmir, Kerala, Mumbai, Hyderabad, Kolkata, Bengaluru).
 *
 * Every attraction card opens a comprehensive details panel with:
 * - Image
 * - Detailed description
 * - Why visit
 * - Distance from main destination / landmark
 * - Approximate travel time
 * - How to reach
 * - Travel tips
 * - Direct "View on Google Maps" deep-link button
 */

export interface NearbyAttraction {
  name: string;
  image?: string;
  distance: string;
  travelTime?: string;
  description: string;
  why: string;
  timings?: string;
  howToReach?: string;
  travelInfo?: string;
  tips?: string[];
  mapsQuery?: string;
}

/**
 * Curated destination-specific attractions keyed by destination slug or lowercase name.
 */
export const CURATED_ATTRACTIONS: Record<string, NearbyAttraction[]> = {
  "udaipur": [
    {
      name: "Jag Mandir (Lake Garden Palace)",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Jag_Mandir_Palace%2C_Udaipur%2C_Rajasthan.jpg/1280px-Jag_Mandir_Palace%2C_Udaipur%2C_Rajasthan.jpg",
      distance: "Located on an island in Lake Pichola, ~1.2 km from City Palace jetty",
      travelTime: "About 15–20 minutes by scenic boat ride from Rameshwar Ghat (City Palace jetty)",
      description:
        "Jag Mandir, also known as the Lake Garden Palace, is an exquisite 17th-century palace built on an island in Lake Pichola by Maharana Karan Singh and Maharana Jagat Singh. Constructed in yellow sandstone and Makrana marble, the island features carved stone elephants guarding the jetty, the Gul Mahal dome, and landscaped courtyard gardens.",
      why: "Historical refuge of Mughal Prince Khurram (later Emperor Shah Jahan) in 1623, whose stone architecture inspired the Taj Mahal. Offers magnificent panoramic views across Lake Pichola back toward the City Palace.",
      timings: "Open daily 10:00 AM – 06:00 PM (boat access runs until dusk)",
      howToReach:
        "Board an official solar/motor boat from the City Palace jetty (Bansi Ghat / Rameshwar Ghat). Boats run every 30 minutes throughout the day.",
      travelInfo:
        "Boat tickets include 1 hour on Jag Mandir island with access to its marble courtyards, heritage museum gallery, and café.",
      tips: [
        "Take the 04:30 PM boat to catch the sunset golden hour illuminating the palace marble.",
        "Boat tickets can be purchased directly at the City Palace ticket counter.",
        "Dine or enjoy a royal coffee at the Darikhana restaurant on the lake terrace.",
      ],
      mapsQuery: "Jag Mandir, Lake Pichola, Udaipur, Rajasthan",
    },
    {
      name: "City Palace, Udaipur",
      image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Evening_view%2C_City_Palace%2C_Udaipur.jpg",
      distance: "Heart of Udaipur Old City, on the eastern bank of Lake Pichola",
      travelTime: "5–10 minutes from Old City hotels; 20 minutes from Udaipur Railway Station",
      description:
        "Rajasthan's largest palace complex, built over nearly 400 years by successive Mewar Maharanas. It features a fusion of Rajasthani and Mughal architecture, with ornate balconies, mirror-work courtyards (Mor Chowk), crystal galleries, and sweeping lake views.",
      why: "The architectural crowning jewel of Mewar history, housing magnificent silver carriages, peacock mosaics, and the Zenana Mahal museum.",
      timings: "Open daily 09:00 AM – 09:00 PM (Museum entry until 05:30 PM)",
      howToReach: "Easily accessible by auto-rickshaw, cab, or a pleasant walk from Gangaur Ghat and Jagdish Chowk.",
      travelInfo: "Audio guides and registered guides available at Badi Pol entrance.",
      tips: [
        "Visit early morning at 09:00 AM to beat tour groups and midday heat.",
        "Do not miss the evening Light and Sound Show (Mewar Sound & Light) in the Manek Chowk courtyard.",
        "Allow at least 2.5 to 3 hours to explore the museum galleries thoroughly.",
      ],
      mapsQuery: "City Palace, Udaipur, Rajasthan",
    },
    {
      name: "Lake Pichola",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Lake_Pichola%2C_Udaipur.jpg/1280px-Lake_Pichola%2C_Udaipur.jpg",
      distance: "Central Udaipur",
      travelTime: "Walkable from anywhere in the Old City",
      description:
        "An iconic artificial freshwater lake created in 1362 AD, surrounded by hills, palaces, heritage havelis, and ancient bathing ghats. It houses the floating Lake Palace (Taj Lake Palace) and Jag Mandir island.",
      why: "The signature romantic postcard of Udaipur — sunset boat cruises offer unmatched views of the Aravalli hills reflecting on tranquil waters.",
      timings: "Open 24 hours (Boating: 06:00 AM – 06:00 PM)",
      howToReach: "Reach via Gangaur Ghat, Lal Ghat, or the City Palace boat jetty.",
      travelInfo: "Regular boat cruises available from Municipal jetty at Dudh Talai (budget) and City Palace (premium).",
      tips: [
        "Watch sunset from Gangaur Ghat or Ambrai Ghat for the best free photography viewpoint.",
        "Rooftop restaurants near Lal Ghat offer majestic night views of the illuminated palaces across the lake.",
      ],
      mapsQuery: "Lake Pichola, Udaipur, Rajasthan",
    },
    {
      name: "Saheliyon Ki Bari",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Saheliyon_ki_bari.jpg/1280px-Saheliyon_ki_bari.jpg",
      distance: "~4 km north of City Palace",
      travelTime: "About 10–15 minutes by auto-rickshaw or taxi",
      description:
        "A historic garden of the royal maidens built by Maharana Sangram Singh II in the 18th century. Known for its lush lawns, marble pavilions, lotus pools, and rain-simulating fountains engineered without electric pumps.",
      why: "Remarkable centuries-old water engineering with gravity-fed fountains and serene shaded marble pavilions.",
      timings: "Open daily 09:00 AM – 07:00 PM",
      howToReach: "Accessible by auto-rickshaw or taxi along Saheli Marg near Fateh Sagar Lake.",
      tips: [
        "Visit in the morning when the fountains are active and the garden is calm.",
        "A modest entry fee applies (₹20 for Indians, ₹100 for foreigners).",
      ],
      mapsQuery: "Saheliyon Ki Bari, Udaipur, Rajasthan",
    },
    {
      name: "Monsoon Palace (Sajjangarh)",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Sajjangarh_Fort_Udaipur.jpg/1280px-Sajjangarh_Fort_Udaipur.jpg",
      distance: "~10 km west of Udaipur city centre",
      travelTime: "About 25–30 minutes drive up Bansdara mountain",
      description:
        "A hilltop palatial residence perched 944m above sea level on Bansdara peak in the Aravalli hills, built by Maharana Sajjan Singh in 1884 to watch monsoon clouds and track seasonal weather.",
      why: "Offers the most dramatic 360-degree panoramic view of Udaipur, its lakes, and the entire Aravalli mountain range at sunset.",
      timings: "Open daily 09:00 AM – 06:00 PM",
      howToReach: "Forest department shuttle jeeps or private cabs drive up the winding hill road from Sajjangarh Biological Park gate.",
      tips: [
        "Arrive by 04:30 PM to catch the sunset over the valley.",
        "Night lighting turns the hilltop palace into a glowing fortress seen from anywhere in the city.",
      ],
      mapsQuery: "Monsoon Palace Sajjangarh, Udaipur, Rajasthan",
    },
    {
      name: "Bagore Ki Haveli",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Bagore_ki_Haveli_Udaipur.jpg/1280px-Bagore_ki_Haveli_Udaipur.jpg",
      distance: "At Gangaur Ghat, Lake Pichola",
      travelTime: "Walkable from Old City hotels",
      description:
        "An 18th-century royal haveli on the waterfront with over 100 rooms displaying royal costumes, glass mosaic art, and traditional Rajasthani puppets.",
      why: "Famous for the daily Dharohar Rajasthani Folk Dance and puppet show performed live on the open lakeside courtyard every evening.",
      timings: "Museum: 09:30 AM – 05:30 PM; Dharohar Dance Show: 07:00 PM – 08:00 PM",
      howToReach: "Walk directly to Gangaur Ghat in Udaipur Old City.",
      tips: [
        "Buy dance show tickets by 05:30 PM at the courtyard counter as seats sell out quickly.",
        "Includes the thrilling Chari and Bhavai dance where dancers balance up to 9 brass pots on their heads.",
      ],
      mapsQuery: "Bagore Ki Haveli, Gangaur Ghat, Udaipur, Rajasthan",
    },
    {
      name: "Kumbhalgarh Fort",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Kumbhalgarh_Fort_Wall.jpg/1280px-Kumbhalgarh_Fort_Wall.jpg",
      distance: "~85 km north of Udaipur",
      travelTime: "About 2 to 2.5 hours by car through the Aravalli hills",
      description:
        "A UNESCO World Heritage hill fort built by Rana Kumbha in the 15th century. It features the second-longest continuous wall in the world (36 km) after the Great Wall of China, protecting over 300 ancient temples.",
      why: "The birthplace of legendary warrior Maharana Pratap and an invincible Mewar fortress with breathtaking rampart views.",
      timings: "Open daily 09:00 AM – 06:00 PM (Light & Sound show at 07:00 PM)",
      howToReach: "Best visited by hiring a private taxi or day-tour cab from Udaipur.",
      tips: [
        "Pair with a visit to Ranakpur Jain Temple on a single full-day circuit from Udaipur.",
        "Wear good walking shoes for the steep climb to Badal Mahal (Palace of Clouds) at the peak.",
      ],
      mapsQuery: "Kumbhalgarh Fort, Rajsamand, Rajasthan",
    },
    {
      name: "Ranakpur Jain Temple",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Ranakpur_Jain_temple_01.jpg/1280px-Ranakpur_Jain_temple_01.jpg",
      distance: "~90 km north-west of Udaipur",
      travelTime: "About 2 hours by car",
      description:
        "A 15th-century masterpiece of Jain architecture constructed in light-colored marble. Supported by 1,444 intricately carved marble pillars — remarkably, no two pillars share the same design.",
      why: "One of the most spectacular architectural and spiritual wonders in India, renowned for its lace-like stone carvings.",
      timings: "Open for tourists 12:00 PM – 05:00 PM daily",
      howToReach: "Private cab or state bus on the Udaipur–Jodhpur highway route.",
      tips: [
        "Dress code strictly enforced: Shoulders and knees must be covered; leather items are not allowed.",
        "Audio guides available at the entrance are highly recommended.",
      ],
      mapsQuery: "Ranakpur Jain Temple, Pali, Rajasthan",
    },
  ],

  "taj-mahal-agra": [
    {
      name: "Agra Fort",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Agra_Fort_in_India.jpg/1280px-Agra_Fort_in_India.jpg",
      distance: "Approximately 2.5 km from the Taj Mahal",
      travelTime: "About 10 minutes by auto-rickshaw or car",
      description:
        "A vast red-sandstone Mughal fortress on the banks of the Yamuna, begun by Akbar in 1565 and expanded under Shah Jahan. Its palaces, mosques, and audience halls (Diwan-i-Aam, Diwan-i-Khas, Sheesh Mahal) make it a UNESCO World Heritage Site.",
      why: "Where Shah Jahan spent his final years gazing at the Taj Mahal across the river from the octagonal Musamman Burj tower.",
      timings: "Open daily 06:00 AM – 06:00 PM (Sunrise to Sunset)",
      howToReach:
        "Entry via the Amar Singh Gate. Readily accessible by auto, battery cab, or app taxi from anywhere in Agra.",
      tips: [
        "Visit in the morning right after Taj Mahal sunrise to beat the heat.",
        "Allow at least 2 hours to walk through the palaces and ramparts.",
        "Official ASI guides and audio guides are available at Amar Singh Gate.",
      ],
      mapsQuery: "Agra Fort, Agra, Uttar Pradesh",
    },
    {
      name: "Mehtab Bagh",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Mehtab_Bagh_Agra.jpg/1280px-Mehtab_Bagh_Agra.jpg",
      distance: "Approximately 4 km from the Taj Mahal across the Yamuna",
      travelTime: "About 10–15 minutes by car or auto across the Yamuna Bridge",
      description:
        "A charbagh-style Mughal garden complex aligned perfectly with the Taj Mahal on the opposite bank of the Yamuna River. Known as the Moonlight Garden, it was designed as the ultimate riverfront viewing garden.",
      why: "The single best vantage point in Agra for sunset silhouette photography and river reflections of the Taj Mahal without crowds.",
      timings: "Open daily 06:00 AM – 06:00 PM (Sunrise to Sunset)",
      howToReach: "Accessible by auto or taxi via the Ambedkar Bridge to the north bank.",
      tips: [
        "Arrive 45 minutes before sunset for the golden-hour glow.",
        "Carry insect repellent for the riverside lawn during dusk.",
      ],
      mapsQuery: "Mehtab Bagh, Agra, Uttar Pradesh",
    },
    {
      name: "Itmad-ud-Daulah (Baby Taj)",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Tomb_of_I%27tim%C4%81d-ud-Daulah%2C_Agra.jpg/1280px-Tomb_of_I%27tim%C4%81d-ud-Daulah%2C_Agra.jpg",
      distance: "Approximately 7 km from Taj Mahal",
      travelTime: "About 15–20 minutes by auto or car",
      description:
        "Known as the 'Baby Taj' or 'Jewel Box', this delicate marble mausoleum was built between 1622 and 1628 by Empress Nur Jahan for her father Mirza Ghiyas Beg. It is the first Mughal structure built entirely from white marble with polychrome pietra dura.",
      why: "Features the finest, most intricate marble inlay craftsmanship in Agra, widely regarded as the stylistic precursor to the Taj Mahal.",
      timings: "Open daily 06:00 AM – 06:00 PM",
      howToReach: "Located on the eastern bank of the Yamuna, reachable by auto or cab.",
      tips: [
        "Far quieter than the Taj Mahal; ideal for close-up architectural study and peaceful photos.",
        "Takes about 45 minutes to 1 hour to explore.",
      ],
      mapsQuery: "Tomb of Itimad-ud-Daulah, Agra, Uttar Pradesh",
    },
    {
      name: "Fatehpur Sikri",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Buland_Darwaza_Fatehpur_Sikri.jpg/1280px-Buland_Darwaza_Fatehpur_Sikri.jpg",
      distance: "Approximately 40 km west of Agra",
      travelTime: "About 1 hour by private car, taxi, or bus",
      description:
        "The short-lived capital of the Mughal Empire founded by Akbar in 1571. A UNESCO World Heritage complex in red sandstone containing the towering 54-meter Buland Darwaza, the white marble Tomb of Salim Chishti, Panch Mahal, and Jodha Bai's Palace.",
      why: "One of the best-preserved 16th-century ghost cities in the world, combining Persian, Hindu, and Jain architectural elements.",
      timings: "Open daily 06:00 AM – 06:00 PM",
      howToReach: "Hire a private cab for a half-day excursion from Agra, or take the UPSRTC bus from Idgah Bus Stand.",
      tips: [
        "A battery shuttle bus connects the outer parking lot to the palace complex gates.",
        "Tie a sacred red thread at the marble jali screen of Salim Chishti's Dargah for blessings.",
      ],
      mapsQuery: "Fatehpur Sikri, Uttar Pradesh",
    },
    {
      name: "Akbar's Tomb, Sikandra",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Akbar%27s_Tomb%2C_Sikandra.jpg/1280px-Akbar%27s_Tomb%2C_Sikandra.jpg",
      distance: "Approximately 10 km north-west of Agra centre",
      travelTime: "About 20 minutes by cab along the Agra-Delhi highway",
      description:
        "The sandstone and marble mausoleum of Emperor Akbar the Great, set within a vast 119-acre garden where deer and peacocks roam freely.",
      why: "A striking multi-tiered pyramid structure blending Islamic, Hindu, Christian, and Buddhist architectural motifs symbolizing Din-i Ilahi.",
      timings: "Open daily 06:00 AM – 06:00 PM (Sunrise to Sunset)",
      howToReach: "Accessible by taxi or auto along the Mathura Road at Sikandra.",
      tips: [
        "Combine it with the drive when arriving from or returning to Delhi.",
        "Peaceful, shaded gardens with far fewer tourists.",
      ],
      mapsQuery: "Akbar's Tomb, Sikandra, Agra, Uttar Pradesh",
    },
  ],

  "varanasi": [
    {
      name: "Kashi Vishwanath Temple",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Kashi_Vishwanath_Temple_Corridor.jpg/1280px-Kashi_Vishwanath_Temple_Corridor.jpg",
      distance: "Near Dashashwamedh Ghat in the heart of Old Varanasi",
      travelTime: "5 minutes walk from Godowlia Chowk / Dashashwamedh Ghat",
      description:
        "One of the twelve sacred Jyotirlingas of Lord Shiva and the spiritual nucleus of Varanasi. The modern expanded Vishwanath Corridor connects the golden-spired sanctum directly to the Ganges River.",
      why: "One of Hinduism's holiest pilgrimage destinations with two magnificent 800-kg gold leaf spires gifted by Maharaja Ranjit Singh.",
      timings: "Open daily 03:00 AM – 11:00 PM (Mangala Aarti at 03:00 AM; Shringar Aarti at 09:00 PM)",
      howToReach: "Walk via Godowlia Chowk or enter directly from the riverfront via the newly built Vishwanath Corridor gate.",
      tips: [
        "Electronic devices, mobile phones, bags, and leather items must be kept in the free lockers at the corridor entrance.",
        "Pre-book Sugam Darshan passes online to bypass general queue lines during peak hours.",
      ],
      mapsQuery: "Kashi Vishwanath Temple, Varanasi, Uttar Pradesh",
    },
    {
      name: "Dashashwamedh Ghat & Ganga Aarti",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg/1280px-Ahilya_Ghat_by_the_Ganges%2C_Varanasi.jpg",
      distance: "Central waterfront of Varanasi",
      travelTime: "5-minute walk from Godowlia crossing",
      description:
        "The most prominent and active ghat in Varanasi, believed to have been created by Lord Brahma. Every evening at dusk, young priests perform the grand Ganga Aarti with brass multi-tiered lamps, conch shells, and incense.",
      why: "The quintessential spiritual spectacle of India, drawing thousands of devotees and travellers from across the globe.",
      timings: "Open 24 hours; Evening Ganga Aarti begins ~06:30 PM (Winter) / ~07:00 PM (Summer)",
      howToReach: "Walk down from Godowlia market or take a boat from any other ghat.",
      tips: [
        "Arrive by 05:45 PM for prime seating on the stone steps, or hire a boat to watch the ceremony from the river.",
        "Float a small marigold and diya leaf boat into the river after the aarti.",
      ],
      mapsQuery: "Dashashwamedh Ghat, Varanasi, Uttar Pradesh",
    },
    {
      name: "Assi Ghat",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Assi_Ghat_Varanasi.jpg/1280px-Assi_Ghat_Varanasi.jpg",
      distance: "~3 km south of Dashashwamedh Ghat",
      travelTime: "10 minutes by auto or a 30-minute scenic walk along the ghats",
      description:
        "The southernmost major ghat where the Assi River meets the Ganges. A favourite gathering hub for scholars, yogis, pilgrims, and musicians, famous for the dawn Subah-e-Banaras program.",
      why: "Host of Subah-e-Banaras — free morning Vedic chanting, classical Indian music, and group yoga as the sun rises over the river.",
      timings: "Open 24 hours; Subah-e-Banaras starts at 05:30 AM daily",
      howToReach: "Easily reached by auto-rickshaw from Lanka / BHU or Old City.",
      tips: [
        "Great starting point for morning sunrise boat rides to Manikarnika Ghat.",
        "Surrounded by charming cafés offering lemon-ginger chai, apple pie, and wood-fired pizza.",
      ],
      mapsQuery: "Assi Ghat, Varanasi, Uttar Pradesh",
    },
    {
      name: "Sarnath",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Dhamekh_Stupa_Sarnath.jpg/1280px-Dhamekh_Stupa_Sarnath.jpg",
      distance: "~10 km north-east of Varanasi",
      travelTime: "About 25–30 minutes by auto or taxi",
      description:
        "One of Buddhism's four holy sites, where Gautama Buddha delivered his first sermon (Dhammacakkappavattana Sutta) after attaining enlightenment. Home to the massive 43.6m Dhamek Stupa, Ashoka Pillar, and the Archaeological Museum.",
      why: "Home of India's National Emblem (the Lion Capital of Ashoka) inside the Sarnath Museum and a haven of profound peace.",
      timings: "Monuments: Sunrise to Sunset; Museum: 09:00 AM – 05:00 PM (Closed Fridays)",
      howToReach: "Take an auto-rickshaw or taxi from Varanasi city centre.",
      tips: [
        "Do not miss the Sarnath Archaeological Museum right opposite the stupa complex.",
        "Visit the Thai Temple and the 80-foot Standing Buddha statue nearby.",
      ],
      mapsQuery: "Dhamek Stupa, Sarnath, Varanasi, Uttar Pradesh",
    },
    {
      name: "Ramnagar Fort",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Ramnagar_Fort_Varanasi.jpg/1280px-Ramnagar_Fort_Varanasi.jpg",
      distance: "~14 km from central Varanasi across the Malviya Bridge",
      travelTime: "About 30–40 minutes by car or scenic boat trip",
      description:
        "An 18th-century cream-coloured sandstone fortress on the eastern bank of the Ganges, built by the Kashi Naresh (King of Varanasi). Contains the royal palace museum displaying vintage American cars, bejewelled palanquins, and antique weaponry.",
      why: "Offers a glimpse into the royal heritage of Varanasi and famous for the month-long traditional Ramlila festival.",
      timings: "Open daily 10:00 AM – 05:00 PM",
      howToReach: "Reachable by road via Samne Ghat bridge or by hiring a private boat.",
      tips: [
        "Try the famous creamy lassi at Shiv Prasad Lassi Bhandar right outside the fort gate.",
      ],
      mapsQuery: "Ramnagar Fort, Varanasi, Uttar Pradesh",
    },
  ],

  "jaipur": [
    {
      name: "Amber Fort (Amer Fort)",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Amber_Fort_Jaipur.jpg/1280px-Amber_Fort_Jaipur.jpg",
      distance: "~11 km north of Jaipur Pink City",
      travelTime: "About 25 minutes by taxi or auto-rickshaw",
      description:
        "A magnificent hilltop fortress-palace constructed in red sandstone and marble overlooking Maota Lake. Begun by Raja Man Singh I in 1592, it contains the world-renowned Sheesh Mahal (Mirror Palace), Diwan-e-Khas, and Sukh Niwas.",
      why: "A UNESCO World Heritage hill fort; the Sheesh Mahal's ceiling inlaid with thousands of concave convex mirrors creates a star-lit illusion under single candlelight.",
      timings: "Open daily 08:00 AM – 05:30 PM (Night viewing: 06:30 PM – 09:15 PM)",
      howToReach: "Jeep shuttle, taxi, or open-top tourist bus from Jaipur city.",
      tips: [
        "Arrive before 09:00 AM to beat tour bus crowds and explore courtyards in cool morning air.",
        "Included in the Jaipur Composite Ticket.",
      ],
      mapsQuery: "Amber Palace, Amer, Jaipur, Rajasthan",
    },
    {
      name: "Hawa Mahal (Palace of Winds)",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
      distance: "Heart of Jaipur Pink City (Badi Choupad)",
      travelTime: "Central location, walkable from Badi Choupad metro station",
      description:
        "A 5-story pink sandstone honeycomb facade built in 1799 by Maharaja Sawai Pratap Singh. Its 953 intricately carved jharokhas (small windows) allowed royal ladies to observe street life without being seen.",
      why: "The defining architectural landmark of Jaipur, engineered to channel breeze through narrow flutes to keep the palace cool even in desert heat.",
      timings: "Open daily 09:00 AM – 05:00 PM",
      howToReach: "Walkable in the Pink City; 2-minute walk from Badi Choupad Metro station.",
      tips: [
        "Photograph the facade in the morning when sunlight strikes the pink sandstone directly.",
        "Visit the rooftop Tattoo Café or Wind View Café across the street for iconic elevated photos.",
      ],
      mapsQuery: "Hawa Mahal, Jaipur, Rajasthan",
    },
    {
      name: "City Palace, Jaipur",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/62/City_Palace_Jaipur.jpg/1280px-City_Palace_Jaipur.jpg",
      distance: "At Jaleb Chowk, adjacent to Hawa Mahal",
      travelTime: "Walkable from Hawa Mahal in the Pink City",
      description:
        "The seat of the Maharaja of Jaipur, built by Maharaja Sawai Jai Singh II. Features the Chandra Mahal, Mubarak Mahal, the Peacock Gate (Pritam Niwas Chowk), and two giant silver Gangajali urns (Guinness World Record).",
      why: "A functioning royal residence with museums displaying royal weaponry, Mughal textiles, and the dazzling Peacock Courtyard.",
      timings: "Open daily 09:30 AM – 05:00 PM (Night visit: 07:00 PM – 10:00 PM)",
      howToReach: "Walk from Badi Choupad or take an auto to Sireh Deori gate.",
      tips: [
        "Standard museum ticket covers the public courtyards; special Royal Grandeur tickets allow access to the private Chandra Mahal.",
      ],
      mapsQuery: "City Palace, Jaipur, Rajasthan",
    },
    {
      name: "Jantar Mantar",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Jantar_Mantar_Jaipur.jpg/1280px-Jantar_Mantar_Jaipur.jpg",
      distance: "Next to City Palace, Jaipur",
      travelTime: "2-minute walk from City Palace entrance",
      description:
        "A collection of 19 monumental stone astronomical instruments built in 1734 by astronomer-king Sawai Jai Singh II. Includes the Vrihat Samrat Yantra, the world's largest stone sundial (27m high, accurate to 2 seconds).",
      why: "A UNESCO World Heritage Site showcasing 18th-century astronomical and mathematical genius.",
      timings: "Open daily 09:00 AM – 05:00 PM",
      howToReach: "Walk from City Palace or Hawa Mahal.",
      tips: [
        "Hiring a registered guide is essential to understand how each stone instrument measures celestial time and solar coordinates.",
      ],
      mapsQuery: "Jantar Mantar, Jaipur, Rajasthan",
    },
    {
      name: "Nahargarh Fort",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Nahargarh_Fort_Jaipur.jpg/1280px-Nahargarh_Fort_Jaipur.jpg",
      distance: "~6 km from Jaipur centre on the Aravalli ridge",
      travelTime: "About 20 minutes drive up the winding ridge road",
      description:
        "A rugged hilltop fort standing along the edge of the Aravalli hills overlooking the entire Pink City. Built in 1734 by Maharaja Sawai Jai Singh II, it houses the Madhavendra Bhawan with identical suites for royal queens.",
      why: "The premier sunset viewpoint in Jaipur — watch the entire city lights turn on below as the sun sets over the desert horizon.",
      timings: "Open daily 10:00 AM – 05:30 PM (Restaurants on ramparts open until 10:00 PM)",
      howToReach: "By taxi or auto along the mountain road, or trek via the old paved trail from Purani Basti.",
      tips: [
        "Enjoy dinner or chai at the Padao open-air restaurant on the fort ramparts at sunset.",
      ],
      mapsQuery: "Nahargarh Fort, Jaipur, Rajasthan",
    },
    {
      name: "Jal Mahal (Water Palace)",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Jal_Mahal_Jaipur.jpg/1280px-Jal_Mahal_Jaipur.jpg",
      distance: "~4 km north of Jaipur on the Amber Fort road",
      travelTime: "About 10 minutes from Pink City",
      description:
        "A romantic 5-story palace built in red sandstone floating in the middle of Man Sagar Lake. Four floors are submerged underwater when the lake is full, with only the top pavilion visible.",
      why: "A spectacular photo stop against the backdrop of the Aravalli hills, especially at dusk when underwater lights illuminate the palace.",
      timings: "Viewable from the paved lake promenade 24 hours (Interior entry currently restricted to boat restoration projects)",
      howToReach: "Stop along the main Amer Road; ample roadside promenade parking.",
      tips: [
        "Best photographed during sunrise or early evening from the lakeside paved promenade.",
        "Sample roasted bhutta (corn) and kulfi from street vendors along the walkway.",
      ],
      mapsQuery: "Jal Mahal, Jaipur, Rajasthan",
    },
  ],

  "delhi": [
    {
      name: "Red Fort (Lal Qila)",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Red_Fort_in_Delhi.jpg/1280px-Red_Fort_in_Delhi.jpg",
      distance: "Netaji Subhash Marg, Old Delhi",
      travelTime: "5 minutes from Lal Qila Metro station",
      description:
        "The historic seat of Mughal Emperors for nearly 200 years, built by Shah Jahan in 1639. A UNESCO World Heritage fortress in red sandstone containing Diwan-i-Aam, Diwan-i-Khas, and the Lahori Gate where the Prime Minister addresses the nation on Independence Day.",
      why: "The symbol of Indian independence and peak Mughal fortress architecture.",
      timings: "Open 09:30 AM – 04:30 PM (Closed Mondays)",
      howToReach: "Lal Qila or Chandni Chowk Metro stations (Violet and Yellow lines).",
      tips: ["Book tickets online to skip long counter lines; attend the evening sound and light show."],
      mapsQuery: "Red Fort, Old Delhi, Delhi",
    },
    {
      name: "Qutub Minar",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Qutb_Minar_2022.jpg/1280px-Qutb_Minar_2022.jpg",
      distance: "Mehrauli, South Delhi",
      travelTime: "10 minutes from Qutab Minar Metro station (Yellow Line)",
      description:
        "A 72.5-meter red sandstone tower begun by Qutb-ud-din Aibak in 1192, standing as the tallest brick minaret in the world. A UNESCO World Heritage complex housing the 1,600-year-old rust-resistant Iron Pillar of Chandragupta II.",
      why: "Masterpiece of Indo-Islamic Afghan architecture set within beautifully maintained gardens.",
      timings: "Open daily 07:00 AM – 05:00 PM (Illuminated until 10:00 PM)",
      howToReach: "Qutab Minar Metro station, then a 5-minute auto-rickshaw ride.",
      tips: ["Visit late afternoon for soft light on the red sandstone fluted carvings."],
      mapsQuery: "Qutub Minar, Mehrauli, New Delhi",
    },
    {
      name: "Humayun's Tomb",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Humayun%27s_Tomb_Delhi.jpg/1280px-Humayun%27s_Tomb_Delhi.jpg",
      distance: "Nizamuddin East, New Delhi",
      travelTime: "10 minutes from JLN Stadium Metro station",
      description:
        "The grand red-sandstone and marble mausoleum of the second Mughal Emperor Humayun, commissioned by Empress Bega Begum in 1565. The earliest example of Mughal Charbagh garden-tomb architecture that directly inspired the Taj Mahal.",
      why: "UNESCO World Heritage Site with restored flowing water channels and symmetrically framed arched domes.",
      timings: "Open daily 06:00 AM – 06:00 PM (Sunrise to Sunset)",
      howToReach: "Auto from JLN Stadium or Khan Market Metro stations.",
      tips: ["Combine with a stroll through the adjacent Sunder Nursery heritage park."],
      mapsQuery: "Humayun's Tomb, Nizamuddin, New Delhi",
    },
    {
      name: "India Gate",
      image: "https://upload.wikimedia.org/wikipedia/commons/7/75/India_Gate_%28All_India_War_Memorial%29.jpg",
      distance: "Kartavya Path (Rajpath), Central New Delhi",
      travelTime: "Central location, near Central Secretariat Metro station",
      description:
        "A 42-meter triumphal arch war memorial designed by Sir Edwin Lutyens, commemorating 84,000 soldiers of the British Indian Army who died in World War I. Includes the National War Memorial park with the eternal flame.",
      why: "The civic heart of New Delhi, vibrant in the evening with illuminated fountains and family picnics.",
      timings: "Open 24 hours daily",
      howToReach: "Central Secretariat / Khan Market Metro stations.",
      tips: ["Best visited in the evening after 06:30 PM when lit up; try ice cream from Kartavya Path vendors."],
      mapsQuery: "India Gate, New Delhi",
    },
  ],
};

/**
 * Get comprehensive attraction details for any given attraction name & destination context.
 * Dynamically constructs rich data if not explicitly listed in curated datasets.
 */
export function getAttractionDetails(
  attraction: {
    name: string;
    image?: string | null | undefined;
    description?: string | null | undefined;
    short_description?: string | null | undefined;
    address?: string | null | undefined;
    why?: string | null | undefined;
    distance?: string | null | undefined;
    travelTime?: string | null | undefined;
    howToReach?: string | null | undefined;
    timings?: string | null | undefined;
    travelInfo?: string | null | undefined;
    tips?: string[];
  } | string,
  destinationContext?: {
    name?: string | null | undefined;
    city?: string | null | undefined;
    state?: string | null | undefined;
    slug?: string | null | undefined;
  }
): NearbyAttraction {
  const nameStr = typeof attraction === "string" ? attraction : attraction.name;
  const destSlug = destinationContext?.slug?.toLowerCase() || "";
  const destName = destinationContext?.name || destinationContext?.city || "this destination";
  const city = destinationContext?.city || "";
  const state = destinationContext?.state || "";

  // The caller-provided image (i.e. the exact image already shown on the
  // attraction card) ALWAYS wins — it must never be swapped for a curated,
  // default or food image, so the detail popup shows the same picture as the card.
  const providedImage =
    typeof attraction === "object" && attraction.image ? attraction.image : undefined;

  // 1. Check if exact or partial match exists in CURATED_ATTRACTIONS
  const normName = nameStr.toLowerCase().trim();
  for (const [key, list] of Object.entries(CURATED_ATTRACTIONS)) {
    if (destSlug.includes(key) || key.includes(destSlug)) {
      const match = list.find(
        (a) =>
          a.name.toLowerCase().includes(normName) ||
          normName.includes(a.name.toLowerCase()) ||
          normName.split("(")[0]?.trim() === a.name.toLowerCase().split("(")[0]?.trim()
      );
      if (match) return providedImage ? { ...match, image: providedImage } : match;
    }
  }

  // 2. Check across all curated lists
  for (const list of Object.values(CURATED_ATTRACTIONS)) {
    const match = list.find(
      (a) =>
        a.name.toLowerCase().includes(normName) ||
        normName.includes(a.name.toLowerCase())
    );
    if (match) return providedImage ? { ...match, image: providedImage } : match;
  }

  // 3. Fallback dynamically generated rich data
  const isObj = typeof attraction === "object";
  const desc =
    (isObj && (attraction.description || attraction.short_description)) ||
    `${nameStr} is one of the most prominent cultural and historical landmarks in ${destName}, celebrated for its rich heritage and scenic architecture.`;

  const why =
    (isObj && attraction.why) ||
    `Offers visitors an authentic glimpse into the culture, craftsmanship, and historic charm of ${destName}.`;

  const dist =
    (isObj && attraction.distance) ||
    "Located within the central heritage zone of " + (city || destName);

  const travelTime =
    (isObj && attraction.travelTime) ||
    "Approximately 10–25 minutes by local auto-rickshaw or taxi";

  const howToReach =
    (isObj && (attraction.howToReach || attraction.travelInfo)) ||
    `Easily reachable by local auto-rickshaw, app cab (Uber/Ola), or taxi from central ${city || destName}.`;

  const timings =
    (isObj && attraction.timings) ||
    "Typically open daily from 09:00 AM to 06:00 PM (confirm on arrival)";

  const tips =
    (isObj && attraction.tips && attraction.tips.length > 0)
      ? attraction.tips
      : [
          "Visit in the morning or late afternoon for the best lighting and pleasant weather.",
          "Wear comfortable walking shoes and carry a reusable water bottle.",
          "Photography is permitted in most outdoor courtyard areas.",
        ];

  const mapsQuery = [nameStr, city, state, "India"].filter(Boolean).join(", ");

  return {
    name: nameStr,
    image:
      providedImage ||
      "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
    distance: dist,
    travelTime,
    description: desc,
    why,
    timings,
    howToReach,
    travelInfo: howToReach,
    tips,
    mapsQuery,
  };
}

/** Merge curated details with the database's nearby list for a destination. */
export function getNearbyAttractions(
  destSlug: string,
  dbNearby: Array<{ name?: string; distance?: string; description?: string; why?: string; image?: string }>,
  destinationContext?: { name?: string | null | undefined; city?: string | null | undefined; state?: string | null | undefined }
): NearbyAttraction[] {
  const curated = CURATED_ATTRACTIONS[destSlug];
  if (curated && curated.length) return curated;

  if (!Array.isArray(dbNearby) || dbNearby.length === 0) {
    // Check if we have matching curated list by substring
    for (const [k, list] of Object.entries(CURATED_ATTRACTIONS)) {
      if (destSlug.includes(k) || k.includes(destSlug)) return list;
    }
    return [];
  }

  return dbNearby
    .filter((p) => p && p.name)
    .map((p) =>
      getAttractionDetails(
        {
          name: p.name!,
          distance: p.distance,
          description: p.description,
          why: p.why,
          image: p.image,
        },
        { slug: destSlug, ...destinationContext }
      )
    );
}