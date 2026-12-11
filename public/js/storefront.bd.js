(function () {
  "use strict";

  var cartCount = 0;
  var wishlistLoaded = false;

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
              '<div class="product-swatch swatch-' + item.color + '">' +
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
          '<p class="eyebrow">' + product.brand + "</p>" +
          "<h3>" + product.name + "</h3>" +
          '<p class="quickshop-price">' + product.formattedInr + "</p>" +
          '<p class="quickshop-desc">' + product.description + "</p>" +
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
            cartCount += 1;
            var badge = document.getElementById("bag-count");
            if (badge) {
              badge.textContent = String(cartCount);
              if (window.MotionEffects) window.MotionEffects.popBag(badge);
            }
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
    }
  }

  function init() {
    initTabs();
    bindQuickshopTriggers(document);
    initNewsletter();
    initModalClose();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
