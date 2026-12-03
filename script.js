/* ==================================
   AK MOTORDEALZ - 3D KINETIC JS
   ================================== */

// BUSINESS WHATSAPP & ADDRESS DETAILS
const whatsappNumber = "919908060986";
const businessAddress = "Plot No: 108, Block: C-04, Road No. 5, New Auto Nagar, Kanuru, Vijayawada";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const hasFinePointer = window.matchMedia("(pointer: fine)");


// 3D SHUTTER PAGE LOADER
const loader = document.getElementById("loader");

function hideLoader() {
  if (loader && !loader.classList.contains("hide")) {
    loader.classList.add("hide");
  }
}

window.addEventListener("load", () => {
  setTimeout(hideLoader, 650);
});

// Failsafe in case external fonts delay window load
setTimeout(hideLoader, 2400);


// TOAST NOTIFICATION
const toastEl = document.getElementById("toast");
let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3000);
}


// INTERACTIVE 3D Z-DEPTH TUNNEL CANVAS
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  const hero = document.getElementById("home");
  if (!canvas || !hero || prefersReducedMotion.matches) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let steerX = 0;
  let steerY = 0;
  let targetSteerX = 0;
  let targetSteerY = 0;
  let rafId = null;

  const starCount = 75;
  const maxDepth = 900;

  function createParticle(randomZ = true) {
    return {
      x: (Math.random() - 0.5) * 1600,
      y: (Math.random() - 0.5) * 1000,
      z: randomZ ? Math.random() * maxDepth + 40 : maxDepth,
      pz: maxDepth
    };
  }

  const stars = Array.from({ length: starCount }, () => createParticle(true));

  function resize() {
    width = canvas.width = hero.offsetWidth;
    height = canvas.height = hero.offsetHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    targetSteerX = ((e.clientX - rect.left) / rect.width - 0.5) * 180;
    targetSteerY = ((e.clientY - rect.top) / rect.height - 0.5) * 120;
  }, { passive: true });

  function render() {
    ctx.clearRect(0, 0, width, height);

    steerX += (targetSteerX - steerX) * 0.06;
    steerY += (targetSteerY - steerY) * 0.06;

    const cx = width * 0.52 + steerX;
    const cy = height * 0.48 + steerY;
    const focal = 340;

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      s.pz = s.z;
      s.z -= 4.2;

      if (s.z <= 12) {
        stars[i] = createParticle(false);
        continue;
      }

      const sx = cx + (s.x / s.z) * focal;
      const sy = cy + (s.y / s.z) * focal;
      const px = cx + (s.x / s.pz) * focal;
      const py = cy + (s.y / s.pz) * focal;

      if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) {
        stars[i] = createParticle(false);
        continue;
      }

      const depthFactor = 1 - s.z / maxDepth;
      const alpha = Math.min(0.85, depthFactor * 0.95);
      const radius = Math.max(0.8, depthFactor * 2.8);

      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(sx, sy);
      ctx.strokeStyle = `rgba(0, 183, 255, ${(alpha * 0.55).toFixed(2)})`;
      ctx.lineWidth = radius * 0.85;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sx, sy, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(76, 224, 255, ${alpha.toFixed(2)})`;
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(render);
  }

  const heroVisibility = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !rafId) {
        rafId = window.requestAnimationFrame(render);
      } else if (!entry.isIntersecting && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    });
  }, { threshold: 0.05 });

  heroVisibility.observe(hero);
}

initHeroCanvas();


// INTERACTIVE 3D TILT & SPECULAR GLARE
function init3DTilt() {
  if (!hasFinePointer.matches || prefersReducedMotion.matches) return;

  document.querySelectorAll("[data-tilt]").forEach(el => {
    const maxTilt = parseFloat(el.dataset.tiltMax) || 10;

    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;

      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);

      el.style.transition = "transform 0.08s ease-out";
      el.style.transform =
        `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;

      el.style.setProperty("--glare-x", (px * 100).toFixed(1) + "%");
      el.style.setProperty("--glare-y", (py * 100).toFixed(1) + "%");
    });

    el.addEventListener("mouseleave", () => {
      el.style.transition = "transform 0.55s cubic-bezier(.22,1,.36,1)";
      el.style.transform = "";
    });
  });
}

init3DTilt();


// 3D FLIP CARDS TOUCH / CLICK SUPPORT
document.querySelectorAll(".material-flip").forEach(card => {
  card.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    card.classList.toggle("flipped");
  });
});


// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMobileMenu() {
  navLinks.classList.remove("open");
  menuToggle.textContent = "☰";
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open menu");
}

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");

  menuToggle.textContent = isOpen ? "✕" : "☰";
  menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", closeMobileMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    closeMobileMenu();
  }
});


// STAGGERED 3D SCROLL REVEAL ANIMATIONS
document.querySelectorAll(".stagger-group").forEach(group => {
  const items = group.querySelectorAll(".reveal");
  items.forEach((item, index) => {
    item.dataset.staggerDelay = `${Math.min(index * 95, 475)}ms`;
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el = entry.target;
    const delay = el.dataset.staggerDelay;

    if (delay && !prefersReducedMotion.matches) {
      el.style.transitionDelay = delay;
      setTimeout(() => {
        el.style.transitionDelay = "0ms";
      }, 1050);
    }

    el.classList.add("show");
    revealObserver.unobserve(el);
  });
}, {
  threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});


// SPARE PARTS CATEGORY FILTER
const filterButtons = document.querySelectorAll(".filter-btn");
const partCards = document.querySelectorAll(".part-card");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;

    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    let visibleIndex = 0;

    partCards.forEach(card => {
      const matches = filter === "all" || card.dataset.category === filter;

      card.classList.remove("part-animate-in");
      card.style.animationDelay = "";

      if (matches) {
        card.classList.remove("is-hidden");
        card.classList.add("show");

        if (!prefersReducedMotion.matches) {
          void card.offsetWidth;
          card.style.animationDelay = `${visibleIndex * 70}ms`;
          card.classList.add("part-animate-in");
        }
        visibleIndex++;
      } else {
        card.classList.add("is-hidden");
      }
    });
  });
});


// FOOTER YEAR
document.getElementById("year").textContent = new Date().getFullYear();


// COPY ADDRESS BUTTON
const copyAddrBtn = document.getElementById("copyAddrBtn");

if (copyAddrBtn) {
  copyAddrBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(businessAddress);
      showToast("Address copied to clipboard!");
    } catch {
      showToast(businessAddress);
    }
  });
}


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

    showToast("Opening WhatsApp for " + part + "...");
    sendWhatsApp(message);
  });
});


// PRE-SELECT REQUIREMENT FROM SERVICE / CTA LINKS
const serviceSelect = document.getElementById("service");
const contactForm = document.getElementById("contactForm");

document.querySelectorAll("[data-service]").forEach(trigger => {
  trigger.addEventListener("click", () => {
    const targetService = trigger.dataset.service;
    if (!serviceSelect || !targetService) return;

    serviceSelect.value = targetService;

    if (contactForm) {
      contactForm.classList.remove("highlight-flash");
      void contactForm.offsetWidth;
      contactForm.classList.add("highlight-flash");
      setTimeout(() => {
        contactForm.classList.remove("highlight-flash");
      }, 1600);
    }

    showToast("Selected: " + targetService);
  });
});


// PHONE INPUT LIVE DIGIT COUNTER
const phoneInput = document.getElementById("phone");
const phoneHint = document.getElementById("phoneHint");

if (phoneInput && phoneHint) {
  phoneInput.addEventListener("input", () => {
    const digits = phoneInput.value.replace(/\D/g, "").slice(0, 10);
    phoneInput.value = digits;

    phoneHint.textContent = digits.length + "/10";
    phoneHint.classList.toggle("valid", digits.length === 10);
  });
}


// CONTACT FORM SUBMISSION
contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (!contactForm.reportValidity()) {
    return;
  }

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const carModel = document.getElementById("carModel").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!/^[0-9]{10}$/.test(phone)) {
    showToast("Please enter a valid 10-digit mobile number.");
    phoneInput.focus();
    return;
  }

  const enquiry =
    "NEW ENQUIRY - AK MOTORDEALZ\n\n" +
    "Customer Name: " + name + "\n" +
    "Customer Mobile: " + phone + "\n" +
    "Requirement: " + service + "\n" +
    "Car Model / Part: " + (carModel || "Not provided") + "\n" +
    "Message: " + message + "\n\n" +
    "Business: AK MOTORDEALZ (Dealers in Car Scraping)\n" +
    "Location: " + businessAddress + "\n\n" +
    "Thank you!";

  showToast("Opening WhatsApp with your enquiry...");
  sendWhatsApp(enquiry);
});


// SCROLL EFFECTS: PROGRESS BAR, TOP RING, HEADER, BACK TO TOP, SCROLLSPY
const header = document.getElementById("header");
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const topRingFill = document.getElementById("topRingFill");
const ringCircumference = 132;
const navSectionLinks = document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-contact)');
const trackedSections = Array.from(navSectionLinks)
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

let scrollTicking = false;

function updateOnScroll() {
  const scrollY = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;

  if (scrollProgress) {
    scrollProgress.style.width = (ratio * 100).toFixed(2) + "%";
  }

  if (topRingFill) {
    topRingFill.style.strokeDashoffset = (ringCircumference * (1 - ratio)).toFixed(1);
  }

  if (header) {
    header.classList.toggle("scrolled", scrollY > 50);
  }

  if (backToTop) {
    backToTop.classList.toggle("show", scrollY > 450);
  }

  const probeY = scrollY + 140;
  let currentId = "home";

  trackedSections.forEach(section => {
    if (probeY >= section.offsetTop) {
      currentId = section.id;
    }
  });

  navSectionLinks.forEach(link => {
    const isActive = link.getAttribute("href") === "#" + currentId;
    link.classList.toggle("active", isActive);
  });

  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateOnScroll);
    scrollTicking = true;
  }
}, { passive: true });

if (backToTop) {
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion.matches ? "auto" : "smooth" });
  });
}

updateOnScroll();
