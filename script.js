
// ===================================
// 1. MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// ===================================
// 2. CLOSE MENU WHEN A LINK IS CLICKED
// ===================================

const navLinks = document.querySelectorAll("#nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ===================================
// 3. APPOINTMENT ENQUIRY FORM
// ===================================

const appointmentForm = document.getElementById("appointment-form");
const formMessage = document.getElementById("form-message");

appointmentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const patientName = document
        .getElementById("patient-name")
        .value.trim();

    const appointmentDate = document
        .getElementById("appointment-date")
        .value;

    const department = document
        .getElementById("department")
        .value;

    formMessage.textContent =
        `Thank you, ${patientName}! Your demonstration enquiry for ${department} on ${appointmentDate} has been received. This is not a real appointment booking.`;

    appointmentForm.reset();

});


// ===================================
// 4. AUTOMATIC FOOTER YEAR
// ===================================

document.getElementById("year").textContent =
    new Date().getFullYear();

