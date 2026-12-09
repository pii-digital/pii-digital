
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label",
        isOpen ? "Close navigation" : "Open navigation");

    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// CLOSE MENU WHEN A LINK IS CLICKED

document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();

// CONTACT FORM


// CONTACT FORM - WHATSAPP

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const message = document.getElementById("message").value.trim();

    // Replace with your business WhatsApp number
    const phone = "254726947542";

    const enquiry =
        "NEW PROJECT ENQUIRY - PII DIGITAL\n\n" +
        "Name: " + name + "\n" +
        "Email: " + email + "\n" +
        "Service: " + service + "\n" +
        "Message: " + message;

    const whatsappURL =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(enquiry);

    window.open(whatsappURL, "_blank");
});
