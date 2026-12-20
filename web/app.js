const vehicles = [
  {
    name: "Honda Civic",
    category: "sedan",
    image: "images/honda-civic-web.webp",
    capacity: 5,
    local: "Premium quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Yaris ATIV X",
    category: "sedan",
    image: "images/toyota-yaris-web.webp",
    capacity: 5,
    local: "Economy quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Corolla X Grande",
    category: "sedan",
    image: "images/corolla-x-web.webp",
    capacity: 5,
    local: "Premium quote",
    outstation: "Route quote"
  },
  {
    name: "Honda City",
    category: "sedan",
    image: "images/honda-cityview-631486.webp",
    capacity: 5,
    local: "Economy quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Revo Rocco",
    category: "suv",
    image: "images/revos-web.webp",
    capacity: 5,
    local: "4x4 quote",
    outstation: "Tour quote"
  },
  {
    name: "Honda BR-V",
    category: "suv",
    image: "images/brvs-web.webp",
    capacity: 7,
    local: "Family quote",
    outstation: "Route quote"
  },
  {
    name: "Toyota Fortuner Legender",
    category: "suv",
    image: "images/fortuner-legender-jpg-web.webp",
    capacity: 7,
    local: "SUV quote",
    outstation: "Tour quote"
  },
  {
    name: "Toyota Land Cruiser 300",
    category: "suv",
    image: "images/lc-300-web.webp",
    capacity: 7,
    local: "Executive quote",
    outstation: "Protocol quote"
  },
  {
    name: "Toyota Land Cruiser Prado",
    category: "luxury",
    image: "images/toyota-prado-2019-model-web.webp",
    capacity: 7,
    local: "Executive quote",
    outstation: "Tour quote"
  },
  {
    name: "Mercedes S-Class",
    bodyStyle: "sedan",
    category: "luxury",
    image: "images/mercedes-s-classwebp-web.webp",
    capacity: 5,
    local: "VIP quote",
    outstation: "Protocol quote"
  },
  {
    name: "BMW 7 Series",
    bodyStyle: "sedan",
    category: "luxury",
    image: "images/bmw-7series-web.webp",
    capacity: 5,
    local: "VIP quote",
    outstation: "Protocol quote"
  },
  {
    name: "Audi A6",
    bodyStyle: "sedan",
    category: "luxury",
    image: "images/audi-a6-a-web.webp",
    capacity: 5,
    local: "Executive quote",
    outstation: "Protocol quote"
  },
  {
    name: "Mercedes G-Wagon",
    category: "luxury",
    image: "images/g-wagon-web.webp",
    capacity: 5,
    local: "VIP quote",
    outstation: "Protocol quote"
  },
  {
    name: "Toyota Hiace Deluxe",
    category: "van",
    image: "images/grandcabin-web.webp",
    capacity: 12,
    local: "Group quote",
    outstation: "Tour quote"
  },
  {
    name: "Toyota Coaster / Grand Cabin",
    category: "van",
    image: "images/toyota-coaster-web.webp",
    capacity: 20,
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
// Reduce simple address harvesting while retaining the user's email app.
function emailAddress() {
  return ["info", ["usmantour", "com"].join(".")].join("@");
}
document.querySelector("[data-email-contact]").addEventListener("click", event => {
  const address = emailAddress();
  event.currentTarget.href = "mailto:" + address;
  event.currentTarget.querySelector("strong").textContent = address;
});

function formatCategory(category) {
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function renderVehicles(category = "all") {
  if (!grid) return;

  const filtered = category === "all" ? [...vehicles] : vehicles.filter((vehicle) => vehicle.category === category);

  // Show different vehicle sizes in the compact fleet preview.
  if (category === "all") {
    const featured = ["Honda Civic", "Honda BR-V", "Toyota Hiace Deluxe", "Toyota Coaster / Grand Cabin"];
    filtered.sort((a, b) => Number(featured.includes(b.name)) - Number(featured.includes(a.name)));
  }
  const template = document.getElementById("vehicle-template");
  grid.replaceChildren(...filtered.map(vehicle => {
    const card = template.content.firstElementChild.cloneNode(true);
    const photo = card.querySelector("img");
    photo.src = vehicle.image;
    photo.alt = vehicle.name;
    card.querySelector("h3").textContent = vehicle.name;
    card.querySelector(".vehicle-tag").textContent = formatCategory(vehicle.category);
    card.querySelector("[data-capacity]").textContent = vehicle.capacity === 20 ? "13+ · Confirm group size" : "Up to " + vehicle.capacity + " · Confirm seats";
    card.querySelector("[data-local]").textContent = vehicle.local;
    card.querySelector("[data-route]").textContent = vehicle.outstation;
    card.querySelector("[data-book]").dataset.book = vehicle.name;
    return card;
  }));
  filterBar.querySelectorAll("[data-filter]").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === category));
  });
  setFleetExpansion(filtered.length, category);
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
  return `mailto:${emailAddress()}?subject=${subject}&body=${body}`;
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
const agreement = document.getElementById("agreement-template");
document.querySelectorAll("[data-agreement]").forEach(container => {
  container.append(agreement.content.cloneNode(true));
});
const fields = bookingForm.elements;
const tripStep = bookingForm.querySelector("[data-trip-step]");
const contactStep = bookingForm.querySelector("[data-contact-step]");
const bookingHeading = bookingForm.querySelector("[data-booking-heading]");
const nextButton = bookingForm.querySelector("[data-next]");
const serviceGroups = bookingForm.querySelectorAll("[data-service]");
const packageCards = new Map([...document.querySelectorAll(".tour-card")].map(card => [card.id, card]));

// Travellers can book from abroad. Every service uses the same Pakistan clock.
const pakistanClock = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Karachi", year: "numeric", month: "2-digit", day: "2-digit",
  hour: "2-digit", minute: "2-digit", hourCycle: "h23"
});
function pakistanNow(offsetMinutes = 0) {
  const part = Object.fromEntries(pakistanClock.formatToParts(new Date(Date.now() + offsetMinutes * 60000)).map(({type,value}) => [type,value]));
  return {date: part.year + "-" + part.month + "-" + part.day, time: part.hour + ":" + part.minute};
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
  const {date: today} = pakistanNow();
  const earliest = pakistanNow(120);
  let urgent = false;
  for (const [day, clock] of [[fields.start, fields.localTime], [fields.departure, fields.departureTime],
    [fields.pickupDate, fields.pickupTime], [fields.businessStart, fields.businessTime]]) {
    const tooSoon = day.value && (day.value < earliest.date ||
      (day.value === earliest.date && clock.value && clock.value < earliest.time));
    if (tooSoon && !day.matches(":disabled")) urgent = true;
    const message = "Allow two hours’ notice. Earliest pickup is " + earliest.date + " at " + earliest.time + " Pakistan time. For urgent travel, use WhatsApp.";
    clock.setCustomValidity(tooSoon && clock.value ? message : "");
    day.setCustomValidity(tooSoon && !clock.value ? message : "");
  }
  document.getElementById("urgent-trip").hidden = !urgent;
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
  if (card?.dataset.vehicle === "Honda BR-V") hint.textContent += " This package uses the Honda BR-V.";
}

// Match both quote forms to the same passenger and luggage rules.
const categoryGroup = vehicleSelect.querySelector("optgroup");
const categories = [...categoryGroup.children];
const modelGroup = vehicleSelect.querySelector("[data-models]");
const guidance = document.getElementById("vehicle-guidance");
const changed = document.getElementById("vehicle-change");
const brvCapacity = vehicles.find(v => v.name === "Honda BR-V").capacity;
const maximumCapacity = Math.max(...vehicles.map(v => v.capacity));
const twoSedans = "Two sedans";
function allowPair(total, heavy = false) {
  return total >= 5 && total <= 9 && !heavy;
}
const groupRequest = "Arrange multiple vehicles for my group";
const counts = {
  airport: fields.airPassengers, local: fields.localPassengers,
  outstation: fields.roadPassengers, corporate: fields.businessPassengers
};
function passengersPerVehicle() {
  const service = fields.purpose.value;
  if (service === "holiday") return Number(fields.adults.value) + Number(fields.children.value);
  const number = service === "corporate" ? Math.max(1, Number(fields.count.value)) : 1;
  return Math.ceil(Number(counts[service].value) / number);
}
function suitableCategories(passengers, heavy) {
  const models = vehicles.filter(v => v.capacity >= passengers && !(heavy && (v.bodyStyle || v.category) === "sedan"));
  const types = new Set(models.map(v => v.category));
  const names = {"Sedan":"sedan", "SUV / 4×4":"suv", "Luxury car":"luxury", "Van or coaster":"van"};
  return {models, eligible: name => types.has(names[name]) && !(heavy && name === "Luxury car")};
}
function notice(element, message) {
  element.textContent = message;
  element.hidden = !message;
}
function explainChange(previous) {
  notice(changed, "Your previous choice, “" + previous + "”, no longer fits this request. " +
    "We selected “" + vehicleSelect.value + "” instead. You can choose another available option.");
}
function updateVehicles() {
  const total = fields.bags.valueAsNumber;
  const askSize = fields.purpose.value === "airport" && total > 2;
  showField(fields.largeBags, askSize);
  document.getElementById("bag-help").hidden = !askSize;
  fields.largeBags.max = askSize ? String(total) : "";
  if (total <= 2) fields.largeBags.value = "";
  const heavy = askSize && fields.largeBags.valueAsNumber > 2;
  if (fields.purpose.value === "corporate" && vehicleSelect.value === twoSedans) fields.count.value = "2";
  const size = passengersPerVehicle();
  const fixed = fields.purpose.value === "holiday" &&
    packageCards.get(fields.package.value)?.dataset.vehicle === "Honda BR-V";
  const multiple = size > (fixed ? brvCapacity : maximumCapacity);
  const {models, eligible} = suitableCategories(size, heavy);
  const previous = vehicleSelect.value;
  showField(vehicleSelect, !fixed);
  vehicleSelect.options[0].textContent = multiple ? groupRequest : "Recommend me a vehicle";
  const corporate = fields.purpose.value === "corporate";
  const pairAllowed = allowPair(corporate ? Number(fields.businessPassengers.value) : size, heavy);
  const choices = categories.filter(option => eligible(option.value));
  if (size >= 13 && !multiple) choices.splice(0, choices.length, new Option("Coaster", "Coaster"));
  if (pairAllowed) choices.push(new Option(twoSedans, twoSedans));
  categoryGroup.replaceChildren(...choices);
  modelGroup.replaceChildren(...models.map(v => new Option(v.name, v.name)));
  vehicleSelect.value = previous;
  if (vehicleSelect.selectedIndex < 0) vehicleSelect.selectedIndex = 0;
  if (previous !== vehicleSelect.value && !fixed && ![groupRequest, "Recommend me a vehicle"].includes(previous)) {
    explainChange(previous);
  }
  const hints = [];
  if (pairAllowed && !fixed) hints.push("You can also split your group between two sedans.");
  if (size === 5 || size === 7) hints.push("We’ll confirm enough belted passenger seats in the specific vehicle, in addition to the driver.");
  if (multiple) hints.push("Your group needs more vehicles. We’ll confirm a suitable arrangement with your quote.");
  else if (size >= 13 && !fixed) hints.push("For this group size we recommend a Coaster.");
  else if (size > 5 && !fixed && !pairAllowed) hints.push("Showing options for at least " + size + " passengers per vehicle.");
  if (heavy) hints.push("Sedans are excluded for 3 or more bags over 20 kg each. We’ll confirm luggage space.");
  notice(guidance, hints.join(" "));
  if (hints.length) vehicleSelect.setAttribute("aria-describedby", guidance.id);
  else vehicleSelect.removeAttribute("aria-describedby");
}

function updateDriverHours() {
  const hourly = fields.purpose.value === "local" && fields.duration.value === "hourly";
  const hours = fields.hours.valueAsNumber;
  const overtime = hourly && hours > 12 && hours <= 24 && Number.isInteger(hours) ? hours - 12 : 0;
  notice(document.getElementById("driver-hours-note"), overtime
    ? "Your request includes " + overtime + (overtime === 1 ? " hour" : " hours") +
      " beyond the driver’s 12-hour duty period. An hourly overtime charge applies. Ask us for the rate before booking."
    : "");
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
  updateDriverHours();
  showField(fields.rentalEnd, fields.duration.value === "multi");
  showField(fields.end, fields.journey.value === "round");
  if (service === "holiday") updatePackage();
  updateVehicles();
  updateDates();
}

function selectedServiceName() {
  return bookingForm.querySelector('input[name="purpose"]:checked').labels[0].textContent.trim();
}

const tripStatus = formStatus.textContent;

function setBookingStep(contact) {
  if (!contact) contactStep.querySelector('[type="checkbox"]').checked = false;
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
  for (const control of bookingForm.querySelectorAll('input:not([type="radio"], [type="checkbox"]), select, textarea')) {
    if (control.matches(":disabled")) continue;
    const value = control.tagName === "SELECT" ? control.selectedOptions[0].label : control.value.trim();
    if (!value) continue;
    const label = control.labels[0].firstChild.textContent.trim().replace(" (optional)", "");
    lines.push(`${label}: ${value}`);
  }
  if (fields.purpose.value === "holiday") {
    const card = packageCards.get(fields.package.value);
    if (card) lines.push("Trip length: " + card.querySelector(".tour-duration").textContent);
    if (card?.dataset.vehicle === "Honda BR-V") {
      lines.push("Vehicle: Honda BR-V");
      if (passengersPerVehicle() > brvCapacity) lines.push(groupRequest);
    }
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
  // Refresh time-sensitive constraints before native validation on every step.
  bookingForm.noValidate = true;
  nextButton.disabled = false;
}

bookingForm.addEventListener("change", event => {
  if ([fields.vehicle, fields.package].includes(event.target) || event.target.name === "purpose") notice(changed, "");
  if (event.target === fields.vehicle && vehicleSelect.value === twoSedans && fields.purpose.value === "corporate") {
    fields.count.value = "2";
  }
  if (event.target === fields.package && !fields.package.value) fields.holidayEnd.value = "";
  if (event.target.matches('select, input[name="purpose"]')) updateService();
});
bookingForm.addEventListener("input", event => {
  const control = event.target;
  if (control === fields.hours) updateDriverHours();
  if (contactStep.hidden && formStatus.textContent !== tripStatus) formStatus.textContent = tripStatus;
  if (control.type === "number") {
    if (control === fields.count && vehicleSelect.value === twoSedans && Number(control.value) !== 2) {
      vehicleSelect.selectedIndex = 0;
      notice(changed, "The two-sedan option requires two vehicles. Please choose a new vehicle preference.");
    }
    updateVehicles();
  }
  if (control.type === "date" || control.type === "time") updateDates();
  if (control === fields.flight) {
    control.setCustomValidity(control.validity.patternMismatch ? "Enter the airline code and flight number, such as PK 301 or 9P 850." : "");
  } else if (control.required && ["text", "tel"].includes(control.type)) {
    control.setCustomValidity(control.value && !control.value.trim() ? "Please enter a value." : "");
  }
});
bookingForm.querySelector("[data-edit-trip]").addEventListener("click", () => setBookingStep(false));

grid.addEventListener("click", event => {
  const link = event.target.closest("[data-book]");
  if (!link) return;
  if (vehicleSelect.disabled) fields.purpose.value = "local";
  updateService();
  notice(changed, "");
  vehicleSelect.value = link.dataset.book;
  const available = vehicleSelect.selectedIndex >= 0;
  if (!available) {
    vehicleSelect.selectedIndex = 0;
    explainChange(link.dataset.book);
  }
  setBookingStep(false);
  formStatus.textContent = available
    ? link.dataset.book + " selected. Choose the service you need."
    : tripStatus;
});

function validateTrip() {
  updateDates();
  const invalid = tripStep.querySelector("input:invalid, select:invalid");
  if (!invalid) return true;
  if (dialog.open) dialog.close();
  if (tripStep.hidden) setBookingStep(false);
  invalid.reportValidity();
  return false;
}
for (const link of [whatsappLink, mailLink]) {
  link.addEventListener("click", event => {
    if (!validateTrip()) event.preventDefault();
  });
}
const copyRequest = document.getElementById("copy-request");
copyRequest.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(dialogContent.textContent);
    copyRequest.textContent = "Copied. Paste into your message.";
  } catch {
    window.getSelection().selectAllChildren(dialogContent);
    copyRequest.textContent = "Select Copy, then paste into your message.";
  }
});
bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!validateTrip() || !bookingForm.reportValidity()) return;
  if (contactStep.hidden) {
    setBookingStep(true);
    return;
  }
  const summary = bookingSummary();
  dialogContent.textContent = summary;
  const chat = buildWhatsApp(summary);
  const mail = buildMailto(summary);
  const long = Math.max(chat.length, mail.length) > 1900;
  copyRequest.hidden = document.getElementById("long-message").hidden = !long;
  copyRequest.textContent = "Copy request";
  whatsappLink.href = long ? "https://wa.me/" + whatsappNumber : chat;
  mailLink.href = long ? "mailto:" + emailAddress() : mail;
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

// Reduce initial scrolling on phones without removing any inventory.
const mobile = window.matchMedia("(max-width: 760px)");
function disclosure(button, region, text, less) {
  button.hidden = false;
  function show(expanded, scroll = false) {
    button.setAttribute("aria-expanded", String(expanded));
    region.classList.toggle("condensed", !expanded);
    button.textContent = expanded ? less : text;
    if (scroll && !expanded) region.scrollIntoView({block: "start"});
    if (scroll && expanded && region !== document.getElementById("about")) {
      const first = region.querySelector(".tour-card:nth-child(4), .vehicle-card:nth-child(5), .reviews-grid figure:nth-child(3)");
      if (first) {
        first.tabIndex = -1;
        first.focus({preventScroll:true});
        first.scrollIntoView({block: "start"});
      }
    }
  }
  button.onclick = () => show(button.getAttribute("aria-expanded") !== "true", true);
  show(false);
}
function setFleetExpansion(count, category) {
  const button = document.querySelector('[data-more="fleet"]');
  const section = document.getElementById("fleet");
  if (count > 4 && category === "all") {
    disclosure(button, section, "View all " + count + " vehicles", "Show fewer vehicles");
  } else {
    button.hidden = true;
    section.classList.remove("condensed");
  }
}
for (const id of ["reviews", "packages", "about"]) {
  const button = document.querySelector('[data-more="' + id + '"]');
  disclosure(button, document.getElementById(id), button.textContent,
    id === "about" ? "Read less" : "Show fewer " + id);
}
function adaptServices() {
  document.querySelectorAll(".service-card").forEach(card => {
    const button = card.querySelector("button");
    const content = card.querySelector(".service-content");
    const expanded = !mobile.matches;
    content.hidden = !expanded;
    button.setAttribute("aria-expanded", String(expanded));
    button.disabled = expanded;
    button.onclick = () => {
      content.hidden = !content.hidden;
      button.setAttribute("aria-expanded", String(!content.hidden));
    };
  });
}
adaptServices();
mobile.addEventListener("change", adaptServices);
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

function updateTourVehicles(reset = false) {
  const size = Number(tourFields.group.value);
  const fixed = activeTour.dataset.vehicle === "Honda BR-V";
  const {eligible} = suitableCategories(size, false);
  const options = fixed ? [] : ["Help me choose"];
  if (size <= brvCapacity) options.push("Honda BR-V");
  if (!fixed && allowPair(size)) options.push(twoSedans);
  if (!fixed) options.push(...["Sedan", "SUV / 4×4", "Van or coaster"].filter(eligible));
  const multiple = size > (fixed ? brvCapacity : maximumCapacity);
  if (size >= 13 && !multiple) options.splice(1, options.length, "Coaster");
  if (multiple) options.splice(0, options.length, groupRequest);
  const previous = tourFields.transport.value;
  tourFields.transport.replaceChildren(...options.map(car => new Option(car, car)));
  if (!reset && options.includes(previous)) tourFields.transport.value = previous;
  else if (reset && activeTour.dataset.vehicle !== "Private car" && options.includes("Honda BR-V")) {
    tourFields.transport.value = "Honda BR-V";
  }
  const messages = [];
  if (!reset && previous && previous !== tourFields.transport.value) {
    messages.push("Vehicle choice changed to “" + tourFields.transport.value + "” for your group size.");
  }
  if (!fixed && allowPair(size)) messages.push("Two sedans are also available for groups of 5–9.");
  if (multiple) messages.push("We’ll confirm a multi-vehicle arrangement for your group.");
  else if (size) messages.push("We’ll confirm seating in the specific vehicle before booking.");
  notice(document.getElementById("tour-guidance"), messages.join(" "));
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
  tourFields.departure.min = pakistanNow().date;
  updateTourVehicles(true);
  tourFields.hotel.replaceChildren(...hotels.map(hotel => new Option(hotel, hotel)));
  tourFields.hotel.disabled = transportOnly;
  document.querySelector("#hotel-field").hidden = transportOnly;
}

document.querySelector(".tour-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-panel]");
  if (!button) return;
  const card = button.closest(".tour-card");
  tourQuote.querySelector('[type="checkbox"]').checked = false;
  if (activeTour !== card) loadTour(card);
  setTourPanel(button.dataset.panel);
});
tourDialog.addEventListener("click", event => {
  const button = event.target.closest("[data-panel]");
  if (button) setTourPanel(button.dataset.panel);
});
tourDialog.querySelector(".dialog-close").addEventListener("click", () => tourDialog.close());
tourQuote.addEventListener("input", event => {
  if (event.target === tourFields.group) updateTourVehicles();
});
tourQuote.addEventListener("submit", event => {
  event.preventDefault();
  tourFields.departure.min = pakistanNow().date;
  if (!tourQuote.reportValidity()) return;
  const message = encodeURIComponent(tourMessage());
  if (event.submitter === tourEmail) {
    window.location.href = `mailto:${emailAddress()}?subject=Tour%20quote%20request&body=${message}`;
  } else {
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank", "noopener");
  }
});
