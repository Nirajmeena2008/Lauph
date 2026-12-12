(function () {
  "use strict";

  var IMG_SATIN = "https://i.pinimg.com/736x/9c/23/c2/9c23c27e10646946281e822d47243d08.jpg";
  var IMG_CASHMERE = "https://i.pinimg.com/736x/0d/3c/c8/0d3cc87233f32b17ba781270cfe28c9e.jpg";
  var IMG_BELTED = "https://i.pinimg.com/736x/fd/dd/3f/fddd3ff7ab2e8bfa9034795991d185d9.jpg";
  var IMG_TRENCH = "https://i.pinimg.com/736x/98/dd/32/98dd32525945d92ef04a9da5840307e0.jpg";
  var IMG_KNIT = "https://i.pinimg.com/736x/15/46/74/154674843b3f8a567b3651ccf90ff021.jpg";
  var IMG_CHARCOAL = "https://i.pinimg.com/736x/33/43/34/3343349fb5f411d08850a4086585f5b1.jpg";
  var IMG_ATELIER = "https://i.pinimg.com/736x/4b/1a/9d/4b1a9dde7fd33610384d8dddde1b23e2.jpg";
  var IMG_WHITE_GOWN = "https://i.pinimg.com/736x/1a/4b/76/1a4b76e8dd9b33f18cfe0c429994f89a.jpg";
  var IMG_NAVY_GOWN = "https://i.pinimg.com/736x/e2/2b/6e/e22b6e943c33f5502224d537a8620470.jpg";
  var IMG_BLACK_SILK = "https://i.pinimg.com/736x/cc/99/d3/cc99d3e4e42f3b70782904474013f7d3.jpg";

  var FLYOUT_DATA = {
    "new-arrivals": {
      label: "New Arrivals",
      tabs: [
        {
          id: "explore",
          title: "Explore",
          groups: [
            {
              heading: "Featured Edits",
              links: ["New Season", "Holiday Dressing", "Winter 2026 Atelier", "Wardrobe Classics", "Party Dressing", "Last Minute Gifts"],
            },
            {
              heading: "Seasonal Highlights",
              links: ["Satin & Silk Edit", "Cashmere Essentials", "Sculpted Outerwear"],
            },
          ],
          cards: [
            { title: "Satin & Camel", img: IMG_SATIN, href: "#for-you-section" },
            { title: "Winter Cashmere", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Belted Silhouettes", img: IMG_BELTED, href: "#for-you-section" },
            { title: "City Trench", img: IMG_TRENCH, href: "#atelier" },
          ],
        },
        {
          id: "clothing",
          title: "Clothing",
          groups: [
            {
              heading: "Ready-to-Wear",
              links: ["Shop All", "Dresses & Jumpsuits", "Jackets & Coats", "Jumpers & Cardigans", "Shirts & Blouses", "Trousers & Tailoring"],
            },
          ],
          cards: [
            { title: "Charcoal Tailoring", img: IMG_CHARCOAL, href: "#for-you-section" },
            { title: "Winter Knitwear", img: IMG_KNIT, href: "#cashmere" },
            { title: "The Atelier", img: IMG_ATELIER, href: "#atelier" },
          ],
        },
        {
          id: "accessories",
          title: "Bags & Accessories",
          groups: [
            {
              heading: "Leather & Accents",
              links: ["Leather Handbags", "Crossbody & Tote", "Hats, Scarves & Gloves", "Pearl Jewellery", "Silk Scarves"],
            },
          ],
          cards: [
            { title: "Pearl & Cashmere", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Evening Accents", img: IMG_NAVY_GOWN, href: "#eveningwear" },
            { title: "Minimalist Bags", img: IMG_BELTED, href: "#for-you-section" },
          ],
        },
      ],
    },
    collection: {
      label: "Collection",
      tabs: [
        {
          id: "brands",
          title: "Women's Lines",
          groups: [
            {
              heading: "House Lines",
              links: ["KHAITE Collection", "KHAITE Atelier", "KHAITE Studio", "KHAITE Essentials", "KHAITE Petite"],
            },
          ],
          cards: [
            { title: "Collection", img: IMG_KNIT, href: "#for-you-section" },
            { title: "KHAITE Atelier", img: IMG_CHARCOAL, href: "#atelier" },
            { title: "KHAITE Studio", img: IMG_ATELIER, href: "#for-you-section" },
            { title: "Evening Edit", img: IMG_WHITE_GOWN, href: "#eveningwear" },
          ],
        },
        {
          id: "clothing",
          title: "Clothing",
          groups: [
            {
              heading: "By Category",
              links: ["Shop All", "Dresses & Jumpsuits", "Shirts & Blouses", "Jackets & Coats", "Jumpers & Cardigans", "Trousers", "Blazers", "Skirts & Shorts", "Denim", "Sleepwear & Intimates"],
            },
          ],
          cards: [
            { title: "Bias-Cut Satin", img: IMG_SATIN, href: "#for-you-section" },
            { title: "Tailored Wool", img: IMG_CHARCOAL, href: "#atelier" },
            { title: "Cashmere Wraps", img: IMG_CASHMERE, href: "#cashmere" },
          ],
        },
        {
          id: "bags",
          title: "Bags",
          groups: [
            {
              heading: "Silhouettes",
              links: ["Shop All", "Tote", "Shoulder", "Crossbody", "Top Handle", "Bucket", "Satchel"],
            },
          ],
          cards: [
            { title: "Everyday Tote", img: IMG_TRENCH, href: "#for-you-section" },
            { title: "Evening Clutch", img: IMG_BLACK_SILK, href: "#eveningwear" },
            { title: "Structured Satchel", img: IMG_BELTED, href: "#for-you-section" },
          ],
        },
        {
          id: "accessories",
          title: "Accessories",
          groups: [
            {
              heading: "Finishing Touches",
              links: ["Shop All", "Hats, Scarves & Gloves", "Belts", "Sunglasses", "Wallets & Small Accessories", "Jewellery", "Watches & Fine Jewellery"],
            },
          ],
          cards: [
            { title: "Pearl Jewellery", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Silk & Belts", img: IMG_BELTED, href: "#for-you-section" },
            { title: "Evening Details", img: IMG_NAVY_GOWN, href: "#eveningwear" },
          ],
        },
        {
          id: "shoes",
          title: "Shoes",
          groups: [
            {
              heading: "Footwear",
              links: ["Shop All", "Flats", "Heels", "Sandals & Wedges", "Trainers", "Boots"],
            },
          ],
          cards: [
            { title: "Atelier Boots", img: IMG_ATELIER, href: "#atelier" },
            { title: "Evening Heels", img: IMG_BLACK_SILK, href: "#eveningwear" },
            { title: "City Flats", img: IMG_TRENCH, href: "#for-you-section" },
          ],
        },
        {
          id: "gifts-her",
          title: "Gifts For Her",
          groups: [
            {
              heading: "Curated Gifting",
              links: ["Shop All Gifts", "Easy Gifts", "Our Favourite Gifts", "Luxury Gifts", "Cashmere Shop", "Gift Sets"],
            },
          ],
          cards: [
            { title: "Holiday Gifts", img: IMG_BELTED, href: "#rlc-hero" },
            { title: "Cashmere Gifts", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Evening Gifts", img: IMG_WHITE_GOWN, href: "#eveningwear" },
          ],
        },
      ],
    },
    eveningwear: {
      label: "Eveningwear",
      tabs: [
        {
          id: "occasion",
          title: "Evening & Occasion",
          groups: [
            {
              heading: "Silhouettes",
              links: ["Column Gowns", "Satin Slip Dresses", "Velvet & Silk", "Evening Coats", "Cocktail Dresses"],
            },
            {
              heading: "Evening Accessories",
              links: ["Pearl Jewellery", "Evening Clutches", "Silk Scarves"],
            },
          ],
          cards: [
            { title: "Navy Column Gown", img: IMG_NAVY_GOWN, href: "#eveningwear" },
            { title: "Black Silk & Trench", img: IMG_BLACK_SILK, href: "#eveningwear" },
            { title: "White Coat & Gown", img: IMG_WHITE_GOWN, href: "#eveningwear" },
          ],
        },
        {
          id: "party",
          title: "Party Dressing",
          groups: [
            {
              heading: "Winter Celebrations",
              links: ["Candlelit Evening", "Black-Tie Edit", "Statement Outerwear"],
            },
          ],
          cards: [
            { title: "Silk Georgette", img: IMG_BLACK_SILK, href: "#eveningwear" },
            { title: "Ivory Satin", img: IMG_SATIN, href: "#for-you-section" },
            { title: "Tailored Drama", img: IMG_ATELIER, href: "#atelier" },
          ],
        },
      ],
    },
    outerwear: {
      label: "Outerwear",
      tabs: [
        {
          id: "coats",
          title: "Coats & Trenches",
          groups: [
            {
              heading: "Signature Coats",
              links: ["Camel Trench Coats", "Cashmere Wrap Coats", "Double-Faced Wool", "Tailored Blazers", "Belted Overcoats"],
            },
          ],
          cards: [
            { title: "Camel Trench", img: IMG_TRENCH, href: "#for-you-section" },
            { title: "Cream Cashmere", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Charcoal Wool", img: IMG_CHARCOAL, href: "#for-you-section" },
          ],
        },
        {
          id: "cashmere-shop",
          title: "Cashmere & Knitwear",
          groups: [
            {
              heading: "Winter Warmth",
              links: ["Brushed Cashmere", "Cable-Knit Jumpers", "Cardigans", "Cashmere Scarves"],
            },
          ],
          cards: [
            { title: "Winter Knitwear", img: IMG_KNIT, href: "#cashmere" },
            { title: "Alabaster Wrap", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Belted Layers", img: IMG_BELTED, href: "#for-you-section" },
          ],
        },
      ],
    },
    gifts: {
      label: "Gifts",
      tabs: [
        {
          id: "for-her",
          title: "For Her",
          groups: [
            {
              heading: "Women's Gift Guide",
              links: ["Shop All Gifts", "Our Favourite Gifts", "Easy Gifts", "Luxury Gifts", "Personalised Gifts", "Gift Sets"],
            },
          ],
          cards: [
            { title: "Holiday Gifts", img: IMG_BELTED, href: "#rlc-hero" },
            { title: "Cashmere & Pearls", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Evening Classics", img: IMG_ATELIER, href: "#atelier" },
          ],
        },
        {
          id: "cashmere-gifts",
          title: "Cashmere Shop",
          groups: [
            {
              heading: "Knitwear & Wraps",
              links: ["Cashmere Coats", "Cable-Knit Sweaters", "Cashmere Scarves & Gloves", "Loungewear Sets"],
            },
          ],
          cards: [
            { title: "Cream Cashmere", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Winter Knit", img: IMG_KNIT, href: "#cashmere" },
            { title: "Ivory Bias", img: IMG_SATIN, href: "#for-you-section" },
          ],
        },
        {
          id: "more-ways",
          title: "More Ways To Give",
          groups: [
            {
              heading: "Services",
              links: ["Digital Gift Cards", "Complimentary Gift Boxing", "Find A Store"],
            },
          ],
          cards: [
            { title: "Signature Packaging", img: IMG_TRENCH, href: "#rlc-hero" },
            { title: "The Atelier", img: IMG_ATELIER, href: "#atelier" },
            { title: "Evening Edit", img: IMG_NAVY_GOWN, href: "#eveningwear" },
          ],
        },
      ],
    },
    discover: {
      label: "Discover",
      tabs: [
        {
          id: "whats-new",
          title: "What's New",
          groups: [
            {
              heading: "World of KHAITE",
              links: ["Winter 2026 Campaign", "The Gift Guide", "Holiday Dressing", "Runway Archive"],
            },
          ],
          cards: [
            { title: "The Atelier", img: IMG_ATELIER, href: "#atelier" },
            { title: "Winter Knitwear", img: IMG_KNIT, href: "#cashmere" },
            { title: "Timeless Tailoring", img: IMG_TRENCH, href: "#for-you-section" },
          ],
        },
        {
          id: "atelier",
          title: "The Women's Atelier",
          groups: [
            {
              heading: "Craftsmanship",
              links: ["Timeless by Design", "Crafted to Endure", "Italian Silk & Mulberry Satin", "Double-Faced Cashmere"],
            },
          ],
          cards: [
            { title: "Atelier Study", img: IMG_CHARCOAL, href: "#atelier" },
            { title: "Column Gowns", img: IMG_WHITE_GOWN, href: "#eveningwear" },
            { title: "Belted Trench", img: IMG_TRENCH, href: "#for-you-section" },
          ],
        },
        {
          id: "stores",
          title: "Our Stores",
          groups: [
            {
              heading: "Boutiques",
              links: ["Flagship Stores", "Find A Store", "Private Styling Appointments"],
            },
          ],
          cards: [
            { title: "New York Flagship", img: IMG_ATELIER, href: "#atelier" },
            { title: "Private Salon", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Seasonal Edit", img: IMG_SATIN, href: "#for-you-section" },
          ],
        },
        {
          id: "inspiration",
          title: "Inspiration",
          groups: [
            {
              heading: "Style Guides",
              links: ["Women's Timeless Capsule Wardrobe", "A Guide to Evening Silk", "Cashmere Care Guide", "How to Layer Outerwear"],
            },
          ],
          cards: [
            { title: "Capsule Wardrobe", img: IMG_BELTED, href: "#for-you-section" },
            { title: "Evening Guide", img: IMG_NAVY_GOWN, href: "#eveningwear" },
            { title: "Coat Tailoring", img: IMG_CHARCOAL, href: "#atelier" },
          ],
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
    var activeTabId = null;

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

    function renderFlyout(key, tabId) {
      var data = FLYOUT_DATA[key];
      if (!data || !data.tabs.length) return;

      var activeTab =
        data.tabs.find(function (t) {
          return t.id === tabId;
        }) || data.tabs[0];
      activeTabId = activeTab.id;

      var l2TabsHtml = data.tabs
        .map(function (tab) {
          var isSelected = tab.id === activeTab.id;
          return (
            '<button type="button" class="flyout-l2-tab' +
            (isSelected ? " is-active" : "") +
            '" data-l2-tab="' +
            tab.id +
            '">' +
            tab.title +
            "</button>"
          );
        })
        .join("");

      var colsHtml = activeTab.groups
        .map(function (col, colIdx) {
          return (
            '<div class="flyout-col" style="--stagger:' +
            colIdx +
            '">' +
            "<h4>" +
            col.heading +
            "</h4>" +
            "<ul>" +
            col.links
              .map(function (lnk, linkIdx) {
                return (
                  '<li style="--item-delay:' +
                  (colIdx * 4 + linkIdx) * 45 +
                  'ms">' +
                  '<a href="#for-you-section">' +
                  lnk +
                  "</a></li>"
                );
              })
              .join("") +
            "</ul></div>"
          );
        })
        .join("");

      var cardsHtml = activeTab.cards
        .map(function (card, cardIdx) {
          return (
            '<a class="flyout-card" style="--card-delay:' +
            cardIdx * 75 +
            'ms" href="' +
            card.href +
            '">' +
            '<div class="flyout-card-media">' +
            '<img src="' +
            card.img +
            '" alt="' +
            card.title +
            '" referrerpolicy="no-referrer" />' +
            "</div>" +
            "<span>" +
            card.title +
            "</span>" +
            "</a>"
          );
        })
        .join("");

      var showNav = activeTab.cards.length > 3;
      var navControls = showNav
        ? '<div class="rlc-navigation">' +
          '<button type="button" class="rlc-prev rlc-button" aria-label="Previous Slide">&lsaquo;</button>' +
          '<button type="button" class="rlc-next rlc-button" aria-label="Next Slide">&rsaquo;</button>' +
          "</div>"
        : "";

      panel.innerHTML =
        '<div class="flyout-inner flyout-inner-tabbed">' +
        '<div class="flyout-l2-rail" role="tablist" aria-label="' +
        data.label +
        ' Categories">' +
        l2TabsHtml +
        "</div>" +
        '<div class="flyout-cols">' +
        colsHtml +
        "</div>" +
        '<div class="flyout-carousel-wrap">' +
        navControls +
        '<div class="flyout-cards-viewport">' +
        '<div class="flyout-cards flyout-cards-track">' +
        cardsHtml +
        "</div>" +
        "</div>" +
        "</div>" +
        "</div>";

      panel.querySelectorAll(".flyout-l2-tab").forEach(function (btn) {
        function switchTab() {
          var nextTab = btn.getAttribute("data-l2-tab");
          if (nextTab !== activeTabId) {
            panel.classList.remove("is-animated");
            renderFlyout(key, nextTab);
          }
        }
        btn.addEventListener("mouseenter", switchTab);
        btn.addEventListener("click", switchTab);
      });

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
        renderFlyout(key, null);
      }
      header.classList.add("menu-active");
      panel.classList.add("is-open");
      panel.setAttribute("aria-hidden", "false");
      navItems.forEach(function (el) {
        el.classList.toggle("is-active", el === activeEl);
      });
    }

    function closeFlyout() {
      clearTimeout(closeTimer);
      activeKey = null;
      activeTabId = null;
      header.classList.remove("menu-active");
      panel.classList.remove("is-open", "is-animated");
      panel.setAttribute("aria-hidden", "true");
      navItems.forEach(function (el) {
        el.classList.remove("is-active");
      });
    }

    function scheduleClose() {
      closeTimer = setTimeout(closeFlyout, 180);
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
      if (e.key === "Escape") closeFlyout();
    });

    // Populate mobile drilldown drawer with Level-1 -> Level-2 tabs
    var mobileNav = document.getElementById("mobile-drilldown-nav");
    if (mobileNav) {
      mobileNav.innerHTML = Object.keys(FLYOUT_DATA)
        .map(function (key) {
          var item = FLYOUT_DATA[key];
          var subLinks = item.tabs
            .map(function (t) {
              return '<a class="mobile-l2-link" href="#for-you-section">' + t.title + "</a>";
            })
            .join("");
          return (
            '<div class="mobile-nav-group">' +
            '<button type="button" class="mobile-l1-btn" aria-expanded="false">' +
            "<span>" +
            item.label +
            "</span><span>+</span>" +
            "</button>" +
            '<div class="mobile-l2-list" hidden>' +
            subLinks +
            "</div>" +
            "</div>"
          );
        })
        .join("");

      mobileNav.querySelectorAll(".mobile-l1-btn").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var list = btn.nextElementSibling;
          var expanded = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", expanded ? "false" : "true");
          btn.lastElementChild.textContent = expanded ? "+" : "−";
          if (list) list.hidden = expanded;
        });
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMegaMenu);
  } else {
    initMegaMenu();
  }
})();
