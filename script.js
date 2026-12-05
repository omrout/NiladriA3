document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.SITE_CONFIG || {};
  const waNumber = cfg.whatsappNumber || "919930399226";

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Sticky header elevation + scroll reading progress bar
  const header = document.querySelector(".site-header");
  const scrollProgress = document.getElementById("scrollProgress");
  window.addEventListener(
    "scroll",
    () => {
      if (header) header.classList.toggle("scrolled", window.scrollY > 12);
      if (scrollProgress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
        scrollProgress.style.width = `${pct}%`;
      }
    },
    { passive: true }
  );

  // Mobile nav drawer
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Scroll Reveal
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }

  // Helper: pre-fill celebration form
  const prefillCelebrationEnquiry = (itemText) => {
    const menuInput = document.getElementById("evMenu");
    const target = document.getElementById("celebrationFormWrap");
    if (menuInput) {
      menuInput.value = itemText;
    }
    target?.scrollIntoView({ behavior: "smooth" });
  };

  // Curated Menu Selection Concierge State
  const selectedItems = new Set();
  const selectionBar = document.getElementById("selectionBar");
  const selectionCount = document.getElementById("selectionCount");
  const selectionListText = document.getElementById("selectionListText");
  const clearSelectionBtn = document.getElementById("clearSelectionBtn");
  const applySelectionBtn = document.getElementById("applySelectionBtn");

  const syncSelectionUI = () => {
    const list = Array.from(selectedItems);
    if (selectionCount) selectionCount.textContent = String(list.length);
    if (selectionListText) selectionListText.textContent = list.join(" • ");
    if (selectionBar) selectionBar.classList.toggle("visible", list.length > 0);

    document.querySelectorAll("[data-toggle-select]").forEach((btn) => {
      const name = btn.dataset.toggleSelect || "";
      const isSelected = selectedItems.has(name);
      btn.classList.toggle("selected", isSelected);
      if (btn.classList.contains("bev-link")) {
        btn.textContent = isSelected ? "✓ Added" : "+ Add";
      } else {
        btn.textContent = isSelected ? "✓ Selected" : "+ Select";
      }
    });
  };

  if (clearSelectionBtn) {
    clearSelectionBtn.addEventListener("click", () => {
      selectedItems.clear();
      syncSelectionUI();
    });
  }

  if (applySelectionBtn) {
    applySelectionBtn.addEventListener("click", () => {
      prefillCelebrationEnquiry(Array.from(selectedItems).join(", "));
    });
  }

  // Render Signature Dishes & Festive Thalis from SITE_CONFIG
  const collectionGrid = document.getElementById("collectionGrid");
  const dishes = Array.isArray(cfg.dishes) ? cfg.dishes : [];

  if (collectionGrid) {
    collectionGrid.innerHTML = dishes
      .map(
        (dish) => `
      <article class="dish-card" data-category="${dish.category}">
        <div class="dish-media">
          <img src="${dish.image}" alt="${dish.alt}" loading="lazy" />
          <span class="dish-cat-tag">${dish.categoryLabel}</span>
        </div>
        <div class="dish-content">
          <div class="dish-top-row">
            <span class="veg-badge-inline"><span class="veg-dot" aria-hidden="true"></span> Pure Vegetarian</span>
            <span class="avail-tag">${dish.availability}</span>
          </div>
          <h3>${dish.name}</h3>
          <p>${dish.description}</p>
          <div class="dish-meta-row">
            <span>${dish.serving}</span>
            <span class="dish-price">${dish.price ? dish.price : "Price on Request"}</span>
          </div>
          <div class="dish-actions">
            <button type="button" class="btn btn-outline-dark btn-sm" data-view-dish="${dish.id}">Details</button>
            <button type="button" class="btn btn-select-toggle btn-sm" data-toggle-select="${dish.name}">+ Select</button>
            <button type="button" class="btn btn-primary btn-sm" data-enquire-dish="${dish.name}">Enquire</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  // Category filter buttons for Collection
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      document.querySelectorAll(".dish-card").forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Render Beverages & Refreshments from SITE_CONFIG
  const beveragesGrid = document.getElementById("beveragesGrid");
  const beverages = Array.isArray(cfg.beverages) ? cfg.beverages : [];
  if (beveragesGrid) {
    beveragesGrid.innerHTML = beverages
      .map(
        (bev, idx) => `
      <article class="bev-card">
        <div>
          <span class="bev-index">0${idx + 1}</span>
          <span class="bev-note">${bev.note}</span>
          <h3>${bev.name}</h3>
          <p>${bev.description}</p>
        </div>
        <div class="bev-footer">
          <span>${bev.price ? bev.price : bev.availability}</span>
          <button type="button" class="bev-link" data-toggle-select="${bev.name}">+ Add</button>
        </div>
      </article>`
      )
      .join("");
  }

  // Render Configurable Testimonials (never fabricated)
  const testimonialsWrap = document.getElementById("testimonialsWrap");
  const testimonials = Array.isArray(cfg.testimonials) ? cfg.testimonials : [];
  if (testimonialsWrap) {
    if (testimonials.length > 0) {
      testimonialsWrap.innerHTML = `
        <div class="trust-grid">
          ${testimonials
            .map(
              (t) => `
            <blockquote class="trust-card">
              <p>"${t.quote}"</p>
              <footer><strong>${t.author}</strong> &bull; <span>${t.occasion || "Verified Guest"}</span></footer>
            </blockquote>`
            )
            .join("")}
        </div>`;
    } else {
      testimonialsWrap.innerHTML = `
        <div class="testimonial-note">
          <p>
            <strong>Guest Stories &amp; Catering Feedback:</strong> Hosted an event or ordered a NiladriA3 thali? We publish only verified guest experiences with permission.
          </p>
          <a href="#contact" class="btn btn-outline-dark btn-sm">Share Your Experience</a>
        </div>`;
    }
  }

  // Modal helpers
  const openModal = (modalEl) => {
    if (!modalEl) return;
    modalEl.classList.add("open");
    modalEl.setAttribute("aria-hidden", "false");
  };
  const closeAllModals = () => {
    document.querySelectorAll(".modal.open").forEach((m) => {
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
    });
  };

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // Delegated clicks: Dish Details, Select Toggle, Direct Enquire
  const dishModal = document.getElementById("dishModal");
  const dishModalImg = document.getElementById("dishModalImg");
  const dishModalTitle = document.getElementById("dishModalTitle");
  const dishModalDesc = document.getElementById("dishModalDesc");
  const dishModalList = document.getElementById("dishModalList");
  const dishModalMeta = document.getElementById("dishModalMeta");
  const dishModalEnquire = document.getElementById("dishModalEnquire");

  document.addEventListener("click", (e) => {
    const viewBtn = e.target.closest("[data-view-dish]");
    if (viewBtn) {
      const dish = dishes.find((d) => d.id === viewBtn.dataset.viewDish);
      if (dish && dishModal) {
        dishModalImg.src = dish.image;
        dishModalImg.alt = dish.alt;
        dishModalTitle.textContent = dish.name;
        dishModalDesc.textContent = dish.description;
        dishModalList.innerHTML = dish.highlights.map((h) => `<li>${h}</li>`).join("");
        dishModalMeta.innerHTML = `<span>${dish.serving}</span><span>${dish.price || "Price on Request"} &bull; ${dish.availability}</span>`;
        dishModalEnquire.onclick = () => {
          closeAllModals();
          prefillCelebrationEnquiry(dish.name);
        };
        openModal(dishModal);
      }
      return;
    }

    const selectBtn = e.target.closest("[data-toggle-select]");
    if (selectBtn) {
      const name = selectBtn.dataset.toggleSelect || "";
      if (name) {
        if (selectedItems.has(name)) {
          selectedItems.delete(name);
        } else {
          selectedItems.add(name);
        }
        syncSelectionUI();
      }
      return;
    }

    const enqBtn = e.target.closest("[data-enquire-dish]");
    if (enqBtn) {
      prefillCelebrationEnquiry(enqBtn.dataset.enquireDish || "");
    }
  });

  // Gallery filtering & Lightbox
  const gFilterBtns = document.querySelectorAll(".gallery-filter-btn");
  const galItems = document.querySelectorAll(".gal-item");

  gFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.gfilter;
      gFilterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      galItems.forEach((item) => {
        const match = filter === "all" || item.dataset.gcat === filter;
        item.classList.toggle("hidden", !match);
      });
    });
  });

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxLink = document.getElementById("lightboxLink");

  galItems.forEach((item) => {
    item.addEventListener("click", () => {
      if (!lightbox) return;
      lightboxImg.src = item.dataset.src || "";
      lightboxImg.alt = item.querySelector("img")?.alt || "NiladriA3 dish";
      lightboxTitle.textContent = item.dataset.title || "";
      lightboxDesc.textContent = item.dataset.desc || "";
      lightboxLink.href = item.dataset.link || cfg.instagramUrl || "https://www.instagram.com/niladria3/";
      openModal(lightbox);
    });
  });

  // Celebration Enquiry Form (WhatsApp + Copy)
  const celebrationForm = document.getElementById("celebrationForm");
  const celebrationStatus = document.getElementById("celebrationStatus");
  const copyEnquiryBtn = document.getElementById("copyEnquiryBtn");

  const buildCelebrationMessage = () => {
    const name = document.getElementById("evName")?.value.trim() || "Guest";
    const phone = document.getElementById("evPhone")?.value.trim() || "Not provided";
    const date = document.getElementById("evDate")?.value || "Flexible";
    const type = document.getElementById("evType")?.value || "Celebration";
    const guests = document.getElementById("evGuests")?.value || "TBD";
    const location = document.getElementById("evLocation")?.value.trim() || "Mumbai";
    const menu = document.getElementById("evMenu")?.value.trim() || "Chef's Vegetarian Selection";
    const notes = document.getElementById("evNotes")?.value.trim() || "None";

    return [
      `Hello NiladriA3! Pure Vegetarian Celebration Enquiry:`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Event Date: ${date}`,
      `Event Type: ${type}`,
      `Guests: ${guests}`,
      `Location: ${location}`,
      `Menu Preferences: ${menu}`,
      `Additional Notes: ${notes}`,
    ].join("\n");
  };

  if (celebrationForm) {
    celebrationForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const msg = buildCelebrationMessage();
      if (celebrationStatus) {
        celebrationStatus.textContent = "Opening WhatsApp with your celebration brief...";
      }
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
  }

  if (copyEnquiryBtn) {
    copyEnquiryBtn.addEventListener("click", async () => {
      const msg = buildCelebrationMessage();
      try {
        await navigator.clipboard.writeText(msg);
        if (celebrationStatus) {
          celebrationStatus.textContent = "Enquiry details copied to clipboard.";
        }
      } catch {
        if (celebrationStatus) {
          celebrationStatus.textContent = "Please use Send Enquiry via WhatsApp or call +91 99303 99226.";
        }
      }
    });
  }

  // Quick WhatsApp Topic Chips
  const quickMsg = document.getElementById("quickMsg");
  const quickWhatsAppBtn = document.getElementById("quickWhatsAppBtn");
  document.querySelectorAll(".topic-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".topic-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      if (quickMsg) {
        quickMsg.value = `Hello NiladriA3, I would like to ${chip.dataset.topic?.toLowerCase()}.`;
      }
    });
  });

  if (quickWhatsAppBtn) {
    quickWhatsAppBtn.addEventListener("click", () => {
      const msg = quickMsg?.value.trim() || "Hello NiladriA3, I would like to enquire about your pure vegetarian menu.";
      window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
    });
  }

  // Privacy Policy & Terms Modal
  const policyModal = document.getElementById("policyModal");
  const policyTitle = document.getElementById("policyTitle");
  const policyBody = document.getElementById("policyBody");
  const policies = {
    privacy: {
      title: "Privacy Policy",
      body: `<p>NiladriA3 respects your privacy. Enquiry details entered into forms on this website are formatted locally in your browser to initiate a direct WhatsApp conversation or clipboard copy, and are not sold or shared with third-party advertisers.</p><p>For questions regarding your order or event data, contact +91 99303 99226.</p>`,
    },
    terms: {
      title: "Terms & Conditions",
      body: `<p>All NiladriA3 dishes are 100% pure vegetarian and prepared fresh to order. Pricing, seasonal availability, and catering minimums are confirmed upon direct consultation.</p><p>Advance notice is recommended for festive thalis, pithas, and event catering across Mumbai. FSSAI Registration: 21526071005738.</p>`,
    },
  };

  document.querySelectorAll("[data-policy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = policies[btn.dataset.policy];
      if (p && policyModal) {
        policyTitle.textContent = p.title;
        policyBody.innerHTML = p.body;
        openModal(policyModal);
      }
    });
  });
});
