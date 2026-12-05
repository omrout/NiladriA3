document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Menu category filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      menuCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Food gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxLink = document.getElementById("lightboxLink");
  const lightboxClose = document.getElementById("lightboxClose");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxLink) return;
      lightboxImg.src = item.dataset.src || "";
      lightboxImg.alt = item.querySelector("img")?.alt || "NiladriA3 food photo";
      lightboxTitle.textContent = item.dataset.title || "";
      lightboxLink.href = item.dataset.link || "https://www.instagram.com/niladria3/";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Order / Event inquiry via WhatsApp
  const orderForm = document.getElementById("orderForm");
  const formStatus = document.getElementById("formStatus");

  if (orderForm) {
    orderForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("custName")?.value.trim() || "";
      const phone = document.getElementById("custPhone")?.value.trim() || "";
      const type = document.getElementById("orderType")?.value || "Order";
      const guests = document.getElementById("guestCount")?.value || "1";
      const notes = document.getElementById("orderNotes")?.value.trim() || "None";

      const message = [
        `Hello NiladriA3!`,
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Occasion: ${type}`,
        `Approx. Plates/Guests: ${guests}`,
        `Dishes/Notes: ${notes}`,
      ].join("\n");

      const waUrl = `https://wa.me/919930399226?text=${encodeURIComponent(message)}`;
      if (formStatus) {
        formStatus.textContent = "Opening WhatsApp with your order details...";
      }
      window.open(waUrl, "_blank", "noopener,noreferrer");
    });
  }
});
