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
