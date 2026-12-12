(function () {
  "use strict";

  var catData = window.KhaiteCatalog;
  if (!catData) return;

  var params = new URLSearchParams(window.location.search);
  var pid = params.get("pid") || "RL-W01";
  var initialColor = params.get("color") || "";
  var product = catData.getById(pid) || catData.products[0];

  function renderPdp() {
    var bc = document.getElementById("pdp-breadcrumbs");
    var container = document.getElementById("pdp-container");
    var relatedGrid = document.getElementById("pdp-related-grid");

    document.title = product.name + " | KHAITE® India";

    if (bc) {
      bc.innerHTML =
        '<a href="/in/en">Home</a> <span>/</span> ' +
        '<a href="/category.html?section=' + encodeURIComponent(product.section) + '&cat=Shop+All">' + product.section.toUpperCase() + '</a> <span>/</span> ' +
        '<a href="/category.html?section=' + encodeURIComponent(product.section) + '&cat=' + encodeURIComponent(product.category) + '">' + product.category + '</a> <span>/</span> ' +
        "<span>" + product.name + "</span>";
    }

    var wishlistIds = catData.getWishlistIds();
    var isSaved = wishlistIds.indexOf(product.id) !== -1;
    var colorOptions = catData.getColorOptions ? catData.getColorOptions(product) : [{ hex: "#f5f0e6", name: product.color }];
    var activeColorIdx = 0;
    if (initialColor) {
      var foundIdx = colorOptions.findIndex(function (c) {
        return c.name.toLowerCase() === initialColor.toLowerCase();
      });
      if (foundIdx !== -1) activeColorIdx = foundIdx;
    }
    var selectedColor = (colorOptions[activeColorIdx] && colorOptions[activeColorIdx].name) || product.color;

    if (container) {
      container.innerHTML =
        '<div class="pdp-gallery">' +
        '<div class="pdp-main-image">' +
        '<img src="' + product.img + '" alt="' + product.name + '" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=\'https://i.pinimg.com/736x/9c/23/c2/9c23c27e10646946281e822d47243d08.jpg\';" />' +
        "</div>" +
        "</div>" +
        '<div class="pdp-info">' +
        '<p class="pdp-brand">' + product.brand + "</p>" +
        '<h1 class="pdp-title">' + product.name + "</h1>" +
        '<p class="pdp-price">' + product.priceInr + "</p>" +
        '<p class="pdp-desc">' + product.description + "</p>" +
        '<div class="pdp-option-block">' +
        '<span class="pdp-label">Colour: <strong id="pdp-color-label">' + selectedColor + "</strong></span>" +
        '<div class="swatch-row" style="margin-top:10px;gap:10px;">' +
        colorOptions
          .map(function (opt, idx) {
            return (
              '<button type="button" class="swatch-dot' +
              (idx === activeColorIdx ? " is-selected" : "") +
              '" data-color-name="' + opt.name + '" title="' + opt.name + '" aria-label="Select colour ' + opt.name + '" style="background:' + opt.hex + ';width:22px;height:22px;"></button>'
            );
          })
          .join("") +
        "</div>" +
        "</div>" +
        '<div class="pdp-option-block">' +
        '<span class="pdp-label">Select Size</span>' +
        '<div class="size-row">' +
        product.sizes
          .map(function (s, idx) {
            return '<button type="button" class="size-pill' + (idx === 0 || (product.sizes.length > 1 && idx === 1) ? " selected" : "") + '">' + s + "</button>";
          })
          .join("") +
        "</div>" +
        "</div>" +
        '<div class="pdp-cta-row">' +
        '<button type="button" id="pdp-add-bag" class="btn-primary" style="flex:1;">Add to Bag</button>' +
        '<button type="button" id="pdp-wish-btn" class="btn-outline">' + (isSaved ? "Saved ♥" : "Save ♡") + "</button>" +
        "</div>" +
        '<p id="pdp-feedback" style="font-size:13px;color:var(--accent-primary);margin:8px 0 0;"></p>' +
        '<details class="pdp-details" open>' +
        "<summary>Details &amp; Craftsmanship</summary>" +
        "<ul>" +
        (product.details || []).map(function (d) { return "<li>" + d + "</li>"; }).join("") +
        "</ul>" +
        "</details>" +
        '<details class="pdp-details">' +
        "<summary>Complimentary Delivery &amp; Returns</summary>" +
        "<p style=\"font-size:13px;color:var(--text-secondary);margin:8px 0 0;\">Complimentary express shipping and 30-day returns on all orders.</p>" +
        "</details>" +
        "</div>";

      var colorDots = container.querySelectorAll(".swatch-dot");
      var colorLabel = document.getElementById("pdp-color-label");
      colorDots.forEach(function (dot) {
        dot.addEventListener("click", function () {
          colorDots.forEach(function (d) { d.classList.remove("is-selected"); });
          dot.classList.add("is-selected");
          selectedColor = dot.getAttribute("data-color-name") || product.color;
          if (colorLabel) colorLabel.textContent = selectedColor;
        });
      });

      var pills = container.querySelectorAll(".size-pill");
      pills.forEach(function (pill) {
        pill.addEventListener("click", function () {
          pills.forEach(function (p) { p.classList.remove("selected"); });
          pill.classList.add("selected");
        });
      });

      var addBtn = document.getElementById("pdp-add-bag");
      if (addBtn) {
        addBtn.addEventListener("click", function () {
          var sel = container.querySelector(".size-pill.selected");
          var chosenSize = sel ? sel.textContent : product.sizes[0];
          if (window.StorefrontAddToBag) {
            window.StorefrontAddToBag(product, chosenSize, selectedColor);
          }
          var fb = document.getElementById("pdp-feedback");
          if (fb) fb.textContent = "Added (" + chosenSize + " · " + selectedColor + ") to your shopping bag.";
        });
      }

      var wishBtn = document.getElementById("pdp-wish-btn");
      if (wishBtn) {
        wishBtn.addEventListener("click", function () {
          var next = catData.toggleWishlist(product.id);
          wishBtn.textContent = next.indexOf(product.id) !== -1 ? "Saved ♥" : "Save ♡";
        });
      }
    }

    if (relatedGrid) {
      var related = catData.products
        .filter(function (p) { return p.id !== product.id; })
        .slice(0, 4);
      relatedGrid.innerHTML = related
        .map(function (p) {
          return (
            '<article class="product-card">' +
            '<div class="product-swatch">' +
            '<a href="/product.html?pid=' + p.id + '" class="product-img-link">' +
            '<img src="' + p.img + '" alt="' + p.name + '" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src=\'https://i.pinimg.com/736x/9c/23/c2/9c23c27e10646946281e822d47243d08.jpg\';" />' +
            "</a>" +
            '<span class="brand-tag">' + p.brand + "</span>" +
            "</div>" +
            '<div class="product-meta">' +
            '<h4><a href="/product.html?pid=' + p.id + '" class="product-title-link">' + p.name + "</a></h4>" +
            '<p class="price">' + p.priceInr + "</p>" +
            '<button type="button" class="btn-outline quickshop-trigger" data-pid="' + p.id + '">Quick Shop</button>' +
            "</div></article>"
          );
        })
        .join("");
      if (window.StorefrontBindQuickshop) {
        window.StorefrontBindQuickshop(relatedGrid);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderPdp);
  } else {
    renderPdp();
  }
})();
