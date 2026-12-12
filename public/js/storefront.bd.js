(function () {
  "use strict";

  var bagItems = [];
  var wishlistLoaded = false;

  var CATALOG = [
    {
      id: "RL-W01",
      brand: "KHAITE Collection",
      name: "Ivory Satin Bias Dress & Camel Coat",
      priceInr: "₹1,25,900",
      priceNum: 125900,
      img: "https://i.pinimg.com/736x/9c/23/c2/9c23c27e10646946281e822d47243d08.jpg",
    },
    {
      id: "RL-W02",
      brand: "KHAITE Collection",
      name: "Cream Cashmere Wrap Coat",
      priceInr: "₹1,93,500",
      priceNum: 193500,
      img: "https://i.pinimg.com/736x/0d/3c/c8/0d3cc87233f32b17ba781270cfe28c9e.jpg",
    },
    {
      id: "RL-W03",
      brand: "KHAITE Atelier",
      name: "Charcoal Tailored Coat & Ivory Dress",
      priceInr: "₹75,600",
      priceNum: 75600,
      img: "https://i.pinimg.com/736x/33/43/34/3343349fb5f411d08850a4086585f5b1.jpg",
    },
    {
      id: "RL-W04",
      brand: "KHAITE Studio",
      name: "Black Silk Evening Dress & Trench",
      priceInr: "₹54,100",
      priceNum: 54100,
      img: "https://i.pinimg.com/736x/cc/99/d3/cc99d3e4e42f3b70782904474013f7d3.jpg",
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
          "<p>Size: " + item.size + " · " + item.priceInr + "</p>" +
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
        renderBag();
      });
    });
  }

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
    renderResults("");
  }

  function openQuickshop(pid) {
    var modal = document.getElementById("quickshop-modal");
    var body = document.getElementById("quickshop-body");
    if (!modal || !body) return;

    fetch("/api/quickshop?pid=" + encodeURIComponent(pid))
      .then(function (r) {
        return r.json();
      })
      .then(function (product) {
        body.innerHTML =
          '<p class="footer-heading" style="margin-bottom:6px;">' + product.brand + "</p>" +
          '<h3 style="font-family:var(--font-display);font-size:28px;font-weight:400;margin:0 0 8px;">' + product.name + "</h3>" +
          '<p class="price" style="margin-bottom:12px;">' + product.formattedInr + "</p>" +
          '<p style="font-size:14px;color:var(--text-secondary);margin:0 0 16px;">' + product.description + "</p>" +
          '<div class="size-row">' +
          product.sizes
            .map(function (s, idx) {
              return (
                '<button type="button" class="size-pill' +
                (idx === 1 ? " selected" : "") +
                '">' +
                s +
                "</button>"
              );
            })
            .join("") +
          "</div>" +
          '<button type="button" id="add-to-bag-btn" class="btn-primary">Add to Bag</button>';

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
            var catalogItem = CATALOG.find(function (c) { return c.id === product.id; });
            bagItems.push({
              id: product.id,
              name: product.name,
              size: selectedPill ? selectedPill.textContent : "S",
              priceInr: product.formattedInr,
              priceNum: catalogItem ? catalogItem.priceNum : 75000,
              img: product.imageUrl,
            });
            renderBag();
            var badge = document.getElementById("bag-count");
            if (badge && window.MotionEffects) window.MotionEffects.popBag(badge);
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
        openQuickshop(btn.getAttribute("data-pid"));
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
    bindQuickshopTriggers(document);
    initBagDrawer();
    initSearch();
    initNewsletter();
    initModalClose();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
