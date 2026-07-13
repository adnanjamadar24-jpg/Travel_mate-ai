const destinations = [

{
    name: "Goa",
    category: "Beach",
    rating: 4.8,
    budget: "₹15,000 - ₹25,000",
    bestTime: "November - February",
    places: ["Baga Beach","Calangute Beach","Fort Aguada","Dudhsagar Falls","Anjuna Beach"],
    hotels: ["Taj Resort","Novotel Goa","Grand Hyatt Goa"],
    restaurants: ["Britto's","Martin's Corner","Fisherman's Wharf"],
    foods: ["Goan Fish Curry","Bebinca","Prawn Balchão"],
    transport: "Flight / Train",
    weather: "Warm & Humid",
    safety: "Avoid isolated beaches at night."
},

{
    name: "Manali",
    category: "Hill Station",
    rating: 4.7,
    budget: "₹12,000 - ₹20,000",
    bestTime: "October - June",
    places: ["Solang Valley","Rohtang Pass","Hadimba Temple","Mall Road","Jogini Falls"],
    hotels: ["The Himalayan","Snow Valley Resort","Apple Country Resort"],
    restaurants: ["Cafe 1947","Johnson's Cafe","Chopsticks"],
    foods: ["Siddu","Trout Fish","Momos"],
    transport: "Bus / Flight",
    weather: "Cold",
    safety: "Carry warm clothes and check weather updates."
},

{
    name: "Kerala",
    category: "Nature",
    rating: 4.9,
    budget: "₹18,000 - ₹30,000",
    bestTime: "September - March",
    places: ["Munnar","Alleppey","Thekkady","Kochi","Wayanad"],
    hotels: ["Taj Kumarakom","Le Meridien Kochi","Blanket Hotel"],
    restaurants: ["Dhe Puttu","Rice Boat","Paragon"],
    foods: ["Appam","Puttu","Kerala Sadya"],
    transport: "Flight / Train",
    weather: "Tropical",
    safety: "Carry an umbrella during monsoon."
},

{
    name: "Mysuru",
    category: "Heritage",
    rating: 4.7,
    budget: "₹8,000 - ₹15,000",
    bestTime: "October - February",
    places: ["Mysore Palace","Chamundi Hills","Mysore Zoo","Brindavan Gardens","St. Philomena Church"],
    hotels: ["Royal Orchid","Grand Mercure","Southern Star"],
    restaurants: ["Mylari","RRR","Tiger Trail"],
    foods: ["Mysore Pak","Bisi Bele Bath","Masala Dosa"],
    transport: "Train / Bus",
    weather: "Pleasant",
    safety: "Keep your belongings secure in crowded tourist areas."
},

{
    name: "Hampi",
    category: "Heritage",
    rating: 4.8,
    budget: "₹7,000 - ₹14,000",
    bestTime: "October - February",
    places: ["Virupaksha Temple","Stone Chariot","Lotus Mahal","Matanga Hill","Hemakuta Hill"],
    hotels: ["Heritage Resort","Evolve Back","Clarks Inn"],
    restaurants: ["Mango Tree","Laughing Buddha","Suresh Restaurant"],
    foods: ["Ragi Mudde","Bisi Bele Bath","South Indian Meals"],
    transport: "Train / Bus",
    weather: "Hot & Dry",
    safety: "Carry water while exploring monuments."
},
{
    name: "Coorg",
    category: "Hill Station",
    rating: 4.8,
    budget: "₹10,000 - ₹18,000",
    bestTime: "October - March",
    places: [
        "Abbey Falls",
        "Raja's Seat",
        "Dubare Elephant Camp",
        "Talacauvery",
        "Nisargadhama"
    ],
    hotels: [
        "Coorg Wilderness Resort",
        "Amanvana Resort",
        "Club Mahindra"
    ],
    restaurants: [
        "Coorg Cuisine",
        "East End Hotel",
        "Raintree"
    ],
    foods: [
        "Pandi Curry",
        "Kadumbuttu",
        "Bamboo Shoot Curry"
    ],
    transport: "Bus / Car",
    weather: "Pleasant",
    safety: "Carry a raincoat during monsoon."
},

{
    name: "Ooty",
    category: "Hill Station",
    rating: 4.7,
    budget: "₹10,000 - ₹18,000",
    bestTime: "October - June",
    places: [
        "Botanical Garden",
        "Ooty Lake",
        "Doddabetta Peak",
        "Toy Train",
        "Rose Garden"
    ],
    hotels: [
        "Fortune Resort",
        "Sterling Ooty",
        "Gem Park"
    ],
    restaurants: [
        "Earl's Secret",
        "Shinkow's",
        "Ascot"
    ],
    foods: [
        "Varkey",
        "Homemade Chocolates",
        "Ooty Tea"
    ],
    transport: "Train / Bus",
    weather: "Cool",
    safety: "Carry warm clothes at night."
},

{
    name: "Munnar",
    category: "Hill Station",
    rating: 4.8,
    budget: "₹12,000 - ₹20,000",
    bestTime: "September - May",
    places: [
        "Tea Museum",
        "Eravikulam National Park",
        "Mattupetty Dam",
        "Top Station",
        "Echo Point"
    ],
    hotels: [
        "Blanket Hotel",
        "Parakkat Nature Resort",
        "Fragrant Nature"
    ],
    restaurants: [
        "Rapsy Restaurant",
        "SN Restaurant",
        "Saravana Bhavan"
    ],
    foods: [
        "Kerala Sadya",
        "Appam",
        "Malabar Parotta"
    ],
    transport: "Bus / Car",
    weather: "Cool",
    safety: "Drive carefully on hilly roads."
},

{
    name: "Gokarna",
    category: "Beach",
    rating: 4.7,
    budget: "₹8,000 - ₹15,000",
    bestTime: "October - March",
    places: [
        "Om Beach",
        "Kudle Beach",
        "Half Moon Beach",
        "Paradise Beach",
        "Mahabaleshwar Temple"
    ],
    hotels: [
        "SwaSwara",
        "Kahani Paradise",
        "Namaste Yoga Farm"
    ],
    restaurants: [
        "Namaste Cafe",
        "Prema Restaurant",
        "Mantra Cafe"
    ],
    foods: [
        "Seafood",
        "Fish Fry",
        "Neer Dosa"
    ],
    transport: "Train / Bus",
    weather: "Warm",
    safety: "Avoid swimming in rough sea conditions."
},

{
    name: "Jaipur",
    category: "Heritage",
    rating: 4.8,
    budget: "₹12,000 - ₹22,000",
    bestTime: "October - March",
    places: [
        "Amber Fort",
        "Hawa Mahal",
        "City Palace",
        "Jantar Mantar",
        "Nahargarh Fort"
    ],
    hotels: [
        "Rambagh Palace",
        "Hilton Jaipur",
        "Trident Jaipur"
    ],
    restaurants: [
        "Chokhi Dhani",
        "LMB",
        "Bar Palladio"
    ],
    foods: [
        "Dal Baati Churma",
        "Ghewar",
        "Laal Maas"
    ],
    transport: "Flight / Train",
    weather: "Hot",
    safety: "Stay hydrated during summer."
},
{
    name: "Agra",
    category: "Heritage",
    rating: 4.8,
    budget: "₹10,000 - ₹18,000",
    bestTime: "October - March",
    places: ["Taj Mahal","Agra Fort","Mehtab Bagh","Fatehpur Sikri","Itmad-ud-Daulah"],
    hotels: ["ITC Mughal","Taj Hotel","Crystal Sarovar"],
    restaurants: ["Pinch of Spice","Joney's Place","Esphahan"],
    foods: ["Petha","Bedai","Mughlai Cuisine"],
    transport: "Train / Flight",
    weather: "Hot",
    safety: "Visit monuments early to avoid crowds."
},

{
    name: "Delhi",
    category: "City",
    rating: 4.7,
    budget: "₹12,000 - ₹22,000",
    bestTime: "October - March",
    places: ["India Gate","Red Fort","Qutub Minar","Lotus Temple","Akshardham"],
    hotels: ["The Leela","Taj Palace","The Lalit"],
    restaurants: ["Karim's","Bukhara","Saravana Bhavan"],
    foods: ["Chole Bhature","Butter Chicken","Parathas"],
    transport: "Metro / Flight / Train",
    weather: "Mixed",
    safety: "Use Delhi Metro for safe travel."
},

{
    name: "Mumbai",
    category: "City",
    rating: 4.8,
    budget: "₹15,000 - ₹28,000",
    bestTime: "November - February",
    places: ["Gateway of India","Marine Drive","Elephanta Caves","Juhu Beach","Siddhivinayak Temple"],
    hotels: ["The Taj Mahal Palace","Trident","The Oberoi"],
    restaurants: ["Leopold Cafe","Britannia","Trishna"],
    foods: ["Vada Pav","Pav Bhaji","Bombay Sandwich"],
    transport: "Flight / Train",
    weather: "Humid",
    safety: "Avoid peak-hour traffic."
},

{
    name: "Bengaluru",
    category: "City",
    rating: 4.7,
    budget: "₹10,000 - ₹20,000",
    bestTime: "September - February",
    places: ["Lalbagh","Cubbon Park","Bangalore Palace","ISKCON Temple","Bannerghatta Zoo"],
    hotels: ["The Leela Palace","ITC Gardenia","Radisson Blu"],
    restaurants: ["MTR","Vidyarthi Bhavan","Empire"],
    foods: ["Masala Dosa","Bisi Bele Bath","Filter Coffee"],
    transport: "Metro / Bus / Flight",
    weather: "Pleasant",
    safety: "Metro is the fastest way to travel."
},

{
    name: "Hyderabad",
    category: "City",
    rating: 4.8,
    budget: "₹10,000 - ₹20,000",
    bestTime: "October - February",
    places: ["Charminar","Golconda Fort","Ramoji Film City","Hussain Sagar","Salar Jung Museum"],
    hotels: ["Taj Krishna","Novotel","ITC Kohenur"],
    restaurants: ["Paradise","Bawarchi","Shah Ghouse"],
    foods: ["Hyderabadi Biryani","Haleem","Double Ka Meetha"],
    transport: "Metro / Flight / Train",
    weather: "Warm",
    safety: "Carry water while sightseeing."
},

{
    name: "Chennai",
    category: "Beach",
    rating: 4.6,
    budget: "₹10,000 - ₹18,000",
    bestTime: "November - February",
    places: ["Marina Beach","Kapaleeshwarar Temple","Mahabalipuram","Guindy Park","Valluvar Kottam"],
    hotels: ["ITC Grand Chola","Taj Connemara","The Leela Palace"],
    restaurants: ["Murugan Idli","Saravana Bhavan","Annalakshmi"],
    foods: ["Idli","Dosa","Chettinad Chicken"],
    transport: "Flight / Train",
    weather: "Hot & Humid",
    safety: "Wear light cotton clothes."
},

{
    name: "Pondicherry",
    category: "Beach",
    rating: 4.8,
    budget: "₹10,000 - ₹18,000",
    bestTime: "October - March",
    places: ["Promenade Beach","Auroville","Paradise Beach","French Colony","Rock Beach"],
    hotels: ["The Promenade","Accord","Le Pondy"],
    restaurants: ["Cafe des Arts","Villa Shanti","Coromandel Cafe"],
    foods: ["French Pastries","Seafood","Crepes"],
    transport: "Bus / Flight",
    weather: "Pleasant",
    safety: "Rent a bicycle or scooter for local travel."
},
{
    name: "Kodaikanal",
    category: "Hill Station",
    rating: 4.8,
    budget: "₹10,000 - ₹18,000",
    bestTime: "October - June",
    places: [
        "Kodaikanal Lake",
        "Coaker's Walk",
        "Bryant Park",
        "Pillar Rocks",
        "Silver Cascade Falls"
    ],
    hotels: [
        "The Carlton",
        "Sterling Kodai",
        "Kodai Resort"
    ],
    restaurants: [
        "Astoria",
        "Cloud Street",
        "Tava"
    ],
    foods: [
        "Homemade Chocolates",
        "South Indian Meals",
        "Fresh Fruits"
    ],
    transport: "Bus / Car",
    weather: "Cool",
    safety: "Carry a light jacket during evenings."
},

{
    name: "Shimla",
    category: "Hill Station",
    rating: 4.8,
    budget: "₹12,000 - ₹22,000",
    bestTime: "March - June",
    places: [
        "Mall Road",
        "The Ridge",
        "Jakhoo Temple",
        "Kufri",
        "Christ Church"
    ],
    hotels: [
        "Radisson Shimla",
        "Clarkes Hotel",
        "Snow Valley Resort"
    ],
    restaurants: [
        "Cafe Sol",
        "Wake & Bake",
        "Hills Edge"
    ],
    foods: [
        "Siddu",
        "Madra",
        "Chana Madra"
    ],
    transport: "Bus / Train",
    weather: "Cold",
    safety: "Wear warm clothes during winter."
},

{
    name: "Darjeeling",
    category: "Hill Station",
    rating: 4.9,
    budget: "₹12,000 - ₹22,000",
    bestTime: "March - May",
    places: [
        "Tiger Hill",
        "Batasia Loop",
        "Tea Gardens",
        "Peace Pagoda",
        "Darjeeling Himalayan Railway"
    ],
    hotels: [
        "Mayfair Darjeeling",
        "Summit Swiss",
        "Ramada"
    ],
    restaurants: [
        "Kunga",
        "Glenary's",
        "Sonam's Kitchen"
    ],
    foods: [
        "Momos",
        "Thukpa",
        "Darjeeling Tea"
    ],
    transport: "Train / Flight",
    weather: "Cool",
    safety: "Roads may be slippery during rain."
},

{
    name: "Leh",
    category: "Adventure",
    rating: 4.9,
    budget: "₹20,000 - ₹35,000",
    bestTime: "May - September",
    places: [
        "Pangong Lake",
        "Magnetic Hill",
        "Shanti Stupa",
        "Leh Palace",
        "Nubra Valley"
    ],
    hotels: [
        "The Grand Dragon",
        "Hotel Ladakh Palace",
        "The Zen Ladakh"
    ],
    restaurants: [
        "Bon Appetit",
        "Gesmo",
        "Lamayuru"
    ],
    foods: [
        "Thukpa",
        "Skyu",
        "Butter Tea"
    ],
    transport: "Flight",
    weather: "Cold",
    safety: "Spend a day acclimatizing before sightseeing."
},

{
    name: "Udaipur",
    category: "Heritage",
    rating: 4.8,
    budget: "₹12,000 - ₹22,000",
    bestTime: "October - March",
    places: [
        "City Palace",
        "Lake Pichola",
        "Fateh Sagar Lake",
        "Sajjangarh Fort",
        "Jagdish Temple"
    ],
    hotels: [
        "Taj Lake Palace",
        "Trident Udaipur",
        "The Oberoi Udaivilas"
    ],
    restaurants: [
        "Ambrai",
        "Upre",
        "Millets of Mewar"
    ],
    foods: [
        "Dal Baati",
        "Gatte Ki Sabzi",
        "Kachori"
    ],
    transport: "Train / Flight",
    weather: "Pleasant",
    safety: "Book boat rides from authorized counters."
},

{
    name: "Jaisalmer",
    category: "Desert",
    rating: 4.8,
    budget: "₹12,000 - ₹22,000",
    bestTime: "October - February",
    places: [
        "Jaisalmer Fort",
        "Sam Sand Dunes",
        "Patwon Ki Haveli",
        "Gadisar Lake",
        "Desert Safari"
    ],
    hotels: [
        "Suryagarh",
        "Fort Rajwada",
        "Hotel Helsinki House"
    ],
    restaurants: [
        "The Trio",
        "Saffron",
        "Desert Boy's Dhani"
    ],
    foods: [
        "Ker Sangri",
        "Dal Baati",
        "Ghotua Ladoo"
    ],
    transport: "Train / Bus",
    weather: "Dry",
    safety: "Carry plenty of water during desert trips."
},
{
    name: "Amritsar",
    category: "Heritage",
    rating: 4.9,
    budget: "₹10,000 - ₹18,000",
    bestTime: "October - March",
    places: [
        "Golden Temple",
        "Jallianwala Bagh",
        "Wagah Border",
        "Partition Museum",
        "Durgiana Temple"
    ],
    hotels: [
        "Hyatt Regency",
        "Taj Swarna",
        "Ramada Amritsar"
    ],
    restaurants: [
        "Kesar Da Dhaba",
        "Bharawan Da Dhaba",
        "Brother's Dhaba"
    ],
    foods: [
        "Amritsari Kulcha",
        "Lassi",
        "Chole Bhature"
    ],
    transport: "Train / Flight",
    weather: "Pleasant",
    safety: "Dress modestly while visiting religious places."
},

{
    name: "Rishikesh",
    category: "Adventure",
    rating: 4.8,
    budget: "₹8,000 - ₹16,000",
    bestTime: "September - April",
    places: [
        "Laxman Jhula",
        "Ram Jhula",
        "Triveni Ghat",
        "Neelkanth Temple",
        "River Rafting"
    ],
    hotels: [
        "Aloha on the Ganges",
        "Divine Resort",
        "EllBee Ganga View"
    ],
    restaurants: [
        "Little Buddha Cafe",
        "Chotiwala",
        "Freedom Cafe"
    ],
    foods: [
        "Aloo Puri",
        "Kachori",
        "Lassi"
    ],
    transport: "Bus / Train",
    weather: "Pleasant",
    safety: "Always wear a life jacket during rafting."
},

{
    name: "Haridwar",
    category: "Pilgrimage",
    rating: 4.7,
    budget: "₹7,000 - ₹15,000",
    bestTime: "October - March",
    places: [
        "Har Ki Pauri",
        "Mansa Devi Temple",
        "Chandi Devi Temple",
        "Bharat Mata Mandir",
        "Ganga Aarti"
    ],
    hotels: [
        "Fortune Park",
        "Ganga Lahari",
        "Hotel Alpana"
    ],
    restaurants: [
        "Chotiwala",
        "Hoshiyar Puri",
        "Big Ben"
    ],
    foods: [
        "Aloo Puri",
        "Kachori",
        "Jalebi"
    ],
    transport: "Train / Bus",
    weather: "Pleasant",
    safety: "Be careful near the fast-flowing Ganga river."
},

{
    name: "Varanasi",
    category: "Heritage",
    rating: 4.9,
    budget: "₹8,000 - ₹18,000",
    bestTime: "October - March",
    places: [
        "Kashi Vishwanath Temple",
        "Dashashwamedh Ghat",
        "Sarnath",
        "Assi Ghat",
        "Boat Ride"
    ],
    hotels: [
        "Taj Ganges",
        "BrijRama Palace",
        "Hotel Surya"
    ],
    restaurants: [
        "Kashi Chat Bhandar",
        "Blue Lassi Shop",
        "Baati Chokha"
    ],
    foods: [
        "Banarasi Paan",
        "Kachori Sabzi",
        "Malaiyo"
    ],
    transport: "Train / Flight",
    weather: "Warm",
    safety: "Keep valuables secure in crowded ghats."
},

{
    name: "Andaman Islands",
    category: "Beach",
    rating: 4.9,
    budget: "₹25,000 - ₹45,000",
    bestTime: "November - May",
    places: [
        "Radhanagar Beach",
        "Cellular Jail",
        "Ross Island",
        "Neil Island",
        "Havelock Island"
    ],
    hotels: [
        "Taj Exotica",
        "SeaShell Resort",
        "Silver Sand Beach Resort"
    ],
    restaurants: [
        "Anju Coco",
        "New Lighthouse",
        "Full Moon Cafe"
    ],
    foods: [
        "Seafood",
        "Fish Curry",
        "Coconut Prawn Curry"
    ],
    transport: "Flight / Ferry",
    weather: "Tropical",
    safety: "Follow all water sports safety instructions."
},

{
    name: "Lakshadweep",
    category: "Beach",
    rating: 4.8,
    budget: "₹25,000 - ₹40,000",
    bestTime: "October - May",
    places: [
        "Agatti Island",
        "Bangaram Island",
        "Kavaratti",
        "Minicoy Island",
        "Kalpeni Island"
    ],
    hotels: [
        "Bangaram Island Resort",
        "Agatti Island Resort",
        "Kavaratti Guest House"
    ],
    restaurants: [
        "Island Cafe",
        "Sea View Restaurant",
        "Coral Restaurant"
    ],
    foods: [
        "Grilled Fish",
        "Coconut Curry",
        "Seafood Platter"
    ],
    transport: "Flight / Ship",
    weather: "Warm & Humid",
    safety: "Obtain required permits before traveling."
},
{
    name: "Mahabaleshwar",
    category: "Hill Station",
    rating: 4.7,
    budget: "₹8,000 - ₹16,000",
    bestTime: "October - June",
    places: ["Venna Lake","Mapro Garden","Arthur's Seat","Elephant's Head Point","Pratapgad Fort"],
    hotels: ["Evershine Resort","Le Meridien","Ramsukh Resort"],
    restaurants: ["Mapro Garden","Little Italy","The Grapevine"],
    foods: ["Strawberries","Corn Patties","Fudge"],
    transport: "Bus / Car",
    weather: "Cool",
    safety: "Wear comfortable shoes while trekking."
},

{
    name: "Lonavala",
    category: "Hill Station",
    rating: 4.7,
    budget: "₹7,000 - ₹15,000",
    bestTime: "October - May",
    places: ["Tiger Point","Bhushi Dam","Karla Caves","Rajmachi Fort","Lonavala Lake"],
    hotels: ["Fariyas Resort","Della Resorts","The Dukes Retreat"],
    restaurants: ["Rama Krishna","Golden Vadapav","German Bakery"],
    foods: ["Chikki","Vada Pav","Misal Pav"],
    transport: "Train / Bus",
    weather: "Pleasant",
    safety: "Roads become slippery during monsoon."
},

{
    name: "Wayanad",
    category: "Nature",
    rating: 4.8,
    budget: "₹9,000 - ₹18,000",
    bestTime: "October - May",
    places: ["Edakkal Caves","Banasura Sagar Dam","Soochipara Falls","Pookode Lake","Chembra Peak"],
    hotels: ["Vythiri Resort","Mountain Shadows","The Windflower"],
    restaurants: ["1980's Restaurant","Jubilee","Wilton"],
    foods: ["Appam","Malabar Biryani","Puttu"],
    transport: "Bus / Car",
    weather: "Pleasant",
    safety: "Carry mosquito repellent."
},

{
    name: "Chikmagalur",
    category: "Hill Station",
    rating: 4.8,
    budget: "₹8,000 - ₹16,000",
    bestTime: "September - May",
    places: ["Mullayanagiri","Baba Budangiri","Hebbe Falls","Coffee Museum","Hirekolale Lake"],
    hotels: ["Gateway Chikmagalur","Trivik Hotels","The Serai"],
    restaurants: ["Town Canteen","Maharaja","Odyssey"],
    foods: ["Filter Coffee","Akki Roti","Bisi Bele Bath"],
    transport: "Bus / Car",
    weather: "Cool",
    safety: "Drive carefully on mountain roads."
},

{
    name: "Dandeli",
    category: "Adventure",
    rating: 4.7,
    budget: "₹8,000 - ₹15,000",
    bestTime: "October - May",
    places: ["Kali River","Syntheri Rocks","Dandeli Wildlife Sanctuary","Supa Dam","Ulavi Temple"],
    hotels: ["Starling River Resort","Parampara Resort","Bison River Resort"],
    restaurants: ["River View","Hotel Shree","Hornbill Cafe"],
    foods: ["North Karnataka Meals","Fish Fry","Jolada Roti"],
    transport: "Bus / Car",
    weather: "Warm",
    safety: "Use certified operators for river rafting."
},

{
    name: "Badami",
    category: "Heritage",
    rating: 4.8,
    budget: "₹6,000 - ₹12,000",
    bestTime: "October - February",
    places: ["Badami Caves","Agastya Lake","Bhutanatha Temple","Archaeological Museum","Badami Fort"],
    hotels: ["Clarks Inn","Hotel Rajsangam","Krishna Heritage"],
    restaurants: ["Hotel Mayura","Banashree","Shivam"],
    foods: ["Jolada Roti","North Karnataka Thali","Holige"],
    transport: "Bus / Train",
    weather: "Hot",
    safety: "Carry water while exploring caves."
},

{
    name: "Pattadakal",
    category: "Heritage",
    rating: 4.8,
    budget: "₹5,000 - ₹10,000",
    bestTime: "October - February",
    places: ["Virupaksha Temple","Mallikarjuna Temple","Kashi Vishwanatha Temple","Sangameshwara Temple","UNESCO Site"],
    hotels: ["Hotel Mayura","Krishna Heritage","Clarks Inn"],
    restaurants: ["Mayura Restaurant","Local Mess","Shivam"],
    foods: ["North Karnataka Meals","Jolada Roti","Holige"],
    transport: "Bus / Train",
    weather: "Warm",
    safety: "Wear a cap while sightseeing."
},

{
    name: "Aihole",
    category: "Heritage",
    rating: 4.7,
    budget: "₹5,000 - ₹10,000",
    bestTime: "October - February",
    places: ["Durga Temple","Lad Khan Temple","Ravanaphadi Cave","Meguti Temple","Museum"],
    hotels: ["Hotel Mayura","Krishna Heritage","Hotel Badami Court"],
    restaurants: ["Mayura","Local Restaurant","Shivam"],
    foods: ["Holige","Jolada Roti","North Karnataka Meals"],
    transport: "Bus",
    weather: "Warm",
    safety: "Carry drinking water."
},

{
    name: "Gangtok",
    category: "Hill Station",
    rating: 4.9,
    budget: "₹12,000 - ₹24,000",
    bestTime: "March - June",
    places: ["MG Marg","Tsomgo Lake","Nathula Pass","Rumtek Monastery","Ganesh Tok"],
    hotels: ["Mayfair Spa Resort","The Elgin","Lemon Tree"],
    restaurants: ["Taste of Tibet","Nimtho","Parivar"],
    foods: ["Momos","Thukpa","Phagshapa"],
    transport: "Flight / Taxi",
    weather: "Cool",
    safety: "Carry ID for Nathula Pass permits."
},

{
    name: "Shillong",
    category: "Hill Station",
    rating: 4.8,
    budget: "₹10,000 - ₹20,000",
    bestTime: "September - May",
    places: ["Umiam Lake","Elephant Falls","Shillong Peak","Ward's Lake","Police Bazaar"],
    hotels: ["Hotel Polo Towers","Vivanta Meghalaya","Centre Point"],
    restaurants: ["Cafe Shillong","City Hut","Trattoria"],
    foods: ["Jadoh","Dohneiiong","Tungrymbai"],
    transport: "Flight / Taxi",
    weather: "Cool",
    safety: "Keep a raincoat handy."
},
{
    name: "Kaziranga National Park",
    category: "Wildlife",
    rating: 4.9,
    budget: "₹12,000 - ₹22,000",
    bestTime: "November - April",
    places: ["Kaziranga Safari","Orchid Park","Tea Gardens","Kakochang Falls","Eastern Range"],
    hotels: ["IORA Resort","Infinity Resort","Bonhabi Resort"],
    restaurants: ["Maihang","Ethnic Restaurant","Kaziranga Dhaba"],
    foods: ["Assam Thali","Pitha","Duck Curry"],
    transport: "Flight / Taxi",
    weather: "Pleasant",
    safety: "Follow safari guide instructions."
},

{
    name: "Tawang",
    category: "Hill Station",
    rating: 4.9,
    budget: "₹15,000 - ₹30,000",
    bestTime: "March - October",
    places: ["Tawang Monastery","Sela Pass","Madhuri Lake","War Memorial","Nuranang Falls"],
    hotels: ["Hotel Tawang Heights","Dolma Khangsar","Gakyi Khang Zhang"],
    restaurants: ["Dragon Restaurant","Orange Restaurant","Woodland"],
    foods: ["Thukpa","Momos","Butter Tea"],
    transport: "Taxi",
    weather: "Cold",
    safety: "Carry warm clothes and ID proof."
},

{
    name: "Mount Abu",
    category: "Hill Station",
    rating: 4.7,
    budget: "₹8,000 - ₹16,000",
    bestTime: "October - March",
    places: ["Nakki Lake","Dilwara Temple","Guru Shikhar","Sunset Point","Toad Rock"],
    hotels: ["Hotel Hillock","Sterling Mount Abu","Cama Rajputana"],
    restaurants: ["Mulberry Tree","Arbuda","Sher-e-Punjab"],
    foods: ["Dal Baati","Gatte Ki Sabzi","Rabri"],
    transport: "Bus / Train",
    weather: "Pleasant",
    safety: "Wear comfortable shoes."
},

{
    name: "Puri",
    category: "Beach",
    rating: 4.8,
    budget: "₹8,000 - ₹16,000",
    bestTime: "October - February",
    places: ["Jagannath Temple","Puri Beach","Golden Beach","Chilika Lake","Swargadwar"],
    hotels: ["Mayfair Heritage","Toshali Sands","Sterling Puri"],
    restaurants: ["Wildgrass","Honey Bee","Peace Restaurant"],
    foods: ["Khaja","Dalma","Seafood"],
    transport: "Train / Bus",
    weather: "Warm",
    safety: "Be careful while swimming in the sea."
},

{
    name: "Konark",
    category: "Heritage",
    rating: 4.8,
    budget: "₹7,000 - ₹14,000",
    bestTime: "October - February",
    places: ["Sun Temple","Konark Beach","ASI Museum","Ramachandi Temple","Chandrabhaga Beach"],
    hotels: ["Lotus Eco Resort","Yatri Nivas","Konark Hotel"],
    restaurants: ["Sun Temple Restaurant","Yatri","Local Restaurant"],
    foods: ["Dalma","Rasgulla","Chhena Poda"],
    transport: "Bus / Taxi",
    weather: "Warm",
    safety: "Carry a hat while sightseeing."
},

{
    name: "Bhubaneswar",
    category: "Heritage",
    rating: 4.7,
    budget: "₹8,000 - ₹15,000",
    bestTime: "October - March",
    places: ["Lingaraj Temple","Nandankanan Zoo","Udayagiri Caves","Dhauli","Mukteshwar Temple"],
    hotels: ["Mayfair Lagoon","Trident","Swosti Premium"],
    restaurants: ["Dalma","Nakli Dhaba","Mainland China"],
    foods: ["Dalma","Chhena Poda","Pakhala"],
    transport: "Flight / Train",
    weather: "Pleasant",
    safety: "Respect temple dress codes."
},

{
    name: "Kanyakumari",
    category: "Nature",
    rating: 4.8,
    budget: "₹8,000 - ₹15,000",
    bestTime: "October - March",
    places: ["Vivekananda Rock","Thiruvalluvar Statue","Sunrise Point","Kanyakumari Beach","Gandhi Memorial"],
    hotels: ["Sparsa Resort","Sea View","Annai Resort"],
    restaurants: ["The Curry","Triveni","Sea View Restaurant"],
    foods: ["Seafood","Appam","Fish Curry"],
    transport: "Train / Bus",
    weather: "Warm",
    safety: "Check sea conditions before boating."
},

{
    name: "Rameswaram",
    category: "Pilgrimage",
    rating: 4.8,
    budget: "₹8,000 - ₹15,000",
    bestTime: "October - April",
    places: ["Ramanathaswamy Temple","Pamban Bridge","Dhanushkodi","Agni Theertham","Kothandaramaswamy Temple"],
    hotels: ["Hyatt Place","Daiwik Hotel","Hotel Ashoka"],
    restaurants: ["Hotel Aryaas","Temple City","Ahaan"],
    foods: ["South Indian Meals","Seafood","Idli"],
    transport: "Train / Bus",
    weather: "Warm",
    safety: "Carry water during temple visits."
},

{
    name: "Alleppey",
    category: "Nature",
    rating: 4.9,
    budget: "₹12,000 - ₹22,000",
    bestTime: "September - March",
    places: ["Backwaters","Alappuzha Beach","Houseboat","Marari Beach","Pathiramanal Island"],
    hotels: ["Punnamada Resort","Lake Palace","Ramada Alleppey"],
    restaurants: ["Thaff","Halais","Indian Coffee House"],
    foods: ["Karimeen Pollichathu","Appam","Puttu"],
    transport: "Train / Bus",
    weather: "Pleasant",
    safety: "Use life jackets on houseboats."
},

{
    name: "Sakleshpur",
    category: "Hill Station",
    rating: 4.7,
    budget: "₹8,000 - ₹16,000",
    bestTime: "October - May",
    places: ["Manjarabad Fort","Bisle Ghat","Jenukal Gudda","Coffee Estates","Magajahalli Falls"],
    hotels: ["Kadumane Hills","Machaan Plantation","Streamedge"],
    restaurants: ["Surabhi","Hotel Mayura","Local Cafe"],
    foods: ["Filter Coffee","Akki Roti","Bisi Bele Bath"],
    transport: "Bus / Car",
    weather: "Cool",
    safety: "Drive carefully on ghat roads."
},

{
    name: "Jog Falls",
    category: "Nature",
    rating: 4.8,
    budget: "₹7,000 - ₹15,000",
    bestTime: "July - December",
    places: ["Jog Falls Viewpoint","Watkins Platform","Linganamakki Dam","Raja Viewpoint","Sharavathi Valley"],
    hotels: ["KSTDC Mayura","Royal Orchid","Sharavathi Resort"],
    restaurants: ["Mayura Restaurant","Hotel Green","Local Restaurant"],
    foods: ["Jolada Roti","North Karnataka Meals","Holige"],
    transport: "Bus / Car",
    weather: "Pleasant",
    safety: "Stay behind safety barriers near viewpoints."
}

];