function byId(id) { return document.getElementById(id); }

const bookingMenuToggle = byId("menu-toggle"), bookingSiteMenu = byId("site-menu"), packageGrid = byId("package-grid"), packageSelect = byId("package-select"), filterBar = byId("filter-bar"), bookingForm = byId("booking-form"), bookingSection = byId("booking-section"), fullNameInput = byId("full-name"), emailInput = byId("email"), departureDateInput = byId("departure-date"), travelersInput = byId("travelers"), roomTypeInput = byId("room-type"), notesInput = byId("notes"), bookingSummary = byId("booking-summary"), bookingFeedback = byId("booking-feedback"), quoteAmount = byId("quote-amount"), quoteSummary = byId("quote-summary"), bookingBadges = byId("booking-badges"), bookingToast = byId("booking-toast");

const packages = [
    { 
        slug: "lisbon-tile-stories", 
        title: "Lisbon Tile Stories", 
        category: "city", 
        duration: 5, 
        pricePerPerson: 1540, 
        description: "A bright city break with design hotels, tasting stops, and neighborhood discoveries.", 
        tags: ["City break", "Food walks", "Ocean breeze"], 
        highlights: ["Historic tram pass", "Design stay", "Food market guide"] 
    },
    { 
        slug: "santorini-sunlines", 
        title: "Santorini Sunlines", 
        category: "coast", 
        duration: 6, 
        pricePerPerson: 1890, 
        description: "Cliffside suites, sailing, and seaside dinners shaped into a relaxed island route.", 
        tags: ["Sea views", "Boutique stays", "Slow travel"], 
        highlights: ["Sunset cruise", "Beach dinner", "Private transfers"] 
    },
    { 
        slug: "barcelona-mediterranean-breeze", 
        title: "Barcelona Mediterranean Breeze", 
        category: "coast", 
        duration: 7, 
        pricePerPerson: 2100, 
        description: "Beachfront walks, Gaudí’s architecture, and evenings by the sea in a vibrant city-coast blend.", 
        tags: ["Ocean breeze", "Design hotels", "Tapas nights"], 
        highlights: ["Gaudí tour", "Beach stroll", "Tapas dinner"] 
    },
    { 
        slug: "amalfi-coast-glow", 
        title: "Amalfi Coast Glow", 
        category: "coast", 
        duration: 5, 
        pricePerPerson: 1980, 
        description: "Colorful seaside towns, dramatic cliffs, and Mediterranean charm woven into a coastal escape.", 
        tags: ["Coastal drives", "Seafood feasts", "Boat tours"], 
        highlights: ["Scenic drive", "Seafood tasting", "Harbor walk"] 
    },
    { 
        slug: "paris-eiffel-glow", 
        title: "Paris Eiffel Glow", 
        category: "city", 
        duration: 6, 
        pricePerPerson: 2200, 
        description: "Romantic neighborhoods, iconic landmarks, and effortless city strolls.", 
        tags: ["Rooftop views", "Boutique stays", "Connected routes"], 
        highlights: ["Eiffel visit", "Neighborhood walk", "Rooftop dinner"] 
    },
    { 
        slug: "rome-piazza-evenings", 
        title: "Rome Piazza Evenings", 
        category: "city", 
        duration: 5, 
        pricePerPerson: 1780, 
        description: "Ancient ruins, lively piazzas, and timeless Italian dining.", 
        tags: ["Historic walks", "Local dining", "Central stays"], 
        highlights: ["Colosseum tour", "Piazza dinner", "Historic stroll"] 
    },
    { 
        slug: "kyoto-lantern-days", 
        title: "Kyoto Lantern Days", 
        category: "culture", 
        duration: 8, 
        pricePerPerson: 2240, 
        description: "A culture-led itinerary with temple visits, quiet mornings, and elegant seasonal dining.", 
        tags: ["Culture-led", "Tea houses", "Calm pacing"], 
        highlights: ["Tea ceremony", "Temple route", "Garden stay"] 
    },
    { 
        slug: "istanbul-layers", 
        title: "Istanbul Layers", 
        category: "culture", 
        duration: 6, 
        pricePerPerson: 1780, 
        description: "Spice markets, Bosphorus evenings, and boutique stays woven into the old city.", 
        tags: ["Grand Bazaar", "Rooftop dining", "Historic hammam"], 
        highlights: ["Market walk", "Bosphorus cruise", "Hammam visit"] 
    },
    { 
        slug: "machu-picchu-horizon", 
        title: "Machu Picchu Horizon", 
        category: "culture", 
        duration: 7, 
        pricePerPerson: 2500, 
        description: "Sacred Incan ruins, mountain treks, and breathtaking views high in the Andes.", 
        tags: ["Historic citadel", "Scenic hikes", "Cultural heritage"], 
        highlights: ["Citadel tour", "Mountain trek", "Cultural guide"] 
    }
];

const extraPrices = { 
    guide: 160, 
    transfer: 90, 
    photo: 140 
};
const roomMultipliers = {
     classic: 1,
      suite: 1.22, 
      villa: 1.52 
};
let activeFilter = "all", toastTimer = null;

function clearElement(element) { if (element) { element.textContent = ""; } }
function make(tag, className, text) { const element = document.createElement(tag); if (className) { element.className = className; } if (text !== undefined) { element.textContent = text; } return element; }
function priceRow(leftText, rightText) { const row = make("div", "price-row"); row.appendChild(make("span", "", leftText)); row.appendChild(make("strong", "", rightText)); return row; }
function setChips(box, items) { clearElement(box); items.forEach(function (item) { box.appendChild(make("span", "chip", item)); }); }
function summaryItem(labelText, valueText) { const item = make("li", ""); item.appendChild(make("span", "", labelText)); item.appendChild(make("strong", "", valueText)); return item; }
function capitalize(value) { return value.charAt(0).toUpperCase() + value.slice(1); }
function normalizeName(name) { return name.trim().replace(/\s+/g, " "); }
function formatTravelDate(dateString) { return new Date(dateString).toLocaleDateString([], { month: "long", day: "numeric" }); }

function setupNavigation() {
    if (!bookingMenuToggle || !bookingSiteMenu) { return; }
    bookingMenuToggle.addEventListener("click", function () { const isOpen = bookingSiteMenu.classList.toggle("is-open"); bookingMenuToggle.setAttribute("aria-expanded", String(isOpen)); document.body.classList.toggle("menu-open", isOpen); });
    bookingSiteMenu.addEventListener("click", function (event) { if (event.target.classList.contains("nav-link")) { bookingSiteMenu.classList.remove("is-open"); bookingMenuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("menu-open"); } });
}

function populatePackageSelect() {
    if (!packageSelect) { return; }
    clearElement(packageSelect);
    packages.forEach(function (travelPackage) { const option = make("option", "", travelPackage.title); option.value = travelPackage.slug; packageSelect.appendChild(option); });
}

function setDepartureDateDefaults() {
    if (!departureDateInput) { return; }
    const minDate = new Date();
    minDate.setDate(minDate.getDate() + 10);
    departureDateInput.min = minDate.toISOString().split("T")[0];
    departureDateInput.value = departureDateInput.min;
}

function renderPackages(filter) {
    if (!packageGrid) { return; }
    const visiblePackages = filter === "all" ? packages : packages.filter(function (travelPackage) { return travelPackage.category === filter; });
    clearElement(packageGrid);
    visiblePackages.forEach(function (travelPackage) {
        const card = make("article", "destination-card package-card"), chips = make("div", "chip-row"), button = make("button", "ghost-button", "Select route");
        button.type = "button"; button.dataset.package = travelPackage.slug;
        card.appendChild(make("h3", "", travelPackage.title));
        card.appendChild(make("p", "", travelPackage.description));
        setChips(chips, travelPackage.tags);
        card.appendChild(chips);
        card.appendChild(priceRow(travelPackage.duration + " nights", "$" + travelPackage.pricePerPerson));
        card.appendChild(button);
        packageGrid.appendChild(card);
    });
}

function getSelectedPackage() {
    const selectedSlug = packageSelect ? packageSelect.value : packages[0].slug;
    return packages.find(function (travelPackage) { return travelPackage.slug === selectedSlug; }) || packages[0];
}

function getCheckedExtras() {
    const extras = [];
    document.querySelectorAll('input[name="extras"]:checked').forEach(function (checkbox) { extras.push(checkbox.value); });
    return extras;
}

function calculateExtrasTotal(extras) {
    let total = 0;
    extras.forEach(function (extra) { total += extraPrices[extra] || 0; });
    return total;
}

function buildBookingDraft() {
    const selectedPackage = getSelectedPackage(), extras = getCheckedExtras(), travelers = Math.max(1, Number(travelersInput.value) || 1), roomType = roomTypeInput.value, baseTotal = selectedPackage.pricePerPerson * travelers, roomAdjustment = Math.round(baseTotal * (roomMultipliers[roomType] - 1)), extrasTotal = calculateExtrasTotal(extras);
    return { customerName: normalizeName(fullNameInput.value), email: emailInput.value.trim().toLowerCase(), package: selectedPackage, travelers: travelers, roomType: roomType, extras: extras, notes: notesInput.value.trim(), departureDate: departureDateInput.value, total: baseTotal + roomAdjustment + extrasTotal, roomAdjustment: roomAdjustment, extrasTotal: extrasTotal };
}

function renderSummary(bookingDraft) {
    if (!bookingSummary) { return; }
    const displayDate = new Date(bookingDraft.departureDate).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
    clearElement(bookingSummary);
    bookingSummary.appendChild(summaryItem("Route", bookingDraft.package.title));
    bookingSummary.appendChild(summaryItem("Travelers", String(bookingDraft.travelers)));
    bookingSummary.appendChild(summaryItem("Departure", displayDate));
    bookingSummary.appendChild(summaryItem("Room style", capitalize(bookingDraft.roomType)));
    bookingSummary.appendChild(summaryItem("Extras", bookingDraft.extras.length ? bookingDraft.extras.map(capitalize).join(", ") : "None yet"));
    bookingSummary.appendChild(summaryItem("Estimated total", "$" + bookingDraft.total));
}

function renderQuoteCard(bookingDraft) {
    if (!quoteAmount || !quoteSummary || !bookingBadges) { return; }
    quoteAmount.textContent = "$" + bookingDraft.total;
    quoteSummary.textContent = bookingDraft.travelers + " traveler(s), " + capitalize(bookingDraft.roomType) + " stay, departing " + formatTravelDate(bookingDraft.departureDate) + ".";
    setChips(bookingBadges, bookingDraft.package.tags.slice(0, 2).concat([bookingDraft.package.duration + " nights", bookingDraft.extras.length + " extras"]));
}

function syncBookingView() { const bookingDraft = buildBookingDraft(); renderSummary(bookingDraft); renderQuoteCard(bookingDraft); }

function clearBookingInvalidState() {
    [fullNameInput, emailInput, departureDateInput, travelersInput, roomTypeInput, notesInput, packageSelect].forEach(function (field) {
        if (field) {
            field.classList.remove("is-invalid");
        }
    });
    if (bookingFeedback) {
        bookingFeedback.classList.remove("is-error");
    }
}

function setBookingInvalidField(field, message) {
    clearBookingInvalidState();
    if (field) {
        field.classList.add("is-invalid");
        field.focus();
    }
    bookingFeedback.textContent = message;
    bookingFeedback.classList.add("is-error");
}

function validateBookingDraft(bookingDraft) {
    if (!bookingDraft.customerName) {
        return { field: fullNameInput, message: "Please enter your name before submitting your trip request." };
    }
    if (!bookingDraft.email) {
        return { field: emailInput, message: "Please enter your email before submitting your trip request." };
    }
    if (bookingDraft.email.indexOf("@") === -1) {
        return { field: emailInput, message: "Please enter a valid email before submitting your trip request." };
    }
    if (!bookingDraft.departureDate) {
        return { field: departureDateInput, message: "Please choose a departure date before submitting your trip request." };
    }
    return null;
}

function scrollToBookingSection() {
    if (!bookingSection) { return; }
    bookingSection.scrollIntoView({ behavior: "smooth", block: "start" });
}

function showToast(message) {
    if (!bookingToast) { return; }
    clearTimeout(toastTimer);
    bookingToast.textContent = message;
    bookingToast.classList.add("is-visible");
    toastTimer = setTimeout(function () { bookingToast.classList.remove("is-visible"); }, 2600);
}

setupNavigation();
populatePackageSelect();
setDepartureDateDefaults();
renderPackages(activeFilter);
syncBookingView();

if (filterBar) {
    filterBar.addEventListener("click", function (event) {
        const button = event.target.closest(".filter-chip");
        if (!button) { return; }
        activeFilter = button.dataset.filter;
        document.querySelectorAll(".filter-chip").forEach(function (chip) { chip.classList.toggle("is-active", chip === button); });
        renderPackages(activeFilter);
    });
}

if (packageGrid) {
    packageGrid.addEventListener("click", function (event) {
        const button = event.target.closest("[data-package]");
        if (!button) { return; }
        if (packageSelect) { packageSelect.value = button.dataset.package; }
        syncBookingView();
        scrollToBookingSection();
    });
}

if (bookingForm) {
    bookingForm.addEventListener("input", function () {
        syncBookingView();
        bookingFeedback.textContent = "";
        bookingFeedback.classList.remove("is-error");
        if (document.activeElement) {
            document.activeElement.classList.remove("is-invalid");
        }
    });
    bookingForm.addEventListener("change", function () {
        syncBookingView();
        if (document.activeElement) {
            document.activeElement.classList.remove("is-invalid");
        }
    });
    bookingForm.addEventListener("submit", function (event) {
        const bookingDraft = buildBookingDraft();
        event.preventDefault();
        const validationResult = validateBookingDraft(bookingDraft);
        if (validationResult) {
            setBookingInvalidField(validationResult.field, validationResult.message);
            return;
        }
        clearBookingInvalidState();
        bookingFeedback.textContent = "Thanks, " + bookingDraft.customerName + ". Your " + bookingDraft.package.title + " request is ready for our team.";
        showToast("Trip request saved for " + bookingDraft.package.title + ".");
        bookingForm.reset();
        travelersInput.value = "2";
        roomTypeInput.value = "classic";
        packageSelect.value = packages[0].slug;
        setDepartureDateDefaults();
        syncBookingView();
    });
}
