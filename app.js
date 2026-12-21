const PROJECTS = [
  { id: 1, category: "interior", title: "Cobalt Blue Shelving & Brush", src: "assets/698bd2_00c7739884b24a409c8edf29cfffeff5~mv2.png" },
  { id: 2, category: "interior", title: "Forest Green Living Room", src: "assets/698bd2_5e444b23759d41bcbaad6dbe205cacb1~mv2.png" },
  { id: 3, category: "interior", title: "Warm Taupe Bench Corner", src: "assets/698bd2_5f92acd299964600ae4d174c23d88e85~mv2.png" },
  { id: 4, category: "interior", title: "Emerald Wall Shelving", src: "assets/698bd2_6c0d04efc89d4c4c93f7e1dba2d91848~mv2.png" },
  { id: 5, category: "interior", title: "Ochre Lounge & Teal Sofa", src: "assets/698bd2_6cf9b59236f3415f9a227005e2dab562~mv2.png" },
  { id: 6, category: "interior", title: "Umber & Sand Wall Sconce", src: "assets/698bd2_8c7e956f98b046b9a30bac5bbee576b8~mv2.png" },
  { id: 7, category: "interior", title: "Navy Paneling & Velvet Armchair", src: "assets/698bd2_8da5c31836a44b78bfaf9f7f6e609404~mv2.png" },
  { id: 8, category: "interior", title: "Slate Blue Leather Chair", src: "assets/698bd2_9ef97b362ad541478f428fa735eceb41~mv2.png" },
  { id: 9, category: "interior", title: "Terracotta & Slate Circle Mural", src: "assets/698bd2_10b270f87b6f4e0aaa6493a885c599fd~mv2.png" },
  { id: 10, category: "consultation", title: "Paint Tins & Fan Deck", src: "assets/698bd2_13dae5c3abc94beab17122731c576e26~mv2.png" },
  { id: 11, category: "interior", title: "Color-Blocked Blue Accent Wall", src: "assets/698bd2_26d73afe9d604c1d9e600279df462078~mv2.png" },
  { id: 12, category: "exterior", title: "Brick Facade Ladder Prep", src: "assets/698bd2_34a6d0f96a794223a2bf4565d4f07961~mv2.jpg" },
  { id: 13, category: "interior", title: "Olive Wall & Framed Floral Art", src: "assets/698bd2_43acd0dec5704e9ba2c86cef53bd4007~mv2.png" },
  { id: 14, category: "interior", title: "Sage Baseboard & Oak Cabinet", src: "assets/698bd2_59dd57e004f24bd596d8eb90ae7e46e1~mv2.png" },
  { id: 15, category: "consultation", title: "Swatch Planning & Clipboard", src: "assets/698bd2_74d85c28126f4d6cb763c93f02ce4c85~mv2.png" },
  { id: 16, category: "interior", title: "Teal Slatted Wall & Plinths", src: "assets/698bd2_79f9aa4408de4502a0d64b9a2a2dd902~mv2.png" },
  { id: 17, category: "exterior", title: "Brick Exterior Front Elevation", src: "assets/698bd2_89de1ae3e2ea449f8c7bb2c8025b0dbe~mv2.jpg" },
  { id: 18, category: "interior", title: "Charcoal Wall & Floating Shelves", src: "assets/698bd2_153caba96f7c46369d1ac3bff83f2af3~mv2.png" },
  { id: 19, category: "interior", title: "Geometric Charcoal & Sage Wall", src: "assets/698bd2_1249e9b769f449f99df5af3f8b92bc6a~mv2.png" },
  { id: 20, category: "interior", title: "Botanical Green Sofa Wall", src: "assets/698bd2_4371c28f2f1049bc909073dbd628c393~mv2.png" },
  { id: 21, category: "interior", title: "Sky Blue Wall & Navy Chest", src: "assets/698bd2_7622ea840ebb41f79a76e31a60ae8706~mv2.png" },
  { id: 22, category: "interior", title: "Diagonal Stone, Taupe & Slate Bedroom", src: "assets/698bd2_171079fe196b4a66909a13b095657aa6~mv2.png" },
  { id: 23, category: "interior", title: "Emerald & Cobalt Hallway Trim", src: "assets/698bd2_270086eea5e84a25958784221cf4f7d0~mv2.jpg" },
  { id: 24, category: "interior", title: "Plum Diamond Accent Wall", src: "assets/698bd2_a373ab0b08734e09bc18cfc41a8fd112~mv2.png" },
  { id: 25, category: "consultation", title: "Wall Swatch Grid & Ladder", src: "assets/698bd2_ace4f6fbd2c94fab90c1ee3d9f032c57~mv2.png" },
  { id: 26, category: "interior", title: "Steel Blue Trim & Wooden Ladder", src: "assets/698bd2_b5d0a576202f4f9faec7cc492bcd0995~mv2.png" },
  { id: 27, category: "interior", title: "Burgundy & Mauve Architectural Corner", src: "assets/698bd2_b45f47acb2894cec8fd1e778cc72cfdb~mv2.png" },
  { id: 28, category: "interior", title: "Mustard & Slate Color-Block Ceramics", src: "assets/698bd2_bfbceac81f744be2880e9d3f759b78df~mv2.png" },
  { id: 29, category: "interior", title: "Stairway Dado & Terracotta Shelf", src: "assets/698bd2_cc0dd6d5f0d84f24ae6aac60365ed7aa~mv2.png" },
  { id: 30, category: "interior", title: "Aqua Shelf & Turned Wood Bowl", src: "assets/698bd2_dda16075ac134791a62b05ed942f84e4~mv2.png" },
  { id: 31, category: "consultation", title: "Fan Deck Selection & Pencils", src: "assets/698bd2_dea685c9e86c424892ea2f3026ddd950~mv2.png" },
  { id: 32, category: "consultation", title: "Foam Roller, Brush & Swatches", src: "assets/698bd2_e4d27ab204334f82b1a83751d62c5c38~mv2.png" },
  { id: 33, category: "interior", title: "Paneled Navy Wall & Amber Sofa", src: "assets/698bd2_f6e96f052ba94892996ddbef594256a1~mv2.png" },
  { id: 34, category: "interior", title: "Textured Sage Kitchen & Kettle", src: "assets/698bd2_f17fc551a8b0448f8926c032de50e6fe~mv2.png" },
  { id: 35, category: "interior", title: "Aubergine Paneling & Rust Chair", src: "assets/698bd2_f47b5e3e7f3c4f3690045d00c46bebb7~mv2.png" },
  { id: 36, category: "interior", title: "Teal Feature Wall & Mustard Seating", src: "assets/698bd2_f290d5402e574417bbff1332e5636bd7~mv2.png" },
  { id: 37, category: "consultation", title: "Floorplans & Blue Paint Chips", src: "assets/698bd2_fe404c7703bb49a6afb2c0daec885f5d~mv2.png" },
];

const INITIAL_REVIEWS = [
  { author: "Colin & Sarah Jones (2024)", rating: 5, year: "2024", text: "Georgi did an amazing job redecorating our living room and worked around replastering delays." },
  { author: "Richard (2024)", rating: 5, year: "2024", text: "Really appreciated Georgi's reliable, clean service redecorating our hallway." },
  { author: "Al (2024)", rating: 5, year: "2024", text: "Quick, clean, tidy, and an honest quote ahead of new carpets." },
  { author: "Jasmine Shoker (2023)", rating: 5, year: "2023", text: "Fresh, bright cottage exterior transformation completed to a high standard." },
];

const STORAGE_KEY = "gpaintings_reviews_v1";
const CONTACT_NOTIFY_EMAIL = "spartak.av100@gmail.com";
const WEB3FORMS_ACCESS_KEY = "52713734-1338-4b94-9247-2e6b3e97ff52";

function isPublishableReview(review) {
  const rating = Number(review?.rating);
  return Number.isFinite(rating) && rating >= 4 && Boolean(String(review?.text || "").trim());
}

function loadReviews() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...INITIAL_REVIEWS];
    const saved = JSON.parse(raw);
    if (Array.isArray(saved)) {
      const publishable = saved.filter(isPublishableReview);
      if (publishable.length) return publishable;
    }
  } catch (err) {
    console.warn("Could not parse saved reviews, resetting:", err);
  }
  return [...INITIAL_REVIEWS];
}

let allReviews = loadReviews();
let activeFilter = "all";
let showAllReviews = false;
let lightboxIndex = 0;

const galleryGrid = document.getElementById("gallery-grid");
const galleryCount = document.getElementById("gallery-count");
const filterButtons = document.querySelectorAll("#gallery .filter-btn");
const reviewsList = document.getElementById("reviews-list");
const reviewsCount = document.getElementById("reviews-count");
const toggleReviewsBtn = document.getElementById("toggle-reviews-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");

const certModal = document.getElementById("cert-modal");

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function getFilteredProjects() {
  if (activeFilter === "all") return PROJECTS;
  return PROJECTS.filter((item) => item.category === activeFilter);
}

function renderGallery() {
  if (!galleryGrid) return;
  const items = getFilteredProjects();
  if (galleryCount) {
    galleryCount.textContent = `Showing ${items.length} of ${PROJECTS.length} photos`;
  }
  galleryGrid.innerHTML = "";

  if (!items.length) {
    galleryGrid.innerHTML = `<p class="text-sm text-slate-500 col-span-full">No projects match this filter.</p>`;
    return;
  }

  items.forEach((item, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "gallery-card text-left";
    card.innerHTML = `
      <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy" />
      <div class="p-3.5 flex items-center justify-between gap-2">
        <span class="font-medium text-sm truncate">${escapeHtml(item.title)}</span>
        <span class="text-xs uppercase text-slate-500 shrink-0">${escapeHtml(item.category)}</span>
      </div>
    `;
    card.addEventListener("click", () => openLightbox(index));
    galleryGrid.appendChild(card);
  });
}

function openLightbox(index) {
  const items = getFilteredProjects();
  if (!items.length || !lightbox || !lightboxImg) return;
  lightboxIndex = (index + items.length) % items.length;
  const current = items[lightboxIndex];
  lightboxImg.src = current.src;
  lightboxImg.alt = current.title;
  if (lightboxCaption) lightboxCaption.textContent = current.title;
  if (lightboxCounter) lightboxCounter.textContent = `${lightboxIndex + 1} / ${items.length}`;
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  if (lightbox) lightbox.classList.add("hidden");
}

function renderReviews() {
  if (!reviewsList) return;
  const visible = showAllReviews ? allReviews : allReviews.slice(0, 2);
  if (reviewsCount) {
    reviewsCount.textContent = `${allReviews.length} verified & submitted reviews`;
  }
  reviewsList.innerHTML = visible
    .map(
      (r) => `
      <blockquote class="p-5 rounded-xl bg-slate-50 border border-slate-200">
        <div class="flex items-center justify-between text-xs font-semibold text-amber-700 mb-2">
          <span>${"★".repeat(Math.min(5, Math.max(1, Number(r.rating) || 5)))}</span>
          <span class="text-slate-400">${escapeHtml(r.year || "")}</span>
        </div>
        <p class="text-sm text-slate-700">"${escapeHtml(r.text)}"</p>
        <footer class="mt-3 text-xs font-semibold text-slate-500">${escapeHtml(r.author)}</footer>
      </blockquote>
    `
    )
    .join("");
  if (toggleReviewsBtn) {
    toggleReviewsBtn.textContent = showAllReviews
      ? "Show fewer reviews"
      : `Show all reviews (${allReviews.length})`;
  }
}

async function sendWeb3FormsPayload(payload) {
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const result = await response.json().catch(() => ({}));
  return response.ok && Boolean(result.success);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter || "all";
    filterButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
    renderGallery();
  });
});

if (toggleReviewsBtn) {
  toggleReviewsBtn.addEventListener("click", () => {
    showAllReviews = !showAllReviews;
    renderReviews();
  });
}

document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev")?.addEventListener("click", () => openLightbox(lightboxIndex - 1));
document.getElementById("lightbox-next")?.addEventListener("click", () => openLightbox(lightboxIndex + 1));
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.getElementById("open-cert-btn")?.addEventListener("click", () => certModal?.classList.remove("hidden"));
document.getElementById("cert-close")?.addEventListener("click", () => certModal?.classList.add("hidden"));
certModal?.addEventListener("click", (e) => {
  if (e.target === certModal) certModal.classList.add("hidden");
});

document.addEventListener("keydown", (e) => {
  if (lightbox && !lightbox.classList.contains("hidden")) {
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
  } else if (certModal && !certModal.classList.contains("hidden") && e.key === "Escape") {
    certModal.classList.add("hidden");
  }
});

// Map / Satellite view toggle
const mapFrame = document.getElementById("location-map-frame");
const mapViewButtons = document.querySelectorAll(".map-view-btn");
const MAP_COORDS = "52.6717884,-2.3714446";

mapViewButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const view = btn.dataset.mapView === "k" ? "k" : "m";
    if (mapFrame) {
      mapFrame.src = `https://maps.google.com/maps?q=${MAP_COORDS}&t=${view}&z=15&ie=UTF8&iwloc=&output=embed`;
    }
    mapViewButtons.forEach((b) => {
      const active = b === btn;
      b.setAttribute("aria-pressed", String(active));
      b.classList.toggle("bg-slate-900", active);
      b.classList.toggle("text-white", active);
      b.classList.toggle("text-slate-700", !active);
    });
  });
});

const feedbackForm = document.getElementById("feedback-form");
const feedbackStatus = document.getElementById("feedback-status");

feedbackForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(feedbackForm);
  const reviewer = String(data.get("reviewer") || "").trim();
  const rating = Math.min(5, Math.max(1, Number(data.get("rating") || 5)));
  const year = String(data.get("year") || new Date().getFullYear()).trim();
  const text = String(data.get("review") || "").trim();

  if (!reviewer || !text || !feedbackStatus) return;

  const submitBtn = feedbackForm.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  const entry = { author: `${reviewer} (${year})`, rating, year, text };
  const shouldPublishLocally = rating >= 4;

  if (shouldPublishLocally) {
    allReviews = [entry, ...allReviews.filter(isPublishableReview)];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allReviews));
    } catch {}
    showAllReviews = true;
    renderReviews();
  }

  try {
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      const mailtoHref =
        `mailto:${encodeURIComponent(CONTACT_NOTIFY_EMAIL)}` +
        `?subject=${encodeURIComponent(`New Client Feedback (${rating}/5) from ${reviewer}`)}` +
        `&body=${encodeURIComponent(`Reviewer: ${reviewer}\nRating: ${rating} / 5\nYear: ${year}\n\n${text}`)}`;
      window.location.href = mailtoHref;
      feedbackStatus.textContent = shouldPublishLocally
        ? `Add your Web3Forms key in app.js for automatic email to ${CONTACT_NOTIFY_EMAIL}.`
        : `Thanks—opened your mail app to ${CONTACT_NOTIFY_EMAIL} for private review (only 4–5★ reviews are published automatically).`;
      feedbackStatus.className = "text-sm font-medium text-amber-700";
      feedbackStatus.classList.remove("hidden");
      feedbackForm.reset();
      return;
    }

    const sent = await sendWeb3FormsPayload({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `New Client Feedback (${rating}/5) from ${reviewer}`,
      from_name: reviewer,
      recipient_note: CONTACT_NOTIFY_EMAIL,
      submission_type: "feedback",
      reviewer,
      rating: `${rating} / 5`,
      year,
      review: text,
    });

    if (!sent) {
      feedbackStatus.textContent = shouldPublishLocally
        ? `Feedback saved locally, but email delivery to ${CONTACT_NOTIFY_EMAIL} failed.`
        : `Email delivery to ${CONTACT_NOTIFY_EMAIL} failed; feedback was not published.`;
      feedbackStatus.className = "text-sm font-medium text-rose-700";
      feedbackStatus.classList.remove("hidden");
      return;
    }

    if (shouldPublishLocally) {
      feedbackStatus.textContent = "";
      feedbackStatus.classList.add("hidden");
    } else {
      feedbackStatus.textContent = `Thanks—your feedback was emailed to ${CONTACT_NOTIFY_EMAIL} for private review (only 4–5★ reviews are published automatically).`;
      feedbackStatus.className = "text-sm font-medium text-emerald-700";
      feedbackStatus.classList.remove("hidden");
    }
    feedbackForm.reset();
  } catch {
    feedbackStatus.textContent = shouldPublishLocally
      ? `Feedback saved locally, but a network error prevented emailing ${CONTACT_NOTIFY_EMAIL}.`
      : `Network error prevented emailing ${CONTACT_NOTIFY_EMAIL}; feedback was not published.`;
    feedbackStatus.className = "text-sm font-medium text-rose-700";
    feedbackStatus.classList.remove("hidden");
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!name || !email || !message || !formStatus) return;

  const submitBtn = contactForm.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.disabled = true;

  const payload = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `New Painting Quote Inquiry from ${name}`,
    from_name: name,
    replyto: email,
    recipient_note: CONTACT_NOTIFY_EMAIL,
    submission_type: "quote_inquiry",
    name,
    email,
    message,
  };

  try {
    if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
      const mailtoHref =
        `mailto:${encodeURIComponent(CONTACT_NOTIFY_EMAIL)}` +
        `?subject=${encodeURIComponent(`Painting Quote Inquiry from ${name}`)}` +
        `&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
      window.location.href = mailtoHref;
      formStatus.textContent = `Add your Web3Forms key in app.js for automatic delivery. Opened your mail app to ${CONTACT_NOTIFY_EMAIL}.`;
      formStatus.className = "text-sm font-medium text-amber-700";
      formStatus.classList.remove("hidden");
      return;
    }

    const sent = await sendWeb3FormsPayload(payload);

    if (!sent) {
      formStatus.textContent = `Could not send inquiry to ${CONTACT_NOTIFY_EMAIL}. Please try again or email directly.`;
      formStatus.className = "text-sm font-medium text-rose-700";
      formStatus.classList.remove("hidden");
      return;
    }

    formStatus.textContent = `Thanks! Your inquiry was sent to ${CONTACT_NOTIFY_EMAIL}.`;
    formStatus.className = "text-sm font-medium text-emerald-700";
    formStatus.classList.remove("hidden");
    contactForm.reset();
  } catch {
    formStatus.textContent = `Network error while sending to ${CONTACT_NOTIFY_EMAIL}. Please try again.`;
    formStatus.className = "text-sm font-medium text-rose-700";
    formStatus.classList.remove("hidden");
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
});

renderReviews();
renderGallery();