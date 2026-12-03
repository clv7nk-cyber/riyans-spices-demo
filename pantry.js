(() => {
  const section = document.getElementById("section-pantry");
  const submitBtn = document.getElementById("pantry-submit");
  const confirmationBox = document.getElementById("pantry-confirmation");
  const confirmSummary = document.getElementById("pantry-confirm-summary");

  if (!section || !submitBtn || !confirmationBox || !confirmSummary) return;

  const selection = {
    package: "Essential Pantry",
    frequency: "Monthly",
    preference: "Whole Spices",
  };

  const groups = Array.from(section.querySelectorAll(".pantry-choices"));

  groups.forEach((groupEl) => {
    const groupName = groupEl.dataset.group;
    const buttons = Array.from(groupEl.querySelectorAll(".pantry-choice"));

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => {
          b.classList.remove("is-selected");
          b.setAttribute("aria-checked", "false");
        });

        btn.classList.add("is-selected");
        btn.setAttribute("aria-checked", "true");
        selection[groupName] = btn.dataset.value;

        // Hide previous confirmation when user changes selection
        confirmationBox.hidden = true;
      });
    });
  });

  submitBtn.addEventListener("click", () => {
    confirmSummary.textContent = `${selection.package} • ${selection.frequency} • ${selection.preference}`;
    confirmationBox.hidden = false;
  });
})();
