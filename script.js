
// =================================
// MAHARASHTRA DARSHAN
// COMPLETE JAVASCRIPT
// =================================

// ADMIN LOGIN
const ADMIN_EMAIL = "maharashtradarshan3@gmail.com";
const ADMIN_PASSWORD = "MahaAdmin@123";

// IMPORTANT: Keep the same key to preserve old saved records
const STORAGE_KEY = "maharashtra_passenger_details_v1";

// =================================
// MAHARASHTRA TOURIST PLACES
// =================================

const places = [
["Alibaug","Beaches","A coastal town known for beaches.","Alibag"],
["Ganpatipule","Beaches","Famous beach and temple.","Ganpatipule"],
["Tarkarli","Beaches","Beautiful Konkan coastline.","Tarkarli"],
["Diveagar","Beaches","Peaceful Konkan beach.","Diveagar"],
["Harihareshwar","Beaches","Coastal town and temple.","Harihareshwar"],
["Murud-Janjira","Beaches","Historic sea fort and coastline.","Murud-Janjira"],
["Mahabaleshwar","Hill Stations","Hill station and viewpoints.","Mahabaleshwar"],
["Panchgani","Hill Stations","Table Land and valley views.","Panchgani"],
["Lonavala","Hill Stations","Popular hill station.","Lonavala"],
["Matheran","Hill Stations","Green hill station.","Matheran"],
["Bhandardara","Hill Stations","Lakes and Sahyadri scenery.","Bhandardara"],
["Amboli","Hill Stations","Green Western Ghats hill station.","Amboli"],
["Raigad Fort","Forts","Historic hill fort.","Raigad Fort"],
["Sinhagad Fort","Forts","Historic fort near Pune.","Sinhagad"],
["Pratapgad Fort","Forts","Historic fort near Mahabaleshwar.","Pratapgad"],
["Shivneri Fort","Forts","Birthplace of Shivaji Maharaj.","Shivneri Fort"],
["Lohagad Fort","Forts","Popular fort near Lonavala.","Lohagad"],
["Panhala Fort","Forts","Historic fort near Kolhapur.","Panhala Fort"],
["Ajanta Caves","Caves","Ancient Buddhist cave monuments.","Ajanta Caves"],
["Ellora Caves","Caves","Historic rock-cut caves.","Ellora Caves"],
["Elephanta Caves","Caves","Caves near Mumbai.","Elephanta Caves"],
["Kolhapur Mahalaxmi Temple","Temples","Famous temple in Kolhapur.","Mahalakshmi Temple Kolhapur"],
["Pandharpur","Temples","Vitthal-Rukmini pilgrimage town.","Pandharpur"],
["Shirdi","Temples","Sai Baba pilgrimage destination.","Shirdi"],
["Trimbakeshwar","Temples","Jyotirlinga temple near Nashik.","Trimbakeshwar"],
["Tuljapur","Temples","Tulja Bhavani Temple.","Tuljapur"],
["Thoseghar Waterfall","Waterfalls","Waterfall near Satara.","Thoseghar Falls"],
["Vajrai Waterfall","Waterfalls","Waterfall near Satara.","Vajrai Waterfall"],
["Mumbai","Cities","City of heritage and sea views.","Mumbai"],
["Pune","Cities","Cultural and historic city.","Pune"],
["Nashik","Cities","City of temples and heritage.","Nashik"],
["Nagpur","Cities","Orange City.","Nagpur"],
["Kolhapur","Cities","Heritage and famous local food.","Kolhapur"]
];

const categories = [
"All Places",
"Beaches",
"Hill Stations",
"Forts",
"Caves",
"Temples",
"Waterfalls",
"Cities",
"Hotels"
];

// =================================
// GOOGLE MAPS
// =================================

function mapLink(query) {
  return "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(query + ", Maharashtra, India");
}

// =================================
// EXPLORE PLACES
// =================================

const categoriesBox = document.getElementById("categories");
const placesGrid = document.getElementById("placesGrid");

function showCategories(active) {
  categoriesBox.innerHTML = "";

  categories.forEach(category => {
    const button = document.createElement("button");

    button.className =
      "category-btn" + (category === active ? " active" : "");

    button.textContent = category;
    button.onclick = () => showPlaces(category);

    categoriesBox.appendChild(button);
  });
}

function showPlaces(category = "All Places") {
  showCategories(category);
  placesGrid.innerHTML = "";

  if (category === "Hotels") {
    places.forEach(place => {
      const card = document.createElement("div");
      card.className = "place-card";

      const info = document.createElement("div");
      info.className = "place-info";

      const heading = document.createElement("h3");
      heading.textContent = "Hotels in " + place[0];

      const description = document.createElement("p");
      description.textContent =
        "Find hotels and accommodation near " + place[0] + ".";

      const link = document.createElement("a");
      link.href = mapLink("hotels in " + place[0]);
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "Find Hotels →";

      info.append(heading, description, link);
      card.appendChild(info);
      placesGrid.appendChild(card);
    });

    return;
  }

  const filtered = category === "All Places"
    ? places
    : places.filter(place => place[1] === category);

  filtered.forEach(place => {
    const card = document.createElement("div");
    card.className = "place-card";

    const image = document.createElement("img");
    image.alt = place[0];
    image.loading = "lazy";

    const fallback =
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=75";

    image.src = fallback;

    const info = document.createElement("div");
    info.className = "place-info";

    const heading = document.createElement("h3");
    heading.textContent = place[0];

    const description = document.createElement("p");
    description.textContent = place[2];

    const map = document.createElement("a");
    map.href = mapLink(place[0]);
    map.target = "_blank";
    map.rel = "noopener";
    map.textContent = "View Map →";

    const hotel = document.createElement("a");
    hotel.href = mapLink("hotels in " + place[0]);
    hotel.target = "_blank";
    hotel.rel = "noopener";
    hotel.textContent = "Nearby Hotels →";

    info.append(heading, description, map, hotel);
    card.append(image, info);
    placesGrid.appendChild(card);

    fetch(
      "https://en.wikipedia.org/api/rest_v1/page/summary/" +
      encodeURIComponent(place[3])
    )
      .then(response => {
        if (!response.ok) throw new Error("Image unavailable");
        return response.json();
      })
      .then(data => {
        const photo =
          data.originalimage?.source ||
          data.thumbnail?.source;

        if (photo) image.src = photo;
      })
      .catch(() => {
        image.src = fallback;
      });
  });
}

showPlaces();

// =================================
// SMART TRIP PLANNER
// =================================

const destinationOptions =
  document.getElementById("destinationOptions");

destinationOptions.innerHTML = "";

places.forEach(place => {
  const label = document.createElement("label");
  const checkbox = document.createElement("input");

  checkbox.type = "checkbox";
  checkbox.name = "destination";
  checkbox.value = place[0];

  label.append(checkbox, document.createTextNode(place[0]));
  destinationOptions.appendChild(label);
});

// =================================
// DAY-WISE TRIP PLANS
// =================================

const planDetails = {
  "Mahabaleshwar": [
    ["Visit Venna Lake.", "Explore Mapro Garden.", "Enjoy Wilson Point."],
    ["Visit Pratapgad Fort.", "Explore strawberry farms.", "Enjoy the local market."],
    ["Visit Lingmala Waterfall area.", "Explore Old Mahabaleshwar.", "Visit a scenic viewpoint."]
  ],

  "Panchgani": [
    ["Explore Table Land.", "Visit Parsi Point.", "Explore the local market."],
    ["Visit Sydney Point.", "Explore a strawberry farm.", "Enjoy valley views."],
    ["Visit Devrai Art Village.", "Explore local attractions.", "Enjoy a peaceful evening."]
  ],

  "Lonavala": [
    ["Visit Karla Caves.", "Explore Lonavala Lake area.", "Visit local chikki shops."],
    ["Visit Lohagad Fort.", "Explore Bhushi Dam area.", "Enjoy the local market."],
    ["Visit Tiger Point.", "Explore Bhaja Caves.", "Enjoy sunset views."]
  ],

  "Mumbai": [
    ["Visit Gateway of India.", "Explore the museum area.", "Visit Marine Drive."],
    ["Visit Elephanta Caves.", "Explore Fort heritage district.", "Visit Juhu Beach."],
    ["Explore Siddhivinayak Temple.", "Visit Bandra Fort.", "Enjoy Bandstand."]
  ],

  "Pune": [
    ["Visit Shaniwar Wada.", "Explore Kelkar Museum.", "Visit local markets."],
    ["Visit Sinhagad Fort.", "Explore Khadakwasla area.", "Enjoy Pune food."],
    ["Visit Aga Khan Palace.", "Explore Saras Baug.", "Enjoy FC Road."]
  ],

  "Nashik": [
    ["Visit Trimbakeshwar Temple.", "Explore local heritage sites.", "Visit local market."],
    ["Explore Pandav Leni Caves.", "Visit Ramkund.", "Enjoy a relaxed evening."],
    ["Explore Gangapur Dam area.", "Visit local attractions.", "Enjoy a peaceful evening."]
  ],

  "Kolhapur": [
    ["Visit Mahalaxmi Temple.", "Explore New Palace Museum.", "Try local food."],
    ["Visit Panhala Fort.", "Explore Rankala Lake.", "Visit local shopping streets."],
    ["Explore Jyotiba Temple area.", "Visit local heritage attractions.", "Enjoy Kolhapuri cuisine."]
  ],

  "Ganpatipule": [
    ["Visit Ganpatipule Beach.", "Visit Ganpatipule Temple.", "Enjoy the sunset."],
    ["Explore Prachin Konkan Museum.", "Visit coastal attractions.", "Enjoy local Konkani food."],
    ["Explore Aare-Ware viewpoints.", "Visit a nearby beach.", "Enjoy a peaceful evening."]
  ],

  "Alibaug": [
    ["Visit Alibaug Beach.", "Explore Kolaba Fort subject to tide and access.", "Visit local market."],
    ["Visit Kihim Beach.", "Explore Kanakeshwar Temple area.", "Enjoy local food."],
    ["Visit Nagaon Beach.", "Explore local attractions.", "Enjoy the sunset."]
  ],

  "Ajanta Caves": [
    ["Explore Ajanta Caves.", "Visit interpretation area.", "Enjoy local food."],
    ["Explore nearby heritage attractions.", "Learn about ancient paintings.", "Enjoy a relaxed evening."]
  ],

  "Ellora Caves": [
    ["Explore Ellora Caves.", "Visit Kailasa Temple.", "Explore nearby heritage sites."],
    ["Visit Grishneshwar Temple.", "Explore Daulatabad Fort area.", "Enjoy local food."]
  ],

  "Shirdi": [
    ["Visit Sai Baba Temple.", "Explore Dwarkamai.", "Visit local market."],
    ["Visit Chavadi.", "Explore Khandoba Temple.", "Enjoy a peaceful evening."]
  ],

  "Pandharpur": [
    ["Visit Vitthal-Rukmini Temple.", "Explore riverfront where accessible.", "Visit local market."],
    ["Explore Pundalik Temple area.", "Visit nearby attractions.", "Enjoy Maharashtrian food."],
    ["Explore local heritage places.", "Visit shopping streets.", "Enjoy a peaceful evening."]
  ],

  "Raigad Fort": [
    ["Explore Raigad Fort.", "Visit historic fort attractions.", "Return before late evening."],
    ["Explore fort museum area.", "Learn about Chhatrapati Shivaji Maharaj's history.", "Enjoy surrounding views."]
  ]
};

const extraPlans = [
  ["Explore the main sightseeing attraction.", "Visit a nearby historical place.", "Enjoy the local market."],
  ["Visit a famous temple or heritage site.", "Explore nearby nature attractions.", "Enjoy local Maharashtrian food."],
  ["Explore a scenic viewpoint.", "Visit a nearby museum or garden.", "Enjoy a peaceful evening."],
  ["Visit a popular tourist attraction.", "Explore local culture and traditions.", "Enjoy the sunset."]
];

function getPlan(place, index) {
  const plans = planDetails[place];

  if (plans && plans[index]) {
    return plans[index];
  }

  if (plans) {
    return extraPlans[index % extraPlans.length].map(
      activity => activity.replace(
        "main sightseeing attraction",
        place + " sightseeing attractions"
      )
    );
  }

  return extraPlans[index % extraPlans.length].map(
    activity => activity.replace(
      "main sightseeing attraction",
      place + " sightseeing attractions"
    )
  );
}

document.getElementById("generatePlan").onclick = () => {
  const dateValue = document.getElementById("startDate").value;
  const days = Number(document.getElementById("days").value);

  const selected = [
    ...document.querySelectorAll(
      'input[name="destination"]:checked'
    )
  ].map(input => input.value);

  if (!dateValue) {
    alert("Please select your trip start date.");
    return;
  }

  if (!Number.isInteger(days) || days < 1 || days > 30) {
    alert("Select between 1 and 30 days.");
    return;
  }

  if (selected.length === 0) {
    alert("Please select destinations.");
    return;
  }

  const itinerary = document.getElementById("itinerary");
  itinerary.innerHTML = "";

  const start = new Date(dateValue + "T12:00:00");

  for (let i = 0; i < days; i++) {
    const placeIndex = i % selected.length;
    const place = selected[placeIndex];

    const visitNumber = Math.floor(i / selected.length);
    const plan = getPlan(place, visitNumber);

    const date = new Date(start);
    date.setDate(date.getDate() + i);

    const card = document.createElement("div");
    card.className = "day-card";

    const heading = document.createElement("h3");
    heading.textContent = "Day " + (i + 1) + " - " + place;

    const dateText = document.createElement("p");
    dateText.textContent = date.toLocaleDateString("en-IN");

    card.append(heading, dateText);

    const timings = [
      "🌅 Morning: ",
      "☀️ Afternoon: ",
      "🌇 Evening: "
    ];

    timings.forEach((label, index) => {
      const p = document.createElement("p");
      p.textContent = label + plan[index];
      card.appendChild(p);
    });

    const map = document.createElement("a");
    map.href = mapLink(place);
    map.target = "_blank";
    map.rel = "noopener";
    map.textContent = "📍 View Map";

    card.appendChild(map);
    itinerary.appendChild(card);
  }

  itinerary.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
};

// =================================
// PASSENGER DETAILS
// MULTIPLE PASSENGER SAVE SYSTEM
// =================================

function getPassengers() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const data = JSON.parse(saved || "[]");

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Storage reading error:", error);
    return [];
  }
}

const passengerForm = document.getElementById("passengerForm");

passengerForm.onsubmit = function(event) {
  event.preventDefault();

  const passenger = {
    id: Date.now() + "-" + Math.random().toString(36).slice(2),
    name: document.getElementById("pName").value.trim(),
    phone: document.getElementById("pPhone").value.trim(),
    email: document.getElementById("pEmail").value.trim(),
    destination: document.getElementById("pDestination").value.trim(),
    date: new Date().toLocaleString()
  };

  if (
    !passenger.name ||
    !passenger.phone ||
    !passenger.email ||
    !passenger.destination
  ) {
    alert("Please fill all passenger details.");
    return;
  }

  try {
    const allPassengers = getPassengers();

    // ADD new record; never replace existing records
    allPassengers.push(passenger);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(allPassengers)
    );

    // Verify saved records
    const verify = getPassengers();

    if (verify.length !== allPassengers.length) {
      throw new Error("Save verification failed.");
    }

    document.getElementById("saveMessage").textContent =
      "Passenger details saved successfully! Total saved: " +
      verify.length;

    passengerForm.reset();

    // Update Admin table immediately
    const adminPanel = document.getElementById("adminPanel");

    if (adminPanel && !adminPanel.classList.contains("hidden")) {
      showAdminDetails();
    }

  } catch (error) {
    console.error("Passenger save error:", error);

    document.getElementById("saveMessage").textContent =
      "Unable to save details. Please try again.";
  }
};

// =================================
// ADMIN PANEL
// OPEN USING CTRL + SHIFT + A
// =================================

const modal = document.getElementById("adminModal");

document.addEventListener("keydown", event => {
  if (
    event.ctrlKey &&
    event.shiftKey &&
    event.key.toLowerCase() === "a"
  ) {
    modal.classList.remove("hidden");
  }
});

document.getElementById("closeAdmin").onclick = () => {
  modal.classList.add("hidden");
};

document.getElementById("loginBtn").onclick = () => {
  const email =
    document.getElementById("adminEmail").value.trim();

  const password =
    document.getElementById("adminPassword").value;

  if (
    email === ADMIN_EMAIL &&
    password === ADMIN_PASSWORD
  ) {
    document.getElementById("adminLogin").classList.add("hidden");
    document.getElementById("adminPanel").classList.remove("hidden");

    showAdminDetails();

  } else {
    document.getElementById("loginMessage").textContent =
      "Incorrect Email or Password!";
  }
};

// =================================
// SHOW ALL PASSENGER DETAILS
// =================================

function showAdminDetails() {
  const all = getPassengers();

  const table = document.getElementById("passengerTable");

  table.innerHTML = "";

  document.getElementById("adminCount").textContent =
    "Total Passenger Details: " + all.length;

  if (all.length === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 4;
    cell.textContent = "No passenger details saved.";

    row.appendChild(cell);
    table.appendChild(row);

    return;
  }

  all.forEach(passenger => {
    const row = document.createElement("tr");

    const values = [
      passenger.name,
      passenger.phone,
      passenger.email,
      passenger.destination
    ];

    values.forEach(value => {
      const cell = document.createElement("td");

      cell.textContent = value || "";

      row.appendChild(cell);
    });

    table.appendChild(row);
  });
}

// =================================
// ADMIN LOGOUT
// =================================

document.getElementById("logoutBtn").onclick = () => {
  document.getElementById("adminPanel").classList.add("hidden");

  document.getElementById("adminLogin").classList.remove("hidden");

  document.getElementById("adminPassword").value = "";
  document.getElementById("adminEmail").value = "";
  document.getElementById("loginMessage").textContent = "";
};

// =================================
// DELETE ALL PASSENGER DETAILS
// =================================

document.getElementById("deleteAll").onclick = () => {
  if (confirm("Delete all passenger details?")) {
    localStorage.removeItem(STORAGE_KEY);
    showAdminDetails();
  }
};

// =================================
// PAYMENT
// =================================

document.getElementById("paymentBtn").onclick = () => {
  document.getElementById("paymentDetails")
    .classList.toggle("hidden");
};

// =================================
// CHATBOT
// =================================

function chatbotAnswer(question) {
  const q = question.toLowerCase();

  if (/hello|hi|namaste|नमस्कार|हाय/.test(q)) {
    return "नमस्कार! महाराष्ट्र दर्शनमध्ये स्वागत आहे. तुम्हाला कोणत्या पर्यटनस्थळाबद्दल माहिती हवी आहे?";
  }

  if (/beach|समुद्र|किनारा/.test(q)) {
    return "महाराष्ट्रातील सुंदर समुद्रकिनारे: अलिबाग, गणपतीपुळे, तारकर्ली, दिवेआगर आणि हरिहरेश्वर.";
  }

  if (/hotel|stay|हॉटेल|राहण्य/.test(q)) {
    return "Explore Places मध्ये Hotels बटन निवडा. तुमच्या आवडत्या शहरातील हॉटेल्स Google Maps वर पाहू शकता.";
  }

  if (/fort|किल्ला|किल्ले/.test(q)) {
    return "प्रसिद्ध किल्ले: रायगड, सिंहगड, प्रतापगड, शिवनेरी, लोहगड आणि पन्हाळा.";
  }

  if (/hill|station|डोंगर/.test(q)) {
    return "प्रसिद्ध हिल स्टेशन: महाबळेश्वर, पाचगणी, लोणावळा, माथेरान, भंडारदरा आणि आंबोली.";
  }

  if (/cave|लेणी|गुहा/.test(q)) {
    return "अजिंठा, वेरूळ आणि एलिफंटा लेणी महाराष्ट्रातील प्रसिद्ध ऐतिहासिक स्थळे आहेत.";
  }

  if (/waterfall|धबधबा/.test(q)) {
    return "ठोसेघर आणि वजराई हे महाराष्ट्रातील प्रसिद्ध धबधबे आहेत. सुरक्षित ठिकाणीच भेट द्या.";
  }

  if (/temple|मंदिर|दर्शन/.test(q)) {
    return "पंढरपूर, शिर्डी, त्र्यंबकेश्वर, तुळजापूर आणि कोल्हापूर महालक्ष्मी मंदिर प्रसिद्ध आहेत.";
  }

  if (/trip|plan|प्रवास|ट्रिप/.test(q)) {
    return "Smart Trip Planner मध्ये तारीख, दिवस आणि ठिकाणे निवडा. त्यानंतर Generate My Trip Plan दाबा.";
  }

  if (/payment|पेमेंट|पैसे/.test(q)) {
    return "Payment Option मध्ये संपर्क क्रमांक आणि ईमेल पाहू शकता. या वेबसाइटवर ऑनलाइन पेमेंट चालू नाही.";
  }

  if (/contact|phone|email|संपर्क|फोन/.test(q)) {
    return "Contact: 7030531761 | maharashtradarshan3@gmail.com";
  }

  if (/thank|धन्यवाद/.test(q)) {
    return "तुमचे स्वागत आहे! तुमचा महाराष्ट्र प्रवास आनंददायी होवो.";
  }

  return "मी महाराष्ट्र पर्यटनाबद्दल मदत करू शकतो. Beaches, Hotels, Forts, Hill Stations, Temples किंवा Trip Planner याबद्दल प्रश्न विचारा.";
}

// =================================
// CHAT FORM
// =================================

document.getElementById("chatForm").onsubmit = event => {
  event.preventDefault();

  const input = document.getElementById("chatInput");
  const question = input.value.trim();

  if (!question) return;

  addMessage(question, "user");
  addMessage(chatbotAnswer(question), "bot");

  input.value = "";
};

function addMessage(message, type) {
  const box = document.getElementById("chatMessages");

  const div = document.createElement("div");
  div.className = type;
  div.textContent = message;

  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

// =================================
// CHAT FLOAT BUTTON
// =================================

document.getElementById("chatFloat").onclick = () => {
  document.getElementById("chatbot").scrollIntoView({
    behavior: "smooth"
  });
};

// =================================
// MOBILE MENU
// =================================

document.getElementById("menuBtn").onclick = () => {
  document.getElementById("nav").classList.toggle("open");
};

// =================================
// CONTACT ME BUTTON
// =================================

const contactToggle =
  document.getElementById("contactToggle");

const contactDetails =
  document.getElementById("contactDetails");

contactToggle.addEventListener("click", () => {
  contactDetails.classList.toggle("hidden");

  if (contactDetails.classList.contains("hidden")) {
    contactToggle.textContent = "Contact Me";
  } else {
    contactToggle.textContent = "Hide Contact";
  }
});

// =================================
// END - MAHARASHTRA DARSHAN
// =================================
