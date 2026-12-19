const vehicles = [
  {
    name: "Honda Civic",
    category: "sedan",
    image: "images/Honda%20Civic.jpg",
    year: "2024-2026",
    seats: "4 seats",
    local: "Premium quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Yaris ATIV X",
    category: "sedan",
    image: "images/Toyota%20Yaris.jpg",
    year: "2024-2026",
    seats: "4 seats",
    local: "Economy quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Corolla X Grande",
    category: "sedan",
    image: "images/Corolla-X.jpg",
    year: "2024-2026",
    seats: "4 seats",
    local: "Premium quote",
    outstation: "Route quote"
  },
  {
    name: "Honda City",
    category: "sedan",
    image: "images/honda-cityview-631486.webp",
    year: "2025-2026",
    seats: "4 seats",
    local: "Economy quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Revo Rocco",
    category: "suv",
    image: "images/revos.jpg",
    year: "2025-2026",
    seats: "4 seats",
    local: "4x4 quote",
    outstation: "Tour quote"
  },
  {
    name: "Honda BR-V",
    category: "suv",
    image: "images/brvs.jpg",
    year: "2024-2026",
    seats: "6-7 seats",
    local: "Family quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Fortuner Legender",
    category: "suv",
    image: "images/fortuner-legender-jpg.jpg",
    year: "2025-2026",
    seats: "6-7 seats",
    local: "SUV quote",
    outstation: "Tour quote"
  },
  {
    name: "Toyota Land Cruiser 300",
    category: "suv",
    image: "images/LC-300.jpg",
    year: "2024-2026",
    seats: "6 seats",
    local: "Executive quote",
    outstation: "Protocol quote"
  },
  {
    name: "Toyota Land Cruiser Prado",
    category: "luxury",
    image: "images/Toyota%20Prado%202019%20model.jpg",
    year: "2024-2026",
    seats: "6-7 seats",
    local: "Executive quote",
    outstation: "Tour quote"
  },
  {
    name: "Mercedes S-Class",
    category: "luxury",
    image: "images/Mercedes%20s%20classwebp.webp",
    year: "2024-2026",
    seats: "4 seats",
    local: "VIP quote",
    outstation: "Protocol quote"
  },
  {
    name: "BMW 7 Series",
    category: "luxury",
    image: "images/bmw%207series.jpg",
    year: "2024-2026",
    seats: "4 seats",
    local: "VIP quote",
    outstation: "Protocol quote"
  },
  {
    name: "Audi A6",
    category: "luxury",
    image: "images/audi%20a6%20a.jpg",
    year: "2024-2026",
    seats: "4 seats",
    local: "Executive quote",
    outstation: "Protocol quote"
  },
  {
    name: "Mercedes G-Wagon",
    category: "luxury",
    image: "images/G-Wagon.jpg",
    year: "2024-2026",
    seats: "4 seats",
    local: "VIP quote",
    outstation: "Protocol quote"
  },
  {
    name: "Toyota Hiace Deluxe",
    category: "van",
    image: "images/grandcabin.jpg",
    year: "2024-2026",
    seats: "10-14 seats",
    local: "Group quote",
    outstation: "Tour quote"
  },
  {
    name: "Toyota Coaster / Grand Cabin",
    category: "van",
    image: "images/Toyota%20Coaster.jpg",
    year: "2024-2026",
    seats: "20+ seats",
    local: "Group quote",
    outstation: "Tour quote"
  }
];

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const grid = document.querySelector("[data-fleet-grid]");
const filterBar = document.querySelector("[data-filter-bar]");
const vehicleSelect = document.querySelector("[data-vehicle-select]");
const bookingForm = document.querySelector("[data-booking-form]");
const formStatus = document.querySelector("[data-form-status]");
const fleetCount = document.querySelector("[data-fleet-count]");
const startDateInput = document.querySelector("[data-start-date]");
const endDateInput = document.querySelector("[data-end-date]");
const dialog = document.querySelector("[data-dialog]");
const dialogContent = document.querySelector("[data-dialog-content]");
const mailLink = document.querySelector("[data-mail-link]");
const whatsappLink = document.querySelector("[data-whatsapp-link]");
const closeDialog = document.querySelector("[data-dialog-close]");
const slides = [...document.querySelectorAll(".hero-slide")];
const whatsappNumber = "923329271420";
const bookingEmail = "alisajjad251992@gmail.com";

function formatCategory(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function renderVehicles(category = "all") {
  if (!grid) return;

  const filtered = category === "all" ? vehicles : vehicles.filter((vehicle) => vehicle.category === category);

  grid.innerHTML = filtered.map((vehicle) => `
    <article class="vehicle-card" data-reveal>
      <img src="${vehicle.image}" alt="${vehicle.name}" loading="lazy" decoding="async">
      <div class="vehicle-body">
        <div class="vehicle-top">
          <h3>${vehicle.name}</h3>
          <span class="vehicle-tag">${formatCategory(vehicle.category)}</span>
        </div>
        <ul class="vehicle-meta">
          <li><span>Model year</span><strong>${vehicle.year}</strong></li>
          <li><span>Capacity</span><strong>${vehicle.seats}</strong></li>
          <li><span>Local use</span><strong>${vehicle.local}</strong></li>
          <li><span>Tour / route</span><strong>${vehicle.outstation}</strong></li>
        </ul>
      </div>
      <div class="vehicle-actions">
        <a class="btn btn-primary" href="#booking" data-book="${vehicle.name}">Book this vehicle</a>
      </div>
    </article>
  `).join("");
  observeRevealItems(grid.querySelectorAll("[data-reveal]"));
}

function fillVehicleOptions() {
  vehicleSelect.innerHTML += vehicles.map((vehicle) => `<option>${vehicle.name}</option>`).join("");
}

function setFleetCount() {
  if (!fleetCount) return;
  fleetCount.textContent = String(vehicles.length);
}

function setDateMinimums() {
  if (!startDateInput || !endDateInput) return;

  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  const minDate = today.toISOString().slice(0, 10);

  startDateInput.min = minDate;
  endDateInput.min = minDate;

  startDateInput.addEventListener("change", () => {
    endDateInput.min = startDateInput.value || minDate;
    if (endDateInput.value && endDateInput.value < endDateInput.min) {
      endDateInput.value = endDateInput.min;
    }
  });
}

function buildWhatsApp(summary) {
  const message = [
    "Booking request - Usman Tour and Travels",
    "",
    summary
  ].join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

function buildMailto(summary) {
  const subject = encodeURIComponent("Usman Tour and Travels booking request");
  const body = encodeURIComponent(summary);
  return `mailto:${bookingEmail}?subject=${subject}&body=${body}`;
}

function observeRevealItems(items = document.querySelectorAll("[data-reveal]")) {
  const revealItems = [...items];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const smallScreen = window.matchMedia("(max-width: 760px)").matches;

  if (!("IntersectionObserver" in window) || reducedMotion || smallScreen) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      activeObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.08,
    rootMargin: "0px 0px 80px"
  });

  revealItems.forEach((item) => observer.observe(item));
}

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
}, { passive: true });

filterBar.addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;

  filterBar.querySelectorAll(".filter-btn").forEach((item) => item.classList.remove("is-active"));
  button.classList.add("is-active");
  renderVehicles(button.dataset.filter);
});

grid.addEventListener("click", (event) => {
  const link = event.target.closest("[data-book]");
  if (!link) return;

  vehicleSelect.value = link.dataset.book;
  formStatus.textContent = `${link.dataset.book} selected. Add dates and city to complete the request.`;
});

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const data = Object.fromEntries(formData.entries());
  const summary = [
    `Name: ${data.name}`, `Phone: ${data.phone}`, data.email && `Email: ${data.email}`,
    `Vehicle: ${data.vehicle}`, `City: ${data.city}`,
    `Pick-up: ${data.start}`, `Return: ${data.end}`, `Purpose: ${data.purpose}`,
    data.notes && `Notes: ${data.notes}`, "Please confirm availability and send a quote."
  ].filter(Boolean).join("\n");
  const whatsappUrl = buildWhatsApp(summary);

  dialogContent.textContent = summary;
  whatsappLink.href = whatsappUrl;
  mailLink.href = buildMailto(summary);
  formStatus.textContent = "Send by WhatsApp or email after review.";

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    window.location.href = whatsappUrl;
  }
});

closeDialog.addEventListener("click", () => dialog.close());

document.querySelector("[data-year]").textContent = new Date().getFullYear();

observeRevealItems();
setFleetCount();
setDateMinimums();

let slideIndex = 0;
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => {
  slides[slideIndex].classList.remove("is-active");
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add("is-active");
}, 5200);

fillVehicleOptions();
renderVehicles();

// Both Skardu packages share the route but have separate vehicle enquiries.
const toShogran = "From Islamabad, take the Hazara Motorway to Balakot. Stop at Kiwai Waterfall and stay in Shogran.";
const toBabusar = "Visit Batakundi, Lulusar Lake and Babusar Top, then return to Naran for the night.";
const backToIslamabad = "Leave Naran after breakfast and stop for sightseeing on the way back to Islamabad.";
const tourRoutes = {
  naran3: [
    toShogran,
    "Travel through Mahandri and the Kaghan Valley to Naran. Continue via Batakundi, Jalkhand and Lulusar Lake to Babusar Top. Stay in Naran.",
    "Take an early jeep to Lake Saif-ul-Malook. Return to Naran and drive back to Islamabad."
  ],
  naran5: [
    toShogran,
    "Head down to Kiwai, then travel through Paras and the Kaghan Valley to Naran. Stay in Naran for three nights.",
    toBabusar,
    "Take a jeep to Lake Saif-ul-Malook and spend the rest of the day exploring Naran.",
    backToIslamabad
  ],
  skardu: [
    "Leave Islamabad via the Hazara Motorway. Stop in Balakot and at Kiwai Waterfall before reaching Naran.",
    "Drive via Batakundi, Lulusar Lake, Babusar Top and the Three Junctions viewpoint to Skardu.",
    "Explore Shangrila Resort, Upper Kachura Lake, Soq Valley and Manthokha Waterfall.",
    "Visit Shigar Fort, Sarfaranga Cold Desert and Amburiq Mosque. Hike up to Kharpocho Fort, with an optional stop at Blind Lake.",
    "Return from Skardu to Naran with sightseeing stops along the way.",
    backToIslamabad
  ],
  neelum: [
    "Leave Islamabad for Keran or Upper Neelum via Kohala and Muzaffarabad. Stop at Dhani and Kutton waterfalls.",
    "Travel through Sharda and take a jeep to Kel. Ride the cable car, then hike about 30 minutes to Arang Kel.",
    "Spend the day exploring Arang Kel and stay a second night in the village.",
    "Return to Kel and continue by jeep to Taobutt for the night.",
    "Explore Taobutt before returning to Keran.",
    "Drive to Muzaffarabad with sightseeing stops along the way.",
    "Visit Pir Chinasi, then continue to Murree for the night.",
    "Visit the Patriata chairlift. We’ll confirm your final drop-off when we prepare your quote."
  ]
};

const tourDialog = document.querySelector("#tour-dialog");
const tourPlan = document.querySelector("#tour-plan");
const tourQuote = document.querySelector("#tour-quote");
const tourEmail = document.querySelector("#tour-email");
const tourFields = tourQuote.elements;
let activeTour;

function tourMessage() {
  const values = Object.fromEntries(new FormData(tourQuote));
  return [
    "Hello Usman Tour and Travels, please send me a quote.",
    activeTour.querySelector("h3").textContent + " · " + activeTour.querySelector(".tour-duration").textContent,
    "Pickup: Islamabad",
    values.departure && "Departure: " + values.departure,
    values.group && "Travellers: " + values.group,
    "Vehicle: " + values.transport,
    values.hotel ? "Hotel: " + values.hotel : "Transport only. Please confirm the final drop-off.",
    "Please confirm availability and what’s included."
  ].filter(Boolean).join("\n");
}

function updateTourEmail() {
  tourEmail.href = `mailto:${bookingEmail}?subject=Tour%20quote%20request&body=${encodeURIComponent(tourMessage())}`;
}

function setTourPanel(panel) {
  tourPlan.hidden = panel !== "plan";
  tourQuote.hidden = panel !== "quote";
  if (!tourDialog.open) tourDialog.showModal();
  tourDialog.scrollTop = 0;
  tourDialog.querySelector(".dialog-close").focus({preventScroll:true});
}

function loadTour(card) {
  activeTour = card;
  const route = card.dataset.route;
  const days = tourRoutes[route];
  const transportOnly = route === "neelum";
  const hotels = ["Help me choose", "Standard Plus", "Deluxe"];
  if (route !== "naran3") hotels.splice(1, 0, "Standard");
  const cars = ["Help me choose", "Honda BR-V", "Sedan", "SUV / 4×4", "Van or coaster"];
  const service = card.dataset.vehicle || "Honda BR-V";
  const included = [service + " with driver, fuel, tolls and parking."];
  if (transportOnly) {
    included.push("Jeep travel to Kel and Taobutt is included. Arrange accommodation and meals separately. Cable car and chairlift tickets are extra.");
  } else {
    included.push(`${days.length - 1} nights in hotels with breakfast. Hotel options include ${hotels.slice(1).join(", ")}.`);
    if (route !== "skardu") included.push("Jeep service for Shogran, Siri Paye and Lake Saif-ul-Malook is included.");
    included.push("Other meals, entry tickets and personal expenses are separate.");
  }
  document.querySelector("#tour-inclusions").textContent = included.join(" ");
  document.querySelector("#tour-name").textContent = card.querySelector("h3").textContent;
  document.querySelector("#tour-meta").textContent = "From Islamabad · " + card.querySelector(".tour-duration").textContent;
  document.querySelector("#tour-days").replaceChildren(...days.map((day, i) => {
    const item = document.createElement("li");
    const label = document.createElement("strong");
    label.textContent = "Day " + (i + 1);
    item.append(label, document.createTextNode(day));
    return item;
  }));
  document.querySelector("#quote-hint").textContent = transportOnly
    ? "Transport only. Hotels and meals are separate. We’ll confirm your drop-off with your quote."
    : card.dataset.vehicle === "Honda BR-V"
      ? "This trip includes a Honda BR-V. Choose a hotel or ask us to suggest one."
      : "Choose your preferred hotel and vehicle, or let us suggest options for your group.";
  tourFields.departure.min = startDateInput.min;
  const options = card.dataset.vehicle === "Honda BR-V" ? [service] : cars;
  tourFields.transport.replaceChildren(...options.map(car => new Option(car, car)));
  if (service === "Honda BR-V") tourFields.transport.value = service;
  tourFields.hotel.replaceChildren(...hotels.map(hotel => new Option(hotel, hotel)));
  tourFields.hotel.disabled = transportOnly;
  document.querySelector("#hotel-field").hidden = transportOnly;
  updateTourEmail();
}

document.querySelector(".tour-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-panel]");
  if (!button) return;
  const card = button.closest(".tour-card");
  if (activeTour !== card) loadTour(card);
  setTourPanel(button.dataset.panel);
});
tourDialog.addEventListener("click", event => {
  const button = event.target.closest("[data-panel]");
  if (button) setTourPanel(button.dataset.panel);
});
tourDialog.querySelector(".dialog-close").addEventListener("click", () => tourDialog.close());
tourQuote.addEventListener("input", updateTourEmail);
tourQuote.addEventListener("submit", event => {
  event.preventDefault();
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(tourMessage())}`, "_blank", "noopener");
});
