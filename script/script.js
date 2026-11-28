document.addEventListener("DOMContentLoaded", () => {
  // --- Intro & Scroll Fade-In Animations ---
  document.querySelectorAll(".intro").forEach((el) => {
    el.classList.add("intro-after-fade");
  });

  const fadeElements = document.querySelectorAll(".fade");
  if (fadeElements.length > 0) {
    if ("IntersectionObserver" in window) {
      const fadeObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("after-fade");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );

      fadeElements.forEach((el) => fadeObserver.observe(el));
    } else {
      fadeElements.forEach((el) => el.classList.add("after-fade"));
    }
  }

  // --- Mobile Navigation Menu ---
  const hbgMenu = document.querySelector(".hbg-menu");
  const menuList = document.getElementById("menu-list");

  const setMenuOpen = (isOpen) => {
    if (!menuList) return;
    menuList.classList.toggle("is-open", isOpen);
    menuList.style.maxHeight = isOpen ? `${menuList.scrollHeight}px` : "";
    if (hbgMenu) {
      hbgMenu.setAttribute("aria-expanded", String(isOpen));
    }
  };

  if (hbgMenu && menuList) {
    hbgMenu.addEventListener("click", () => {
      const isOpen = menuList.classList.contains("is-open");
      setMenuOpen(!isOpen);
    });

    menuList.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMenuOpen(false);
      }
    });
  }

  // --- Image Modal ---
  const imageModal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const closeModalBtn = document.querySelector(".close-modal");
  let lastFocusedTrigger = null;

  const closeImageModal = () => {
    if (!imageModal || imageModal.style.display !== "flex") return;
    imageModal.style.display = "none";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  };

  if (imageModal && modalImage) {
    const clickableImageContainer =
      document.querySelector("#youtube-projects") || document.body;

    clickableImageContainer.addEventListener("click", (event) => {
      const target = event.target;
      if (!target.classList.contains("clickable-yt-img")) return;

      lastFocusedTrigger = target;
      modalImage.src = target.src;
      modalImage.alt = target.alt || "Full size project image";
      imageModal.style.display = "flex";
      if (closeModalBtn) closeModalBtn.focus();
    });

    if (closeModalBtn) {
      closeModalBtn.addEventListener("click", closeImageModal);
    }

    imageModal.addEventListener("click", (event) => {
      if (event.target === imageModal) {
        closeImageModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeImageModal();
      }
    });
  }

  // --- Scroll Progress Indicator & YouTube Card Stack Effect ---
  const progressBar = document.getElementById("myBar");
  const scrollContainer = document.getElementById("yt-scroll-effect-container");
  const effectCards = scrollContainer
    ? Array.from(scrollContainer.querySelectorAll(".yt-effect-card"))
    : [];

  const updateScrollIndicator = () => {
    if (!progressBar) return;
    const winScroll = window.scrollY || document.documentElement.scrollTop;
    const scrollableHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const scrolled =
      scrollableHeight > 0 ? (winScroll / scrollableHeight) * 100 : 0;
    progressBar.style.width = `${scrolled}%`;
  };

  const handleScrollEffect = () => {
    if (!scrollContainer || effectCards.length === 0) return;

    const containerRect = scrollContainer.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const scrollableRange = containerRect.height - viewportHeight;
    const scrollDistance = viewportHeight - containerRect.top;

    const progress =
      scrollableRange > 0
        ? Math.max(0, Math.min(1, scrollDistance / scrollableRange))
        : 0;

    const activeIndex = Math.min(
      Math.floor(progress * (effectCards.length - 1)),
      effectCards.length - 1
    );

    effectCards.forEach((card, index) => {
      card.classList.remove("is-active", "is-next", "is-stacked", "is-exiting");

      if (index < activeIndex) {
        card.classList.add("is-exiting");
      } else if (index === activeIndex) {
        card.classList.add("is-active");
      } else if (index === activeIndex + 1) {
        card.classList.add("is-next");
      } else if (index === activeIndex + 2) {
        card.classList.add("is-stacked");
      }
    });
  };

  // Initial sync
  updateScrollIndicator();
  handleScrollEffect();

  if (progressBar || effectCards.length > 0) {
    let scrollTicking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          updateScrollIndicator();
          handleScrollEffect();
          scrollTicking = false;
        });
      },
      { passive: true }
    );
  }
});
