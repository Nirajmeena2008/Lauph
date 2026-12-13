(function () {
  "use strict";

  var catData = window.KhaiteCatalog;
  if (!catData) return;

  var params = new URLSearchParams(window.location.search);
  var section = (params.get("section") || "women").toLowerCase();
  var activeCat = params.get("cat") || "Shop All";

  var SECTION_LABELS = {
    women: "Women",
    kids: "Kids & Baby",
    home: "Decor",
    gifts: "Gifts",
    discover: "Discover",
  };

  var SECTION_SUBTITLES = {
    women: "Sculpted tailoring, mulberry silk, and double-faced cashmere.",
    kids: "Heirloom knitwear, tailored coats, and newborn cashmere gift sets.",
    home: "Italian-woven cashmere throws, fine bone china, and Roman travertine accents.",
    gifts: "Curated luxury gift trunks, freshwater pearls, and keepsake boxes.",
    discover: "Explore the complete KHAITE world across ready-to-wear, home, and gifting.",
  };

  function getBaseProducts() {
    var all = catData.products;
    var bySection = all.filter(function (p) {
      if (section === "discover") return true;
      return p.section === section;
    });
    if (!bySection.length) bySection = all;

    if (!activeCat || activeCat === "Shop All" || activeCat === "Shop all") {
      return bySection;
    }

    var needle = activeCat.toLowerCase();
    var direct = bySection.filter(function (p) {
      var catLower = p.category.toLowerCase();
      var styleLower = p.style.toLowerCase();
      return (
        catLower === needle ||
        needle.includes(catLower) ||
        p.brand.toLowerCase().includes(needle) ||
        styleLower.includes(needle) ||
        needle.includes(styleLower) ||
        p.name.toLowerCase().includes(needle) ||
        (needle.includes("new") && p.badge.toLowerCase().includes("new")) ||
        (needle.includes("cashmere") && (p.name.toLowerCase().includes("cashmere") || catLower.includes("jumpers"))) ||
        (needle.includes("evening") && (p.style === "Gown" || p.style === "Cocktail" || p.name.toLowerCase().includes("evening"))) ||
        (needle.includes("coat") && p.category === "Jackets & Coats") ||
        (needle.includes("dress") && p.category === "Dresses & Jumpsuits") ||
        (needle.includes("gift") && (p.section === "gifts" || p.badge.toLowerCase().includes("gift")))
      );
    });
    return direct.length ? direct : bySection;
  }

  function renderHeader(baseList) {
    var secLabel = SECTION_LABELS[section] || "Women";
    var bc = document.getElementById("plp-breadcrumbs");
    var titleEl = document.getElementById("plp-title");
    var subtitleEl = document.getElementById("plp-subtitle");
    var pillsEl = document.getElementById("plp-category-pills");

    if (bc) {
      bc.innerHTML =
        '<a href="/in/en">Home</a> <span>/</span> ' +
        '<a href="/category.html?section=' + encodeURIComponent(section) + '&cat=Shop+All">' + secLabel + "</a>" +
        (activeCat !== "Shop All" ? ' <span>/</span> <span>' + activeCat + "</span>" : "");
    }
    if (titleEl) {
      if (activeCat === "Shop All") {
        var allTitles = {
          women: "Women's Collection",
          kids: "Kids & Baby Collection",
          home: "KHAITE Decor",
          gifts: "The Gift Guide",
          discover: "Discover KHAITE",
        };
        titleEl.textContent = allTitles[section] || secLabel;
      } else {
        titleEl.textContent = secLabel + " — " + activeCat;
      }
    }
    if (subtitleEl) {
      subtitleEl.textContent = SECTION_SUBTITLES[section] || SECTION_SUBTITLES.women;
    }
    document.title = (titleEl ? titleEl.textContent : secLabel) + " | KHAITE® India";

    if (pillsEl) {
      var cats = catData.sectionCategories[section] || catData.sectionCategories.women;
      pillsEl.innerHTML = cats
        .map(function (c) {
          var isAct = c.toLowerCase() === activeCat.toLowerCase();
          return (
            '<a class="plp-cat-pill' +
            (isAct ? " is-active" : "") +
            '" href="/category.html?section=' +
            encodeURIComponent(section) +
            "&cat=" +
            encodeURIComponent(c) +
            '">' +
            c +
            "</a>"
          );
        })
        .join("");
    }

    var colourSel = document.getElementById("filter-colour");
    var sizeSel = document.getElementById("filter-size");
    if (colourSel) {
      var colours = [];
      baseList.forEach(function (p) {
        if (colours.indexOf(p.color) === -1) colours.push(p.color);
      });
      colourSel.innerHTML =
        '<option value="">All Colours</option>' +
        colours.map(function (c) { return '<option value="' + c + '">' + c + "</option>"; }).join("");
    }
    if (sizeSel) {
      var sizes = [];
      baseList.forEach(function (p) {
        p.sizes.forEach(function (s) {
          if (sizes.indexOf(s) === -1) sizes.push(s);
        });
      });
      sizeSel.innerHTML =
        '<option value="">All Sizes</option>' +
        sizes.map(function (s) { return '<option value="' + s + '">' + s + "</option>"; }).join("");
    }
  }

  function renderGrid(baseList) {
    var grid = document.getElementById("plp-product-grid");
    var countEl = document.getElementById("plp-count");
    if (!grid) return;

    var colour = (document.getElementById("filter-colour") || {}).value || "";
    var size = (document.getElementById("filter-size") || {}).value || "";
    var price = (document.getElementById("filter-price") || {}).value || "";
    var sort = (document.getElementById("sort-select") || {}).value || "default";

    var filtered = baseList.filter(function (p) {
      if (colour && p.color !== colour) return false;
      if (size && p.sizes.indexOf(size) === -1) return false;
      if (price === "under60" && p.priceNum >= 60000) return false;
      if (price === "60to120" && (p.priceNum < 60000 || p.priceNum > 120000)) return false;
      if (price === "over120" && p.priceNum <= 120000) return false;
      return true;
    });

    if (sort === "price-asc") {
      filtered.sort(function (a, b) { return a.priceNum - b.priceNum; });
    } else if (sort === "price-desc") {
      filtered.sort(function (a, b) { return b.priceNum - a.priceNum; });
    } else if (sort === "new") {
      filtered.sort(function (a, b) { return (b.badge === "New Season" ? 1 : 0) - (a.badge === "New Season" ? 1 : 0); });
    }

    if (countEl) {
      countEl.textContent = "1 - " + filtered.length + " of " + filtered.length + " items";
    }

    var wishlistIds = catData.getWishlistIds();

    if (!filtered.length) {
      grid.innerHTML = '<p style="grid-column: 1 / -1; color: var(--text-secondary);">No items match the selected filters.</p>';
      return;
    }

    grid.innerHTML = filtered
      .map(function (p) {
        var isSaved = wishlistIds.indexOf(p.id) !== -1;
        var colorOpts = catData.getColorOptions ? catData.getColorOptions(p) : [{ hex: "#f5f0e6", name: p.color }];
        var defaultColor = colorOpts[0] ? colorOpts[0].name : p.color;
        var swatchesHtml = colorOpts
          .map(function (opt, idx) {
            return (
              '<button type="button" class="swatch-dot' +
              (idx === 0 ? " is-selected" : "") +
              '" data-swatch-color="' + opt.name + '" title="' + opt.name + '" aria-label="Select colour ' + opt.name + '" style="background:' + opt.hex + ';"></button>'
            );
          })
          .join("");
        return (
          '<article class="product-card" data-pid="' + p.id + '">' +
          '<div class="product-swatch">' +
          '<a href="/product.html?pid=' + p.id + "&color=" + encodeURIComponent(defaultColor) + '" class="product-img-link">' +
          '<img src="' + p.img + '" alt="' + p.name + '" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=\'https://i.pinimg.com/736x/9c/23/c2/9c23c27e10646946281e822d47243d08.jpg\';" />' +
          "</a>" +
          '<button type="button" class="wishlist-heart-btn' + (isSaved ? " is-saved" : "") + '" data-wish-pid="' + p.id + '" aria-label="Save to Wishlist">&#9829;</button>' +
          '<span class="brand-tag">' + p.brand + "</span>" +
          "</div>" +
          '<div class="product-meta">' +
          '<div class="swatch-row">' + swatchesHtml + "</div>" +
          '<h4><a href="/product.html?pid=' + p.id + "&color=" + encodeURIComponent(defaultColor) + '" class="product-title-link">' + p.name + "</a></h4>" +
          '<p class="price">' + p.priceInr + "</p>" +
          '<div class="card-actions-row">' +
          '<button type="button" class="btn-outline quickshop-trigger" data-pid="' + p.id + '" data-selected-color="' + defaultColor + '">Quick Shop</button>' +
          '<a href="/product.html?pid=' + p.id + "&color=" + encodeURIComponent(defaultColor) + '" class="btn-outline product-view-link" style="text-align:center;text-decoration:none;">View</a>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll(".product-card").forEach(function (card) {
      var dots = card.querySelectorAll(".swatch-dot");
      var pid = card.getAttribute("data-pid");
      dots.forEach(function (dot) {
        dot.addEventListener("click", function () {
          dots.forEach(function (d) { d.classList.remove("is-selected"); });
          dot.classList.add("is-selected");
          var chosenColor = dot.getAttribute("data-swatch-color") || "";
          var qsBtn = card.querySelector(".quickshop-trigger");
          if (qsBtn) qsBtn.setAttribute("data-selected-color", chosenColor);
          var newHref = "/product.html?pid=" + pid + "&color=" + encodeURIComponent(chosenColor);
          card.querySelectorAll(".product-img-link, .product-title-link, .product-view-link").forEach(function (lnk) {
            lnk.setAttribute("href", newHref);
          });
        });
      });
    });

    grid.querySelectorAll(".wishlist-heart-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var pid = btn.getAttribute("data-wish-pid");
        var next = catData.toggleWishlist(pid);
        btn.classList.toggle("is-saved", next.indexOf(pid) !== -1);
      });
    });

    if (window.StorefrontBindQuickshop) {
      window.StorefrontBindQuickshop(grid);
    }
  }

  function init() {
    var baseList = getBaseProducts();
    renderHeader(baseList);
    renderGrid(baseList);

    ["filter-colour", "filter-size", "filter-price", "sort-select"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("change", function () { renderGrid(baseList); });
    });

    var clearBtn = document.getElementById("clear-filters-btn");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        ["filter-colour", "filter-size", "filter-price"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.value = "";
        });
        var sortEl = document.getElementById("sort-select");
        if (sortEl) sortEl.value = "default";
        renderGrid(baseList);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
