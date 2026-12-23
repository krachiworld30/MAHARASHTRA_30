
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


const destinationPlans = {
  "Mahabaleshwar": [
    {
      morning: "Venna Lake – boating and lakeside sightseeing. Visit Wilson Point for beautiful mountain views.",
      afternoon: "Visit Mapro Garden, enjoy local strawberries and explore the nearby viewpoints.",
      evening: "Visit Elephant's Head Point and enjoy the sunset at a scenic viewpoint."
    },
    {
      morning: "Explore Arthur's Seat and nearby viewpoints.",
      afternoon: "Visit Lingmala Waterfall (season permitting) and enjoy the surrounding nature.",
      evening: "Explore Mahabaleshwar Market and try local food."
    }
  ],

  "Panchgani": [
    {
      morning: "Visit Table Land and enjoy the panoramic valley views.",
      afternoon: "Explore Parsi Point and Sydney Point.",
      evening: "Visit the local market and enjoy the sunset."
    }
  ],

  "Lonavala": [
    {
      morning: "Visit Bhushi Dam area (season permitting) and Tiger Point.",
      afternoon: "Explore Karla Caves and nearby attractions.",
      evening: "Visit Lonavala Market and try famous chikki."
    },
    {
      morning: "Visit Lohagad Fort. Check weather and trekking conditions.",
      afternoon: "Explore Bhaja Caves and the surrounding area.",
      evening: "Enjoy the scenic views around Lonavala."
    }
  ],

  "Khandala": [
    {
      morning: "Visit Duke's Nose viewpoint and enjoy the mountain scenery.",
      afternoon: "Explore Kune Falls area, subject to access and seasonal conditions.",
      evening: "Visit Sunset Point and enjoy the valley views."
    }
  ],

  "Matheran": [
    {
      morning: "Explore Charlotte Lake and nearby nature trails.",
      afternoon: "Visit Echo Point and Panorama Point.",
      evening: "Explore the market and enjoy sunset views from a permitted viewpoint."
    }
  ],

  "Bhandardara": [
    {
      morning: "Visit Arthur Lake and enjoy the peaceful surroundings.",
      afternoon: "Explore Wilson Dam and nearby scenic locations.",
      evening: "Enjoy sunset near the lakeside."
    },
    {
      morning: "Visit Randha Falls during the suitable season.",
      afternoon: "Explore Umbrella Falls when flowing and accessible.",
      evening: "Enjoy the mountain and lake scenery."
    }
  ],

  "Amboli": [
    {
      morning: "Explore Amboli Waterfall during the monsoon season.",
      afternoon: "Visit Hiranyakeshi Temple and the surrounding nature.",
      evening: "Visit Sunset Point and enjoy the hill views."
    }
  ],

  "Chikhaldara": [
    {
      morning: "Visit Bhimkund and scenic viewpoints.",
      afternoon: "Explore Panchbol Point and nearby nature spots.",
      evening: "Visit Sunset Point and enjoy the mountain scenery."
    }
  ],

  "Alibaug": [
    {
      morning: "Visit Alibaug Beach and enjoy the coastal scenery.",
      afternoon: "Explore Kolaba Fort, subject to safe access and tide timings.",
      evening: "Enjoy sunset at Alibaug Beach and explore the local market."
    },
    {
      morning: "Visit Nagaon Beach.",
      afternoon: "Explore Kihim Beach and nearby coastal attractions.",
      evening: "Enjoy a peaceful evening by the sea."
    }
  ],

  "Ganpatipule": [
    {
      morning: "Visit Ganpatipule Ganpati Temple.",
      afternoon: "Enjoy Ganpatipule Beach and explore Prachin Konkan Museum.",
      evening: "Enjoy the sunset and coastal views."
    }
  ],

  "Tarkarli": [
    {
      morning: "Visit Tarkarli Beach and enjoy the beautiful coastline.",
      afternoon: "Explore Sindhudurg Fort. Check boat availability and sea conditions.",
      evening: "Enjoy sunset at Devbag Beach."
    }
  ],

  "Diveagar": [
    {
      morning: "Explore Diveagar Beach.",
      afternoon: "Visit nearby Shrivardhan and Harihareshwar if transport and time permit.",
      evening: "Enjoy the peaceful beach and sunset."
    }
  ],

  "Harihareshwar": [
    {
      morning: "Visit Harihareshwar Temple.",
      afternoon: "Explore Harihareshwar Beach and nearby coastal scenery.",
      evening: "Enjoy sunset views near the beach."
    }
  ],

  "Murud-Janjira": [
    {
      morning: "Visit Murud Beach.",
      afternoon: "Explore Murud-Janjira Sea Fort by an available authorised boat service.",
      evening: "Enjoy the coastal sunset and local food."
    }
  ],

  "Mumbai": [
    {
      morning: "Visit Gateway of India and Chhatrapati Shivaji Maharaj Vastu Sangrahalaya.",
      afternoon: "Explore Marine Drive and Girgaon Chowpatty.",
      evening: "Enjoy the sunset at Marine Drive and explore the city."
    },
    {
      morning: "Visit Siddhivinayak Temple.",
      afternoon: "Explore Bandra Fort and Bandstand.",
      evening: "Visit Juhu Beach and enjoy local street food."
    }
  ],

  "Pune": [
    {
      morning: "Visit Shaniwar Wada and Lal Mahal.",
      afternoon: "Explore Aga Khan Palace and nearby attractions.",
      evening: "Visit Saras Baug and enjoy local food."
    },
    {
      morning: "Visit Sinhagad Fort. Start early and check weather.",
      afternoon: "Explore Khadakwasla Dam area.",
      evening: "Return to Pune and explore the local market."
    }
  ],

  "Nashik": [
    {
      morning: "Visit Trimbakeshwar Jyotirlinga Temple.",
      afternoon: "Explore Panchavati and Ramkund.",
      evening: "Visit Godavari riverfront and local market."
    }
  ],

  "Nagpur": [
    {
      morning: "Visit Deekshabhoomi.",
      afternoon: "Explore Futala Lake and Maharaj Bagh.",
      evening: "Enjoy local food and explore the city."
    }
  ],

  "Pandharpur": [
    {
      morning: "Visit Shri Vitthal-Rukmini Temple. Check darshan arrangements.",
      afternoon: "Explore the Chandrabhaga River area and nearby temples.",
      evening: "Visit the local market and enjoy the spiritual atmosphere."
    }
  ],

  "Shirdi": [
    {
      morning: "Visit Shri Sai Baba Samadhi Temple.",
      afternoon: "Explore Dwarkamai and Chavadi.",
      evening: "Visit nearby temple attractions and local market."
    }
  ],

  "Tuljapur": [
    {
      morning: "Visit Shri Tulja Bhavani Temple.",
      afternoon: "Explore the nearby temple surroundings and local attractions.",
      evening: "Explore Tuljapur town and local market."
    }
  ],

  "Akkalkot": [
    {
      morning: "Visit Shri Swami Samarth Maharaj Temple.",
      afternoon: "Explore Vatavruksha Mandir and nearby spiritual places.",
      evening: "Visit the local market."
    }
  ],

  "Trimbakeshwar": [
    {
      morning: "Visit Trimbakeshwar Jyotirlinga Temple.",
      afternoon: "Explore Kushavarta Kund and nearby attractions.",
      evening: "Enjoy the peaceful surroundings of Trimbak."
    }
  ],

  "Kolhapur Mahalaxmi": [
    {
      morning: "Visit Shri Mahalaxmi Ambabai Temple.",
      afternoon: "Explore New Palace Museum and Rankala Lake.",
      evening: "Visit the local market and try Kolhapuri food."
    }
  ],

  "Raigad Fort": [
    {
      morning: "Explore Raigad Fort and its historic structures.",
      afternoon: "Visit Takmak Tok and other accessible fort attractions.",
      evening: "Return safely before it gets dark."
    }
  ],

  "Sinhagad Fort": [
    {
      morning: "Explore Sinhagad Fort and its historic landmarks.",
      afternoon: "Enjoy local food and visit nearby viewpoints.",
      evening: "Return towards Pune before dark."
    }
  ],

  "Pratapgad Fort": [
    {
      morning: "Explore Pratapgad Fort and its historical landmarks.",
      afternoon: "Visit Bhavani Temple and nearby fort attractions.",
      evening: "Return towards Mahabaleshwar."
    }
  ],

  "Shivneri Fort": [
    {
      morning: "Explore Shivneri Fort and Shiv Janmasthan.",
      afternoon: "Visit the fort's historical landmarks and viewpoints.",
      evening: "Return towards Junnar."
    }
  ],

  "Lohagad Fort": [
    {
      morning: "Start early and explore Lohagad Fort.",
      afternoon: "Visit the fort's historic structures and scenic viewpoints.",
      evening: "Return safely before sunset."
    }
  ],

  "Panhala Fort": [
    {
      morning: "Explore Panhala Fort and its historical landmarks.",
      afternoon: "Visit Sajja Kothi and nearby fort attractions.",
      evening: "Enjoy the hill views and explore the local area."
    }
  ],

  "Ajanta Caves": [
    {
      morning: "Explore the ancient Ajanta Caves and Buddhist paintings.",
      afternoon: "Visit the remaining cave sections and museum area.",
      evening: "Return towards your accommodation."
    }
  ],

  "Ellora Caves": [
    {
      morning: "Explore the famous Kailasa Temple at Ellora.",
      afternoon: "Visit other accessible Buddhist, Hindu and Jain caves.",
      evening: "Return towards Chhatrapati Sambhajinagar."
    }
  ],

  "Elephanta Caves": [
    {
      morning: "Take the authorised ferry to Elephanta Island.",
      afternoon: "Explore Elephanta Caves and the island attractions.",
      evening: "Return to Mumbai by ferry."
    }
  ],

  "Thoseghar Waterfall": [
    {
      morning: "Visit Thoseghar Waterfall viewpoint.",
      afternoon: "Explore the surrounding nature and nearby scenic spots.",
      evening: "Return towards Satara before dark."
    }
  ],

  "Vajrai Waterfall": [
    {
      morning: "Visit the Vajrai Waterfall viewpoint.",
      afternoon: "Explore nearby Kas Plateau and nature surroundings.",
      evening: "Return safely before dark."
    }
  ],

  "Kaas Plateau": [
    {
      morning: "Explore the seasonal flower trails at Kaas Plateau.",
      afternoon: "Visit nearby Kaas Lake and scenic viewpoints.",
      evening: "Return towards Satara."
    }
  ],

  "Chhatrapati Sambhajinagar": [
    {
      morning: "Visit Bibi Ka Maqbara.",
      afternoon: "Explore Panchakki and nearby historical attractions.",
      evening: "Explore the city market and local food."
    }
  ],

  "Kolhapur": [
    {
      morning: "Visit Mahalaxmi Ambabai Temple.",
      afternoon: "Explore New Palace and Rankala Lake.",
      evening: "Enjoy Kolhapuri food and shopping."
    }
  ]
};


// NEW DAY-WISE PLAN FUNCTION

function generatePlan() {
  const days = Number(document.getElementById("days").value);
  const startDate = document.getElementById("startDate").value;

  const selected = [
    ...document.querySelectorAll(
      'input[name="destination"]:checked'
    )
  ].map(input => input.value);

  if (!startDate) {
    alert("Please select your trip start date.");
    return;
  }

  if (!Number.isInteger(days) || days < 1 || days > 365) {
    alert("Enter trip days between 1 and 365.");
    return;
  }

  if (selected.length === 0) {
    alert("Please select at least one destination.");
    return;
  }

  const itinerary = document.getElementById("itinerary");
  itinerary.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = "🌅 Your Maharashtra Day-wise Trip Plan";
  itinerary.appendChild(heading);

  const visitCount = {};

  for (let i = 0; i < days; i++) {
    const placeName = selected[i % selected.length];

    visitCount[placeName] = (visitCount[placeName] || 0) + 1;

    const planList = destinationPlans[placeName];

    const plan = planList
      ? planList[(visitCount[placeName] - 1) % planList.length]
      : {
          morning: "Visit " + placeName + " and explore its main attractions.",
          afternoon: "Explore nearby sightseeing places and enjoy local food.",
          evening: "Visit a nearby viewpoint or local market and enjoy the evening."
        };

    const date = new Date(startDate + "T12:00:00");
    date.setDate(date.getDate() + i);

    const formattedDate = date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    const card = document.createElement("div");
    card.className = "day-card";

    const title = document.createElement("h3");
    title.textContent = "Day " + (i + 1) + " – " + placeName;

    const dateText = document.createElement("p");
    dateText.textContent = "📅 " + formattedDate;

    const morning = document.createElement("p");
    morning.innerHTML = "<strong>🌅 MORNING (8 AM – 12 PM)</strong><br>";

    const morningText = document.createElement("span");
    morningText.textContent = plan.morning;
    morning.appendChild(morningText);

    const afternoon = document.createElement("p");
    afternoon.innerHTML = "<strong>☀️ AFTERNOON (12 PM – 4 PM)</strong><br>";

    const afternoonText = document.createElement("span");
    afternoonText.textContent = plan.afternoon;
    afternoon.appendChild(afternoonText);

    const evening = document.createElement("p");
    evening.innerHTML = "<strong>🌇 EVENING (4 PM – 8 PM)</strong><br>";

    const eveningText = document.createElement("span");
    eveningText.textContent = plan.evening;
    evening.appendChild(eveningText);

    const mapLink = document.createElement("a");
    mapLink.textContent = "📍 View " + placeName + " on Google Maps";
    mapLink.href =
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(placeName + ", Maharashtra, India");
    mapLink.target = "_blank";
    mapLink.rel = "noopener";

    card.append(
      title,
      dateText,
      morning,
      afternoon,
      evening,
      mapLink
    );

    itinerary.appendChild(card);
  }

  itinerary.scrollIntoView({ behavior: "smooth" });
}


// CONTACT ME

function openContact() {
  document.getElementById("contactModal").style.display = "flex";
}

function closeContact() {
  document.getElementById("contactModal").style.display = "none";
}

window.onclick = function(event) {
  const modal = document.getElementById("contactModal");
  if(event.target === modal) {
    closeContact();
  }
};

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
