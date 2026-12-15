let nav_itm = document.querySelector(".nav-item");
let burger = document.querySelector(".burger");
let navLinks = document.querySelectorAll(".nav-list");

const CONTACT_ENDPOINT = "";

burger.addEventListener("click", () => {
    nav_itm.classList.toggle("active");
});

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        nav_itm.classList.remove("active");
    });
});

// ===== Close nav on click outside =====
document.addEventListener("click", (e) => {
    if (!nav_itm.contains(e.target) && !burger.contains(e.target)) {
        nav_itm.classList.remove("active");
    }
});

// ===== Theme Toggle =====
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = themeToggle.querySelector("i");

if (localStorage.getItem("theme") === "dark") {
    document.body.parentElement.setAttribute("data-theme", "dark");
    themeIcon.className = "fas fa-moon";
} else {
    document.body.parentElement.removeAttribute("data-theme");
    themeIcon.className = "fas fa-sun";
}

themeToggle.addEventListener("click", () => {
    const html = document.body.parentElement;
    if (html.getAttribute("data-theme") === "dark") {
        html.removeAttribute("data-theme");
        themeIcon.className = "fas fa-sun";
        localStorage.setItem("theme", "light");
    } else {
        html.setAttribute("data-theme", "dark");
        themeIcon.className = "fas fa-moon";
        localStorage.setItem("theme", "dark");
    }
});

// ===== Active Nav Highlight on Scroll =====
const sections = document.querySelectorAll("section[id], div[id], footer[id]");

function highlightNav() {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach(link => {
        link.classList.remove("active-link");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active-link");
        }
    });
}

window.addEventListener("scroll", highlightNav);

// ===== Back to Top Button =====
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

// ===== Scroll Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener("DOMContentLoaded", () => {
    // ===== Typed.js Hero Text =====
    if (typeof Typed !== "undefined") {
        new Typed('#element', {
            strings: ['Laravel & FastAPI backends.', 'React & Node.js apps.', 'Full Stack solutions.'],
            typeSpeed: 70,
            backSpeed: 35,
            backDelay: 1600,
            loop: true
        });
    }

    const fadeIns = document.querySelectorAll(
        ".my-info, .services > div, .skill, .timeline-card, .project-card"
    );
    fadeIns.forEach(el => {
        el.classList.add("fade-in");
        observer.observe(el);
    });

    const slideLefts = document.querySelectorAll(".my-info .about-details");
    slideLefts.forEach(el => {
        el.classList.add("slide-left");
        observer.observe(el);
    });

    const slideRights = document.querySelectorAll(".my-info .about-me");
    slideRights.forEach(el => {
        el.classList.add("slide-right");
        observer.observe(el);
    });

    const scaleIns = document.querySelectorAll(".my-service .service-title, .testimonials-title");
    scaleIns.forEach(el => {
        el.classList.add("scale-in");
        observer.observe(el);
    });

    document.querySelectorAll(".fade-in, .slide-left, .slide-right, .scale-in").forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add("visible");
        }
    });

    // ===== Skill Bars =====
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const progress = bar.getAttribute("data-progress");
                bar.style.width = progress + "%";
                skillObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll(".skill-progress").forEach(bar => {
        skillObserver.observe(bar);
    });

    // ===== FormSubmit Contact Form =====
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.querySelector(".form-status");
    const successPopup = document.getElementById("successPopup");
    const successClose = successPopup.querySelector(".success-close");
    const successProgress = successPopup.querySelector(".success-progress");
    let successTimer;

    function hideSuccessPopup() {
        clearTimeout(successTimer);
        successPopup.classList.remove("show");
        successPopup.setAttribute("aria-hidden", "true");
    }

    function showSuccessPopup() {
        clearTimeout(successTimer);
        successPopup.classList.add("show");
        successPopup.setAttribute("aria-hidden", "false");
        successProgress.style.animation = "none";
        void successProgress.offsetWidth;
        successProgress.style.animation = "";
        successTimer = setTimeout(hideSuccessPopup, 4000);
    }

    successClose.addEventListener("click", hideSuccessPopup);

    successPopup.addEventListener("click", (e) => {
        if (e.target === successPopup) hideSuccessPopup();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") hideSuccessPopup();
    });

    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector(".submit-btn");
        const originalText = btn.innerHTML;
        btn.innerHTML = "sending...";
        btn.disabled = true;
        formStatus.className = "form-status";
        formStatus.textContent = "";

        const formData = new FormData(contactForm);
        const payload = {
            name: formData.get("Name"),
            email: formData.get("Email"),
            subject: formData.get("Subject"),
            message: formData.get("Message"),
        };

        try {
            let data;
            if (CONTACT_ENDPOINT) {
                const res = await fetch(CONTACT_ENDPOINT, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain;charset=utf-8" },
                    body: JSON.stringify(payload),
                    redirect: "follow",
                });
                data = await res.json();
            } else {
                const res = await fetch("https://formsubmit.co/ajax/sabinkarki869@gmail.com", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json",
                    },
                    body: JSON.stringify({
                        ...payload,
                        _subject: "New message from portfolio contact form",
                        _template: "table",
                        _captcha: "false",
                    }),
                });
                data = await res.json();
            }
            if (data.success === "true" || data.success === true) {
                formStatus.className = "form-status success";
                formStatus.textContent = "Message sent successfully!";
                contactForm.reset();
                showSuccessPopup();
            } else {
                formStatus.className = "form-status error";
                formStatus.textContent = data.message || "Something went wrong.";
            }
        } catch {
            formStatus.className = "form-status error";
            formStatus.textContent = "Network error. Please try again.";
        } finally {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }
    });
});

// ===== Timeline Dot Animation =====
const timelineDot = document.getElementById("timelineDot");

function animateTimelineDot() {
    if (!timelineDot) return;
    const container = timelineDot.parentElement;
    const containerRect = container.getBoundingClientRect();
    const h = containerRect.height;
    const topOffset = containerRect.top;
    const winH = window.innerHeight;

    let progress = Math.max(0, Math.min(1, -topOffset / (h - winH)));
    if (topOffset >= 0) progress = 0;
    if (topOffset + h <= winH) progress = 1;

    const padding = 20;
    const dotH = 16;
    const travel = h - padding * 2 - dotH;
    timelineDot.style.top = padding + progress * travel + "px";
}

window.addEventListener("scroll", animateTimelineDot);

// ===== 3D Tilt Effect (all cards) =====
const tiltCards = document.querySelectorAll(".service-card, .timeline-card-body, .project-card");

tiltCards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-y", x * 14 + "deg");
        card.style.setProperty("--tilt-x", -y * 14 + "deg");
    });
    card.addEventListener("mouseleave", () => {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
    });
});