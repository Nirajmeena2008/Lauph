(function () {
  "use strict";

  var FLYOUT_DATA = {
    "new-arrivals": {
      columns: [
        {
          heading: "Featured Edits",
          links: ["Holiday Dressing", "Winter 2026 Atelier", "Satin & Silk Edit", "Cashmere Essentials"],
        },
        {
          heading: "By Category",
          links: ["Dresses & Gowns", "Coats & Trench Coats", "Knitwear", "Tailoring"],
        },
      ],
      cards: [
        {
          title: "Satin & Camel",
          img: "https://i.pinimg.com/736x/9c/23/c2/9c23c27e10646946281e822d47243d08.jpg",
          href: "#for-you-section",
        },
        {
          title: "Winter Cashmere",
          img: "https://i.pinimg.com/736x/0d/3c/c8/0d3cc87233f32b17ba781270cfe28c9e.jpg",
          href: "#cashmere",
        },
        {
          title: "Belted Silhouettes",
          img: "https://i.pinimg.com/736x/fd/dd/3f/fddd3ff7ab2e8bfa9034795991d185d9.jpg",
          href: "#for-you-section",
        },
        {
          title: "City Trench",
          img: "https://i.pinimg.com/736x/98/dd/32/98dd32525945d92ef04a9da5840307e0.jpg",
          href: "#outerwear",
        },
      ],
    },
    collection: {
      columns: [
        {
          heading: "Women's Lines",
          links: ["Ralph Lauren Collection", "Polo Ralph Lauren Women", "Lauren Ralph Lauren", "RLX Women"],
        },
        {
          heading: "Signature Pieces",
          links: ["Silk Bias Dresses", "Double-Faced Coats", "Cable-Knit Cashmere", "Leather Handbags"],
        },
      ],
      cards: [
        {
          title: "Collection",
          img: "https://i.pinimg.com/736x/15/46/74/154674843b3f8a567b3651ccf90ff021.jpg",
          href: "#for-you-section",
        },
        {
          title: "Polo Women",
          img: "https://i.pinimg.com/736x/33/43/34/3343349fb5f411d08850a4086585f5b1.jpg",
          href: "#for-you-section",
        },
        {
          title: "Lauren",
          img: "https://i.pinimg.com/736x/4b/1a/9d/4b1a9dde7fd33610384d8dddde1b23e2.jpg",
          href: "#atelier",
        },
        {
          title: "Evening Edit",
          img: "https://i.pinimg.com/736x/1a/4b/76/1a4b76e8dd9b33f18cfe0c429994f89a.jpg",
          href: "#eveningwear",
        },
      ],
    },
    eveningwear: {
      columns: [
        {
          heading: "Evening & Occasion",
          links: ["Column Gowns", "Satin Slip Dresses", "Velvet & Silk", "Evening Coats"],
        },
        {
          heading: "Accessories",
          links: ["Pearl Jewellery", "Evening Clutches", "Silk Scarves"],
        },
      ],
      cards: [
        {
          title: "Navy Column Gown",
          img: "https://i.pinimg.com/736x/e2/2b/6e/e22b6e943c33f5502224d537a8620470.jpg",
          href: "#eveningwear",
        },
        {
          title: "Black Silk & Trench",
          img: "https://i.pinimg.com/736x/cc/99/d3/cc99d3e4e42f3b70782904474013f7d3.jpg",
          href: "#eveningwear",
        },
        {
          title: "White Coat & Gown",
          img: "https://i.pinimg.com/736x/1a/4b/76/1a4b76e8dd9b33f18cfe0c429994f89a.jpg",
          href: "#eveningwear",
        },
      ],
    },
    outerwear: {
      columns: [
        {
          heading: "Coats & Jackets",
          links: ["Camel Trench Coats", "Cashmere Wrap Coats", "Wool Overcoats", "Tailored Blazers"],
        },
      ],
      cards: [
        {
          title: "Camel Trench",
          img: "https://i.pinimg.com/736x/98/dd/32/98dd32525945d92ef04a9da5840307e0.jpg",
          href: "#for-you-section",
        },
        {
          title: "Cream Cashmere",
          img: "https://i.pinimg.com/736x/0d/3c/c8/0d3cc87233f32b17ba781270cfe28c9e.jpg",
          href: "#cashmere",
        },
        {
          title: "Charcoal Wool",
          img: "https://i.pinimg.com/736x/33/43/34/3343349fb5f411d08850a4086585f5b1.jpg",
          href: "#for-you-section",
        },
      ],
    },
    gifts: {
      columns: [
        {
          heading: "Women's Gift Guide",
          links: ["Our Favourite Gifts", "Cashmere Gifts", "Silk & Evening Gifts", "Signature Accessories"],
        },
      ],
      cards: [
        {
          title: "Holiday Gifts",
          img: "https://i.pinimg.com/736x/fd/dd/3f/fddd3ff7ab2e8bfa9034795991d185d9.jpg",
          href: "#rlc-hero",
        },
        {
          title: "Cashmere & Pearls",
          img: "https://i.pinimg.com/736x/0d/3c/c8/0d3cc87233f32b17ba781270cfe28c9e.jpg",
          href: "#cashmere",
        },
        {
          title: "Evening Classics",
          img: "https://i.pinimg.com/736x/4b/1a/9d/4b1a9dde7fd33610384d8dddde1b23e2.jpg",
          href: "#atelier",
        },
      ],
    },
    discover: {
      columns: [
        {
          heading: "World of RL Women",
          links: ["Winter 2026 Campaign", "The Women's Atelier", "Heritage Craftsmanship", "Runway Archive"],
        },
      ],
      cards: [
        {
          title: "The Atelier",
          img: "https://i.pinimg.com/736x/4b/1a/9d/4b1a9dde7fd33610384d8dddde1b23e2.jpg",
          href: "#atelier",
        },
        {
          title: "Winter Knitwear",
          img: "https://i.pinimg.com/736x/15/46/74/154674843b3f8a567b3651ccf90ff021.jpg",
          href: "#cashmere",
        },
        {
          title: "Timeless Tailoring",
          img: "https://i.pinimg.com/736x/98/dd/32/98dd32525945d92ef04a9da5840307e0.jpg",
          href: "#for-you-section",
        },
      ],
    },
  };

  function initMegaMenu() {
    var header = document.querySelector(".site-header");
    var panel = document.getElementById("rlc-mega-flyout");
    var navItems = document.querySelectorAll(".js-nav-level-1-item[data-flyout]");
    if (!header || !panel || !navItems.length) return;

    var closeTimer = null;
    var activeKey = null;

    function bindCarouselControls() {
      var track = panel.querySelector(".flyout-cards-track");
      var prevBtn = panel.querySelector(".rlc-prev");
      var nextBtn = panel.querySelector(".rlc-next");
      if (!track || !prevBtn || !nextBtn) return;

      var slides = track.querySelectorAll(".flyout-card");
      var index = 0;

      function updateTrack() {
        var maxIndex = Math.max(0, slides.length - 3);
        index = Math.max(0, Math.min(index, maxIndex));
        var pct = index * 34;
        track.style.transform = "translate3d(-" + pct + "%, 0, 0)";
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index >= maxIndex;
      }

      prevBtn.addEventListener("click", function (e) {
        e.preventDefault();
        index -= 1;
        updateTrack();
      });
      nextBtn.addEventListener("click", function (e) {
        e.preventDefault();
        index += 1;
        updateTrack();
      });
      updateTrack();
    }

    function renderFlyout(key) {
      var data = FLYOUT_DATA[key];
      if (!data) return;

      var colsHtml = data.columns
        .map(function (col, colIdx) {
          return (
            '<div class="flyout-col" style="--stagger:' + colIdx + '">' +
            "<h4>" + col.heading + "</h4>" +
            "<ul>" +
            col.links
              .map(function (lnk, linkIdx) {
                return (
                  '<li style="--item-delay:' + ((colIdx * 4 + linkIdx) * 55) + 'ms">' +
                  '<a href="#for-you-section">' + lnk + "</a></li>"
                );
              })
              .join("") +
            "</ul></div>"
          );
        })
        .join("");

      var cardsHtml = data.cards
        .map(function (card, cardIdx) {
          return (
            '<a class="flyout-card" style="--card-delay:' + (cardIdx * 85) + 'ms" href="' + card.href + '">' +
            '<div class="flyout-card-media">' +
            '<img src="' + card.img + '" alt="' + card.title + '" referrerpolicy="no-referrer" />' +
            "</div>" +
            "<span>" + card.title + "</span>" +
            "</a>"
          );
        })
        .join("");

      var showNav = data.cards.length > 3;
      var navControls = showNav
        ? '<div class="rlc-navigation">' +
          '<button type="button" class="rlc-prev rlc-button" aria-label="Previous Slide">&lsaquo;</button>' +
          '<button type="button" class="rlc-next rlc-button" aria-label="Next Slide">&rsaquo;</button>' +
          "</div>"
        : "";

      panel.innerHTML =
        '<div class="flyout-inner">' +
        '<div class="flyout-cols">' + colsHtml + "</div>" +
        '<div class="flyout-carousel-wrap">' +
        navControls +
        '<div class="flyout-cards-viewport">' +
        '<div class="flyout-cards flyout-cards-track">' + cardsHtml + "</div>" +
        "</div>" +
        "</div>" +
        "</div>";

      panel.querySelectorAll(".flyout-card-media img").forEach(function (img) {
        function markLoaded() {
          img.classList.add("is-img-loaded");
        }
        if (img.complete && img.naturalWidth > 0) {
          requestAnimationFrame(markLoaded);
        } else {
          img.addEventListener("load", markLoaded, { once: true });
          img.addEventListener("error", markLoaded, { once: true });
        }
      });

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          panel.classList.add("is-animated");
        });
      });
      bindCarouselControls();
    }

    function openFlyout(key, activeEl) {
      clearTimeout(closeTimer);
      if (activeKey !== key) {
        activeKey = key;
        panel.classList.remove("is-animated");
        renderFlyout(key);
      }
      header.classList.add("menu-active");
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      navItems.forEach(function (el) {
        el.classList.toggle("is-active", el === activeEl);
      });
    }

    function scheduleClose() {
      closeTimer = setTimeout(function () {
        activeKey = null;
        header.classList.remove("menu-active");
        panel.classList.remove("is-open", "is-animated");
        panel.setAttribute("aria-hidden", "true");
        navItems.forEach(function (el) {
          el.classList.remove("is-active");
        });
      }, 160);
    }

    navItems.forEach(function (item) {
      var key = item.getAttribute("data-flyout");
      item.addEventListener("mouseenter", function () {
        openFlyout(key, item);
      });
      item.addEventListener("focus", function () {
        openFlyout(key, item);
      });
      item.addEventListener("mouseleave", scheduleClose);
    });

    panel.addEventListener("mouseenter", function () {
      clearTimeout(closeTimer);
    });
    panel.addEventListener("mouseleave", scheduleClose);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") scheduleClose();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMegaMenu);
  } else {
    initMegaMenu();
  }
})();
