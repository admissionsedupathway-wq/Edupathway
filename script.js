
// =====================================
// EDUPATHWAY - NAVIGATION
// =====================================


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// MOBILE NAVIGATION MENU

menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show");

    menuToggle.classList.toggle("active");

    const isExpanded = navLinks.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isExpanded);

    menuToggle.setAttribute(
        "aria-label",
        isExpanded ? "Close navigation menu" : "Open navigation menu"
    );

});

// CLOSE MENU AFTER CLICKING A NAVIGATION LINK

const navigationItems = navLinks.querySelectorAll("a");

navigationItems.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});

// =====================================
// STEP 3 - COURSE CATEGORY FILTER
// =====================================

const filterButtons = document.querySelectorAll(".filter-btn");

const courseCards = document.querySelectorAll(".course-card");

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        // Remove active class from all buttons

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        // Activate selected button

        button.classList.add("active");

        // Get selected category

        const selectedCategory = button.getAttribute("data-filter");

        // Show matching courses

        courseCards.forEach(function(card) {

            const courseCategory = card.getAttribute("data-category");

            if (
                selectedCategory === "all" ||
                selectedCategory === courseCategory
            ) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });

    });

});

/* =====================================
   STEP 4 - WHATSAPP ADMISSION ENQUIRY
===================================== */

// IMPORTANT:
// Replace this placeholder with your WhatsApp
// business number, including India's country code 91.
// Example format: 919876543210

const whatsappNumber = "917736118772";


// Get the admission form

const admissionForm = document.getElementById("admissionForm");

const formStatus = document.getElementById("formStatus");


// Handle form submission

admissionForm.addEventListener("submit", function(event) {

    // Prevent normal form submission

    event.preventDefault();


    // Get student information

    const name = document.getElementById("studentName").value.trim();

    const mobile = document.getElementById("studentMobile").value.trim();

    const email = document.getElementById("studentEmail").value.trim();

    const state = document.getElementById("studentState").value;

    const course = document.getElementById("studentCourse").value;

    const level = document.getElementById("studyLevel").value;

    const message = document.getElementById("studentMessage").value.trim();


    // Validate name

    if (name.length < 2) {

        formStatus.textContent = "Please enter a valid full name.";

        return;

    }


    // Validate Indian mobile number

    if (!/^[6-9][0-9]{9}$/.test(mobile)) {

        formStatus.textContent =
            "Please enter a valid 10-digit Indian mobile number.";

        return;

    }


    // Validate email

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

        formStatus.textContent =
            "Please enter a valid email address.";

        return;

    }


    // Check WhatsApp number configuration

    if (!/^91[6-9][0-9]{9}$/.test(whatsappNumber)) {

        formStatus.textContent =
            "WhatsApp number is not configured yet. Please contact the website administrator.";

        return;

    }


    // Create WhatsApp message

    const whatsappMessage =

        "NEW ADMISSION ENQUIRY - EDUPATHWAY\n\n" +

        "Student Name: " + name + "\n" +

        "Mobile Number: " + mobile + "\n" +

        "Email Address: " + email + "\n" +

        "Preferred Admission State: " + state + "\n" +

        "Interested Course: " + course + "\n" +

        "Study Level: " + level + "\n" +

        "Additional Message: " + (message || "Not provided") + "\n\n" +

        "I would like to know more about admission opportunities.";


    // Encode message for WhatsApp

    const encodedMessage = encodeURIComponent(whatsappMessage);


    // Generate WhatsApp URL

    const whatsappURL =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodedMessage;


    // Open WhatsApp

    const whatsappWindow = window.open(
        whatsappURL,
        "_blank"
    );


    // Handle popup blocking

    if (!whatsappWindow) {

        formStatus.textContent =
            "WhatsApp could not open. Please allow pop-ups and try again.";

        return;

    }


    // Show confirmation

    formStatus.textContent =
        "Your enquiry message is ready in WhatsApp. Please review and send it.";

});

/* BACK TO TOP BUTTON */

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* WEBSITE LOADER */

window.addEventListener("load", function () {
    const pageLoader = document.getElementById("pageLoader");

    if (pageLoader) {
        pageLoader.classList.add("loader-hidden");
    }
});

/* SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll(
    ".hero, .about-section, .courses-section, .why-us-section, .admission-section"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});

/* =====================================
   STEP 16 - ACTIVE NAVIGATION ON SCROLL
===================================== */

const pageSections = document.querySelectorAll(
    "#home, #about, #courses, #why-us, #contact"
);

const navItems = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {

    let currentSection = "home";

    pageSections.forEach(function (section) {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 180) {
            currentSection = section.getAttribute("id");
        }

    });

    navItems.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();
