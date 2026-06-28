/**
 * Nityam Singh Thakur - Portfolio UI Interactions
 * Powered by GSAP & ScrollTrigger
 */

document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    initPreloader();
    initNavbarEffects();
    initTypewriter();
    initTiltEffects();
    initScrollAnimations();
    initFormHandling();
});

/* ==========================================================================
   1. Preloader
   ========================================================================== */
function initPreloader() {
    const preloader    = document.getElementById("preloader");
    const progressBar  = document.getElementById("loader-progress");
    const pctText      = document.getElementById("loader-percentage");
    if (!preloader) return;

    let width = 0;
    const interval = setInterval(() => {
        width += Math.floor(Math.random() * 8) + 4;
        if (width >= 100) {
            width = 100;
            clearInterval(interval);
            gsap.timeline()
                .to(progressBar, { width: "100%", duration: 0.1 })
                .to(preloader, {
                    opacity: 0, duration: 0.6, ease: "power2.out",
                    onComplete: () => {
                        preloader.style.display = "none";
                        startHeroAnimations();
                    }
                });
        }
        if (progressBar) progressBar.style.width = width + "%";
        if (pctText) pctText.textContent = width + "%";
    }, 30);
}

function startHeroAnimations() {
    const tl = gsap.timeline();

    tl.fromTo(".navbar",          { y: -50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" })
      .fromTo(".hero-title",      { y: 30, opacity: 0 },  { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }, "-=0.4")
      .fromTo(".hero-subtitle",   { y: 20, opacity: 0 },  { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.5")
      .fromTo(".hero-desc",       { y: 20, opacity: 0 },  { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.5")
      .fromTo(".hero-actions",    { y: 20, opacity: 0 },  { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.5")
      .fromTo(".profile-frame",   { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.0, ease: "back.out(1.2)" }, "-=0.6")
      .fromTo(".scroll-down-hint",{ opacity: 0 },          { opacity: 1, duration: 0.8 }, "-=0.4");
}

/* ==========================================================================
   2. Navbar Scroll & Active Link Observer
   ========================================================================== */
function initNavbarEffects() {
    const navbar    = document.getElementById("navbar");
    const hamburger = document.getElementById("hamburger-menu");
    const navMenu   = document.getElementById("nav-menu");
    const navLinks  = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {
        if (navbar) navbar.classList.toggle("navbar-scrolled", window.scrollY > 50);
        const scrolled = (document.documentElement.scrollTop / (document.documentElement.scrollHeight - document.documentElement.clientHeight)) * 100;
        const bar = document.getElementById("scroll-progress");
        if (bar) bar.style.width = scrolled + "%";
    });

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("open");
        });
        navLinks.forEach(link => link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("open");
        }));
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute("id");
                navLinks.forEach(link => {
                    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
                });
            }
        });
    }, { root: null, rootMargin: "-30% 0px -30% 0px", threshold: 0.1 });

    document.querySelectorAll("section[id]").forEach(s => observer.observe(s));
}

/* ==========================================================================
   3. Typewriter Effect
   ========================================================================== */
function initTypewriter() {
    const el = document.getElementById("typing-text");
    if (!el) return;

    const phrases = [
        "Second-Year B.Tech CSE Student",
        "Aspiring Frontend & Backend Developer",
        "Data Science Undergrad",
        "DSAC Club PR Lead"
    ];

    let pi = 0, ci = 0, deleting = false, delay = 100;

    function type() {
        const phrase = phrases[pi];
        el.textContent = deleting ? phrase.substring(0, ci - 1) : phrase.substring(0, ci + 1);
        deleting ? ci-- : ci++;
        delay = deleting ? 50 : 100;

        if (!deleting && ci === phrase.length)   { delay = 2200; deleting = true; }
        else if (deleting && ci === 0)            { deleting = false; pi = (pi + 1) % phrases.length; delay = 500; }

        setTimeout(type, delay);
    }
    setTimeout(type, 1500);
}

/* ==========================================================================
   4. 3D Card Hover Tilts
   ========================================================================== */
function initTiltEffects() {
    document.querySelectorAll(".skill-pill, .project-card, .profile-card-glass, .stat-card, .about-card").forEach(card => {
        card.addEventListener("mousemove", (e) => {
            const r = card.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2;
            const y = e.clientY - r.top  - r.height / 2;
            const max = 6;
            card.style.transform = `rotateX(${-(y / (r.height / 2)) * max}deg) rotateY(${(x / (r.width / 2)) * max}deg) translateY(-4px)`;

            const glow = card.querySelector(".card-glow, .card-inner-glow");
            if (glow) {
                glow.style.background = `radial-gradient(circle at ${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%, rgba(208,255,113,0.06) 0%, transparent 60%)`;
            }
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "rotateX(0deg) rotateY(0deg) translateY(0px)";
            const glow = card.querySelector(".card-glow, .card-inner-glow");
            if (glow) glow.style.background = "";
        });
    });
}

/* ==========================================================================
   5. Scroll Trigger Reveals & Stat Counters
   ========================================================================== */
function initScrollAnimations() {
    document.querySelectorAll(".reveal-el").forEach(el => {
        gsap.fromTo(el,
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" }
            }
        );
    });

    document.querySelectorAll(".journey-item").forEach(item => {
        gsap.fromTo(item.querySelector(".journey-node"),
            { scale: 0.6, backgroundColor: "transparent" },
            { scale: 1.0, backgroundColor: "var(--color-primary)",
              scrollTrigger: { trigger: item, start: "top 80%", toggleActions: "play none none reverse" }
            }
        );
    });

    document.querySelectorAll(".counter-num, .stat-number").forEach(counter => {
        const target = parseInt(counter.getAttribute("data-val") || counter.getAttribute("data-target"), 10);
        gsap.fromTo(counter,
            { textContent: "0" },
            { textContent: target, duration: 1.8, ease: "power2.out", snap: { textContent: 1 },
              scrollTrigger: { trigger: counter, start: "top 90%", toggleActions: "play none none none" }
            }
        );
    });
}

/* ==========================================================================
   6. Contact Form
   ========================================================================== */
function initFormHandling() {
    const form      = document.getElementById("portfolio-contact-form");
    const statusBox = document.getElementById("form-status");
    const submitBtn = document.getElementById("form-submit-btn");
    if (!form || !statusBox || !submitBtn) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name    = document.getElementById("form-name");
        const email   = document.getElementById("form-email");
        const subject = document.getElementById("form-subject");
        const message = document.getElementById("form-message");

        if (!name.value.trim() || !email.value.trim() || !subject.value.trim() || !message.value.trim()) {
            showStatus("All fields are required.", "error"); return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
            showStatus("Please enter a valid email address.", "error"); return;
        }

        submitBtn.disabled = true;
        const orig = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span class="btn-text">Sending...</span> <i class="fa-solid fa-circle-notch fa-spin icon-btn"></i>`;
        statusBox.style.display = "none";

        setTimeout(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = orig;
            showStatus("Message sent! I'll get back to you soon 🚀", "success");
            form.reset();
        }, 1500);
    });

    function showStatus(msg, type) {
        statusBox.textContent = msg;
        statusBox.className = `form-status ${type}`;
        statusBox.style.display = "block";
    }
}
