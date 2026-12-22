// Preloader
const preloader = document.querySelector(".preloader");
const preloaderBar = document.querySelector(".preloader-bar");
const preloaderText = document.getElementById("preloaderText");

const preloaderWords = ["Loading Portfolio", "Loading Assets", "Preparing Interface", "Almost Ready", "Welcome"];
let wordIndex = 0;

function cyclePreloaderText() {
  if (!preloaderText) return;
  preloaderText.style.opacity = "0";
  setTimeout(() => {
    wordIndex = (wordIndex + 1) % preloaderWords.length;
    preloaderText.textContent = preloaderWords[wordIndex];
    preloaderText.style.opacity = "1";
  }, 300);
}

window.addEventListener("load", () => {
  if (preloaderBar) preloaderBar.style.width = "100%";
  setTimeout(() => {
    if (preloader) preloader.classList.add("done");
  }, 2200);
});

setInterval(cyclePreloaderText, 500);

// Custom cursor animation
const cursorDot = document.querySelector(".cursor-dot");
const cursorRing = document.querySelector(".cursor-ring");

if (cursorDot && cursorRing) {
  document.body.classList.add("cursor-active");

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursorDot.style.left = `${mouseX}px`;
    cursorDot.style.top = `${mouseY}px`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    cursorRing.style.left = `${ringX}px`;
    cursorRing.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  const interactives = document.querySelectorAll("a, button, .btn, input, textarea, .project-card, .experience-card, .skill");
  interactives.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursorRing.style.width = "55px";
      cursorRing.style.height = "55px";
      cursorRing.style.background = "rgba(129, 140, 248, 0.2)";
      cursorRing.style.transform = "translate(-50%, -50%) scale(0.7)";
      cursorDot.style.transform = "translate(-50%, -50%) scale(1.6)";
    });
    el.addEventListener("mouseleave", () => {
      cursorRing.style.width = "30px";
      cursorRing.style.height = "30px";
      cursorRing.style.background = "transparent";
      cursorRing.style.transform = "translate(-50%, -50%) scale(1)";
      cursorDot.style.transform = "translate(-50%, -50%) scale(1)";
    });
  });
}

// Navbar scroll effect
const navbar = document.querySelector(".navbar");
window.addEventListener("scroll", () => {
  if (navbar) {
    if (window.scrollY > 20) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  }
});

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
  document.querySelectorAll("#nav a").forEach((a) => {
    a.addEventListener("click", () => nav.classList.remove("open"));
  });
}

// Year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Horizontal carousels (experience + projects)
document.querySelectorAll(".slider-shell").forEach((shell) => {
  const track = shell.querySelector(".horizontal-slider");
  const prev = shell.querySelector(".prev");
  const next = shell.querySelector(".next");
  if (!track || !prev || !next) return;

  const step = () => Math.min(track.clientWidth * 0.82, 620);
  prev.addEventListener("click", () =>
    track.scrollBy({ left: -step(), behavior: "smooth" })
  );
  next.addEventListener("click", () =>
    track.scrollBy({ left: step(), behavior: "smooth" })
  );

  const update = () => {
    prev.disabled = track.scrollLeft < 8;
    next.disabled =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
  };
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();

  let down = false;
  let startX = 0;
  let startScroll = 0;
  let moved = false;

  track.addEventListener("pointerdown", (e) => {
    // Only start drag-dragging from non-interactive areas so clicks on
    // links/buttons still navigate normally (pointer capture can otherwise
    // swallow the click and block the <a href>).
    if (e.target.closest("a, button, .btn")) {
      down = false;
      return;
    }
    down = true;
    moved = false;
    startX = e.clientX;
    startScroll = track.scrollLeft;
    track.classList.add("is-dragging");
    track.setPointerCapture(e.pointerId);
  });
  track.addEventListener("pointermove", (e) => {
    if (down) {
      const delta = e.clientX - startX;
      if (Math.abs(delta) > 5) moved = true;
      track.scrollLeft = startScroll - delta;
    }
  });
  const stop = () => {
    down = false;
    track.classList.remove("is-dragging");
  };
  track.addEventListener("pointerup", stop);
  track.addEventListener("pointercancel", stop);
  track.addEventListener(
    "click",
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    },
    true
  );
});

// Intersection Observer scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
);

document.querySelectorAll(".reveal, .reveal-item").forEach((el) => {
  observer.observe(el);
});

// Background music
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
if (bgMusic && musicToggle) {
  const label = musicToggle.querySelector(".music-label");
  const setState = (playing) => {
    musicToggle.classList.toggle("playing", playing);
    if (label) label.textContent = playing ? "Pause" : "Play";
    musicToggle.title = playing ? "Pause music" : "Play music";
  };

  const tryPlay = async () => {
    try {
      await bgMusic.play();
      setState(true);
      return true;
    } catch {
      setState(false);
      return false;
    }
  };

  musicToggle.addEventListener("click", async (e) => {
    e.stopPropagation();
    if (bgMusic.paused) await tryPlay();
    else { bgMusic.pause(); setState(false); }
  });

  // Attempt autoplay on first user interaction (browser policy)
  const unlock = async () => {
    if (bgMusic.paused) await tryPlay();
    document.removeEventListener("click", unlock);
    document.removeEventListener("keydown", unlock);
    document.removeEventListener("touchstart", unlock);
  };
  document.addEventListener("click", unlock);
  document.addEventListener("keydown", unlock);
  document.addEventListener("touchstart", unlock);
}

// Contact form -> backend API
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

if (form && formMsg) {
  const API_BASE = window.location.origin;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;

    formMsg.textContent = "";
    formMsg.className = "form-msg";
    btn.textContent = "Sending...";
    btn.disabled = true;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(`${API_BASE}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        formMsg.textContent = result.message || "Message sent successfully!";
        formMsg.className = "form-msg ok";
        form.reset();
      } else {
        throw new Error(result.error || "Failed to send message");
      }
    } catch (err) {
      formMsg.textContent = err.message || "Something went wrong. Try again.";
      formMsg.className = "form-msg err";
    } finally {
      btn.textContent = originalText;
      btn.disabled = false;
    }
  });
}
