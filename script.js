
/* ==================================
   AK MOTORDEALZ - WEBSITE JAVASCRIPT
   ================================== */

// BUSINESS WHATSAPP NUMBER
const whatsappNumber = "919515958686";


// PAGE LOADER
window.addEventListener("load", () => {

  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hide");
  }, 600);

});


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");

  menuToggle.textContent = isOpen ? "✕" : "☰";

  menuToggle.setAttribute(
    "aria-expanded",
    isOpen ? "true" : "false"
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close menu" : "Open menu"
  );

});


// CLOSE MOBILE MENU AFTER CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("open");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Open menu");

  });

});


// SCROLL REVEAL ANIMATIONS
const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      entry.target.classList.add("show");

      observer.unobserve(entry.target);

    }

  });

}, {
  threshold: 0.12
});


document.querySelectorAll(".reveal").forEach(element => {
  observer.observe(element);
});


// FOOTER YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();


// WHATSAPP FUNCTION
function sendWhatsApp(message) {

  const url =
    "https://wa.me/" +
    whatsappNumber +
    "?text=" +
    encodeURIComponent(message);

  window.open(url, "_blank", "noopener,noreferrer");

}


// SPARE PARTS ENQUIRY
document.querySelectorAll(".part-btn").forEach(button => {

  button.addEventListener("click", () => {

    const part = button.dataset.part;

    const message =
      "HELLO AK MOTORDEALZ!\n\n" +
      "I am looking for: " + part + "\n\n" +
      "Please share availability and price details.\n\n" +
      "Thank you.";

    sendWhatsApp(message);

  });

});


// CONTACT FORM
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

  event.preventDefault();

  if (!contactForm.reportValidity()) {
    return;
  }

  const name =
    document.getElementById("name").value.trim();

  const phone =
    document.getElementById("phone").value.trim();

  const service =
    document.getElementById("service").value;

  const carModel =
    document.getElementById("carModel").value.trim();

  const message =
    document.getElementById("message").value.trim();


  // PHONE NUMBER VALIDATION
  if (!/^[0-9]{10}$/.test(phone)) {

    alert("Please enter a valid 10-digit mobile number.");

    return;

  }


  // PREPARE WHATSAPP MESSAGE
  const enquiry =

    "NEW ENQUIRY - AK MOTORDEALZ\n\n" +

    "Customer Name: " + name + "\n" +

    "Customer Mobile: " + phone + "\n" +

    "Requirement: " + service + "\n" +

    "Car Model / Part: " +
    (carModel || "Not provided") + "\n" +

    "Message: " + message + "\n\n" +

    "Business: AK MOTORDEALZ\n" +

    "Location: New Autonagar, Vijayawada\n\n" +

    "Thank you!";


  // OPEN WHATSAPP
  sendWhatsApp(enquiry);

});


// HEADER SHADOW ON SCROLL
window.addEventListener("scroll", () => {

  const header = document.querySelector(".header");

  if (window.scrollY > 50) {

    header.style.boxShadow =
      "0 5px 25px rgba(0,0,0,0.12)";

  } else {

    header.style.boxShadow =
      "0 3px 25px rgba(0,0,0,0.07)";

  }

});
