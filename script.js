document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Sticky header shadow on scroll
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 16);
    }, { passive: true });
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

  // Scroll-reveal animation
  const revealEls = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("revealed"));
  }

  // Menu category filtering
  const filterBtns = document.querySelectorAll(".filter-btn");
  const dishCards = document.querySelectorAll(".dish-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      dishCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // Pre-fill order form from dish card "Inquire" buttons
  const orderNotes = document.getElementById("orderNotes");
  const ordersSection = document.getElementById("orders");
  document.querySelectorAll(".btn-order-dish").forEach((btn) => {
    btn.addEventListener("click", () => {
      const dish = btn.dataset.dish || "";
      if (orderNotes && dish) {
        orderNotes.value = `Interested in: ${dish}`;
        orderNotes.focus();
      }
      ordersSection?.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Food gallery lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxLink = document.getElementById("lightboxLink");
  const lightboxClose = document.getElementById("lightboxClose");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll(".gallery-card").forEach((item) => {
    item.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxDesc || !lightboxLink) return;
      lightboxImg.src = item.dataset.src || "";
      lightboxImg.alt = item.querySelector("img")?.alt || "NiladriA3 food photo";
      lightboxTitle.textContent = item.dataset.title || "";
      lightboxDesc.textContent = item.dataset.caption || "";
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
      const notes = orderNotes?.value.trim() || "None";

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
