const contactMenuToggle = document.getElementById("menu-toggle");
const contactSiteMenu = document.getElementById("site-menu");
const supportStatus = document.getElementById("support-status");
const supportNote = document.getElementById("support-note");
const officeClocks = document.getElementById("office-clocks");
const localeNote = document.getElementById("locale-note");
const onlineStatus = document.getElementById("online-status");
const subjectButtons = document.getElementById("subject-buttons");
const contactForm = document.getElementById("contact-form");
const contactSubject = document.getElementById("contact-subject");
const contactName = document.getElementById("contact-name");
const contactEmail = document.getElementById("contact-email");
const contactMessage = document.getElementById("contact-message");
const contactFeedback = document.getElementById("contact-feedback");

const presetSubjects = ["Custom itinerary", "Booking change", "Group travel", "Honeymoon plan"];
const officeLocations = [["Yerevan", "Asia/Yerevan"], ["Paris", "Europe/Paris"], ["Bali", "Asia/Makassar"]];

function clearElement(element) {
    if (element) {
        element.textContent = "";
    }
}

function setupNavigation() {
    if (!contactMenuToggle || !contactSiteMenu) {
        return;
    }
    contactMenuToggle.addEventListener("click", function () {
        const isOpen = contactSiteMenu.classList.toggle("is-open");
        contactMenuToggle.setAttribute("aria-expanded", String(isOpen));
        document.body.classList.toggle("menu-open", isOpen);
    });
    contactSiteMenu.addEventListener("click", function (event) {
        if (event.target.classList.contains("nav-link")) {
            contactSiteMenu.classList.remove("is-open");
            contactMenuToggle.setAttribute("aria-expanded", "false");
            document.body.classList.remove("menu-open");
        }
    });
}

function renderSubjectButtons() {
    const hashSubject = window.location.hash.replace("#", "").replace(/-/g, " ").trim().toLowerCase();
    clearElement(subjectButtons);
    presetSubjects.forEach(function (subject) {
        const button = document.createElement("button");
        button.className = "subject-button";
        button.type = "button";
        button.dataset.subject = subject;
        button.textContent = subject;
        if (subject.toLowerCase() === hashSubject) {
            button.classList.add("is-active");
            contactSubject.value = subject;
        }
        subjectButtons.appendChild(button);
    });
}

function renderOfficeClocks() {
    clearElement(officeClocks);
    officeLocations.forEach(function (office) {
        const card = document.createElement("article");
        const city = document.createElement("span");
        const time = document.createElement("strong");
        card.className = "office-clock-card";
        city.textContent = office[0];
        time.textContent = new Intl.DateTimeFormat([], { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: office[1] }).format(new Date());
        card.appendChild(city);
        card.appendChild(time);
        officeClocks.appendChild(card);
    });
}

function updateSupportWindow() {
    const parts = new Intl.DateTimeFormat("en-US", { hour: "numeric", hour12: false, weekday: "short", timeZone: "Asia/Yerevan" }).formatToParts(new Date());
    const hour = Number(parts.find(function (part) { return part.type === "hour"; }).value || "0");
    const weekday = (parts.find(function (part) { return part.type === "weekday"; }) || {}).value || "Mon";
    const isOpen = ["Mon", "Tue", "Wed", "Thu", "Fri"].indexOf(weekday) !== -1 && hour >= 9 && hour < 18;
    supportStatus.textContent = isOpen ? "Team is online now" : "Replies resume at 09:00";
    supportNote.textContent = isOpen ? "A planner is available for booking questions, route ideas, and timing support." : "You can still send a message now and the team will pick it up in the next planning window.";
}

function updateBrowserNotes() {
    localeNote.textContent = navigator.language || "en-US";
    onlineStatus.textContent = navigator.onLine ? "Online" : "Offline";
}

function formatName(name) {
    return name.split(" ").filter(Boolean).map(function (part) {
        return part.charAt(0).toUpperCase() + part.slice(1).toLowerCase();
    }).join(" ");
}

function clearInvalidState() {
    [contactName, contactEmail, contactSubject, contactMessage].forEach(function (field) {
        if (field) {
            field.classList.remove("is-invalid");
        }
    });
    if (contactFeedback) {
        contactFeedback.classList.remove("is-error");
    }
}

function setInvalidField(field, message) {
    clearInvalidState();
    if (field) {
        field.classList.add("is-invalid");
        field.focus();
    }
    contactFeedback.textContent = message;
    contactFeedback.classList.add("is-error");
}

function validateContactForm(cleanName, cleanEmail, cleanSubject, cleanMessage) {
    if (!cleanName) {
        return { field: contactName, message: "Please enter your name before sending your message." };
    }
    if (!cleanEmail) {
        return { field: contactEmail, message: "Please enter your email before sending your message." };
    }
    if (cleanEmail.indexOf("@") === -1) {
        return { field: contactEmail, message: "Please enter a valid email address before sending your message." };
    }
    if (!cleanSubject) {
        return { field: contactSubject, message: "Please add a subject so we know how to help." };
    }
    if (!cleanMessage) {
        return { field: contactMessage, message: "Please write your message before sending it." };
    }
    if (cleanMessage.length < 12) {
        return { field: contactMessage, message: "Please add a little more detail to your message." };
    }
    return null;
}

function clearSubjectSelection() {
    document.querySelectorAll(".subject-button").forEach(function (button) {
        button.classList.remove("is-active");
    });
}

setupNavigation();
renderSubjectButtons();
renderOfficeClocks();
updateSupportWindow();
updateBrowserNotes();

setInterval(function () {
    renderOfficeClocks();
    updateSupportWindow();
}, 1000);

window.addEventListener("online", updateBrowserNotes);
window.addEventListener("offline", updateBrowserNotes);

if (subjectButtons) {
    subjectButtons.addEventListener("click", function (event) {
        const button = event.target.closest(".subject-button");
        if (!button) {
            return;
        }
        document.querySelectorAll(".subject-button").forEach(function (item) {
            item.classList.toggle("is-active", item === button);
        });
        contactSubject.value = button.dataset.subject;
    });
}

if (contactForm) {
    contactForm.addEventListener("input", function () {
        contactFeedback.textContent = "";
        contactFeedback.classList.remove("is-error");
        if (document.activeElement) {
            document.activeElement.classList.remove("is-invalid");
        }
    });
    contactForm.addEventListener("submit", function (event) {
        const cleanName = contactName.value.trim().replace(/\s+/g, " ");
        const cleanEmail = contactEmail.value.trim().toLowerCase();
        const cleanSubject = contactSubject.value.trim();
        const cleanMessage = contactMessage.value.trim();
        event.preventDefault();
        const validationResult = validateContactForm(cleanName, cleanEmail, cleanSubject, cleanMessage);
        if (validationResult) {
            setInvalidField(validationResult.field, validationResult.message);
            return;
        }
        clearInvalidState();
        contactFeedback.textContent = "Thanks, " + formatName(cleanName) + '. We received your message about "' + cleanSubject + '" and will reply soon.';
        contactForm.reset();
        clearSubjectSelection();
    });
}
