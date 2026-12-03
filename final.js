(() => {
  const modal = document.getElementById("enquiry-modal");
  const openBtn = document.getElementById("enquire-open-btn");
  const closeBtn = document.getElementById("modal-close");
  const backdrop = document.getElementById("modal-backdrop");
  const form = document.getElementById("enquiry-form");
  const errorBox = document.getElementById("form-error");
  const successBox = document.getElementById("enquiry-success");
  const successText = document.getElementById("success-text");

  if (!modal || !openBtn || !form) return;

  function openModal() {
    form.hidden = false;
    form.reset();
    errorBox.hidden = true;
    successBox.hidden = true;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    const firstInput = document.getElementById("inq-name");
    if (firstInput) firstInput.focus();
  }

  function closeModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    openBtn.focus();
  }

  openBtn.addEventListener("click", openModal);
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorBox.hidden = true;

    const name = document.getElementById("inq-name").value.trim();
    const phone = document.getElementById("inq-phone").value.trim();
    const email = document.getElementById("inq-email").value.trim();
    const type = document.getElementById("inq-type").value;
    const message = document.getElementById("inq-message").value.trim();

    if (!name || !phone || !email || !type || !message) {
      errorBox.textContent = "Please complete all fields before submitting.";
      errorBox.hidden = false;
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorBox.textContent = "Please enter a valid email address.";
      errorBox.hidden = false;
      return;
    }

    form.hidden = true;
    successText.textContent = `Thank you, ${name}. Your demo enquiry (${type}) has been previewed locally.`;
    successBox.hidden = false;
  });

  // Discreet mobile hero navigation toggle
  const heroNav = document.getElementById("hero-nav");
  const heroNavToggle = document.getElementById("hero-nav-toggle");
  if (heroNav && heroNavToggle) {
    heroNavToggle.addEventListener("click", () => {
      const open = heroNav.classList.toggle("is-open");
      heroNavToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    heroNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        heroNav.classList.remove("is-open");
        heroNavToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
