/* =========================
   FLOATING EMBERS
========================= */

const emberContainer = document.getElementById("embers");

function createEmber() {
    if (!emberContainer) return;

    const ember = document.createElement("div");
    ember.classList.add("ember");

    const size = Math.random() * 3 + 1;
    const duration = Math.random() * 7 + 5;
    const delay = Math.random() * 5;
    const drift = (Math.random() - 0.5) * 180;

    ember.style.width = `${size}px`;
    ember.style.height = `${size}px`;
    ember.style.left = `${Math.random() * 100}%`;
    ember.style.animationDuration = `${duration}s`;
    ember.style.animationDelay = `${delay}s`;
    ember.style.setProperty("--drift", `${drift}px`);

    emberContainer.appendChild(ember);

    setTimeout(() => {
        ember.remove();
        createEmber();
    }, (duration + delay) * 1000);
}

/* Create initial particles */
for (let i = 0; i < 35; i++) {
    createEmber();
}


/* =========================
   MOUSE FIRE GLOW
========================= */

const glow = document.querySelector(".glow-2");

if (glow) {
    document.addEventListener("mousemove", (e) => {
        const x = e.clientX;
        const y = e.clientY;

        glow.animate(
            {
                left: `${x - 150}px`,
                top: `${y - 150}px`
            },
            {
                duration: 1800,
                fill: "forwards",
                easing: "ease-out"
            }
        );
    });
}


/* =========================
   SCROLL REVEAL
========================= */

const sections = document.querySelectorAll(".section, .contact");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    },
    {
        threshold: 0.12
    }
);

sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(30px)";
    section.style.transition = "opacity 0.9s ease, transform 0.9s ease";

    observer.observe(section);
});


/* =========================
   CHANGING HERO ROLE (TYPEWRITER)
========================= */

const changingRole = document.getElementById("changing-role");

const roles = [
    "Sarim (Expressed) — Frontend Developer & UI Designer",
    "Designing high-contrast, responsive web interfaces",
    "Translating complex ideas into fast, intuitive products",
    "Focused on precision typography, motion, and clean architecture"
];

if (changingRole) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    const TYPE_SPEED = 45;
    const DELETE_SPEED = 24;
    const HOLD_DELAY = 2200;
    const NEXT_DELAY = 400;

    function typeLoop() {
        const currentText = roles[roleIndex];

        if (isDeleting) {
            changingRole.classList.add("is-typing");
            charIndex--;
            changingRole.textContent = currentText.slice(0, charIndex);

            if (charIndex === 0) {
                isDeleting = false;
                changingRole.classList.remove("is-typing");
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(typeLoop, NEXT_DELAY);
                return;
            }

            setTimeout(typeLoop, DELETE_SPEED);
        } else {
            changingRole.classList.add("is-typing");
            charIndex++;
            changingRole.textContent = currentText.slice(0, charIndex);

            if (charIndex === currentText.length) {
                isDeleting = true;
                changingRole.classList.remove("is-typing");
                setTimeout(typeLoop, HOLD_DELAY);
                return;
            }

            setTimeout(typeLoop, TYPE_SPEED);
        }
    }

    // Hold the initial phrase briefly, then start erasing
    setTimeout(typeLoop, HOLD_DELAY);
}


/* =========================
   COPY DISCORD USERNAME
========================= */

const copyDiscordBtn = document.getElementById("copy-discord");
const discordText = document.getElementById("discord-text");

if (copyDiscordBtn && discordText) {
    copyDiscordBtn.addEventListener("click", () => {
        const handle = copyDiscordBtn.dataset.discord || "rawql";
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(handle).catch(() => {});
        }
        discordText.textContent = "Copied: rawql";
        setTimeout(() => {
            discordText.textContent = handle;
        }, 2000);
    });
}


/* =========================
   PAGE LOADER
========================= */

window.addEventListener("load", () => {
    const loader = document.getElementById("page-loader");
    if (!loader) return;

    setTimeout(() => {
        loader.classList.add("loader-hidden");

        setTimeout(() => {
            loader.remove();
        }, 800);
    }, 1400);
});


/* =========================
   SMOOTH SLIDING NAVIGATION
========================= */

function smoothScrollTo(targetY, duration = 900) {
    const startY = window.scrollY;
    const distance = targetY - startY;
    let startTime = null;

    function easeInOutCubic(t) {
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(currentTime) {
        if (startTime === null) startTime = currentTime;
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        window.scrollTo({
            top: startY + distance * easeInOutCubic(progress),
            behavior: "instant"
        });

        if (elapsed < duration) {
            requestAnimationFrame(step);
        }
    }

    requestAnimationFrame(step);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href) return;

        // Scroll to top when clicking the logo (#)
        if (href === "#") {
            e.preventDefault();
            smoothScrollTo(0, 900);
            history.pushState(null, "", "#");
            return;
        }

        const target = document.querySelector(href);
        if (!target) return;

        e.preventDefault();
        const navbar = document.querySelector(".navbar");
        const navHeight = navbar ? navbar.offsetHeight : 0;
        const targetY = target.getBoundingClientRect().top + window.scrollY - navHeight;

        smoothScrollTo(Math.max(0, targetY), 900);
        history.pushState(null, "", href);
    });
});