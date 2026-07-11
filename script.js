// PRELOADER
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hidden");
  }, 1500);
});

// NAVBAR SCROLL
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 80) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// MOBILE NAV
function toggleNav() {
  document.getElementById("navMenu").classList.toggle("open");
}

function closeNav() {
  document.getElementById("navMenu").classList.remove("open");
}

document.addEventListener("click", (e) => {
  const menu = document.getElementById("navMenu");
  const toggle = document.getElementById("navToggle");
  if (!menu.contains(e.target) && !toggle.contains(e.target)) {
    menu.classList.remove("open");
  }
});

// HERO SLIDESHOW
let currentSlide = 0;
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");

function goToSlide(index) {
  slides[currentSlide].classList.remove("active");
  dots[currentSlide].classList.remove("active");
  currentSlide = index;
  slides[currentSlide].classList.add("active");
  dots[currentSlide].classList.add("active");
}

function nextSlide() {
  const next = (currentSlide + 1) % slides.length;
  goToSlide(next);
}

setInterval(nextSlide, 5000);

// ACTIVE NAV ON SCROLL
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach(link => {
    link.style.color = "";
    if (link.getAttribute("href") === "#" + current) {
      link.style.color = "#c9a84c";
    }
  });
});

// SCROLL REVEAL
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add("visible");
      }, i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll(
  ".room-card, .amenity-card, .dining-item, .gallery-item, .pricing-card, .testimonial-card, .contact-card, .stat-item, .about-feature"
).forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});

// BACK TO TOP
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// BOOKING FORM
function submitBooking(e) {
  e.preventDefault();

  const name = document.getElementById("bname").value.trim();
  const email = document.getElementById("bemail").value.trim();
  const checkin = document.getElementById("bcheckin").value;
  const checkout = document.getElementById("bcheckout").value;
  const room = document.getElementById("broom").value;
  const msg = document.getElementById("bookingMsg");
  const btn = document.querySelector(".btn-booking");

  if (!name || !email || !checkin || !checkout || !room) {
    msg.style.color = "#ff6b6b";
    msg.innerText = "Please fill all required fields.";
    return;
  }

  if (new Date(checkout) <= new Date(checkin)) {
    msg.style.color = "#ff6b6b";
    msg.innerText = "Check-out date must be after check-in date.";
    return;
  }

  btn.innerText = "Processing...";
  btn.disabled = true;

  setTimeout(() => {
    msg.style.color = "#c9a84c";
    msg.innerText = "Thank you, " + name + "! Your reservation request has been received. We will confirm your booking at " + email + " shortly.";
    btn.innerText = "Confirm Reservation";
    btn.disabled = false;
    e.target.reset();
  }, 1500);
}

// SET MIN DATE
const today = new Date().toISOString().split("T")[0];
document.getElementById("bcheckin").min = today;
document.getElementById("bcheckout").min = today;

document.getElementById("bcheckin").addEventListener("change", function () {
  document.getElementById("bcheckout").min = this.value;
});

// SMOOTH SCROLL
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});