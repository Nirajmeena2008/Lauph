(function () {
  "use strict";

  var bagItems = window.KhaiteCatalog ? window.KhaiteCatalog.getBag() : [];
  var wishlistLoaded = false;

  var CATALOG = (window.KhaiteCatalog && window.KhaiteCatalog.products) || [
    {
      id: "RL-W01",
      brand: "KHAITE Collection",
      name: "Ivory Satin Bias Dress & Camel Coat",
      priceInr: "₹1,25,900",
      priceNum: 125900,
      img: "https://i.pinimg.com/736x/9c/23/c2/9c23c27e10646946281e822d47243d08.jpg",
    },
  ];

  function initTabs() {
    var tabButtons = document.querySelectorAll("[data-tab-target]");
    var tabPanels = document.querySelectorAll("[data-tab-panel]");

    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var targetId = btn.getAttribute("data-tab-target");
        tabButtons.forEach(function (b) {
          b.setAttribute("aria-selected", b === btn ? "true" : "false");
          b.classList.toggle("active", b === btn);
        });
        tabPanels.forEach(function (panel) {
          var isMatch = panel.getAttribute("data-tab-panel") === targetId;
          panel.hidden = !isMatch;
          if (isMatch && window.MotionEffects) {
            window.MotionEffects.animatePanel(panel);
          }
        });
        if (targetId === "for-you-wishlist-tab" && !wishlistLoaded) {
          loadWishlist();
        }
      });
    });
  }

  function loadWishlist() {
    var container = document.getElementById("wishlist-dynamic-grid");
    if (!container) return;
    wishlistLoaded = true;
    fetch("/api/wishlist/show?forYouHP=true")
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        container.innerHTML = (data.items || [])
          .map(function (item) {
            return (
              '<article class="product-card">' +
              '<div class="product-swatch">' +
              (item.imageUrl
                ? '<img src="' + item.imageUrl + '" alt="' + item.name + '" referrerpolicy="no-referrer" />'
                : "") +
              '<span class="brand-tag">' + item.brand + "</span>" +
              "</div>" +
              '<div class="product-meta">' +
              "<h4>" + item.name + "</h4>" +
              '<p class="price">' + item.formattedInr + "</p>" +
              '<button type="button" class="btn-outline quickshop-trigger" data-pid="' +
              item.id +
              '">Quick Shop</button>' +
              "</div></article>"
            );
          })
          .join("");
        bindQuickshopTriggers(container);
      })
      .catch(function () {
        container.innerHTML = "<p>Unable to load wishlist items.</p>";
      });
  }

  function renderBag() {
    var list = document.getElementById("bag-items-list");
    var subtotalEl = document.getElementById("bag-subtotal");
    var badge = document.getElementById("bag-count");
    if (badge) badge.textContent = String(bagItems.length);
    if (!list || !subtotalEl) return;

    if (!bagItems.length) {
      list.innerHTML = '<p style="color: var(--text-secondary); font-size: 14px;">Your shopping bag is empty.</p>';
      subtotalEl.textContent = "₹0";
      return;
    }

    var total = 0;
    list.innerHTML = bagItems
      .map(function (item, idx) {
        total += item.priceNum;
        return (
          '<div class="bag-item-row">' +
          '<img src="' + item.img + '" alt="' + item.name + '" referrerpolicy="no-referrer" />' +
          '<div class="bag-item-meta">' +
          "<h5>" + item.name + "</h5>" +
          "<p>Size: " + item.size + (item.color ? " · " + item.color : "") + " · " + item.priceInr + "</p>" +
          "</div>" +
          '<button type="button" class="bag-remove-btn" data-remove-idx="' + idx + '">Remove</button>' +
          "</div>"
        );
      })
      .join("");

    subtotalEl.textContent = "₹" + total.toLocaleString("en-IN");

    list.querySelectorAll(".bag-remove-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-remove-idx"), 10);
        bagItems.splice(idx, 1);
        if (window.KhaiteCatalog) window.KhaiteCatalog.saveBag(bagItems);
        renderBag();
      });
    });
  }

  function addItemToBag(product, size, color) {
    var catalogItem = CATALOG.find(function (c) { return c.id === product.id; });
    bagItems.push({
      id: product.id,
      name: product.name,
      size: size || "S",
      color: color || (catalogItem && catalogItem.color) || product.colorName || "",
      priceInr: product.formattedInr || product.priceInr || (catalogItem && catalogItem.priceInr) || "₹75,000",
      priceNum: (catalogItem && catalogItem.priceNum) || product.priceNum || 75000,
      img: product.imageUrl || product.img || (catalogItem && catalogItem.img) || "",
    });
    if (window.KhaiteCatalog) window.KhaiteCatalog.saveBag(bagItems);
    renderBag();
    var badge = document.getElementById("bag-count");
    if (badge && window.MotionEffects) window.MotionEffects.popBag(badge);
  }

  window.StorefrontAddToBag = addItemToBag;
  window.StorefrontBindQuickshop = bindQuickshopTriggers;

  function initBagDrawer() {
    var openBtn = document.getElementById("bag-toggle-btn");
    var drawer = document.getElementById("rlc-bag-drawer");
    var closeBtn = document.getElementById("bag-close-btn");
    if (!openBtn || !drawer) return;

    openBtn.addEventListener("click", function () {
      renderBag();
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
    });
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        drawer.classList.remove("is-open");
        drawer.setAttribute("aria-hidden", "true");
      });
    }
  }

  function initSearch() {
    var input = document.getElementById("site-search-input");
    var resultsEl = document.getElementById("search-results-grid");
    var overlay = document.getElementById("rlc-search-overlay");
    var clearBtn = document.getElementById("search-clear-btn");
    if (!input || !resultsEl) return;

    function renderResults(q) {
      var term = (q || "").trim().toLowerCase();
      var matches = CATALOG.filter(function (p) {
        return !term || p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term);
      });
      resultsEl.innerHTML = matches
        .map(function (p) {
          return (
            '<button type="button" class="search-result-item" data-search-pid="' + p.id + '">' +
            '<img src="' + p.img + '" alt="' + p.name + '" referrerpolicy="no-referrer" />' +
            '<div><div style="font-size:13px;font-weight:500;">' + p.name + "</div>" +
            '<div style="font-size:12px;color:var(--text-secondary);">' + p.brand + " · " + p.priceInr + "</div></div>" +
            "</button>"
          );
        })
        .join("");

      resultsEl.querySelectorAll("[data-search-pid]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          if (overlay) overlay.classList.remove("is-open");
          openQuickshop(btn.getAttribute("data-search-pid"));
        });
      });
    }

    input.addEventListener("input", function () {
      renderResults(input.value);
    });
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        input.value = "";
        renderResults("");
        input.focus();
      });
    }
    document.querySelectorAll(".trending-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var term = chip.getAttribute("data-search-term") || "";
        input.value = term;
        renderResults(term);
      });
    });
    renderResults("");
  }

  function initCountrySelector() {
    var btn = document.getElementById("country-selector-btn");
    var panel = document.getElementById("country-selector-panel");
    var closeBtn = document.getElementById("country-close-btn");
    var label = document.getElementById("current-region-label");
    if (!btn || !panel) return;

    btn.addEventListener("click", function () {
      var nextHidden = !panel.hidden;
      panel.hidden = nextHidden;
      btn.setAttribute("aria-expanded", nextHidden ? "false" : "true");
    });
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        panel.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      });
    }
    panel.querySelectorAll(".country-option").forEach(function (opt) {
      opt.addEventListener("click", function () {
        panel.querySelectorAll(".country-option").forEach(function (o) {
          o.classList.remove("is-selected");
        });
        opt.classList.add("is-selected");
        if (label) label.textContent = opt.getAttribute("data-region");
        panel.hidden = true;
        btn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initWishlistShortcut() {
    var btn = document.getElementById("wishlist-toggle-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var wishlistTab = document.querySelector('[data-tab-target="for-you-wishlist-tab"]');
      if (wishlistTab) wishlistTab.click();
      var section = document.getElementById("for-you-section");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    });
  }

  function initAccountModal() {
    var openBtn = document.getElementById("account-toggle-btn");
    var drawerBtn = document.getElementById("drawer-signin-btn");
    var modal = document.getElementById("account-modal");
    var closeBtn = document.getElementById("account-close-btn");
    var statusEl = document.getElementById("account-status");
    if (!modal) return;

    function openAccount() {
      var menuDrawer = document.getElementById("rlc-flyout-drawer");
      if (menuDrawer) {
        menuDrawer.classList.remove("is-open");
        menuDrawer.setAttribute("aria-hidden", "true");
      }
      modal.hidden = false;
      if (window.MotionEffects) {
        window.MotionEffects.openModal(modal.querySelector(".modal-card"));
      }
    }

    if (openBtn) openBtn.addEventListener("click", openAccount);
    if (drawerBtn) drawerBtn.addEventListener("click", openAccount);
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        modal.hidden = true;
      });
    }
    modal.addEventListener("click", function (e) {
      if (e.target === modal) modal.hidden = true;
    });

    modal.querySelectorAll("[data-account-tab]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-account-tab");
        modal.querySelectorAll("[data-account-tab]").forEach(function (t) {
          t.classList.toggle("active", t === tab);
        });
        var signInForm = document.getElementById("account-signin-form");
        var regForm = document.getElementById("account-register-form");
        if (signInForm) signInForm.hidden = target !== "signin";
        if (regForm) regForm.hidden = target !== "register";
        if (statusEl) statusEl.textContent = "";
      });
    });

    ["account-signin-form", "account-register-form"].forEach(function (formId) {
      var form = document.getElementById(formId);
      if (!form) return;
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        if (statusEl) {
          statusEl.textContent =
            formId === "account-signin-form"
              ? "Welcome back to KHAITE Women."
              : "Your KHAITE Women account has been created.";
        }
        form.reset();
      });
    });
  }

  function openQuickshop(pid, preselectedColor) {
    var modal = document.getElementById("quickshop-modal");
    var body = document.getElementById("quickshop-body");
    if (!modal || !body) return;

    fetch("/api/quickshop?pid=" + encodeURIComponent(pid))
      .then(function (r) {
        return r.json();
      })
      .then(function (product) {
        var catalogItem = CATALOG.find(function (c) { return c.id === product.id; }) || product;
        var colorOpts =
          window.KhaiteCatalog && window.KhaiteCatalog.getColorOptions
            ? window.KhaiteCatalog.getColorOptions(catalogItem)
            : [{ hex: "#f5f0e6", name: product.colorName || "Classic" }];
        var activeColorIdx = 0;
        if (preselectedColor) {
          var foundIdx = colorOpts.findIndex(function (c) {
            return c.name.toLowerCase() === preselectedColor.toLowerCase();
          });
          if (foundIdx !== -1) activeColorIdx = foundIdx;
        }
        var chosenColor = (colorOpts[activeColorIdx] && colorOpts[activeColorIdx].name) || product.colorName || "Classic";

        body.innerHTML =
          '<p class="footer-heading" style="margin-bottom:6px;">' + product.brand + "</p>" +
          '<h3 style="font-family:var(--font-display);font-size:28px;font-weight:400;margin:0 0 8px;">' + product.name + "</h3>" +
          '<p class="price" style="margin-bottom:12px;">' + product.formattedInr + "</p>" +
          '<p style="font-size:14px;color:var(--text-secondary);margin:0 0 14px;">' + product.description + "</p>" +
          '<div style="margin-bottom:14px;">' +
          '<div class="pdp-label" style="margin-bottom:8px;">Colour: <strong id="qs-color-label">' + chosenColor + "</strong></div>" +
          '<div class="swatch-row" style="gap:8px;">' +
          colorOpts
            .map(function (opt, idx) {
              return (
                '<button type="button" class="swatch-dot' +
                (idx === activeColorIdx ? " is-selected" : "") +
                '" data-qs-color="' + opt.name + '" title="' + opt.name + '" aria-label="Select colour ' + opt.name + '" style="background:' + opt.hex + ';width:18px;height:18px;"></button>'
              );
            })
            .join("") +
          "</div></div>" +
          '<div class="size-row">' +
          product.sizes
            .map(function (s, idx) {
              return (
                '<button type="button" class="size-pill' +
                (idx === 1 || product.sizes.length === 1 ? " selected" : "") +
                '">' +
                s +
                "</button>"
              );
            })
            .join("") +
          "</div>" +
          '<button type="button" id="add-to-bag-btn" class="btn-primary">Add to Bag</button>';

        var qsDots = body.querySelectorAll("[data-qs-color]");
        var qsColorLabel = document.getElementById("qs-color-label");
        qsDots.forEach(function (dot) {
          dot.addEventListener("click", function () {
            qsDots.forEach(function (d) { d.classList.remove("is-selected"); });
            dot.classList.add("is-selected");
            chosenColor = dot.getAttribute("data-qs-color") || chosenColor;
            if (qsColorLabel) qsColorLabel.textContent = chosenColor;
          });
        });

        body.querySelectorAll(".size-pill").forEach(function (pill) {
          pill.addEventListener("click", function () {
            body.querySelectorAll(".size-pill").forEach(function (p) {
              p.classList.remove("selected");
            });
            pill.classList.add("selected");
          });
        });

        var addBtn = document.getElementById("add-to-bag-btn");
        if (addBtn) {
          addBtn.addEventListener("click", function () {
            var selectedPill = body.querySelector(".size-pill.selected");
            addItemToBag(product, selectedPill ? selectedPill.textContent : "S", chosenColor);
            modal.hidden = true;
          });
        }
        modal.hidden = false;
        if (window.MotionEffects) {
          window.MotionEffects.openModal(modal.querySelector(".modal-card"));
        }
      });
  }

  function bindQuickshopTriggers(root) {
    (root || document).querySelectorAll(".quickshop-trigger").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openQuickshop(btn.getAttribute("data-pid"), btn.getAttribute("data-selected-color"));
      });
    });
  }

  function initNewsletter() {
    var form = document.getElementById("newsletter-form");
    var status = document.getElementById("newsletter-status");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input[type='email']");
      if (!input || !input.value.trim()) return;
      if (window.AEPTrack) window.AEPTrack.emailSignup("footer");
      if (status) status.textContent = "Thank you for subscribing to KHAITE.";
      input.value = "";
    });
  }

  function initModalClose() {
    var modal = document.getElementById("quickshop-modal");
    var closeBtn = document.getElementById("quickshop-close");
    if (closeBtn && modal) {
      closeBtn.addEventListener("click", function () {
        modal.hidden = true;
      });
      modal.addEventListener("click", function (e) {
        if (e.target === modal) modal.hidden = true;
      });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (modal) modal.hidden = true;
        var accModal = document.getElementById("account-modal");
        if (accModal) accModal.hidden = true;
        var countryPanel = document.getElementById("country-selector-panel");
        if (countryPanel) countryPanel.hidden = true;
        var bagDrawer = document.getElementById("rlc-bag-drawer");
        if (bagDrawer) {
          bagDrawer.classList.remove("is-open");
          bagDrawer.setAttribute("aria-hidden", "true");
        }
        var searchBar = document.getElementById("rlc-search-overlay");
        if (searchBar) searchBar.classList.remove("is-open");
      }
    });
  }

  function init() {
    initTabs();
    renderBag();
    bindQuickshopTriggers(document);
    initBagDrawer();
    initSearch();
    initCountrySelector();
    initWishlistShortcut();
    initAccountModal();
    initNewsletter();
    initModalClose();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
