
const places = [
  // BEACHES
  {
    name:"Alibaug", category:"Beaches",
    desc:"Beautiful beaches, sea views and relaxing coastal holidays.",
    image:"https://images.unsplash.com/photo-1519046904884-53103b34b206"
  },
  {
    name:"Ganpatipule", category:"Beaches",
    desc:"Famous beach and Ganpati temple near the Arabian Sea.",
    image:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    name:"Tarkarli", category:"Beaches",
    desc:"Clear blue water, beautiful coastline and water activities.",
    image:"https://images.unsplash.com/photo-1518837695005-2083093ee35b"
  },
  {
    name:"Diveagar", category:"Beaches",
    desc:"Peaceful beach destination in the Konkan region.",
    image:"https://images.unsplash.com/photo-1473116763249-2faaef81ccda"
  },
  {
    name:"Harihareshwar", category:"Beaches",
    desc:"Beautiful coastal scenery and famous temple.",
    image:"https://images.unsplash.com/photo-1500375592092-40eb2168fd21"
  },
  {
    name:"Murud-Janjira", category:"Beaches",
    desc:"Coastal destination famous for its historic sea fort.",
    image:"https://images.unsplash.com/photo-1498307833015-e7b400441eb8"
  },

  // HILL STATIONS
  {
    name:"Mahabaleshwar", category:"Hill Stations",
    desc:"Mountains, strawberry farms, viewpoints and cool weather.",
    image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },
  {
    name:"Panchgani", category:"Hill Stations",
    desc:"Scenic hills, Table Land and beautiful valley views.",
    image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
  },
  {
    name:"Lonavala", category:"Hill Stations",
    desc:"Green mountains, waterfalls, caves and viewpoints.",
    image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
  },
  {
    name:"Khandala", category:"Hill Stations",
    desc:"Peaceful mountain views and beautiful monsoon scenery.",
    image:"https://images.unsplash.com/photo-1500534623283-312aade485b7"
  },
  {
    name:"Matheran", category:"Hill Stations",
    desc:"A peaceful hill station with beautiful nature trails.",
    image:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
  },
  {
    name:"Amboli", category:"Hill Stations",
    desc:"Green forests, misty hills and seasonal waterfalls.",
    image:"https://images.unsplash.com/photo-1511497584788-876760111969"
  },
  {
    name:"Bhandardara", category:"Hill Stations",
    desc:"Lake, mountains, waterfalls and peaceful surroundings.",
    image:"https://images.unsplash.com/photo-1433086966358-54859d0ed716"
  },
  {
    name:"Chikhaldara", category:"Hill Stations",
    desc:"Beautiful hill station in the Vidarbha region.",
    image:"https://images.unsplash.com/photo-1464278533981-50106e6176b1"
  },

  // FORTS
  {
    name:"Raigad Fort", category:"Forts",
    desc:"Historic hill fort associated with Chhatrapati Shivaji Maharaj.",
    image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
  },
  {
    name:"Sinhagad Fort", category:"Forts",
    desc:"Historic fort near Pune with beautiful mountain views.",
    image:"https://images.unsplash.com/photo-1519681393784-d120267933ba"
  },
  {
    name:"Pratapgad Fort", category:"Forts",
    desc:"Historic fort near Mahabaleshwar.",
    image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
  },
  {
    name:"Shivneri Fort", category:"Forts",
    desc:"Birthplace of Chhatrapati Shivaji Maharaj.",
    image:"https://images.unsplash.com/photo-1511497584788-876760111969"
  },
  {
    name:"Lohagad Fort", category:"Forts",
    desc:"Popular trekking and historical destination near Lonavala.",
    image:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
  },
  {
    name:"Panhala Fort", category:"Forts",
    desc:"Historic fort near Kolhapur with scenic surroundings.",
    image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },

  // CAVES
  {
    name:"Ajanta Caves", category:"Caves",
    desc:"Ancient Buddhist caves famous for paintings and sculptures.",
    image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23"
  },
  {
    name:"Ellora Caves", category:"Caves",
    desc:"Historic rock-cut caves and the famous Kailasa Temple.",
    image:"https://images.unsplash.com/photo-1606293926075-69a00dbfde81"
  },
  {
    name:"Elephanta Caves", category:"Caves",
    desc:"Ancient rock-cut caves located on Elephanta Island.",
    image:"https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e"
  },

  // TEMPLES
  {
    name:"Shirdi", category:"Temples",
    desc:"Famous pilgrimage destination and Sai Baba temple.",
    image:"https://images.unsplash.com/photo-1548013146-72479768bada"
  },
  {
    name:"Pandharpur", category:"Temples",
    desc:"Famous Vitthal-Rukmini temple and spiritual destination.",
    image:"https://images.unsplash.com/photo-1606293926075-69a00dbfde81"
  },
  {
    name:"Tuljapur", category:"Temples",
    desc:"Home of the famous Tulja Bhavani Temple.",
    image:"https://images.unsplash.com/photo-1548013146-72479768bada"
  },
  {
    name:"Akkalkot", category:"Temples",
    desc:"Popular spiritual destination associated with Swami Samarth.",
    image:"https://images.unsplash.com/photo-1606293926075-69a00dbfde81"
  },
  {
    name:"Trimbakeshwar", category:"Temples",
    desc:"Famous Jyotirlinga temple near Nashik.",
    image:"https://images.unsplash.com/photo-1548013146-72479768bada"
  },
  {
    name:"Kolhapur Mahalaxmi", category:"Temples",
    desc:"Historic Mahalaxmi Ambabai temple.",
    image:"https://images.unsplash.com/photo-1606293926075-69a00dbfde81"
  },

  // WATERFALLS AND NATURE
  {
    name:"Thoseghar Waterfall", category:"Waterfalls",
    desc:"Beautiful seasonal waterfalls near Satara.",
    image:"https://images.unsplash.com/photo-1433086966358-54859d0ed716"
  },
  {
    name:"Vajrai Waterfall", category:"Waterfalls",
    desc:"Famous tall waterfall near Kas Plateau.",
    image:"https://images.unsplash.com/photo-1511497584788-876760111969"
  },
  {
    name:"Kaas Plateau", category:"Waterfalls",
    desc:"Famous seasonal flower plateau near Satara.",
    image:"https://images.unsplash.com/photo-1470252649378-9c29740c9fa8"
  },

  // CITIES
  {
    name:"Mumbai", category:"Cities",
    desc:"Gateway of India, Marine Drive and city attractions.",
    image:"https://images.unsplash.com/photo-1570168007204-dfb528c6958f"
  },
  {
    name:"Pune", category:"Cities",
    desc:"Historical landmarks, museums and cultural attractions.",
    image:"https://images.unsplash.com/photo-1595658658481-d53d3f999875"
  },
  {
    name:"Nashik", category:"Cities",
    desc:"Famous temples, vineyards and beautiful surroundings.",
    image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    name:"Nagpur", category:"Cities",
    desc:"Known for Deekshabhoomi, lakes and local attractions.",
    image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455"
  },
  {
    name:"Chhatrapati Sambhajinagar", category:"Cities",
    desc:"Historic city and gateway to Ajanta and Ellora.",
    image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23"
  },
  {
    name:"Kolhapur", category:"Cities",
    desc:"Famous for Mahalaxmi Temple, forts and local culture.",
    image:"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  }
];

// CATEGORY BUTTONS

const categories = [
  "All Places",
  "Beaches",
  "Hill Stations",
  "Forts",
  "Caves",
  "Temples",
  "Waterfalls",
  "Cities"
];

const categoryContainer = document.getElementById("categories");

categories.forEach((category,index) => {
  const button = document.createElement("button");
  button.className = "category-btn";
  button.textContent = category;

  if(index === 0) button.classList.add("active");

  button.onclick = () => {
    document.querySelectorAll(".category-btn").forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");
    displayPlaces(category);
  };

  categoryContainer.appendChild(button);
});

// DISPLAY PLACES

function displayPlaces(category="All Places") {
  const grid = document.getElementById("placesGrid");

  const filtered = category === "All Places"
    ? places
    : places.filter(place => place.category === category);

  grid.innerHTML = "";

  filtered.forEach(place => {
    const card = document.createElement("div");
    card.className = "place-card";

    const image = document.createElement("img");
    image.src = place.image;
    image.alt = place.name;
    image.loading = "lazy";
    image.onerror = () => {
      image.src = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee";
    };

    const info = document.createElement("div");
    info.className = "place-info";

    const heading = document.createElement("h3");
    heading.textContent = place.name;

    const description = document.createElement("p");
    description.textContent = place.desc;

    const link = document.createElement("a");
    link.textContent = "View on Google Maps →";
    link.href = "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(place.name + ", Maharashtra, India");
    link.target = "_blank";
    link.rel = "noopener";

    info.append(heading,description,link);
    card.append(image,info);
    grid.appendChild(card);
  });
}

displayPlaces();

// TRIP DESTINATION CHECKBOXES

const destinationOptions =
  document.getElementById("destinationOptions");

places.forEach(place => {
  const label = document.createElement("label");
  const checkbox = document.createElement("input");

  checkbox.type = "checkbox";
  checkbox.value = place.name;
  checkbox.name = "destination";

  label.append(checkbox,document.createTextNode(place.name));
  destinationOptions.appendChild(label);
});

// DAY-WISE TRIP PLANNER



// MAHARASHTRA DESTINATION-WISE ATTRACTIONS
const destinationAttractions = {
  "Mahabaleshwar": [
    "Venna Lake", "Wilson Point", "Arthur's Seat",
    "Mapro Garden", "Elephant's Head Point", "Bombay Point",
    "Lingmala Waterfall", "Mahabaleshwar Temple",
    "Connaught Peak", "Kate's Point", "Lodwick Point",
    "Falkland Point", "Old Mahabaleshwar", "Krishnabai Temple"
  ],

  "Panchgani": [
    "Table Land", "Sydney Point", "Parsi Point",
    "Devrai Art Village", "Mapro Garden", "Rajpuri Caves",
    "Dhom Dam Viewpoint", "Bhilar Book Village",
    "Sherbaug", "Panchgani Market"
  ],

  "Lonavala": [
    "Tiger's Leap", "Bhushi Dam", "Lohagad Fort",
    "Karla Caves", "Bhaja Caves", "Pawna Lake",
    "Rajmachi Fort", "Ryewood Park", "Lion's Point",
    "Visapur Fort", "Tikona Fort", "Kune Falls"
  ],

  "Khandala": [
    "Duke's Nose", "Kune Falls", "Tiger's Leap",
    "Amrutanjan Point", "Rajmachi Point",
    "Shooting Point", "Reversing Station",
    "Khandala Lake", "Sunset Point"
  ],

  "Matheran": [
    "Charlotte Lake", "Panorama Point", "Echo Point",
    "Louisa Point", "Alexander Point", "One Tree Hill",
    "King George Point", "Porcupine Point",
    "Monkey Point", "Matheran Market"
  ],

  "Alibaug": [
    "Alibaug Beach", "Kolaba Fort", "Varsoli Beach",
    "Nagaon Beach", "Kashid Beach", "Akshi Beach",
    "Kihim Beach", "Kanakeshwar Temple",
    "Revdanda Fort", "Alibaug Market"
  ],

  "Ganpatipule": [
    "Ganpatipule Beach", "Ganpatipule Temple",
    "Prachin Konkan Museum", "Aare Ware Beach",
    "Malgund", "Jaigad Fort", "Jaigad Lighthouse",
    "Bhandarpule Beach"
  ],

  "Tarkarli": [
    "Tarkarli Beach", "Devbag Beach", "Tsunami Island",
    "Sindhudurg Fort", "Malvan Beach", "Rock Garden",
    "Deobagh Sangam", "Achara Beach"
  ],

  "Diveagar": [
    "Diveagar Beach", "Suvarna Ganesh Temple",
    "Rupnarayan Temple", "Harihareshwar Beach",
    "Shrivardhan Beach", "Kondivali Beach"
  ],

  "Harihareshwar": [
    "Harihareshwar Temple", "Harihareshwar Beach",
    "Pradakshina Path", "Shrivardhan Beach",
    "Diveagar Beach", "Bankot Fort"
  ],

  "Murud-Janjira": [
    "Murud Beach", "Murud-Janjira Fort",
    "Garambi Falls", "Kashid Beach",
    "Phansad Wildlife Sanctuary", "Nandgaon Beach"
  ],

  "Mumbai": [
    "Gateway of India", "Marine Drive", "Juhu Beach",
    "Siddhivinayak Temple", "Chhatrapati Shivaji Maharaj Vastu Sangrahalaya",
    "Haji Ali Dargah", "Sanjay Gandhi National Park",
    "Elephanta Caves", "Bandra Bandstand",
    "Hanging Gardens", "Worli Sea Face", "Girgaon Chowpatty"
  ],

  "Pune": [
    "Shaniwar Wada", "Aga Khan Palace", "Sinhagad Fort",
    "Dagdusheth Ganpati Temple", "Saras Baug",
    "Raja Dinkar Kelkar Museum", "Parvati Hill",
    "Khadakwasla Dam", "Lal Mahal", "Pataleshwar Cave",
    "National War Memorial", "Pune Okayama Friendship Garden"
  ],

  "Nashik": [
    "Trimbakeshwar Temple", "Panchavati", "Ramkund",
    "Sita Gufa", "Pandavleni Caves", "Anjaneri",
    "Gangapur Dam", "Kalaram Temple",
    "Muktidham Temple", "Someshwar Waterfall"
  ],

  "Nagpur": [
    "Deekshabhoomi", "Zero Mile Stone", "Futala Lake",
    "Ambazari Lake", "Maharajbagh Zoo", "Dragon Palace Temple",
    "Sitabuldi Fort", "Raman Science Centre",
    "Gorewada Lake", "Seminary Hill"
  ],

  "Chhatrapati Sambhajinagar": [
    "Bibi Ka Maqbara", "Panchakki", "Daulatabad Fort",
    "Ellora Caves", "Ajanta Caves", "Grishneshwar Temple",
    "Siddharth Garden", "Salim Ali Lake",
    "Aurangabad Caves", "Goga Baba Hill"
  ],

  "Kolhapur": [
    "Mahalaxmi Temple", "New Palace", "Rankala Lake",
    "Jyotiba Temple", "Panhala Fort", "Town Hall Museum",
    "Shalini Palace", "Radhanagari Dam",
    "Kaneri Math", "Bhavani Mandap"
  ],

  "Raigad Fort": [
    "Raigad Fort", "Maha Darwaja", "Raj Bhavan",
    "Takmak Tok", "Hirakani Buruj", "Jagdishwar Temple",
    "Shivaji Maharaj Samadhi", "Gangasagar Lake"
  ],

  "Sinhagad Fort": [
    "Sinhagad Fort", "Tanaji Kada", "Kalyan Darwaja",
    "Pune Darwaja", "Dev Take", "Amruteshwar Temple",
    "Fort Viewpoints"
  ],

  "Pratapgad Fort": [
    "Pratapgad Fort", "Bhavani Temple",
    "Shivaji Maharaj Statue", "Afzal Khan Tomb Area",
    "Upper Fort", "Lower Fort", "Fort Viewpoints"
  ],

  "Shivneri Fort": [
    "Shivneri Fort", "Shiv Janmasthan",
    "Badami Talav", "Ganga-Jamuna Water Springs",
    "Ambarkhana", "Kadelot Point"
  ],

  "Lohagad Fort": [
    "Lohagad Fort", "Vinchu Kata",
    "Ganesh Darwaja", "Maha Darwaja",
    "Laxmi Kothi", "Pawna Lake Viewpoint"
  ],

  "Panhala Fort": [
    "Panhala Fort", "Sajja Kothi", "Teen Darwaja",
    "Andhar Bavadi", "Ambabai Temple",
    "Sambhaji Temple", "Tabak Udyan"
  ],

  "Ajanta Caves": [
    "Ajanta Cave 1", "Ajanta Cave 2", "Ajanta Cave 16",
    "Ajanta Cave 17", "Ajanta Cave 19",
    "Ajanta Cave 26", "Ajanta Viewpoint",
    "Ajanta Visitor Centre"
  ],

  "Ellora Caves": [
    "Kailasa Temple", "Ellora Cave 10", "Ellora Cave 12",
    "Ellora Cave 16", "Ellora Cave 21",
    "Ellora Cave 29", "Jain Caves",
    "Grishneshwar Temple"
  ],

  "Elephanta Caves": [
    "Elephanta Main Cave", "Trimurti Sculpture",
    "Shiva Parvati Sculpture", "Elephanta Island",
    "Stupa Hill", "Elephanta Museum"
  ],

  "Shirdi": [
    "Sai Baba Samadhi Mandir", "Dwarkamai",
    "Chavadi", "Gurusthan", "Lendi Baug",
    "Khandoba Temple", "Dixit Wada Museum"
  ],

  "Pandharpur": [
    "Vitthal Rukmini Temple", "Chandrabhaga River",
    "Pundalik Temple", "Vishnupad Temple",
    "Kaikadi Maharaj Math", "ISKCON Pandharpur"
  ],

  "Tuljapur": [
    "Tulja Bhavani Temple", "Ghatshila Temple",
    "Kallol Tirth", "Chintamani Temple",
    "Papanashi Tirth"
  ],

  "Akkalkot": [
    "Vatavruksha Swami Samarth Temple",
    "Swami Samarth Samadhi Math", "Akkalkot Palace",
    "Khandoba Temple", "Local Temple Area"
  ],

  "Trimbakeshwar": [
    "Trimbakeshwar Temple", "Kushavarta Kund",
    "Brahmagiri Hills", "Gangadwar",
    "Anjaneri Hills", "Neel Parvat"
  ],

  "Kolhapur Mahalaxmi": [
    "Mahalaxmi Ambabai Temple", "Bhavani Mandap",
    "Rankala Lake", "New Palace",
    "Town Hall Museum", "Shalini Palace"
  ],

  "Thoseghar Waterfall": [
    "Thoseghar Waterfall", "Chalkewadi Windmill Farm",
    "Kaas Lake", "Kaas Plateau",
    "Sajjangad Fort", "Satara Viewpoints"
  ],

  "Vajrai Waterfall": [
    "Vajrai Waterfall", "Kas Lake",
    "Kaas Plateau", "Bamnoli",
    "Satara Nature Viewpoints"
  ],

  "Kaas Plateau": [
    "Kaas Plateau", "Kaas Lake",
    "Thoseghar Waterfall", "Bamnoli",
    "Sajjangad Fort", "Satara"
  ],

  "Bhandardara": [
    "Arthur Lake", "Wilson Dam", "Randha Falls",
    "Umbrella Falls", "Amruteshwar Temple",
    "Ratangad Fort", "Kalsubai Viewpoint"
  ],

  "Amboli": [
    "Amboli Waterfall", "Hiranyakeshi Temple",
    "Nangarta Falls", "Mahadev Gad",
    "Sunset Point", "Kavlesad Point"
  ],

  "Chikhaldara": [
    "Bhimkund", "Gawilgad Fort", "Panchbol Point",
    "Devi Point", "Prospect Point",
    "Melghat Tiger Reserve", "Bir Lake"
  ]
};


// GENERATE 10-DAY UNIQUE DAILY SCHEDULES
function generatePlan() {
  const days = Number(document.getElementById("days").value);
  const startDate = document.getElementById("startDate").value;

  const selected = [
    ...document.querySelectorAll('input[name="destination"]:checked')
  ].map(input => input.value);

  if (!startDate) {
    alert("Please select your start date.");
    return;
  }

  if (!Number.isInteger(days) || days < 1 || days > 10) {
    alert("Please select 1 to 10 days.");
    return;
  }

  if (selected.length !== 1) {
    alert("Please select only ONE destination for its local day-wise plan.");
    return;
  }

  const placeName = selected[0];
  const attractions = destinationAttractions[placeName];

  if (!attractions || attractions.length < 3) {
    alert("Plan is not available for this destination yet.");
    return;
  }

  const itinerary = document.getElementById("itinerary");
  itinerary.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = "🌅 " + placeName + " – " + days + " Day Trip Plan";
  itinerary.appendChild(heading);

  const usedCombinations = new Set();

  for (let i = 0; i < days; i++) {
    // Select a different combination for every day
    let startIndex = (i * 3) % attractions.length;

    let morningPlace = attractions[startIndex];
    let afternoonPlace = attractions[(startIndex + 1) % attractions.length];
    let eveningPlace = attractions[(startIndex + 2) % attractions.length];

    // Change combination if it has already been used
    let attempt = 0;
    while (
      usedCombinations.has(
        morningPlace + "|" + afternoonPlace + "|" + eveningPlace
      ) && attempt < attractions.length
    ) {
      startIndex = (startIndex + 1) % attractions.length;
      morningPlace = attractions[startIndex];
      afternoonPlace = attractions[(startIndex + 1) % attractions.length];
      eveningPlace = attractions[(startIndex + 2) % attractions.length];
      attempt++;
    }

    usedCombinations.add(
      morningPlace + "|" + afternoonPlace + "|" + eveningPlace
    );

    const date = new Date(startDate + "T12:00:00");
    date.setDate(date.getDate() + i);

    const card = document.createElement("div");
    card.className = "day-card";

    const title = document.createElement("h3");
    title.textContent = "📅 Day " + (i + 1) + " – " + placeName;

    const dateText = document.createElement("p");
    dateText.textContent = date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const morning = document.createElement("p");
    morning.innerHTML = "<strong>🌅 Morning</strong><br>";
    morning.appendChild(document.createTextNode(morningPlace));

    const afternoon = document.createElement("p");
    afternoon.innerHTML = "<strong>☀️ Afternoon</strong><br>";
    afternoon.appendChild(document.createTextNode(afternoonPlace));

    const evening = document.createElement("p");
    evening.innerHTML = "<strong>🌇 Evening</strong><br>";
    evening.appendChild(document.createTextNode(eveningPlace));

    const mapLink = document.createElement("a");
    mapLink.textContent = "📍 View " + placeName + " on Google Maps";
    mapLink.href =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(placeName + ", Maharashtra, India");
    mapLink.target = "_blank";
    mapLink.rel = "noopener";

    card.append(title, dateText, morning, afternoon, evening, mapLink);
    itinerary.appendChild(card);
  }

  itinerary.scrollIntoView({ behavior: "smooth" });
}


// PAYMENT OPTION

function paymentInfo() {
  alert(
    "Thank you for choosing Maharashtra Tourism!\n\n" +
    "For payment assistance, please contact:\n" +
    "Mobile: 7030531761\n" +
    "Email: maharashtra@gmail.com\n\n" +
    "Online payments will be enabled after merchant gateway setup."
  );
}

// CHATBOT

function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if(!message) return;

  addMessage(message,"user-message");
  input.value = "";

  const lower = message.toLowerCase();

  let reply = "I can help you explore Maharashtra! Ask me about beaches, hill stations, forts, temples, caves or trip planning.";

  if(lower.includes("hello") || lower.includes("hi") ||
     lower.includes("namaste")) {
    reply = "Namaste! Welcome to Maharashtra Tourism. 🌅 How can I help you explore Maharashtra?";
  }

  else if(lower.includes("beach")) {
    reply = "Popular Maharashtra beaches include Alibaug, Ganpatipule, Tarkarli, Diveagar, Harihareshwar and Murud.";
  }

  else if(lower.includes("hill") || lower.includes("mountain")) {
    reply = "Explore Mahabaleshwar, Panchgani, Lonavala, Khandala, Matheran, Amboli, Bhandardara and Chikhaldara.";
  }

  else if(lower.includes("fort")) {
    reply = "Visit Raigad, Sinhagad, Pratapgad, Shivneri, Lohagad and Panhala forts.";
  }

  else if(lower.includes("cave")) {
    reply = "Maharashtra is famous for Ajanta, Ellora and Elephanta Caves.";
  }

  else if(lower.includes("temple") || lower.includes("mandir")) {
    reply = "Popular spiritual destinations include Pandharpur, Shirdi, Tuljapur, Akkalkot, Trimbakeshwar and Kolhapur.";
  }

  else if(lower.includes("waterfall")) {
    reply = "You can explore Thoseghar Waterfall, Vajrai Waterfall and the beautiful nature around Bhandardara.";
  }

  else if(lower.includes("pune")) {
    reply = "Explore Sinhagad Fort, Shaniwar Wada, Aga Khan Palace and nearby hill stations around Pune.";
  }

  else if(lower.includes("mahabaleshwar")) {
    reply = "Mahabaleshwar has Venna Lake, Mapro Garden, Arthur's Seat and beautiful strawberry farms.";
  }

  else if(lower.includes("lonavala")) {
    reply = "Explore Bhushi Dam, Tiger Point, Karla Caves and Lohagad Fort near Lonavala. Check seasonal conditions before visiting.";
  }

  else if(lower.includes("pandharpur")) {
    reply = "Pandharpur is famous for the Shri Vitthal-Rukmini Temple and Chandrabhaga River.";
  }

  else if(lower.includes("mumbai")) {
    reply = "Explore Gateway of India, Marine Drive, Elephanta Caves and other attractions in Mumbai.";
  }

  else if(lower.includes("trip") || lower.includes("plan") ||
          lower.includes("days")) {
    reply = "Go to Trip Planner, select your start date, number of days and Maharashtra destinations. Click Generate My Day-wise Plan!";
  }

  else if(lower.includes("contact") || lower.includes("phone")) {
    reply = "Contact us at 7030531761 or maharashtra@gmail.com.";
  }

  else if(lower.includes("payment")) {
    reply = "For payment assistance, use the Payment Option section or contact 7030531761.";
  }

  else if(lower.includes("nashik")) {
    reply = "Explore Trimbakeshwar Temple, Panchavati and other attractions in Nashik.";
  }

  setTimeout(() => addMessage(reply,"bot-message"),400);
}

function addMessage(message,className) {
  const chat = document.getElementById("chatMessages");
  const div = document.createElement("div");

  div.className = className;
  div.textContent = message;

  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

document.getElementById("chatInput").addEventListener(
  "keydown",function(event) {
    if(event.key === "Enter") sendMessage();
  }
);

function scrollToChat() {
  document.querySelector(".chat-section").scrollIntoView({
    behavior:"smooth"
  });
}

document.getElementById("passengerForm").addEventListener(
  "submit",
  function(event) {

    event.preventDefault();

    const name = document.getElementById("passengerName").value.trim();
    const phone = document.getElementById("passengerPhone").value.trim();
    const email = document.getElementById("passengerEmail").value.trim();

    const result = document.getElementById("passengerResult");

    result.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = "Passenger Details Submitted Successfully!";

    const nameText = document.createElement("p");
    nameText.textContent = "Name: " + name;

    const phoneText = document.createElement("p");
    phoneText.textContent = "Contact: " + phone;

    const emailText = document.createElement("p");
    emailText.textContent = "Email: " + email;

    result.append(heading, nameText, phoneText, emailText);

    document.getElementById("passengerForm").reset();
  }
);
window.openContact = function () {
  const modal = document.getElementById("contactModal");

  if (modal) {
    modal.style.display = "flex";
  } else {
    alert("Contact section not found. Please check index.html.");
  }
};

window.closeContact = function () {
  const modal = document.getElementById("contactModal");

  if (modal) {
    modal.style.display = "none";
  }
};
