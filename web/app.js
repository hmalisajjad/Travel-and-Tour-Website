const vehicles = [
  {
    name: "Honda Civic",
    category: "sedan",
    image: "images/Honda%20Civic.jpg",
    seats: "4 seats",
    local: "Premium quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Yaris ATIV X",
    category: "sedan",
    image: "images/Toyota%20Yaris.jpg",
    seats: "4 seats",
    local: "Economy quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Corolla X Grande",
    category: "sedan",
    image: "images/Corolla-X.jpg",
    seats: "4 seats",
    local: "Premium quote",
    outstation: "Route quote"
  },
  {
    name: "Honda City",
    category: "sedan",
    image: "images/honda-cityview-631486.webp",
    seats: "4 seats",
    local: "Economy quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Revo Rocco",
    category: "suv",
    image: "images/revos.jpg",
    seats: "4 seats",
    local: "4x4 quote",
    outstation: "Tour quote"
  },
  {
    name: "Honda BR-V",
    category: "suv",
    image: "images/brvs.jpg",
    seats: "6-7 seats",
    local: "Family quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Fortuner Legender",
    category: "suv",
    image: "images/fortuner-legender-jpg.jpg",
    seats: "6-7 seats",
    local: "SUV quote",
    outstation: "Tour quote"
  },
  {
    name: "Toyota Land Cruiser 300",
    category: "suv",
    image: "images/LC-300.jpg",
    seats: "6 seats",
    local: "Executive quote",
    outstation: "Protocol quote"
  },
  {
    name: "Toyota Land Cruiser Prado",
    category: "luxury",
    image: "images/Toyota%20Prado%202019%20model.jpg",
    seats: "6-7 seats",
    local: "Executive quote",
    outstation: "Tour quote"
  },
  {
    name: "Mercedes S-Class",
    bodyStyle: "sedan",
    category: "luxury",
    image: "images/Mercedes%20s%20classwebp.webp",
    seats: "4 seats",
    local: "VIP quote",
    outstation: "Protocol quote"
  },
  {
    name: "BMW 7 Series",
    bodyStyle: "sedan",
    category: "luxury",
    image: "images/bmw%207series.jpg",
    seats: "4 seats",
    local: "VIP quote",
    outstation: "Protocol quote"
  },
  {
    name: "Audi A6",
    bodyStyle: "sedan",
    category: "luxury",
    image: "images/audi%20a6%20a.jpg",
    seats: "4 seats",
    local: "Executive quote",
    outstation: "Protocol quote"
  },
  {
    name: "Mercedes G-Wagon",
    category: "luxury",
    image: "images/G-Wagon.jpg",
    seats: "4 seats",
    local: "VIP quote",
    outstation: "Protocol quote"
  },
  {
    name: "Toyota Hiace Deluxe",
    category: "van",
    image: "images/grandcabin.jpg",
    seats: "10-14 seats",
    local: "Group quote",
    outstation: "Tour quote"
  },
  {
    name: "Toyota Coaster / Grand Cabin",
    category: "van",
    image: "images/Toyota%20Coaster.jpg",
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

function setFleetCount() {
  if (!fleetCount) return;
  fleetCount.textContent = String(vehicles.length);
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

// Only the active service and applicable fields participate in validation and the request.
const fields = bookingForm.elements;
const tripStep = bookingForm.querySelector("[data-trip-step]");
const contactStep = bookingForm.querySelector("[data-contact-step]");
const bookingHeading = bookingForm.querySelector("[data-booking-heading]");
const nextButton = bookingForm.querySelector("[data-next]");
const serviceGroups = bookingForm.querySelectorAll("[data-service]");
const packageCards = new Map([...document.querySelectorAll(".tour-card")].map(card => [card.id, card]));

function localDate() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}

function addDays(date, days) {
  const value = new Date(date + "T00:00:00Z");
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

function showField(control, show) {
  control.closest("label").hidden = !show;
  control.disabled = !show;
}

function updateDates() {
  const today = localDate();
  bookingForm.querySelectorAll('input[type="date"]').forEach(input => input.min = today);
  fields.end.min = fields.departure.value || today;
  fields.rentalEnd.min = fields.start.value ? addDays(fields.start.value, 1) : today;
  fields.holidayEnd.min = fields.holidayStart.value || today;
  const card = packageCards.get(fields.package.value);
  if (card) {
    const nights = tourRoutes[card.dataset.route].length - 1;
    fields.holidayEnd.value = fields.holidayStart.value ? addDays(fields.holidayStart.value, nights) : "";
  }

  const pickup = fields.transfer.value === "pickup";
  const pickupDate = fields.pickupDate.value;
  const flightDate = fields.flightDate.value;
  if (pickup) fields.flightDate.max = pickupDate;
  else {
    fields.flightDate.max = "";
    fields.flightDate.min = pickupDate || today;
  }
  const timed = pickupDate && pickupDate === flightDate && fields.flightTime.value && fields.pickupTime.value;
  const invalid = timed && (pickup ? fields.flightTime.value > fields.pickupTime.value
    : fields.flightTime.value < fields.pickupTime.value);
  fields.flightTime.setCustomValidity(!invalid ? "" : pickup
    ? "Choose a pickup time at or after the flight arrives."
    : "Choose a pickup time at or before the flight departs.");
}

function updatePackage() {
  const card = packageCards.get(fields.package.value);
  const transportOnly = card?.dataset.route === "neelum";
  showField(fields.holidayDestination, !card);
  showField(fields.hotel, !transportOnly);
  showField(fields.rooms, !transportOnly);
  const standard = fields.hotel.options[1];
  standard.disabled = card?.dataset.route === "naran3";
  if (standard.disabled && standard.selected) fields.hotel.selectedIndex = 0;
  fields.holidayEnd.readOnly = Boolean(card);
  const hint = bookingForm.querySelector("[data-package-note]");
  hint.hidden = !card;
  const duration = card?.querySelector(".tour-duration").textContent;
  hint.textContent = !card ? "" : duration + (transportOnly
    ? " · Transport only. We’ll confirm your drop-off with your quote."
    : " · Return date calculated from departure.");
  const fixedVehicle = card?.dataset.vehicle === "Honda BR-V";
  showField(vehicleSelect, !fixedVehicle);
  if (fixedVehicle) hint.textContent += " This package includes a Honda BR-V.";
}

// Rebuild the groups so mobile pickers also omit unavailable vehicles.
const categoryGroup = vehicleSelect.querySelector("optgroup");
const categories = [...categoryGroup.children];
const modelGroup = vehicleSelect.querySelector("[data-models]");
const luggageNote = document.querySelector("#vehicle-guidance");
const sedanBagLimit = 2;
let sedansExcluded;

function updateLuggage() {
  const total = fields.bags.valueAsNumber;
  const askSize = fields.purpose.value === "airport" && total > sedanBagLimit;
  showField(fields.largeBags, askSize);
  document.querySelector("#bag-help").hidden = !askSize;
  fields.largeBags.max = askSize ? String(total) : "";
  if (total <= sedanBagLimit) fields.largeBags.value = "";

  const exclude = askSize && fields.largeBags.valueAsNumber > sedanBagLimit;
  if (exclude === sedansExcluded) return;
  sedansExcluded = exclude;
  luggageNote.hidden = !exclude;
  if (exclude) vehicleSelect.setAttribute("aria-describedby", luggageNote.id);
  else vehicleSelect.removeAttribute("aria-describedby");
  const previous = vehicleSelect.value;
  categoryGroup.replaceChildren(...categories.filter(option =>
    !exclude || !option.hasAttribute("data-includes-sedans")
  ));
  modelGroup.replaceChildren(...vehicles
    .filter(v => !exclude || (v.bodyStyle || v.category) !== "sedan")
    .map(v => new Option(v.name, v.name)));
  vehicleSelect.value = previous;
  if (vehicleSelect.selectedIndex < 0) vehicleSelect.selectedIndex = 0;
}

function updateService() {
  const service = fields.purpose.value;
  serviceGroups.forEach(group => {
    group.hidden = group.disabled = group.dataset.service !== service;
  });
  const pickup = fields.transfer.value === "pickup";
  bookingForm.querySelector("[data-airport-label]").textContent = pickup ? "Pickup airport" : "Drop-off airport";
  bookingForm.querySelector("[data-address-label]").textContent = pickup ? "Drop-off location" : "Pickup location";
  bookingForm.querySelector("[data-flight-day]").textContent = pickup ? "Flight arrival date" : "Flight departure date";
  bookingForm.querySelector("[data-flight-time]").textContent = pickup ? "Flight arrival time" : "Flight departure time";
  bookingForm.querySelector("[data-name-label]").textContent = service === "corporate" ? "Contact person" : "Your name";
  showField(fields.hours, fields.duration.value === "hourly");
  showField(fields.rentalEnd, fields.duration.value === "multi");
  showField(fields.end, fields.journey.value === "round");
  if (service === "holiday") updatePackage();
  else showField(vehicleSelect, true);
  updateLuggage();
  updateDates();
}

function selectedServiceName() {
  return bookingForm.querySelector('input[name="purpose"]:checked').labels[0].textContent.trim();
}

const tripStatus = formStatus.textContent;

function setBookingStep(contact) {
  tripStep.hidden = contact;
  contactStep.hidden = contactStep.disabled = !contact;
  bookingForm.querySelector("[data-step]").textContent = contact ? "Step 2 of 2" : "Step 1 of 2";
  bookingHeading.textContent = contact ? "Contact details" : "Plan your trip";
  bookingForm.querySelector("[data-service-name]").textContent = selectedServiceName();
  nextButton.textContent = contact ? "Review request" : "Continue to contact details";
  formStatus.textContent = contact ? "Send by WhatsApp or email after review." : tripStatus;
  bookingHeading.focus({preventScroll: true});
  bookingForm.scrollIntoView({block: "start"});
}

function bookingSummary() {
  const lines = [`Service: ${selectedServiceName()}`];
  for (const control of bookingForm.querySelectorAll('input:not([type="radio"]), select, textarea')) {
    if (control.matches(":disabled")) continue;
    const value = control.tagName === "SELECT" ? control.selectedOptions[0].label : control.value.trim();
    if (!value) continue;
    const label = control.labels[0].firstChild.textContent.trim().replace(" (optional)", "");
    lines.push(`${label}: ${value}`);
  }
  if (fields.purpose.value === "holiday") {
    const card = packageCards.get(fields.package.value);
    if (card) lines.push("Trip length: " + card.querySelector(".tour-duration").textContent);
    if (card?.dataset.vehicle === "Honda BR-V") lines.push("Vehicle: Honda BR-V");
    if (card?.dataset.route === "neelum") lines.push("Transport only. Please confirm the final drop-off.");
  }
  lines.push("Please confirm availability and send a quote.");
  return lines.join("\n");
}

function initBooking() {
  for (const [id, card] of packageCards) {
    const title = card.querySelector("h3").textContent;
    fields.package.add(new Option(title, id));
  }
  updateService();
  nextButton.disabled = false;
}

bookingForm.addEventListener("change", event => {
  if (event.target === fields.package && !fields.package.value) fields.holidayEnd.value = "";
  if (event.target.matches('select, input[name="purpose"]')) updateService();
});
bookingForm.addEventListener("input", event => {
  const control = event.target;
  if (contactStep.hidden && formStatus.textContent !== tripStatus) formStatus.textContent = tripStatus;
  if (control === fields.bags || control === fields.largeBags) updateLuggage();
  if (control.type === "date" || control.type === "time") updateDates();
  if (control.required && ["text", "tel"].includes(control.type)) {
    control.setCustomValidity(control.value && !control.value.trim() ? "Please enter a value." : "");
  }
});
bookingForm.querySelector("[data-edit-trip]").addEventListener("click", () => setBookingStep(false));

grid.addEventListener("click", event => {
  const link = event.target.closest("[data-book]");
  if (!link) return;
  if (vehicleSelect.disabled) fields.purpose.value = "local";
  updateService();
  vehicleSelect.value = link.dataset.book;
  const available = vehicleSelect.selectedIndex >= 0;
  if (!available) vehicleSelect.selectedIndex = 0;
  setBookingStep(false);
  formStatus.textContent = available
    ? link.dataset.book + " selected. Choose the service you need."
    : "This vehicle is unavailable for 3 or more bags over 20 kg each. We’ll recommend a larger vehicle.";
});

bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (contactStep.hidden) {
    setBookingStep(true);
    return;
  }
  const summary = bookingSummary();
  dialogContent.textContent = summary;
  whatsappLink.href = buildWhatsApp(summary);
  mailLink.href = buildMailto(summary);
  if (typeof dialog.showModal === "function") {
    dialog.showModal();
    dialog.scrollTop = 0;
  } else {
    window.location.href = whatsappLink.href;
  }
});

dialog.querySelector("[data-revise]").addEventListener("click", () => dialog.close());
closeDialog.addEventListener("click", () => dialog.close());

document.querySelector("[data-year]").textContent = new Date().getFullYear();

observeRevealItems();
setFleetCount();

let slideIndex = 0;
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => {
  slides[slideIndex].classList.remove("is-active");
  slideIndex = (slideIndex + 1) % slides.length;
  slides[slideIndex].classList.add("is-active");
}, 5200);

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

initBooking();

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
  tourFields.departure.min = localDate();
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
