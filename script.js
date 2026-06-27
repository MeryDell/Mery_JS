// HTML element-ները վերցնում ենք էջից,
//  ներքևի array-ներում պահում ենք կայքի dynamic տվյալները՝ hero section-ի, testimonials-ի և home gallery-ի համար։
const menuToggle = document.getElementById("menu-toggle");
const siteMenu = document.getElementById("site-menu");
const deviceStatus = document.getElementById("device-status");
const heroDestination = document.getElementById("hero-destination");
const heroDescription = document.getElementById("hero-description");
const testimonialQuote = document.getElementById("testimonial-quote");
const testimonialName = document.getElementById("testimonial-name");
const testimonialTrip = document.getElementById("testimonial-trip");
const previousTestimonialButton = document.getElementById("prev-testimonial");
const nextTestimonialButton = document.getElementById("next-testimonial");
const galleryGrid = document.getElementById("gallery-grid");

const featuredJourneys = [
    {
        name: "Kazbegi Mountain Horizon itinerary",
        description: "Dramatic peaks, Gergeti Trinity Church, and clean mountain air for one of Georgia's most famous scenic escapes.",
        duration: 6,
        price: 1690,
        type: "city",
        launchDate: "2026-05-25T09:00:00",
        tags: ["Kazbegi", "Mountain views", "Nature stay"]
    },
    {
        name: "Echmiadzin Spiritual Path",
        description: "Sacred cathedrals, ancient stone carvings, and the timeless spirituality of Armenia's heartland.",
        duration: 4,
        price: 1320,
        type: "culture",
        launchDate: "2026-05-22T09:00:00",
        tags: ["Echmiadzin Cathedral", "Historic monasteries", "Spiritual heritage"]
    },
    {
        name: "Barcelona Mediterranean Glow",
        description: "Gaudí's masterpieces, seaside promenades, and vibrant Catalan nights in Spain's most iconic coastal city.",
        duration: 5,
        price: 1890,
        type: "city",
        launchDate: "2026-06-05T10:00:00",
        tags: ["Sagrada Familia", "Beach walks", "Tapas evenings"]
    },
    {
        name: "Paris Eiffel Glow",
        description: "Iconic boulevards, Seine-side evenings, and the timeless Paris atmosphere travelers dream about first.",
        duration: 5,
        price: 2190,
        type: "city",
        launchDate: "2026-06-20T08:00:00",
        tags: ["Eiffel Tower", "Seine walks", "Paris nights"]
    },
    {
        name: "Rome Colosseum Story",
        description: "Ancient landmarks, piazza dinners, and a classic European route built around one of the world's most famous cities.",
        duration: 6,
        price: 1980,
        type: "culture",
        launchDate: "2026-06-28T09:45:00",
        tags: ["Colosseum", "Historic center", "Italian evenings"]
    },
    {
        name: "Lisabon Riverside Charm",
        description: "Colorful trams, fado nights, and golden sunsets along the Tagus River in Portugal's soulful capital.",
        duration: 5,
        price: 1760,
        type: "city",
        launchDate: "2026-07-10T09:15:00",
        tags: ["Alfama district", "Riverside views", "Local music"]
    }
];

const testimonials = [
    {
        name: "Nareh G.",
        trip: "Tbilisi Old Town Lights",
        quote: "The route felt elegant without ever feeling busy. Every day had a highlight, but I still had time to actually enjoy the island."
    },
    {
        name: "Daniel M.",
        trip: "Yerevan Cascade Evenings",
        quote: "What stood out most was the pacing. It felt like someone had planned for real humans, not just a checklist of landmarks."
    },
    {
        name: "Sofia A.",
        trip: "Paris Eiffel Glow",
        quote: "The hotel, the neighborhoods, and even the food stops felt connected. It was the easiest city trip I have ever taken."
    },
    {
        name: "Marco L.",
        trip: "Rome Colosseum Story",
        quote: "Dining in the piazzas after exploring ancient landmarks made the trip feel timeless and perfectly balanced."
    },
    {
        name: "Ana P.",
        trip: "Barcelona Mediterranean Glow",
        quote: "From Gaudí’s architecture to seaside evenings, every moment felt vibrant yet effortless."
    },
    {
        name: "Clara D.",
        trip: "Lisbon Riverside Charm",
        quote: "The riverside sunsets and fado nights gave the city a soulful rhythm I’ll never forget."
    }
];

const galleryMoments = [
    {
        title: "Tatev Monastery",
        country: "Armenia",
        location: "Yerevan, Armenia",
        image: "arm4.jpg"
    },
    {
        title: "Dashbash Bridge",
        country: "Georgia",
        location: "Georgia, Tbilisi",
        image: "geo1.jpg"
    },
];

// Այս փոփոխականները պահում են տվյալ պահին որ testimonial-ն ու hero item-ն է ակտիվ, 
//  make() function-ը օգնող function է, որը JS-ով նոր HTML element է ստեղծում։
let testimonialIndex = 0;
let heroIndex = 0;

function make(tag, className, text) {
    const element = document.createElement(tag);

    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;

    return element;
}

// Այս function-ը կառավարում է mobile navigation menu-ի բացվելն ու փակվելը։
function setupNavigation() {
    if (!menuToggle || !siteMenu) return;

    menuToggle.addEventListener("click", function () {
        const isOpen = siteMenu.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("menu-open", isOpen);
    });

    siteMenu.addEventListener("click", function (event) {
        if (event.target.classList.contains("nav-link")) {
            siteMenu.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        }
    });
}

// Այս function-ը hero section-ի title-ն ու description-ը փոխում է featuredJourneys array-ի տվյալներով։
function updateHeroCard() {
    if (!heroDestination || !heroDescription) return;

    const currentJourney = featuredJourneys[heroIndex];

    heroDestination.textContent = currentJourney.name;
    heroDescription.textContent = currentJourney.description;
}

// Այս function-ը էկրանի չափից կախված փոխում է device status-ի տեքստը։
function updateViewportStatus() {
    if (!deviceStatus) return;

    const width = window.innerWidth;
    deviceStatus.textContent =
        width >= 960 ? "Desktop ready" :
            width >= 720 ? "Tablet ready" :
                "Mobile ready";
}

// Այս function-ը home page-ի gallery preview card-երն է ստեղծում և դնում galleryGrid-ի մեջ։
function renderGallery(list) {
    if (!galleryGrid) return;

    galleryGrid.textContent = "";

    list.forEach((moment) => {
        const link = make("a", "gallery-card");
        const card = make("article", "gallery-card");
        const content = make("div", "gallery-card__content");

        link.href = "gallery.html";
        card.style.backgroundImage = "url('" + moment.image + "')";

        content.appendChild(make("strong", "", moment.title));
        content.appendChild(make("span", "", moment.location));

        card.appendChild(content);
        link.appendChild(card);
        galleryGrid.appendChild(link);
    });
}

// Այս function-ը մեկ testimonial-ի տվյալները դնում է testimonial section-ի մեջ։
function renderTestimonial(index) {
    if (!testimonialQuote || !testimonialName || !testimonialTrip) return;

    const story = testimonials[index];
    testimonialQuote.textContent = story.quote;
    testimonialName.textContent = story.name;
    testimonialTrip.textContent = story.trip;
}

// Այս function-ը փոխում է testimonialIndex-ը և ցույց է տալիս հաջորդ կամ նախորդ testimonial-ը։
function stepTestimonial(step) {
    testimonialIndex = (testimonialIndex + step + testimonials.length) % testimonials.length;
    renderTestimonial(testimonialIndex);
}

// Սրանք էջը բացվելիս միանգամից աշխատեցնում են հիմնական function-ները, որ content-ը երևա։
setupNavigation();
updateHeroCard();
updateViewportStatus();
renderGallery(galleryMoments);
renderTestimonial(testimonialIndex);

// Այս event-ը window-ի չափը փոխելիս նորից թարմացնում է device status-ի տեքստը։
window.addEventListener("resize", updateViewportStatus);

// Եթե Previous button-ը կա, սեղմելիս անցնում է նախորդ testimonial-ին։
if (previousTestimonialButton) {
    previousTestimonialButton.addEventListener("click", function () {
        stepTestimonial(-1);
    });
}

// Եթե Next button-ը կա, սեղմելիս անցնում է հաջորդ testimonial-ին։
if (nextTestimonialButton) {
    nextTestimonialButton.addEventListener("click", function () {
        stepTestimonial(1);
    });
}

// Ամեն 2.5 վայրկյանը մեկ փոխում է hero section-ի տվյալները։
setInterval(function () {
    heroIndex = (heroIndex + 1) % featuredJourneys.length;
    updateHeroCard();
}, 2500);

// Ամեն 5 վայրկյանը մեկ ավտոմատ փոխում է testimonial-ը։
setInterval(function () {
    stepTestimonial(1);
}, 5000);
