// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (navbar) {
    if (window.scrollY > 20) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");

if (hamburger && mobileMenu) {
  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("active");
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburger.classList.remove("active");
    });
  });
}

// ===== SMOOTH SCROLL FOR INTERNAL LINKS =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();

      const navbarHeight = navbar ? navbar.offsetHeight : 0;
      const targetPosition =
        target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ===== ENQUIRY FORM HANDLER =====
const enquiryBtn = document.querySelector(".admission-card .btn-primary");

function handleEnquiry() {
  const formInputs = document.querySelectorAll(".admission-card .form-input");

  if (!formInputs.length) return;

  const name = formInputs[0]?.value.trim() || "";
  const phone = formInputs[1]?.value.trim() || "";
  const email = formInputs[2]?.value.trim() || "";
  const program = formInputs[3]?.value.trim() || "";
  const message = formInputs[4]?.value.trim() || "";

  if (!name || !phone) {
    alert("Please fill in your full name and phone number.");
    return;
  }

  alert(
    `Thank you, ${name}! Your enquiry has been submitted successfully.\n\nPhone: ${phone}` +
      (email ? `\nEmail: ${email}` : "") +
      (program ? `\nProgram: ${program}` : "") +
      (message ? `\nMessage: ${message}` : "") +
      `\n\nOur admission team will contact you shortly.\nFor immediate assistance, call: 7842197369 / 8328070025`
  );

  formInputs.forEach((input) => {
    if (input.tagName === "SELECT") {
      input.selectedIndex = 0;
    } else {
      input.value = "";
    }
  });
}

if (enquiryBtn) {
  enquiryBtn.addEventListener("click", handleEnquiry);
}

// ===== INTERSECTION OBSERVER ANIMATION =====
const animatedElements = document.querySelectorAll(
  ".facility-card, .contact-card, .specialization-card, .value-item, .step, .program-card, .about-card-main, .admission-card, .contact-card, .footer-grid > div"
);

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

animatedElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(24px)";
  el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
  observer.observe(el);
});

// ===== OPTIONAL: CLOSE MOBILE MENU WHEN CLICKING OUTSIDE =====
document.addEventListener("click", (e) => {
  if (
    mobileMenu &&
    hamburger &&
    mobileMenu.classList.contains("open") &&
    !mobileMenu.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    mobileMenu.classList.remove("open");
    hamburger.classList.remove("active");
  }
});