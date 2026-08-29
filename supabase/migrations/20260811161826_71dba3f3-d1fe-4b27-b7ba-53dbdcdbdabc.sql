
ALTER TABLE public.destinations
  ADD COLUMN IF NOT EXISTS history text,
  ADD COLUMN IF NOT EXISTS famous_food text[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS nearby_places jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS emergency_info jsonb NOT NULL DEFAULT '{}'::jsonb,
  ADD COLUMN IF NOT EXISTS how_to_reach text,
  ADD COLUMN IF NOT EXISTS local_transport text,
  ADD COLUMN IF NOT EXISTS travel_tips text[] NOT NULL DEFAULT '{}';

-- Use Special:FilePath so Wikimedia always serves a valid size (fixes broken images)
UPDATE public.destinations SET hero_image = 'https://commons.wikimedia.org/wiki/Special:FilePath/' || f || '?width=1280',
                               thumbnail_image = 'https://commons.wikimedia.org/wiki/Special:FilePath/' || f || '?width=800'
FROM (VALUES
  ('taj-mahal-agra','Taj_Mahal_(Edited).jpeg'),
  ('varanasi','Ahilya_Ghat_by_the_Ganges,_Varanasi.jpg'),
  ('delhi','India_Gate_(All_India_War_Memorial).jpg'),
  ('haridwar','Ganga_aarti_haridwar_01.jpg'),
  ('rishikesh','Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg'),
  ('jaipur','East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg'),
  ('udaipur','Evening_view,_City_Palace,_Udaipur.jpg'),
  ('goa','Palolem_Beach,_South_Goa.jpg'),
  ('manali','Manali_City.jpg'),
  ('shimla','Landscape_of_Shimla_,_Himachal_Pradesh.jpg'),
  ('amritsar','The_Golden_Temple_of_Amrithsar_7.jpg'),
  ('ayodhya','Shri_Ram_Janambhoomi_Mandir,_Ayodhya_Dham.jpg'),
  ('mathura','Mathura_Temple-Mathura-India0002.JPG'),
  ('vrindavan','Iskon_Temple,_Vrindawan.jpg'),
  ('kashmir','Dal_Lake_Hazratbal_Srinagar.jpg'),
  ('kerala','House_Boat_DSW.jpg'),
  ('mumbai','Mumbai_03-2016_30_Gateway_of_India.jpg'),
  ('hyderabad','Charminar_Hyderabad_1.jpg'),
  ('kolkata','Victoria_Memorial_situated_in_Kolkata.jpg'),
  ('bengaluru','Vidhana_Soudha_2012.jpg')
) AS v(s, f)
WHERE destinations.slug = v.s;

-- Shared, verified public emergency numbers for every Indian destination
UPDATE public.destinations SET emergency_info = jsonb_build_object(
  'emergency','112 — national all-in-one emergency number (police, fire, medical)',
  'police','100 / 112 — ' || city || ' District Police',
  'ambulance','108 — free state emergency ambulance (102 for maternity/child)',
  'fire','101',
  'women_helpline','1091',
  'tourist_help','1363 — Ministry of Tourism 24x7 multilingual tourist helpline',
  'hospital','Information unavailable',
  'note','Numbers above are national/state public helplines. Always confirm the nearest facility with your hotel reception on arrival.'
);

UPDATE public.destinations SET
  history = v.history,
  famous_food = v.food,
  popular_attractions = v.attractions,
  nearby_places = v.nearby::jsonb,
  how_to_reach = v.reach,
  local_transport = v.transport,
  travel_tips = v.tips
FROM (VALUES
('taj-mahal-agra',
 'The Taj Mahal was commissioned in 1631 by the Mughal emperor Shah Jahan as a mausoleum for his wife Mumtaz Mahal, who died in childbirth. Built in white Makrana marble by thousands of artisans, it was largely completed by 1648, with the surrounding complex finished around 1653. Agra itself served as the Mughal capital for much of the 16th and 17th centuries, which is why the city is ringed by Mughal monuments. The Taj Mahal was inscribed as a UNESCO World Heritage Site in 1983 and is protected by the Archaeological Survey of India.',
 ARRAY['Agra Petha','Mughlai kebabs and biryani','Bedai with aloo sabzi','Jalebi and Dalmoth','Paratha at Sadar Bazaar'],
 ARRAY['Taj Mahal','Agra Fort','Mehtab Bagh','Itmad-ud-Daulah (Baby Taj)','Fatehpur Sikri','Akbar''s Tomb, Sikandra'],
 '[{"name":"Agra Fort","distance":"~2.5 km","description":"Red sandstone Mughal fort and UNESCO site.","why":"Shah Jahan spent his final years imprisoned here with a view of the Taj."},
   {"name":"Fatehpur Sikri","distance":"~40 km","description":"Akbar''s abandoned capital city.","why":"Best preserved Mughal city complex, including Buland Darwaza."},
   {"name":"Mathura & Vrindavan","distance":"~55-70 km","description":"Krishna pilgrimage towns.","why":"Easy day trip combining temples and ghats."},
   {"name":"Bharatpur Keoladeo National Park","distance":"~55 km","description":"UNESCO-listed bird sanctuary.","why":"Outstanding winter birdwatching."}]',
 'Agra Cantt is the main railway station with fast trains from Delhi (Gatimaan/Shatabdi, ~1.5-2 hrs). The Yamuna Expressway makes it a 3-4 hr drive from Delhi. Nearest major airport is Delhi (IGI); Agra''s Kheria airport has limited flights.',
 'Auto-rickshaws, cycle rickshaws and battery-operated vehicles near the Taj (fuel vehicles are banned within 500 m). App cabs and prepaid taxis are widely available.',
 ARRAY['Taj Mahal is closed on Fridays','Book tickets online to skip queues; sunrise entry is least crowded','Tripods, food and large bags are not allowed inside','Buy Petha from a well-known Sadar Bazaar shop']),

('varanasi',
 'Varanasi (Kashi/Banaras) is one of the world''s oldest continuously inhabited cities, with settlement evidence going back several millennia. It became a major centre of learning and Shaivism, and the Kashi Vishwanath temple has been destroyed and rebuilt several times, the present structure dating to 1780 under Ahilyabai Holkar. The riverfront ghats were largely built by Maratha, Rajput and Bhonsle patrons in the 18th century. Sarnath nearby is where the Buddha delivered his first sermon.',
 ARRAY['Banarasi Kachori-Sabzi','Tamatar Chaat','Malaiyyo (winter only)','Banarasi Paan','Lassi in clay kulhads','Baati Chokha'],
 ARRAY['Dashashwamedh Ghat & Ganga Aarti','Kashi Vishwanath Temple','Manikarnika Ghat','Assi Ghat','Sarnath','Ramnagar Fort','Banaras Hindu University'],
 '[{"name":"Sarnath","distance":"~10 km","description":"Buddhist site with Dhamek Stupa and museum.","why":"Where the Buddha first taught the Dharma."},
   {"name":"Ramnagar Fort","distance":"~14 km","description":"18th-century riverside fort of the Kashi Naresh.","why":"Vintage museum and Ramlila traditions."},
   {"name":"Chunar Fort","distance":"~40 km","description":"Historic hill fort above the Ganga.","why":"Great views and layered Mughal-British history."},
   {"name":"Vindhyachal","distance":"~70 km","description":"Shakti Peeth temple town.","why":"Popular pilgrimage add-on."}]',
 'Varanasi Junction (BSB) and Banaras (BSBS) stations connect across India. Lal Bahadur Shastri International Airport is ~25 km away. Good highway links to Prayagraj, Lucknow and Gorakhpur.',
 'Auto-rickshaws, e-rickshaws and boats. The old-city lanes near the ghats are walk-only, so expect to walk the last stretch.',
 ARRAY['Ganga Aarti at Dashashwamedh starts around sunset — arrive early or book a boat','Agree boat fares before boarding','Dress modestly at temples; phones are not allowed inside Kashi Vishwanath','Do not photograph cremations at Manikarnika']),

('delhi',
 'Delhi has been the seat of power for successive dynasties — the Tomars, the Delhi Sultanate, the Mughals and the British — with at least seven historic cities on the site. Qutub Minar was begun in 1192, Old Delhi (Shahjahanabad) was founded by Shah Jahan in 1639, and New Delhi was designed by Lutyens and Baker and inaugurated in 1931. Three of its monuments — Qutub Minar, Humayun''s Tomb and the Red Fort — are UNESCO World Heritage Sites.',
 ARRAY['Chandni Chowk Parathas','Butter Chicken and Dal Makhani','Chole Bhature','Kebabs at Jama Masjid lanes','Daulat ki Chaat (winter)','Delhi-style Chaat'],
 ARRAY['Red Fort','Qutub Minar','Humayun''s Tomb','India Gate','Jama Masjid','Lotus Temple','Akshardham','Chandni Chowk'],
 '[{"name":"Agra","distance":"~230 km","description":"Taj Mahal and Agra Fort.","why":"Classic Golden Triangle day trip via Yamuna Expressway."},
   {"name":"Noida & Gurugram","distance":"~20-30 km","description":"Modern malls, dining and nightlife.","why":"Contrast to the historic core."},
   {"name":"Neemrana","distance":"~120 km","description":"15th-century hill fort-palace.","why":"Popular heritage weekend escape."},
   {"name":"Haridwar & Rishikesh","distance":"~220-240 km","description":"Ganga pilgrimage and rafting towns.","why":"Easy overnight trip north."}]',
 'Indira Gandhi International Airport is India''s busiest. New Delhi, Old Delhi, Hazrat Nizamuddin and Anand Vihar stations serve trains nationwide, and ISBTs handle interstate buses.',
 'The Delhi Metro is the fastest way around, supplemented by app cabs, autos and DTC buses.',
 ARRAY['Buy a Metro smart card or use the DMRC app','Many monuments are closed on Mondays','Air quality is poor in Nov-Jan — carry a mask if sensitive','Use prepaid or app taxis from the airport']),

('haridwar',
 'Haridwar, literally the "gateway to God", is one of the seven holiest Hindu cities and one of four sites of the Kumbh Mela. Har Ki Pauri ghat is traditionally associated with a drop of amrit (nectar) falling here, and its Brahma Kund is believed to have been visited by King Vikramaditya''s brother Bhartrihari. The town has been a pilgrimage stop for well over two thousand years and marks the point where the Ganga leaves the Himalaya for the plains.',
 ARRAY['Aloo Puri and Kachori','Chotiwala thalis','Rabri and Kheer','Moti Bazaar chaat','Ayurvedic herbal drinks'],
 ARRAY['Har Ki Pauri','Ganga Aarti','Mansa Devi Temple','Chandi Devi Temple','Maya Devi Temple','Bharat Mata Mandir'],
 '[{"name":"Rishikesh","distance":"~21 km","description":"Yoga and rafting capital on the Ganga.","why":"Natural pairing with Haridwar in one trip."},
   {"name":"Rajaji National Park","distance":"~10 km","description":"Elephant and tiger reserve.","why":"Easy wildlife safari from town."},
   {"name":"Dehradun","distance":"~52 km","description":"Uttarakhand''s capital, gateway to Mussoorie.","why":"Good base for onward hill travel."},
   {"name":"Mussoorie","distance":"~85 km","description":"Colonial hill station.","why":"Cool weather and valley views."}]',
 'Haridwar Junction has direct trains from Delhi, Dehradun and Kolkata. Jolly Grant Airport (Dehradun) is ~35 km. Regular buses run from Delhi ISBT Kashmere Gate (~6 hrs).',
 'Auto-rickshaws, e-rickshaws, shared vikrams and cycle rickshaws. Har Ki Pauri area is largely pedestrian.',
 ARRAY['Alcohol and non-vegetarian food are prohibited in the town','Evening Ganga Aarti is crowded — reach 45 minutes early','River currents are strong; bathe only at chained ghats','Ropeways to Mansa Devi and Chandi Devi save a steep climb']),

('rishikesh',
 'Rishikesh has been an ascetic retreat for centuries, named in tradition after the sage Raibhya Rishi. It gained global attention in 1968 when the Beatles stayed at Maharishi Mahesh Yogi''s ashram, and it has since branded itself the "Yoga Capital of the World". The iconic Lakshman Jhula suspension bridge dates from 1929; the newer Ram Jhula was built in 1986. Modern Rishikesh is also India''s leading white-water rafting centre on the Ganga.',
 ARRAY['Sattvic ashram thali','German Bakery cakes at Laxman Jhula','Chotiwala thali','Herbal teas','Fresh Ganga-side fruit chaat'],
 ARRAY['Lakshman Jhula','Ram Jhula','Triveni Ghat Aarti','Parmarth Niketan','Beatles Ashram (Chaurasi Kutia)','Neelkanth Mahadev Temple','Rafting on the Ganga'],
 '[{"name":"Haridwar","distance":"~21 km","description":"Major pilgrimage town.","why":"Har Ki Pauri aarti in the evening."},
   {"name":"Neelkanth Mahadev","distance":"~32 km","description":"Hill Shiva temple in dense forest.","why":"Scenic drive and important shrine."},
   {"name":"Shivpuri","distance":"~16 km","description":"Rafting and camping hub.","why":"Start point for the popular 16 km rafting stretch."},
   {"name":"Kunjapuri Temple","distance":"~25 km","description":"Hilltop Shakti Peeth.","why":"Sunrise Himalayan views."}]',
 'Nearest railway stations are Rishikesh and Haridwar (~21 km); Jolly Grant Airport is ~20 km. Buses run frequently from Delhi and Dehradun.',
 'Shared vikrams, autos and taxis; the bridges and market lanes are walking-only.',
 ARRAY['Rafting season is roughly September to June (closed in the monsoon)','Alcohol and meat are prohibited in the municipal area','Only raft with a licensed, registered operator','Book ashram stays in advance during peak yoga season']),

('jaipur',
 'Jaipur was founded in 1727 by Maharaja Sawai Jai Singh II, who moved his capital from Amber and had the city laid out on a grid by architect Vidyadhar Bhattacharya — one of India''s first planned cities. Buildings were painted pink in 1876 to welcome the Prince of Wales, giving the "Pink City" its name. The walled city was inscribed as a UNESCO World Heritage Site in 2019, and Jantar Mantar was listed in 2010.',
 ARRAY['Dal Baati Churma','Pyaaz Kachori','Laal Maas','Ghewar','Mawa Kachori','Rajasthani thali'],
 ARRAY['Hawa Mahal','Amber Fort','City Palace','Jantar Mantar','Nahargarh Fort','Jal Mahal','Albert Hall Museum','Johari Bazaar'],
 '[{"name":"Amber (Amer)","distance":"~11 km","description":"Hilltop fort-palace complex.","why":"Sheesh Mahal and sweeping Maota Lake views."},
   {"name":"Ajmer & Pushkar","distance":"~130-145 km","description":"Dargah Sharif and the Brahma temple.","why":"Classic Rajasthan pilgrimage day trip."},
   {"name":"Ranthambore National Park","distance":"~160 km","description":"Tiger reserve around a 10th-century fort.","why":"Among India''s best tiger sightings."},
   {"name":"Abhaneri Stepwell","distance":"~95 km","description":"Chand Baori, a 9th-century stepwell.","why":"Spectacular geometric architecture."}]',
 'Jaipur International Airport (Sanganer) is ~13 km from the centre. Jaipur Junction has frequent trains from Delhi (~4.5 hrs), and the Delhi-Jaipur highway takes about 5 hrs by road.',
 'App cabs, autos, the Jaipur Metro (Pink Line) and low-floor city buses.',
 ARRAY['A composite ticket covers Amber, Hawa Mahal, Jantar Mantar and more','Visit forts early to avoid heat and crowds','Bargain in Johari and Bapu Bazaar','Prefer jeeps over elephant rides at Amber']),

('udaipur',
 'Udaipur was founded in 1559 by Maharana Udai Singh II of the Sisodia dynasty after Chittorgarh came under Mughal pressure, and became the new capital of Mewar. Lake Pichola predates the city (dug in 1362) and the City Palace complex grew over nearly four centuries of successive rulers. Jag Niwas, built in 1743, is now the Taj Lake Palace hotel.',
 ARRAY['Dal Baati Churma','Gatte ki Sabzi','Mirchi Vada','Laal Maas','Malpua','Rajasthani kachori'],
 ARRAY['City Palace','Lake Pichola','Jag Mandir','Jagdish Temple','Saheliyon ki Bari','Fateh Sagar Lake','Monsoon Palace (Sajjangarh)'],
 '[{"name":"Kumbhalgarh Fort","distance":"~85 km","description":"UNESCO hill fort with the world''s second-longest wall.","why":"Dramatic ramparts and light show."},
   {"name":"Ranakpur Jain Temple","distance":"~90 km","description":"Marble temple with 1,444 carved pillars.","why":"Exceptional 15th-century craftsmanship."},
   {"name":"Chittorgarh","distance":"~115 km","description":"Largest fort in India.","why":"Central to Mewar''s history."},
   {"name":"Mount Abu","distance":"~165 km","description":"Rajasthan''s only hill station.","why":"Dilwara temples and cool weather."}]',
 'Maharana Pratap Airport (Dabok) is ~22 km away. Udaipur City railway station connects to Delhi, Jaipur and Ahmedabad, and NH-48/NH-27 give good road access.',
 'Autos, app cabs and boat transfers on Lake Pichola.',
 ARRAY['Sunset boat rides sell out — book at the City Palace jetty early','Lakes are fullest right after the monsoon','Roof-top restaurants near Jagdish Temple give the best palace views','Carry cash for the old-city handicraft markets']),

('goa',
 'Goa was ruled by the Kadambas, the Bahmani Sultanate and the Bijapur Sultanate before the Portuguese captured it in 1510 under Afonso de Albuquerque. It remained a Portuguese territory for 451 years until it was annexed by India in 1961 and became a state in 1987. The churches and convents of Old Goa, including the Basilica of Bom Jesus holding the relics of St Francis Xavier, are a UNESCO World Heritage Site.',
 ARRAY['Goan Fish Curry Rice','Prawn Balchão','Pork Vindaloo','Bebinca','Poi bread','Feni (local spirit)'],
 ARRAY['Palolem Beach','Baga & Calangute Beaches','Basilica of Bom Jesus','Se Cathedral','Fort Aguada','Dudhsagar Falls','Anjuna Flea Market','Chapora Fort'],
 '[{"name":"Old Goa","distance":"~10 km from Panaji","description":"UNESCO churches and convents.","why":"The heart of Portuguese-era Goa."},
   {"name":"Dudhsagar Falls","distance":"~60 km","description":"Four-tiered waterfall on the Mandovi.","why":"Spectacular just after the monsoon."},
   {"name":"Divar & Chorao Islands","distance":"~10-15 km","description":"Quiet river islands with a bird sanctuary.","why":"Village Goa away from the beach crowds."},
   {"name":"Gokarna (Karnataka)","distance":"~145 km","description":"Temple town with quiet beaches.","why":"Laid-back alternative to South Goa."}]',
 'Manohar International Airport (Mopa) and Dabolim Airport both serve Goa. Madgaon and Thivim are the main railway stations on the Konkan Railway, and buses run from Mumbai, Pune and Bengaluru.',
 'Rented scooters and bikes are the norm, plus app cabs, Goa Miles taxis, and local buses between towns.',
 ARRAY['Carry a valid driving licence and always wear a helmet','Peak season is Nov-Feb; the monsoon closes most water sports','Swim only at beaches with lifeguards (Drishti flags)','Photography is restricted inside some churches']),

('manali',
 'Manali takes its name from Manu, the mythological lawgiver said to have recreated human life here after the great flood; the Hadimba Devi temple dates to 1553. It was a quiet trading post on the route to Ladakh and Spiti until the 20th century, and grew rapidly as a tourist town after the 1980s. The Atal Tunnel, opened in 2020, made Lahaul accessible year-round.',
 ARRAY['Siddu','Trout fish','Thukpa and Momos','Babru','Himachali Dham','Local apple cider and juice'],
 ARRAY['Hadimba Devi Temple','Solang Valley','Rohtang Pass','Old Manali','Atal Tunnel','Vashisht Hot Springs','Jogini Falls'],
 '[{"name":"Solang Valley","distance":"~13 km","description":"Adventure sports meadow.","why":"Paragliding, skiing and zorbing."},
   {"name":"Rohtang Pass","distance":"~50 km","description":"High mountain pass at 3,978 m.","why":"Snow views; permit required."},
   {"name":"Kasol & Tosh","distance":"~75 km","description":"Parvati Valley villages.","why":"Riverside cafés and trekking."},
   {"name":"Naggar Castle","distance":"~22 km","description":"Medieval wood-and-stone castle.","why":"Roerich Art Gallery and valley views."}]',
 'Nearest airport is Bhuntar (Kullu), ~50 km. Nearest broad-gauge railhead is Chandigarh (~310 km) or Joginder Nagar narrow gauge. HRTC and Volvo buses run overnight from Delhi (~12-14 hrs).',
 'Local buses, autos and hired taxis; Old Manali and Mall Road are walkable.',
 ARRAY['Rohtang Pass needs an online permit and is closed in winter','Carry warm layers even in summer','Book Solang activities through registered operators','Roads can close after heavy snow or rain — keep buffer days']),

('shimla',
 'Shimla was developed by the British from the 1820s and became the summer capital of British India in 1864, governing the empire for several months each year. The Kalka-Shimla narrow-gauge railway, opened in 1903, is a UNESCO World Heritage Site. The 1972 Shimla Agreement between India and Pakistan was signed here. Colonial buildings such as the Viceregal Lodge and Christ Church still define the ridge.',
 ARRAY['Chana Madra','Sidu','Himachali Dham','Babru','Trout preparations','Mall Road bun-samosa and chai'],
 ARRAY['The Ridge','Mall Road','Christ Church','Jakhoo Temple','Viceregal Lodge','Kufri','Kalka-Shimla Toy Train'],
 '[{"name":"Kufri","distance":"~16 km","description":"Small ski and viewpoint town.","why":"Snow activities in winter."},
   {"name":"Chail","distance":"~45 km","description":"Former Patiala summer capital.","why":"World''s highest cricket ground and quiet forests."},
   {"name":"Narkanda","distance":"~60 km","description":"Apple-orchard town at 2,700 m.","why":"Hatu Peak and skiing."},
   {"name":"Tattapani","distance":"~50 km","description":"Sulphur hot springs on the Sutlej.","why":"Riverside camping and rafting."}]',
 'Shimla Airport (Jubbarhatti) has limited flights; Kalka is the main railhead with the toy train to Shimla (~5 hrs). Buses and taxis run from Chandigarh (~3.5 hrs) and Delhi (~8-9 hrs).',
 'Mall Road and the Ridge are vehicle-free — walk or use the public lift. Taxis and local buses serve outer areas.',
 ARRAY['Book the toy train weeks ahead in peak season','Vehicles are restricted in the core; expect to walk uphill','Winters are freezing — carry proper woollens','Entry permits/green tax apply for some out-of-state vehicles']),

('amritsar',
 'Amritsar was founded in 1577 by Guru Ram Das, the fourth Sikh Guru, around the sacred pool that gives the city its name. The Harmandir Sahib (Golden Temple) was completed in 1604 and later gilded by Maharaja Ranjit Singh in the early 19th century. The city was the site of the Jallianwala Bagh massacre in 1919, a turning point in India''s freedom struggle, and lies close to the Wagah border with Pakistan.',
 ARRAY['Amritsari Kulcha','Makki di Roti with Sarson da Saag','Amritsari Fish Fry','Lassi','Langar meal at the Golden Temple','Jalebi and Phirni'],
 ARRAY['Golden Temple (Harmandir Sahib)','Jallianwala Bagh','Wagah Border Ceremony','Partition Museum','Durgiana Temple','Gobindgarh Fort'],
 '[{"name":"Wagah Border","distance":"~30 km","description":"Daily beating-retreat ceremony.","why":"Dramatic India-Pakistan flag ceremony at sunset."},
   {"name":"Tarn Taran Sahib","distance":"~25 km","description":"Historic gurdwara with the largest sarovar.","why":"Quieter, deeply significant Sikh site."},
   {"name":"Pul Kanjari","distance":"~35 km","description":"Village built by Maharaja Ranjit Singh.","why":"Restored heritage site en route to Wagah."},
   {"name":"Gurdaspur & Dera Baba Nanak","distance":"~95 km","description":"Gateway to the Kartarpur Corridor.","why":"Historic pilgrimage crossing."}]',
 'Sri Guru Ram Dass Jee International Airport is ~11 km away. Amritsar Junction has direct trains from Delhi (~6 hrs) and Mumbai; NH-3 (GT Road) connects by bus and car.',
 'Autos, e-rickshaws and app cabs; the Golden Temple precinct is pedestrian-only.',
 ARRAY['Cover your head and remove shoes at the Golden Temple (free facilities provided)','Langar is served free 24x7 to everyone','Reach Wagah 2 hours early for a seat','Nights at the Golden Temple are beautifully lit and less crowded']),

('ayodhya',
 'Ayodhya is described in the Ramayana as the capital of the Kosala kingdom and the birthplace of Rama. It has been a major pilgrimage centre for centuries, with important Jain and Buddhist associations too. The city has been extensively redeveloped in recent years around the Shri Ram Janmabhoomi Mandir, consecrated in January 2024, along with new roads, a new railway station building and an airport.',
 ARRAY['Litti Chokha','Awadhi thali','Rabri and Jalebi','Khurchan','Pure vegetarian prasad-style meals'],
 ARRAY['Shri Ram Janmabhoomi Mandir','Hanuman Garhi','Kanak Bhawan','Ram Ki Paidi','Nageshwarnath Temple','Guptar Ghat','Saryu Aarti'],
 '[{"name":"Faizabad","distance":"~7 km","description":"Former Nawabi capital of Awadh.","why":"Bahu Begum ka Maqbara and Gulab Bari."},
   {"name":"Lucknow","distance":"~135 km","description":"Awadhi capital city.","why":"Imambaras, Awadhi cuisine and chikankari."},
   {"name":"Prayagraj","distance":"~165 km","description":"Triveni Sangam confluence.","why":"Major pilgrimage and Kumbh site."},
   {"name":"Varanasi","distance":"~200 km","description":"The oldest living city on the Ganga.","why":"Natural pairing on a pilgrimage circuit."}]',
 'Ayodhya Dham Junction is the main railway station; Maharishi Valmiki International Airport serves limited flights. Lucknow airport (~135 km) is the main gateway, with good bus and highway links.',
 'E-rickshaws, autos and shuttle services; much of the temple precinct is walk-only.',
 ARRAY['Phones and bags are restricted inside the main temple — use the free lockers','Visit at dawn to avoid heavy midday crowds','Saryu Aarti at Ram Ki Paidi is best around sunset','Expect very large crowds on Ram Navami and Diwali (Deepotsav)']),

('mathura',
 'Mathura is revered as the birthplace of Krishna and is one of the seven sacred Hindu cities. It was a major political and cultural centre under the Kushan empire (1st-3rd century CE), when the Mathura school of art flourished, and its sculptures are held in the Government Museum. The Shri Krishna Janmasthan temple complex marks the traditional birth site, and the city sits at the heart of the Braj region.',
 ARRAY['Mathura Peda','Kachori with Aloo Sabzi','Lassi','Makhan Mishri','Chaat at Holi Gate'],
 ARRAY['Shri Krishna Janmasthan','Dwarkadhish Temple','Vishram Ghat','Kusum Sarovar','Government Museum','Yamuna Aarti'],
 '[{"name":"Vrindavan","distance":"~12 km","description":"Town of Krishna temples.","why":"Banke Bihari and ISKCON temples."},
   {"name":"Govardhan","distance":"~22 km","description":"Sacred hill and 21 km parikrama.","why":"Central to Krishna legend."},
   {"name":"Barsana & Nandgaon","distance":"~45 km","description":"Radha''s and Nanda''s villages.","why":"Famous Lathmar Holi."},
   {"name":"Agra","distance":"~55 km","description":"Taj Mahal and Mughal monuments.","why":"Easy same-day extension."}]',
 'Mathura Junction is a major stop on the Delhi-Mumbai and Delhi-Agra lines. The Yamuna Expressway puts Delhi ~2.5 hrs away; nearest airports are Agra and Delhi.',
 'E-rickshaws, autos, tempos and cycle rickshaws between Mathura and Vrindavan.',
 ARRAY['Phones and leather items are restricted at Janmasthan','Holi here is extraordinary but extremely crowded','Watch out for monkeys near temples — hold on to glasses and phones','Buy peda from a long-established shop near the Janmasthan']),

('vrindavan',
 'Vrindavan is the forest town where Krishna is said to have spent his childhood. It was largely re-established in the 16th century by Chaitanya Mahaprabhu and the six Goswamis, who identified the sacred sites and built the earliest temples such as Madan Mohan and Govind Dev. The Banke Bihari temple dates to 1864, and the ISKCON Krishna-Balaram Mandir opened in 1975, making the town a global centre for Vaishnav devotion.',
 ARRAY['Makhan Mishri','Vrindavan Peda','Rabri','Kachori-Sabzi','Chappan Bhog prasad'],
 ARRAY['Banke Bihari Temple','ISKCON Krishna-Balaram Mandir','Prem Mandir','Nidhivan','Radha Raman Temple','Govind Dev Temple','Keshi Ghat'],
 '[{"name":"Mathura","distance":"~12 km","description":"Krishna''s birthplace city.","why":"Janmasthan and Vishram Ghat."},
   {"name":"Barsana","distance":"~42 km","description":"Radha''s hometown on a hill.","why":"Radha Rani temple and Lathmar Holi."},
   {"name":"Govardhan Hill","distance":"~25 km","description":"Sacred hill with parikrama path.","why":"Key Krishna pilgrimage circuit."},
   {"name":"Gokul","distance":"~22 km","description":"Village of Krishna''s infancy.","why":"Quieter riverside temples."}]',
 'Nearest railhead is Mathura Junction (~12 km) with a shuttle service; Delhi airport is ~160 km via the Yamuna Expressway.',
 'E-rickshaws and cycle rickshaws; the temple lanes are narrow and often best walked.',
 ARRAY['Prem Mandir''s evening light show is worth timing your visit for','Banke Bihari darshan timings change seasonally — check before going','Beware of monkeys snatching spectacles and phones','Dress modestly; leather items are not allowed in many temples']),

('kashmir',
 'The Kashmir Valley has been a centre of Buddhist and Shaivite learning since ancient times and was ruled by the Karkota and Lohara dynasties before Sultanate, Mughal, Afghan, Sikh and Dogra rule. The Mughals built the terraced gardens — Shalimar Bagh (1619) and Nishat Bagh (1633) — around Dal Lake, and the Hazratbal shrine holds a relic of Prophet Muhammad. Houseboats on Dal Lake originated in the colonial era when outsiders were barred from owning land.',
 ARRAY['Rogan Josh','Yakhni','Kashmiri Wazwan','Kahwa tea','Modur Pulao','Nadru (lotus stem) dishes'],
 ARRAY['Dal Lake & Shikara ride','Mughal Gardens (Shalimar, Nishat, Chashme Shahi)','Gulmarg Gondola','Pahalgam','Sonmarg','Hazratbal Shrine','Betaab Valley'],
 '[{"name":"Gulmarg","distance":"~50 km","description":"Meadow resort with one of the world''s highest gondolas.","why":"Skiing in winter, alpine walks in summer."},
   {"name":"Pahalgam","distance":"~90 km","description":"Valley town on the Lidder river.","why":"Base for Amarnath yatra and Aru/Betaab valleys."},
   {"name":"Sonmarg","distance":"~80 km","description":"Meadow of gold below Thajiwas glacier.","why":"Glacier treks and river views."},
   {"name":"Doodhpathri","distance":"~42 km","description":"Quiet alpine meadow.","why":"Less crowded than Gulmarg."}]',
 'Sheikh ul-Alam International Airport (Srinagar) is ~14 km from the city. Trains reach Banihal/Katra with onward road links, and NH-44 connects Jammu to Srinagar (~270 km).',
 'Local taxis, shared sumos, autos and shikaras on Dal Lake.',
 ARRAY['Check the weather and road status on NH-44 before travelling in winter','Agree shikara and taxi fares in advance','Mobile connectivity can be patchy in remote valleys','Carry warm layers year-round; nights are cold even in summer']),

('kerala',
 'The Kerala backwaters around Alappuzha grew as a trade network of canals, lakes and rivers; Alappuzha town was planned in the 18th century by Raja Kesavadas, diwan of Travancore, and became a major port known as the "Venice of the East". Kettuvallam houseboats were originally rice barges that carried cargo along these waterways, and were converted for tourism from the 1990s. The Nehru Trophy Snake Boat Race has been held on Punnamada Lake since 1952.',
 ARRAY['Kerala Sadya on banana leaf','Karimeen Pollichathu','Appam with Stew','Puttu and Kadala Curry','Kerala Fish Curry','Tender coconut water'],
 ARRAY['Alappuzha Backwaters & Houseboats','Punnamada Lake','Marari Beach','Alappuzha Beach & Pier','Kumarakom Bird Sanctuary','Pathiramanal Island'],
 '[{"name":"Kumarakom","distance":"~35 km","description":"Backwater village on Vembanad Lake.","why":"Bird sanctuary and quieter houseboat cruises."},
   {"name":"Kochi (Fort Kochi)","distance":"~55 km","description":"Colonial port town.","why":"Chinese fishing nets, Jew Town and Kathakali."},
   {"name":"Munnar","distance":"~165 km","description":"Tea-plantation hill station.","why":"Rolling green hills and cool weather."},
   {"name":"Thekkady (Periyar)","distance":"~140 km","description":"Tiger reserve with lake safaris.","why":"Wildlife and spice plantations."}]',
 'Cochin International Airport (~85 km) is the main gateway; Alappuzha and Ernakulam railway stations are well connected, and NH-66 runs along the coast.',
 'Autos, ferries and state water transport boats, plus app cabs in the larger towns.',
 ARRAY['Book houseboats through registered operators; check for a green/gold licence','Monsoon (Jun-Sep) is lush but wet — ideal for Ayurveda packages','The Nehru Trophy boat race is held in August','Carry mosquito repellent for overnight backwater stays']),

('mumbai',
 'Mumbai grew from seven islands held by the Koli fishing community, passed from the Sultanate of Gujarat to Portugal in 1534 and to the British crown in 1661 as part of Catherine of Braganza''s dowry. Land reclamation joined the islands and cotton trade and railways made Bombay India''s commercial capital. The Gateway of India was completed in 1924, and Chhatrapati Shivaji Maharaj Terminus (1888) and the Elephanta Caves are UNESCO World Heritage Sites.',
 ARRAY['Vada Pav','Pav Bhaji','Bombay Sandwich','Bhel Puri at Chowpatty','Malvani seafood','Kebabs at Mohammed Ali Road'],
 ARRAY['Gateway of India','Marine Drive','Elephanta Caves','Chhatrapati Shivaji Maharaj Terminus','Colaba Causeway','Haji Ali Dargah','Sanjay Gandhi National Park','Juhu Beach'],
 '[{"name":"Elephanta Island","distance":"~10 km by ferry","description":"Rock-cut Shiva caves.","why":"UNESCO site reached by a scenic boat ride."},
   {"name":"Alibaug","distance":"~95 km","description":"Beach town across the harbour.","why":"Quick ferry escape with forts and beaches."},
   {"name":"Lonavala & Khandala","distance":"~85 km","description":"Western Ghats hill stations.","why":"Monsoon waterfalls and Karla caves."},
   {"name":"Matheran","distance":"~90 km","description":"Vehicle-free hill station.","why":"Toy train and quiet forest trails."}]',
 'Chhatrapati Shivaji Maharaj International Airport serves both domestic and international flights. CSMT, Dadar, Lokmanya Tilak and Bandra Terminus handle long-distance trains.',
 'The suburban local train network is the city''s backbone, plus the Metro, BEST buses, black-and-yellow taxis, autos (suburbs only) and app cabs.',
 ARRAY['Avoid local trains during 8-11 am and 6-9 pm rush hours','Elephanta ferries do not run in the monsoon','Marine Drive is best at sunset','Keep small change for taxis and buses']),

('hyderabad',
 'Hyderabad was founded in 1591 by Muhammad Quli Qutb Shah of the Qutb Shahi dynasty, who built the Charminar at its centre. The Golconda Fort earlier served as the diamond-trading capital, dealing in stones from the Kollur mine. After the Mughals, the Asaf Jahi Nizams ruled from 1724, making Hyderabad one of the richest princely states, until it joined the Indian Union in 1948. The city is now a major technology hub.',
 ARRAY['Hyderabadi Biryani','Haleem (Ramzan season)','Irani Chai and Osmania biscuits','Double ka Meetha','Qubani ka Meetha','Mirchi ka Salan'],
 ARRAY['Charminar','Golconda Fort','Qutb Shahi Tombs','Chowmahalla Palace','Salar Jung Museum','Ramoji Film City','Hussain Sagar & Birla Mandir','Laad Bazaar'],
 '[{"name":"Ramoji Film City","distance":"~30 km","description":"World''s largest film studio complex.","why":"Full-day family attraction."},
   {"name":"Warangal","distance":"~145 km","description":"Kakatiya capital with the Thousand Pillar Temple.","why":"Ramappa Temple nearby is a UNESCO site."},
   {"name":"Bidar (Karnataka)","distance":"~130 km","description":"Bahmani fort town.","why":"Bidriware crafts and grand madrasa ruins."},
   {"name":"Nagarjuna Sagar","distance":"~150 km","description":"Massive dam and Buddhist island museum.","why":"Nagarjunakonda archaeology."}]',
 'Rajiv Gandhi International Airport (Shamshabad) is ~30 km from the centre. Secunderabad, Hyderabad Deccan (Nampally) and Kacheguda stations serve trains nationwide.',
 'Hyderabad Metro, MMTS local trains, TSRTC buses, autos and app cabs.',
 ARRAY['Charminar and Laad Bazaar are busiest in the evening','Golconda''s sound-and-light show is worth booking','Try biryani at an established Old City restaurant','Summers are very hot — plan outdoor sightseeing early']),

('kolkata',
 'Kolkata grew from three villages leased by the East India Company in 1690 under Job Charnock and served as the capital of British India until 1911. It became the centre of the Bengal Renaissance, producing figures such as Rabindranath Tagore and Swami Vivekananda, and of India''s freedom movement. The Victoria Memorial was completed in 1921, and the Howrah Bridge, opened in 1943, remains the city''s symbol.',
 ARRAY['Kathi Roll','Macher Jhol and Ilish','Kosha Mangsho','Puchka','Rosogolla and Mishti Doi','Telebhaja and Kolkata biryani'],
 ARRAY['Victoria Memorial','Howrah Bridge','Dakshineswar Kali Temple','Kalighat Temple','Indian Museum','Park Street','Marble Palace','Belur Math'],
 '[{"name":"Belur Math","distance":"~12 km","description":"Headquarters of the Ramakrishna Mission.","why":"Riverside architecture blending faiths."},
   {"name":"Sundarbans","distance":"~110 km","description":"World''s largest mangrove delta.","why":"Royal Bengal Tiger habitat and boat safaris."},
   {"name":"Chandannagar","distance":"~50 km","description":"Former French colony on the Hooghly.","why":"Riverside strand and colonial architecture."},
   {"name":"Shantiniketan","distance":"~160 km","description":"Tagore''s university town.","why":"Art, crafts and Baul music."}]',
 'Netaji Subhas Chandra Bose International Airport is ~17 km away. Howrah, Sealdah and Kolkata stations connect nationwide, and NH-16/NH-19 serve road travel.',
 'Kolkata Metro (India''s oldest), trams, buses, yellow Ambassador taxis, autos and Hooghly ferries.',
 ARRAY['Durga Puja in autumn is spectacular but the city is packed','Use the Metro to skip heavy traffic','Try street food around Dacres Lane and New Market','Museums are usually closed on Mondays']),

('bengaluru',
 'Bengaluru was founded as a mud fort town in 1537 by Kempe Gowda I, a chieftain under the Vijayanagara empire. It later passed to the Marathas, the Mughals, and Hyder Ali and Tipu Sultan, who rebuilt the fort and summer palace, before coming under British control in 1799 with a large cantonment. Lalbagh was begun by Hyder Ali in 1760, and the Vidhana Soudha was completed in 1956. Since the 1990s the city has become India''s technology capital.',
 ARRAY['Masala Dosa and Idli-Vada','Bisi Bele Bath','Mangalorean seafood','Filter coffee','Ragi Mudde','Craft beer and Chaats on VV Puram Food Street'],
 ARRAY['Lalbagh Botanical Garden','Cubbon Park','Bangalore Palace','Vidhana Soudha','Tipu Sultan''s Summer Palace','ISKCON Temple','Nandi Hills','Commercial Street'],
 '[{"name":"Nandi Hills","distance":"~60 km","description":"Hilltop fort with sunrise views.","why":"Classic early-morning drive from the city."},
   {"name":"Mysuru","distance":"~145 km","description":"Palace city of the Wadiyars.","why":"Mysore Palace, Chamundi Hill and Dasara."},
   {"name":"Ramanagara","distance":"~50 km","description":"Granite hills and rock-climbing.","why":"Sholay filming location and vulture sanctuary."},
   {"name":"Coorg (Madikeri)","distance":"~250 km","description":"Coffee-plantation hills.","why":"Waterfalls, homestays and cool weather."}]',
 'Kempegowda International Airport is ~35 km north of the city. KSR Bengaluru City, Yesvantpur and SMVT Bengaluru stations serve trains, and NH-44/NH-48 handle road traffic.',
 'Namma Metro, BMTC buses (including Vayu Vajra airport buses), autos and app cabs.',
 ARRAY['Traffic is heavy — use the Metro where possible','Weather is pleasant year-round; carry a light jacket for evenings','Lalbagh flower shows happen around Republic Day and Independence Day','Book airport bus or cab in advance; the airport is far out'])
) AS v(s, history, food, attractions, nearby, reach, transport, tips)
WHERE destinations.slug = v.s;

UPDATE public.destinations SET emergency_info = emergency_info || jsonb_build_object('hospital', h.hospital, 'police', h.police)
FROM (VALUES
 ('taj-mahal-agra','S.N. Medical College & Hospital (government), Agra','Dial 112 / 100 — Agra Police; Tourist Police posts at the Taj Mahal East and West gates'),
 ('varanasi','Sir Sunderlal Hospital, Banaras Hindu University','Dial 112 / 100 — Varanasi Police Commissionerate; Tourist Police at Dashashwamedh Ghat'),
 ('delhi','AIIMS New Delhi and Safdarjung Hospital (government)','Dial 112 / 100 — Delhi Police; Delhi Tourist Police at major monuments'),
 ('haridwar','District Hospital, Haridwar','Dial 112 / 100 — Haridwar District Police'),
 ('rishikesh','AIIMS Rishikesh (government)','Dial 112 / 100 — Rishikesh (Dehradun District) Police'),
 ('jaipur','SMS Hospital (Sawai Man Singh), Jaipur','Dial 112 / 100 — Jaipur Police Commissionerate; Rajasthan Tourist Assistance Force at major forts'),
 ('udaipur','RNT Medical College Hospital, Udaipur','Dial 112 / 100 — Udaipur District Police'),
 ('goa','Goa Medical College, Bambolim','Dial 112 / 100 — Goa Police; Tourist Police posted on major beaches'),
 ('manali','Civil Hospital Manali / Regional Hospital Kullu','Dial 112 / 100 — Kullu District Police'),
 ('shimla','Indira Gandhi Medical College (IGMC), Shimla','Dial 112 / 100 — Shimla District Police'),
 ('amritsar','Guru Nanak Dev Hospital, Amritsar','Dial 112 / 100 — Amritsar Police Commissionerate'),
 ('ayodhya','District Hospital, Ayodhya','Dial 112 / 100 — Ayodhya District Police'),
 ('mathura','District Hospital, Mathura','Dial 112 / 100 — Mathura District Police'),
 ('vrindavan','Ramakrishna Mission Sevashrama Hospital, Vrindavan','Dial 112 / 100 — Mathura District Police (Vrindavan)'),
 ('kashmir','SKIMS Soura and SMHS Hospital, Srinagar','Dial 112 / 100 — Srinagar District Police'),
 ('kerala','Government T.D. Medical College, Alappuzha','Dial 112 / 100 — Alappuzha District Police'),
 ('mumbai','KEM Hospital, Parel and Sir J.J. Hospital (government)','Dial 112 / 100 — Mumbai Police'),
 ('hyderabad','Osmania General Hospital and NIMS, Hyderabad','Dial 112 / 100 — Hyderabad City Police'),
 ('kolkata','SSKM (PG) Hospital, Kolkata','Dial 112 / 100 — Kolkata Police'),
 ('bengaluru','Victoria Hospital, Bengaluru','Dial 112 / 100 — Bengaluru City Police')
) AS h(s, hospital, police)
WHERE destinations.slug = h.s;

-- Replace non-Indian blogs with India-focused articles
DELETE FROM public.travel_blogs;

INSERT INTO public.travel_blogs (slug, title, excerpt, content, author_name, author_avatar, cover_image, category, tags, read_time, published_at, featured) VALUES
('taj-mahal-sunrise-guide',
 'Seeing the Taj Mahal at Sunrise: A Practical Guide',
 'How to plan a sunrise visit to the Taj Mahal — tickets, gates, timings and the details most first-timers miss.',
 'The Taj Mahal changes colour through the day, and at sunrise the marble shifts from a soft grey-pink to warm ivory in about twenty minutes. That short window is the single best reason to set an alarm for 5 am in Agra.

Buy tickets online in advance. The East Gate usually has the shortest queue at dawn, and the ticket counter there opens before the monument itself. Remember the Taj Mahal is closed every Friday, so build your Agra itinerary around that.

Carry as little as possible. Tripods, drones, food, large bags and anything sharp are not allowed inside, and the cloakroom queue can cost you the light. A phone, a water bottle and your ticket are enough.

After the Taj, most visitors head straight to Agra Fort, but Mehtab Bagh across the river is the quieter choice — it frames the mausoleum from the north bank with almost no crowd. Round the morning off with bedai and jalebi in the old city, and pick up a box of Agra petha before you leave.',
 'Ananya Sharma','https://i.pravatar.cc/150?img=45',
 'https://commons.wikimedia.org/wiki/Special:FilePath/Taj_Mahal_(Edited).jpeg?width=1280',
 'Guides', ARRAY['Agra','Taj Mahal','Uttar Pradesh','Heritage'], 6, now() - interval '4 days', true),

('varanasi-ghats-first-timer',
 'A First-Timer''s Morning on the Ghats of Varanasi',
 'Boat rides, aarti timings, temple etiquette and where to eat in the oldest living city on the Ganga.',
 'Varanasi rewards early risers. Book a boat at Assi Ghat for around 5:30 am and drift north as the city wakes: pilgrims bathing, wrestlers training on the steps, laundry snapping in the wind at Dhobi Ghat.

Agree the boat fare before you step in, and expect to pay per boat rather than per person. A shared boat at dawn is one of the cheapest great experiences in India.

In the evening, the Ganga Aarti at Dashashwamedh Ghat draws a big crowd. Arrive 45 minutes early for a seat on the steps, or hire a boat and watch from the water. At Kashi Vishwanath, phones and bags are not permitted inside, and the free lockers fill up quickly.

Eat well between the two: kachori-sabzi for breakfast near Godowlia, tamatar chaat in the afternoon, and a clay-cup lassi you will still be thinking about weeks later. If you have half a day spare, Sarnath is only about 10 km away and is peaceful in a way the ghats never are.',
 'Rohit Verma','https://i.pravatar.cc/150?img=12',
 'https://commons.wikimedia.org/wiki/Special:FilePath/Ahilya_Ghat_by_the_Ganges,_Varanasi.jpg?width=1280',
 'City Guides', ARRAY['Varanasi','Ganga','Uttar Pradesh','Spiritual'], 7, now() - interval '9 days', true),

('rajasthan-golden-triangle-week',
 'Delhi, Agra, Jaipur: A Realistic One-Week Golden Triangle',
 'A week-long route through India''s most famous circuit that leaves room to actually enjoy it.',
 'The Golden Triangle can be rushed in four days, but a week turns it from a checklist into a trip.

Days 1-2, Delhi. Split the city into old and new: Jama Masjid, Chandni Chowk and the Red Fort on one day; Humayun''s Tomb, Qutub Minar and Lodhi Garden on the next. Use the Metro — it is faster than any cab in peak hours.

Days 3-4, Agra. Take an early train down the Yamuna Expressway line, see the Taj at sunrise the next morning, then Agra Fort, Itmad-ud-Daulah and Mehtab Bagh. If you have an extra half day, Fatehpur Sikri is worth the 40 km detour.

Days 5-7, Jaipur. Amber Fort early in the morning, then City Palace, Jantar Mantar and Hawa Mahal at your own pace. Buy the composite ticket — it covers most of these and pays for itself. Keep the last evening free for Johari Bazaar and a proper Rajasthani thali.

Travel between cities by train where you can. It is cheaper, more comfortable and far more punctual than the highway in fog season.',
 'Meera Iyer','https://i.pravatar.cc/150?img=32',
 'https://commons.wikimedia.org/wiki/Special:FilePath/East_facade_Hawa_Mahal_Jaipur_from_ground_level_(July_2022)_-_img_01.jpg?width=1280',
 'Itineraries', ARRAY['Delhi','Agra','Jaipur','Rajasthan'], 8, now() - interval '15 days', true),

('rishikesh-rafting-yoga',
 'Rishikesh: Rafting in the Morning, Yoga by Evening',
 'How to combine white water on the Ganga with an ashram stay, and when to go.',
 'Rishikesh manages to be two towns at once. North of Lakshman Jhula it is cafés, drum circles and rafting agencies; around Parmarth Niketan it is bells, chanting and the evening Ganga Aarti at Triveni Ghat.

Rafting runs roughly from September to June and shuts during the monsoon. The standard 16 km stretch from Shivpuri is the sweet spot for first-timers, with rapids graded up to III. Only book with an operator registered with the Uttarakhand tourism department, and check that helmets and life jackets are properly fitted.

For yoga, decide whether you want a drop-in class or a residential course. Ashrams generally expect early mornings, simple vegetarian food and a no-alcohol rule that applies across the town anyway.

Leave a morning for the ride up to Neelkanth Mahadev, and an evening free for nothing at all except sitting on the steps and watching the river go by.',
 'Kabir Rawat','https://i.pravatar.cc/150?img=15',
 'https://commons.wikimedia.org/wiki/Special:FilePath/Rishikesh-Lakshman_Jhula_by_Kaustubh_Nayyar.jpg?width=1280',
 'Adventure', ARRAY['Rishikesh','Uttarakhand','Rafting','Yoga'], 6, now() - interval '21 days', false),

('kerala-backwaters-houseboat',
 'Kerala Backwaters: Choosing the Right Houseboat',
 'What to check before you book a kettuvallam in Alappuzha, and how to spend the 24 hours on board.',
 'A houseboat night on the Vembanad backwaters is Kerala''s signature experience, and the difference between a great one and a disappointing one comes down to a few practical choices.

Check the licence. Registered boats display a green or gold certification for waste handling. Ask whether the boat anchors overnight in an open lake or beside a village — the second is quieter and gets you closer to daily backwater life.

Most cruises run from around noon to 9 am the next morning. Meals are usually included and cooked on board: karimeen fried in banana leaf, red rice, thoran and a fish curry that will spoil you for the rest of the trip.

If a full houseboat is beyond budget, take the government ferry from Alappuzha to Kottayam. It is a few hours through the same canals for the price of a coffee.

Kumarakom, about 35 km away, makes a good second base, especially for the bird sanctuary in the early morning.',
 'Nisha Menon','https://i.pravatar.cc/150?img=47',
 'https://commons.wikimedia.org/wiki/Special:FilePath/House_Boat_DSW.jpg?width=1280',
 'Guides', ARRAY['Kerala','Alappuzha','Backwaters','Houseboat'], 7, now() - interval '28 days', false),

('amritsar-golden-temple-langar',
 'Amritsar in 48 Hours: Golden Temple, Langar and Wagah',
 'A short, well-paced two days in Amritsar, including the world''s largest free community kitchen.',
 'Two days is enough for Amritsar if you plan around three fixed points: the Golden Temple at night, the Wagah ceremony at sunset, and one long slow meal.

Start at Harmandir Sahib after dark, when the gilded sanctum reflects in the sarovar and the crowds thin. Heads must be covered and shoes left at the free counters. Come back at dawn for a completely different mood.

Do not skip the langar. Volunteers serve tens of thousands of free meals every day, and joining the queue, eating on the floor and washing your own steel plate is as much a part of the visit as the architecture.

Give the afternoon to Jallianwala Bagh and the Partition Museum, which sit minutes apart and are heavy in the way they should be.

For Wagah, leave by mid-afternoon and reach two hours before the ceremony for a decent seat. Then come back and eat an Amritsari kulcha with white butter, followed by lassi in a glass you can barely lift.',
 'Simran Kaur','https://i.pravatar.cc/150?img=27',
 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Golden_Temple_of_Amrithsar_7.jpg?width=1280',
 'City Guides', ARRAY['Amritsar','Punjab','Golden Temple','Food'], 6, now() - interval '35 days', false),

('himachal-manali-shimla-road-trip',
 'Shimla to Manali by Road: What to Expect',
 'Route notes, stops and seasonal warnings for one of India''s most popular mountain drives.',
 'The drive from Shimla to Manali is about 250 km and takes seven to nine hours depending on the season and the state of the roads. It is not a distance problem; it is a mountain-road problem.

Two routes are common. Via Mandi on NH-3 is faster and better surfaced. Via Kullu''s older road is slower but prettier through the apple belt around Narkanda.

Break the drive. Narkanda for Hatu Peak, Sundernagar or Mandi for lunch, and Kullu for the river valley. Aim to start before 7 am so you are not driving the last stretch in the dark.

In winter, snow can close sections beyond Narkanda with little notice, and in the monsoon landslides are a genuine risk on this corridor. Check road status the night before, keep a buffer day, and do not plan to arrive on a tight schedule.

Once in Manali, the Atal Tunnel puts Lahaul within a day trip, and Solang Valley is 13 km up the road for paragliding.',
 'Aditya Thakur','https://i.pravatar.cc/150?img=59',
 'https://commons.wikimedia.org/wiki/Special:FilePath/Manali_City.jpg?width=1280',
 'Road Trips', ARRAY['Himachal Pradesh','Manali','Shimla','Mountains'], 7, now() - interval '42 days', false),

('india-budget-travel-tips',
 'Travelling India on a Real Budget: Trains, Stays and Food',
 'Honest numbers and habits that keep an Indian trip affordable without making it miserable.',
 'India can be travelled cheaply, but the savings come from a few structural decisions rather than from haggling over every rupee.

Trains are the biggest lever. Sleeper and 3AC classes on overnight routes save you both a night''s accommodation and a day of travel time. Book as early as the reservation window opens — fares are fixed, but availability is not.

For stays, guesthouses and government tourism lodges are consistently better value than mid-range hotels, especially in pilgrimage towns where the competition is fierce. Rooms are often cheaper if you book directly by phone.

Eat where there is a queue of locals. A thali is usually the cheapest complete meal on any menu and the most reliably fresh.

Budget separately for transport and for daily spending. Travel between cities is a one-off cost driven by distance and mode; food, stay and local transport are per-day costs driven by how you live. Mixing them up is the fastest way to get an unrealistic trip estimate.',
 'Priya Nair','https://i.pravatar.cc/150?img=20',
 'https://commons.wikimedia.org/wiki/Special:FilePath/India_Gate_(All_India_War_Memorial).jpg?width=1280',
 'Tips', ARRAY['Budget','Trains','Food','Planning'], 8, now() - interval '50 days', false);
