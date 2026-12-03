(() => {
  const track = document.getElementById("showcase-track");
  const allSpicesBtn = document.getElementById("all-spices-btn");
  const targetSection = document.getElementById("scene-spices");

  if (!track) return;

  // Four category tiles
  const CATEGORIES = [
    {
      key: "whole",
      name: "Whole Spices",
      image: "assets/Black Pepper.png",
      alt: "Whole Spices featuring Black Pepper",
    },
    {
      key: "ground",
      name: "Ground Spices",
      image: "assets/Turmeric.png",
      alt: "Ground Spices featuring Turmeric",
    },
    {
      key: "blends",
      name: "Traditional Masala Blends",
      image: "assets/Dry red Chilli.png",
      alt: "Traditional Masala Blends featuring Dry Red Chilli",
    },
    {
      key: "combos",
      name: "Spice Combos",
      image: "assets/Cinnamon.png",
      alt: "Spice Combos featuring Cinnamon",
    },
  ];

  function selectCategory(categoryKey, label) {
    window.dispatchEvent(
      new CustomEvent("categorySelected", {
        detail: { category: categoryKey, label },
      })
    );

    if (targetSection) {
      targetSection.scrollIntoView({ behavior: "smooth" });
    }
  }

  CATEGORIES.forEach((cat) => {
    const link = document.createElement("a");
    link.className = "category-item";
    link.href = "#scene-spices";
    link.setAttribute("aria-label", `Explore ${cat.name}`);
    link.innerHTML = `
      <span class="category-img-wrap">
        <img class="category-img" src="${cat.image}" alt="${cat.alt}" />
      </span>
      <span class="category-name">${cat.name}</span>
    `;
    link.addEventListener("click", (e) => {
      e.preventDefault();
      selectCategory(cat.key, cat.name);
    });
    track.appendChild(link);
  });

  if (allSpicesBtn) {
    allSpicesBtn.addEventListener("click", () => {
      selectCategory("all", "All Spices");
    });
  }
})();
