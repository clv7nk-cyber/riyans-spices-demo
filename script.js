(() => {
  const section = document.getElementById("scene-spices");
  const panel = document.getElementById("carousel-panel");
  const botanicalEl = document.getElementById("carousel-botanical");
  const titleEl = document.getElementById("carousel-title");
  const aromaEl = document.getElementById("carousel-aroma");
  const specOriginEl = document.getElementById("spec-origin");
  const specHarvestEl = document.getElementById("spec-harvest");
  const specProcessingEl = document.getElementById("spec-processing");
  const specCulinaryEl = document.getElementById("spec-culinary");
  const specQualityEl = document.getElementById("spec-quality");
  const specSourcingEl = document.getElementById("spec-sourcing");
  const priceEl = document.getElementById("carousel-price");
  const mainImgEl = document.getElementById("carousel-main-img");
  const productOrbit = document.getElementById("product-orbit");
  const thumbStrip = document.getElementById("thumb-strip");
  const nextArrow = document.getElementById("next-arrow");
  const exploreBtn = document.getElementById("explore-pill");
  const emptyState = document.getElementById("carousel-empty");
  const emptyViewAllBtn = document.getElementById("empty-view-all");

  if (!section || !thumbStrip) return;

  // Single source of truth for all 21 products
  const PRODUCTS = [
    // =========================================
    // 1. WHOLE SPICES (6) — Original entries
    // =========================================
    {
      name: "Black Pepper",
      category: "whole",
      botanical: "Piper nigrum",
      price: "Demo Price: ₹420 / 100g",
      origin: "Western Ghats (Kerala, Karnataka, Tamil Nadu)",
      aroma: "Pungent, woody, pine-like aroma with bold, lingering piperine heat.",
      harvest: "December – February; hand-picked when berries turn from green to yellowish-red.",
      processing: "Threshed, cleaned, sun-dried 4–6 days until wrinkled black, then graded & packed.",
      culinary: "Universal seasoning for curries, marinades, broths, spice blends, and finishing.",
      quality: "Bold, heavy berries (e.g., Tellicherry TGSEB, MG1); high piperine & volatile oil.",
      sourcing: "Demo placeholder: Estate lot, import country, arrival date & certs to be verified.",
      image: "assets/Black Pepper.png",
      themeColor: "rgba(130, 118, 102, 0.28)",
    },
    {
      name: "Green Cardamom",
      category: "whole",
      botanical: "Elettaria cardamomum",
      price: "Demo Price: ₹680 / 100g",
      origin: "Cardamom Hills (Idukki, Kerala) & Western Ghats",
      aroma: "Intensely fragrant, sweet-floral, eucalyptus, and bright citrus notes.",
      harvest: "August – February; selective hand-picking of mature green pods.",
      processing: "Washed, slow-cured in heated chambers to retain green color, graded & sealed.",
      culinary: "Masala chai, biryanis, kheer, mithai, garam masala, and Nordic/Middle Eastern bakes.",
      quality: "Plump, unbroken deep-green pods; graded by size (6mm, 7mm, 8mm+ Bold).",
      sourcing: "Demo placeholder: Estate lot, import country, arrival date & certs to be verified.",
      image: "assets/Cardamom.png",
      themeColor: "rgba(116, 158, 76, 0.28)",
    },
    {
      name: "Cloves",
      category: "whole",
      botanical: "Syzygium aromaticum",
      price: "Demo Price: ₹510 / 100g",
      origin: "Kanyakumari, Nilgiris & Western Ghats Foothills",
      aroma: "Warm, sweet, slightly astringent and numbing eugenol-rich spice.",
      harvest: "January – March; hand-picked as unopened pink-flushed flower buds.",
      processing: "Separated from stems, cleaned, and sun-dried on mats until dark reddish-brown.",
      culinary: "Whole-spice tempering, biryanis, garam masala, mulled drinks, and pickling.",
      quality: "Whole, intact heads with oil-rich stems; graded by moisture and head retention.",
      sourcing: "Demo placeholder: Estate lot, import country, arrival date & certs to be verified.",
      image: "assets/Cloves.png",
      themeColor: "rgba(150, 92, 58, 0.28)",
    },
    {
      name: "Dry Red Chilli",
      category: "whole",
      botanical: "Capsicum annuum",
      price: "Demo Price: ₹290 / 100g",
      origin: "Guntur (Andhra Pradesh), Byadagi (Karnataka) & Ramnad",
      aroma: "Smoky, fruity, and earthy with vibrant crimson color and medium-to-high heat.",
      harvest: "January – April; harvested at full red ripeness.",
      processing: "Cleaned, sun-dried in thin layers, destalked/sorted by color, and packed.",
      culinary: "Tadka tempering, regional curries, chutneys, spice pastes, and chilli oils.",
      quality: "Deep, uniform color (ASTA) and clean pods; graded by heat (SHU) & stemless/with-stem.",
      sourcing: "Demo placeholder: Estate lot, import country, arrival date & certs to be verified.",
      image: "assets/Dry red Chilli.png",
      themeColor: "rgba(196, 52, 42, 0.28)",
    },
    {
      name: "Turmeric",
      category: "whole",
      botanical: "Curcuma longa",
      price: "Demo Price: ₹260 / 100g",
      origin: "Erode (Tamil Nadu), Sangli, Nizamabad & Wayanad",
      aroma: "Warm, earthy, slightly bitter and peppery with vibrant golden-orange pigment.",
      harvest: "January – March; mature underground rhizomes dug up after leaves dry.",
      processing: "Cleaned, boiled/steamed to cure, sun-dried, polished, and graded as fingers/bulbs.",
      culinary: "Essential base for dals, curries, marinades, golden milk, and natural coloring.",
      quality: "Hard, metallic-sounding fingers with high curcumin content; Erode/Salem/Alleppey grades.",
      sourcing: "Demo placeholder: Estate lot, import country, arrival date & certs to be verified.",
      image: "assets/Turmeric.png",
      themeColor: "rgba(224, 152, 44, 0.28)",
    },
    {
      name: "Cinnamon",
      category: "whole",
      botanical: "Cinnamomum verum",
      price: "Demo Price: ₹490 / 100g",
      origin: "Coastal Kerala, Western Ghats & Southern India",
      aroma: "Delicate, sweet, woody, and citrus-kissed warmth without harshness.",
      harvest: "May – November (monsoon flushes) when inner bark peels easily.",
      processing: "Outer bark scraped, inner bark peeled, rolled into quills, shade-dried & graded.",
      culinary: "Whole quills in pulao, curries, chai, desserts, and aromatic infusions.",
      quality: "Thin, multi-layered, fragile quills; graded by diameter (Alba, Continental, Mexican).",
      sourcing: "Demo placeholder: Estate lot, import country, arrival date & certs to be verified.",
      image: "assets/Cinnamon.png",
      themeColor: "rgba(184, 107, 58, 0.28)",
    },

    // =========================================
    // 2. GROUND SPICES (5) — Demo entries
    // =========================================
    {
      name: "Turmeric Powder",
      category: "ground",
      botanical: "Curcuma longa (Ground)",
      price: "Demo Price: ₹180 / 100g",
      origin: "Demo Region: Erode & Wayanad",
      aroma: "Warm, earthy, slightly peppery aroma with bright golden-yellow hue.",
      harvest: "Demo Season: January – March rhizome harvest.",
      processing: "Demo Process: Cured, sun-dried, cold-milled into fine powder, and sealed.",
      culinary: "Everyday curries, dals, marinades, rice dishes, and warm milk infusions.",
      quality: "Demo Grade: Fine mesh, vibrant natural curcumin color, zero added fillers.",
      sourcing: "Demo placeholder: Batch, supplier & lab-test details to be verified.",
      image: "assets/Ground - spices/turmeric powder.png",
      themeColor: "rgba(224, 152, 44, 0.28)",
    },
    {
      name: "Kashmiri Chilli Powder",
      category: "ground",
      botanical: "Capsicum annuum (Ground)",
      price: "Demo Price: ₹240 / 100g",
      origin: "Demo Region: Pampore & Byadagi Belts",
      aroma: "Mild, fruity-sweet warmth with deep, natural crimson-red color.",
      harvest: "Demo Season: Late winter sun-ripened harvest.",
      processing: "Demo Process: Destalked, sun-dried, low-temperature ground & sieved.",
      culinary: "Tandoori marinades, rogan josh, butter gravies, and vibrant tadka.",
      quality: "Demo Grade: High ASTA color value with gentle, balanced heat.",
      sourcing: "Demo placeholder: Batch, supplier & lab-test details to be verified.",
      image: "assets/Ground - spices/Kashmiri Chilli Powder.png",
      themeColor: "rgba(196, 52, 42, 0.28)",
    },
    {
      name: "Coriander Powder",
      category: "ground",
      botanical: "Coriandrum sativum (Ground)",
      price: "Demo Price: ₹160 / 100g",
      origin: "Demo Region: Kota & Southern Plains",
      aroma: "Citrusy, nutty, and mildly sweet with a comforting herbal finish.",
      harvest: "Demo Season: February – April seed harvest.",
      processing: "Demo Process: Cleaned, lightly toasted, stone-ground, and aroma-locked.",
      culinary: "Base thickener for Indian gravies, rasam, chutneys, and dry rubs.",
      quality: "Demo Grade: Freshly milled aromatic seeds with natural essential oils.",
      sourcing: "Demo placeholder: Batch, supplier & lab-test details to be verified.",
      image: "assets/Ground - spices/Coriander.png",
      themeColor: "rgba(168, 148, 92, 0.28)",
    },
    {
      name: "Black Pepper Powder",
      category: "ground",
      botanical: "Piper nigrum (Ground)",
      price: "Demo Price: ₹390 / 100g",
      origin: "Demo Region: Wayanad & Idukki",
      aroma: "Sharp, woody, pungent aroma with immediate warming heat.",
      harvest: "Demo Season: December – February berry harvest.",
      processing: "Demo Process: Sun-dried peppercorns, cleaned and coarse-to-fine milled.",
      culinary: "Soups, stir-fries, egg dishes, marinades, and table seasoning.",
      quality: "Demo Grade: Milled from bold berries for high piperine retention.",
      sourcing: "Demo placeholder: Batch, supplier & lab-test details to be verified.",
      image: "assets/Ground - spices/Black Pepper Powder.png",
      themeColor: "rgba(130, 118, 102, 0.28)",
    },
    {
      name: "Cumin Powder",
      category: "ground",
      botanical: "Cuminum cyminum (Ground)",
      price: "Demo Price: ₹220 / 100g",
      origin: "Demo Region: Unjha & Western India",
      aroma: "Earthy, nutty, and deeply savory with warm roasted undertones.",
      harvest: "Demo Season: February – March seed harvest.",
      processing: "Demo Process: Cleaned, dry-roasted in small batches, and finely ground.",
      culinary: "Raitas, chaats, jeera rice, curries, and lentil tempering.",
      quality: "Demo Grade: High volatile oil content; freshly roasted aroma.",
      sourcing: "Demo placeholder: Batch, supplier & lab-test details to be verified.",
      image: "assets/Ground - spices/Cumin.png",
      themeColor: "rgba(158, 122, 74, 0.28)",
    },

    // =========================================
    // 3. TRADITIONAL MASALA BLENDS (5) — Demo entries
    // =========================================
    {
      name: "Kerala Garam Masala",
      category: "blends",
      botanical: "Traditional Spice Blend",
      price: "Demo Price: ₹320 / 100g",
      origin: "Demo Blend: Inspired by Malabar Kitchens",
      aroma: "Warm, sweet-spiced bouquet of cardamom, cloves, cinnamon, and pepper.",
      harvest: "Demo Schedule: Blended from seasonal whole-spice harvests.",
      processing: "Demo Process: Whole spices slow-roasted separately, cooled, and stone-milled.",
      culinary: "Finishing spice for curries, biryanis, stews, and roasted meats.",
      quality: "Demo Grade: Small-batch aromatic blend with no artificial colors.",
      sourcing: "Demo placeholder: Recipe lot, supplier & packaging details to be verified.",
      image: "assets/Masala-blends/Garam Masala_.png",
      themeColor: "rgba(166, 98, 48, 0.28)",
    },
    {
      name: "Chicken Masala",
      category: "blends",
      botanical: "Traditional Spice Blend",
      price: "Demo Price: ₹280 / 100g",
      origin: "Demo Blend: Southern Indian Culinary Tradition",
      aroma: "Rich, savory, and mildly fiery with roasted coriander and fennel notes.",
      harvest: "Demo Schedule: Blended from seasonal whole-spice harvests.",
      processing: "Demo Process: Dry-roasted spices ground to a balanced, clinging texture.",
      culinary: "Homestyle chicken curries, pan roasts, and spiced marinades.",
      quality: "Demo Grade: Balanced heat and color; zero synthetic preservatives.",
      sourcing: "Demo placeholder: Recipe lot, supplier & packaging details to be verified.",
      image: "assets/Masala-blends/Chicken Masala.png",
      themeColor: "rgba(186, 84, 42, 0.28)",
    },
    {
      name: "Meat Masala",
      category: "blends",
      botanical: "Traditional Spice Blend",
      price: "Demo Price: ₹295 / 100g",
      origin: "Demo Blend: Malabar & Deccan Tradition",
      aroma: "Deep, smoky, and robust with black pepper, star anise, and nutmeg warmth.",
      harvest: "Demo Schedule: Blended from seasonal whole-spice harvests.",
      processing: "Demo Process: Slow-toasted whole aromatics milled for slow-cooked gravies.",
      culinary: "Slow-braised mutton, beef ulathiyathu, and hearty stews.",
      quality: "Demo Grade: Bold, full-bodied spice profile.",
      sourcing: "Demo placeholder: Recipe lot, supplier & packaging details to be verified.",
      image: "assets/Masala-blends/meat-masala-powder.png",
      themeColor: "rgba(148, 62, 38, 0.28)",
    },
    {
      name: "Fish Curry Masala",
      category: "blends",
      botanical: "Traditional Spice Blend",
      price: "Demo Price: ₹275 / 100g",
      origin: "Demo Blend: Coastal Kerala Tradition",
      aroma: "Tangy-warm, vibrant crimson blend with fenugreek, chilli, and turmeric.",
      harvest: "Demo Schedule: Blended from seasonal whole-spice harvests.",
      processing: "Demo Process: Sun-dried chillies and roasted spices milled fine.",
      culinary: "Meen curry, coconut-milk fish stews, and coastal seafood fries.",
      quality: "Demo Grade: Bright natural color and clean coastal aroma.",
      sourcing: "Demo placeholder: Recipe lot, supplier & packaging details to be verified.",
      image: "assets/Masala-blends/Fish-Curry.png",
      themeColor: "rgba(196, 68, 42, 0.28)",
    },
    {
      name: "Sambar Masala",
      category: "blends",
      botanical: "Traditional Spice Blend",
      price: "Demo Price: ₹250 / 100g",
      origin: "Demo Blend: South Indian Temple & Home Tradition",
      aroma: "Nutty, tangy, and fragrant with roasted lentils, coriander, and curry-leaf notes.",
      harvest: "Demo Schedule: Blended from seasonal whole-spice harvests.",
      processing: "Demo Process: Spices and pulses slow-roasted and ground together.",
      culinary: "Traditional lentil sambar, vegetable stews, and spicedrasam.",
      quality: "Demo Grade: Freshly roasted aroma; balanced, comforting heat.",
      sourcing: "Demo placeholder: Recipe lot, supplier & packaging details to be verified.",
      image: "assets/Masala-blends/Sambar Masala.png",
      themeColor: "rgba(204, 128, 42, 0.28)",
    },

    // =========================================
    // 4. SPICE COMBOS (5) — Demo entries
    // =========================================
    {
      name: "Kerala Essentials Combo",
      category: "combos",
      botanical: "Curated Spice Assortment",
      price: "Demo Price: ₹1,150 / Set",
      origin: "Demo Collection: Western Ghats & Malabar",
      aroma: "Aromatic quartet of pepper, cardamom, cloves, and turmeric.",
      harvest: "Demo Schedule: Assembled from current-season demo lots.",
      processing: "Demo Process: Individually sealed pouches/jars packed in a gift box.",
      culinary: "Complete starter kit for authentic Kerala curries, chai, and rice.",
      quality: "Demo Grade: Hand-selected whole & ground essentials.",
      sourcing: "Demo placeholder: Combo contents, weights & packaging to be verified.",
      image: "assets/Spice-combo/Kerala Essentials Combo.png",
      themeColor: "rgba(184, 134, 58, 0.28)",
    },
    {
      name: "Everyday Cooking Combo",
      category: "combos",
      botanical: "Curated Spice Assortment",
      price: "Demo Price: ₹890 / Set",
      origin: "Demo Collection: Pan-Indian Kitchen Staples",
      aroma: "Balanced everyday warmth of turmeric, chilli, coriander, and cumin.",
      harvest: "Demo Schedule: Assembled from current-season demo lots.",
      processing: "Demo Process: Freshly milled staples sealed for daily kitchen use.",
      culinary: "Daily dals, sabzis, stir-fries, and quick weekday marinades.",
      quality: "Demo Grade: Consistent grind and vibrant natural color.",
      sourcing: "Demo placeholder: Combo contents, weights & packaging to be verified.",
      image: "assets/Spice-combo/Everyday Cooking Combo.png",
      themeColor: "rgba(202, 118, 46, 0.28)",
    },
    {
      name: "Spice Discovery Set",
      category: "combos",
      botanical: "Curated Spice Assortment",
      price: "Demo Price: ₹1,450 / Set",
      origin: "Demo Collection: Single-Origin Tasting Flight",
      aroma: "Wide spectrum from floral green cardamom to smoky red chilli.",
      harvest: "Demo Schedule: Assembled from current-season demo lots.",
      processing: "Demo Process: Small-batch tasting portions in airtight packs.",
      culinary: "Ideal for home cooks exploring regional Indian flavor profiles.",
      quality: "Demo Grade: Curated tasting selection for gifting or discovery.",
      sourcing: "Demo placeholder: Combo contents, weights & packaging to be verified.",
      image: "assets/Spice-combo/Spice Discovery Set.png",
      themeColor: "rgba(158, 128, 72, 0.28)",
    },
    {
      name: "Traditional Masala Combo",
      category: "combos",
      botanical: "Curated Spice Assortment",
      price: "Demo Price: ₹1,080 / Set",
      origin: "Demo Collection: Heritage Blend Trio",
      aroma: "Rich, roasted complexity of Garam, Sambar, and Meat/Fish masalas.",
      harvest: "Demo Schedule: Assembled from current-season demo lots.",
      processing: "Demo Process: Stone-milled heritage blends packed together.",
      culinary: "Effortless, authentic regional curries and festive meals.",
      quality: "Demo Grade: Small-batch roasted blends with zero fillers.",
      sourcing: "Demo placeholder: Combo contents, weights & packaging to be verified.",
      image: "assets/Spice-combo/Traditional Masala Combo.png",
      themeColor: "rgba(176, 88, 44, 0.28)",
    },
    {
      name: "Premium Spice Collection",
      category: "combos",
      botanical: "Curated Spice Assortment",
      price: "Demo Price: ₹1,950 / Set",
      origin: "Demo Collection: Reserve Highland Selection",
      aroma: "Complex, lingering bouquet of reserve-grade whole spices and blends.",
      harvest: "Demo Schedule: Assembled from current-season demo lots.",
      processing: "Demo Process: Hand-sorted reserve grades in presentation packaging.",
      culinary: "Special-occasion biryanis, festive feasts, and culinary gifting.",
      quality: "Demo Grade: Top-tier reserve selection.",
      sourcing: "Demo placeholder: Combo contents, weights & packaging to be verified.",
      image: "assets/Spice-combo/Premium Spice Collection.png",
      themeColor: "rgba(217, 164, 65, 0.28)",
    },
  ];

  // Default on initial load: preserve the original 6 Whole Spices
  let activeProducts = PRODUCTS.filter((p) => p.category === "whole");
  let currentIndex = 0;
  let isAnimating = false;
  let autoplayTimer = null;
  let thumbButtons = [];

  function renderThumbnails() {
    thumbStrip.innerHTML = "";
    thumbButtons = [];

    activeProducts.forEach((product, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-label", product.name);
      btn.innerHTML = `
        <img class="thumb-img" src="${product.image}" alt="${product.name}" />
        <span class="thumb-meta">
          <span class="thumb-name">${product.name}</span>
          <span class="thumb-price">${product.price.replace("Demo Price: ", "")}</span>
        </span>
      `;
      btn.addEventListener("click", () => {
        pauseAutoplay();
        goToSlide(idx);
      });
      thumbStrip.appendChild(btn);
      thumbButtons.push(btn);
    });
  }

  function applyContent(product, index) {
    botanicalEl.textContent = product.botanical;
    titleEl.textContent = product.name;
    aromaEl.textContent = product.aroma;
    specOriginEl.textContent = product.origin;
    specHarvestEl.textContent = product.harvest;
    specProcessingEl.textContent = product.processing;
    specCulinaryEl.textContent = product.culinary;
    specQualityEl.textContent = product.quality;
    specSourcingEl.textContent = product.sourcing;
    priceEl.textContent = product.price;
    mainImgEl.src = product.image;
    mainImgEl.alt = product.name;
    section.style.setProperty("--theme-tint", product.themeColor);

    thumbButtons.forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  function goToSlide(nextIndex) {
    if (!activeProducts.length) return;
    const targetIndex = (nextIndex + activeProducts.length) % activeProducts.length;
    if (targetIndex === currentIndex || isAnimating) return;

    const product = activeProducts[targetIndex];

    if (typeof gsap === "undefined") {
      currentIndex = targetIndex;
      applyContent(product, currentIndex);
      return;
    }

    isAnimating = true;
    const textTargets = panel.querySelectorAll(".anim-text");

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimating = false;
      },
    });

    // 1. Old product rotates ~90deg, scales down and fades out
    tl.to(productOrbit, {
      rotation: 90,
      scale: 0.78,
      opacity: 0,
      duration: 0.38,
      ease: "power2.in",
    })
      .to(
        textTargets,
        {
          y: -12,
          opacity: 0,
          duration: 0.25,
          stagger: 0.04,
          ease: "power2.in",
        },
        "<"
      )
      // Swap content mid-timeline
      .add(() => {
        currentIndex = targetIndex;
        applyContent(product, currentIndex);
        gsap.set(productOrbit, { rotation: -90, scale: 0.8, opacity: 0 });
        gsap.set(textTargets, { y: 18, opacity: 0 });
      })
      // 2. New product rotates in from opposite direction, scaling 0.8 -> 1
      .to(productOrbit, {
        rotation: 0,
        scale: 1,
        opacity: 1,
        duration: 0.52,
        ease: "power3.out",
      })
      // 3. Text slides up and fades in with 0.1s stagger
      .to(
        textTargets,
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.1,
          ease: "power3.out",
        },
        "-=0.38"
      );
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 5000);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function pauseAutoplay() {
    stopAutoplay();
  }

  function setCategory(category) {
    stopAutoplay();
    isAnimating = false;

    if (category === "all") {
      activeProducts = PRODUCTS.slice();
    } else {
      activeProducts = PRODUCTS.filter((p) => p.category === category);
    }

    panel.classList.remove("is-empty");
    if (emptyState) emptyState.hidden = true;

    currentIndex = 0;
    renderThumbnails();
    if (activeProducts.length > 0) {
      applyContent(activeProducts[0], 0);
      startAutoplay();
    }
  }

  nextArrow.addEventListener("click", () => {
    pauseAutoplay();
    goToSlide(currentIndex + 1);
  });

  exploreBtn.addEventListener("click", () => {
    pauseAutoplay();
    goToSlide(currentIndex + 1);
  });

  panel.addEventListener("mouseenter", pauseAutoplay);
  panel.addEventListener("mouseleave", startAutoplay);

  // Touch swipe support on mobile
  let touchStartX = 0;
  panel.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
      pauseAutoplay();
    },
    { passive: true }
  );

  panel.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 45) {
        goToSlide(dx < 0 ? currentIndex + 1 : currentIndex - 1);
      }
    },
    { passive: true }
  );

  window.addEventListener("categorySelected", (e) => {
    const { category } = e.detail || {};
    if (category) {
      setCategory(category);
    }
  });

  if (emptyViewAllBtn) {
    emptyViewAllBtn.addEventListener("click", () => setCategory("all"));
  }

  // Initialize default 6-product carousel
  renderThumbnails();
  applyContent(activeProducts[0], 0);
  startAutoplay();

  // Populate Page 3: Best Sellers from existing PRODUCTS array
  const bestSellersGrid = document.getElementById("best-sellers-grid");
  if (bestSellersGrid) {
    const BEST_SELLER_NAMES = [
      "Black Pepper",
      "Green Cardamom",
      "Kashmiri Chilli Powder",
      "Kerala Garam Masala",
    ];

    BEST_SELLER_NAMES.forEach((targetName) => {
      const item = PRODUCTS.find((p) => p.name === targetName);
      if (!item) return;

      const card = document.createElement("article");
      card.className = "bs-card";
      card.innerHTML = `
        <div class="bs-media">
          <img class="bs-img" src="${item.image}" alt="${item.name}" />
        </div>
        <p class="bs-botanical">${item.botanical}</p>
        <h3 class="bs-name">${item.name}</h3>
        <p class="bs-aroma">${item.aroma}</p>
        <p class="bs-price">${item.price}</p>
      `;
      bestSellersGrid.appendChild(card);
    });
  }
})();
