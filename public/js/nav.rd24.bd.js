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
  var IMG_HANDBAG = "https://i.pinimg.com/736x/aa/26/cb/aa26cb62189fb5a05b64543e18188e12.jpg";
  var IMG_PUMPS = "https://i.pinimg.com/736x/a6/8e/46/a68e46d0d90100bbe8b57e47529d214d.jpg";
  var IMG_PEARL_SCARF = "https://i.pinimg.com/736x/f6/7e/c2/f67ec2b88b95fcce9da34ed50e2cca24.jpg";
  var IMG_GIFT_BOX = "https://i.pinimg.com/736x/2f/cf/73/2fcf735d75eb34085f62b27f76272f5a.jpg";
  var IMG_KIDS_GIRLS_DRESS = "https://i.pinimg.com/736x/5b/c8/b4/5bc8b41cde75cc55105ed0fd49bb7f13.jpg";
  var IMG_KIDS_GIRLS_CARDIGAN = "https://i.pinimg.com/736x/fa/87/a4/fa87a4dbb9be017dc9af7b141f52eeee.jpg";
  var IMG_KIDS_BOYS_COAT = "https://i.pinimg.com/736x/34/f5/01/34f501e0f01154549f6df84cae0ebe9b.jpg";
  var IMG_KIDS_BOYS_KNIT = "https://i.pinimg.com/736x/77/27/4a/77274a778cf8c5131581001058efaa53.jpg";
  var IMG_BABY_GIFTBOX = "https://i.pinimg.com/736x/b6/9d/6a/b69d6a39070e326ea6d60300f6cfdcf9.jpg";
  var IMG_BABY_FLATLAY = "https://i.pinimg.com/736x/5b/a8/ff/5ba8ffabdc05a587f095433f282c9543.jpg";
  var IMG_HOME_BEDDING = "https://i.pinimg.com/736x/6e/d0/08/6ed008c811e7112ed1786d9bc5c18949.jpg";
  var IMG_HOME_DINING = "https://i.pinimg.com/736x/dc/b6/37/dcb63764bf0cf198eae4cdb89b201bf7.jpg";
  var IMG_HOME_DECOR = "https://i.pinimg.com/736x/ad/3d/f8/ad3df87424088077ea3cf84f7bb53eba.jpg";
  var IMG_HOME_BATH = "https://i.pinimg.com/736x/65/69/08/656908cc3da79a6f39b76041fb0d8aca.jpg";

  var DEFAULT_CARDS = [
    { title: "Winter Atelier", img: IMG_ATELIER, href: "/category.html?section=women&cat=KHAITE+Atelier" },
    { title: "Cashmere Edit", img: IMG_CASHMERE, href: "/category.html?section=women&cat=Jumpers+%26+Cardigans" },
    { title: "Eveningwear", img: IMG_NAVY_GOWN, href: "/category.html?section=women&cat=Dresses+%26+Jumpsuits" },
    { title: "Timeless Coats", img: IMG_TRENCH, href: "/category.html?section=women&cat=Jackets+%26+Coats" },
  ];

  var KIDS_CARDS = [
    { title: "Girls Knitwear", img: IMG_KIDS_GIRLS_CARDIGAN, href: "/category.html?section=kids&cat=Girls" },
    { title: "Boys Heritage", img: IMG_KIDS_BOYS_COAT, href: "/category.html?section=kids&cat=Boys" },
    { title: "Newborn Gifts", img: IMG_BABY_GIFTBOX, href: "/category.html?section=kids&cat=Baby+Girl" },
    { title: "Baby Layette", img: IMG_BABY_FLATLAY, href: "/category.html?section=kids&cat=Baby+Boy" },
  ];

  var HOME_CARDS = [
    { title: "Linen & Cashmere", img: IMG_HOME_BEDDING, href: "/category.html?section=home&cat=Bedding" },
    { title: "Atelier Dining", img: IMG_HOME_DINING, href: "/category.html?section=home&cat=Dining" },
    { title: "Travertine & Scents", img: IMG_HOME_DECOR, href: "/category.html?section=home&cat=D%C3%A9cor" },
    { title: "Spa & Bath", img: IMG_HOME_BATH, href: "/category.html?section=home&cat=Bath" },
  ];

  var GIFTS_CARDS = [
    { title: "Signature Trunks", img: IMG_GIFT_BOX, href: "/category.html?section=gifts&cat=For+Her" },
    { title: "Pearls & Silk", img: IMG_PEARL_SCARF, href: "/category.html?section=gifts&cat=For+Her" },
    { title: "For Baby", img: IMG_BABY_GIFTBOX, href: "/category.html?section=gifts&cat=For+Baby" },
    { title: "For The Home", img: IMG_HOME_DECOR, href: "/category.html?section=gifts&cat=For+The+Home" },
  ];

  var FLYOUT_DATA = {
    women: {
      label: "Women",
      tabs: [
        {
          id: "brands",
          title: "Brands",
          groups: [{ heading: "Women's Brands", links: ["KHAITE Collection", "KHAITE Atelier", "KHAITE Studio", "KHAITE Golf", "KHAITE Essentials"] }],
          cards: [
            { title: "Collection", img: IMG_SATIN, href: "#for-you-section" },
            { title: "KHAITE Atelier", img: IMG_CHARCOAL, href: "#atelier" },
            { title: "KHAITE Studio", img: IMG_ATELIER, href: "#for-you-section" },
            { title: "Evening Edit", img: IMG_WHITE_GOWN, href: "#eveningwear" },
          ],
        },
        {
          id: "explore",
          title: "Explore",
          groups: [{ heading: "Explore", links: ["New Season", "Last Minute Gifts", "Trending", "Wardrobe Classics", "Party Dressing", "Winter Wardrobe"] }],
          cards: [
            { title: "Satin & Camel", img: IMG_SATIN, href: "#for-you-section" },
            { title: "Winter Cashmere", img: IMG_CASHMERE, href: "#cashmere" },
            { title: "Belted Silhouettes", img: IMG_BELTED, href: "#for-you-section" },
          ],
        },
        {
          id: "clothing",
          title: "Clothing",
          groups: [{ heading: "Clothing", links: ["Shop all", "Dresses & Jumpsuits", "Shirts & Blouses", "Jackets & Coats", "Jumpers & Cardigans", "Trousers", "Blazers", "Skirts & Shorts", "T-Shirts & Tops", "Knit Shirts", "Hoodies & Sweatshirts", "Jeans", "Denim", "Sleepwear & Intimates", "Occasionwear", "Matching Sets", "Sportswear", "Curve", "Petite"] }],
          cards: DEFAULT_CARDS,
        },
        {
          id: "bags",
          title: "Bags",
          groups: [{ heading: "Bags", links: ["Shop all", "Tote", "Shoulder", "Crossbody", "Top Handle", "Bucket", "Satchel"] }],
          cards: [
            { title: "Bridle Leather Tote", img: IMG_HANDBAG, href: "/category.html?section=women&cat=Bags" },
            { title: "Satin & Leather", img: IMG_SATIN, href: "/category.html?section=women&cat=Bags" },
            { title: "Evening Bags", img: IMG_BLACK_SILK, href: "/category.html?section=women&cat=Bags" },
          ],
        },
        {
          id: "accessories",
          title: "Accessories",
          groups: [{ heading: "Accessories", links: ["Shop all", "Bags", "Hats, Scarves & Gloves", "Belts", "Sunglasses", "Wallets & Small Accessories", "Matching Accessories", "Jewellery", "Watches & Fine Jewellery", "Socks"] }],
          cards: [
            { title: "Pearls & Silk", img: IMG_PEARL_SCARF, href: "/category.html?section=women&cat=Accessories" },
            { title: "Cashmere Wraps", img: IMG_CASHMERE, href: "/category.html?section=women&cat=Accessories" },
            { title: "Leather Goods", img: IMG_HANDBAG, href: "/category.html?section=women&cat=Bags" },
          ],
        },
        {
          id: "shoes",
          title: "Shoes",
          groups: [{ heading: "Shoes", links: ["Shop all", "Flats", "Heels", "Sandals & Wedges", "Trainers", "Boots"] }],
          cards: [
            { title: "Suede Pumps", img: IMG_PUMPS, href: "/category.html?section=women&cat=Shoes" },
            { title: "Evening Heels", img: IMG_NAVY_GOWN, href: "/category.html?section=women&cat=Shoes" },
            { title: "City Tailoring", img: IMG_CHARCOAL, href: "/category.html?section=women&cat=Shoes" },
          ],
        },
        {
          id: "bear-shop",
          title: "Heritage Shop",
          groups: [{ heading: "Heritage Shop", links: ["Shop all"] }],
          cards: DEFAULT_CARDS,
        },
        {
          id: "gifts-her",
          title: "Gifts For Her",
          groups: [{ heading: "Gifts For Her", links: ["Shop All Gifts", "Easy Gifts", "Our Favourite Gifts", "Luxury Gifts", "Cashmere Shop", "Jewellery", "Matching Accessories", "Sleepwear", "Gift Sets", "Atelier Gifts"] }],
          cards: DEFAULT_CARDS,
        },
      ],
    },
    kids: {
      label: "Kids & Baby",
      tabs: [
        {
          id: "explore",
          title: "Explore",
          groups: [{ heading: "Explore", links: ["New Arrivals for Boys", "New Arrivals for Girls", "Last Minute Gifts for Boys", "Last Minute Gifts for Girls", "Holiday Dressing", "Outerwear Shop"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "age-range",
          title: "Shop by Age Range",
          groups: [{ heading: "Shop by Age Range", links: ["Boys 6-14 Years", "Boys 1½-6 Years", "Girls 7-14 Years", "Girls 1½-6½ Years", "Baby Boy", "Baby Girl"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "boys",
          title: "Boys",
          groups: [{ heading: "Boys", links: ["Shop All", "Trending", "Rugby & Knit Shirts", "Jackets & Coats", "Jumpers & Quarter-Zips", "Shirts", "Hoodies & Sweatshirts", "Trousers & Shorts", "T-Shirts", "Matching Outfits", "Mini Me", "Occasionwear", "Activewear", "Swimwear", "Underwear & Sleepwear", "Shoes", "Accessories", "Our Favourite Gifts"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "girls",
          title: "Girls",
          groups: [{ heading: "Girls", links: ["Shop All", "Trending", "Jumpers & Cardigans", "Dresses & Jumpsuits", "Jackets & Coats", "T-Shirts & Sweatshirts", "Tops & Shirts", "Skirts & Trousers", "Knit Shirts", "Matching Outfits", "Mini Me", "Occasionwear", "Activewear", "Underwear & Sleepwear", "Shoes", "Accessories", "Our Favourite Gifts"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "baby-boy",
          title: "Baby Boy",
          groups: [{ heading: "Baby Boy", links: ["Shop All", "New Arrivals", "Newborn Essentials", "All in Ones", "T-Shirts & Sweatshirts", "Bottoms", "Knit Shirts", "Shirts", "Jackets & Coats", "Knitwear", "Shoes & Accessories", "Outfits & Gift Sets"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "baby-girl",
          title: "Baby Girl",
          groups: [{ heading: "Baby Girl", links: ["Shop All", "New Arrivals", "Newborn Essentials", "All in Ones", "Dresses & Rompers", "Tops", "Knitwear", "Jackets & Coats", "Bottoms", "Shoes & Accessories", "Outfits & Gift Sets"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "icon-shop",
          title: "Icon Shop",
          groups: [{ heading: "Icon Shop", links: ["Shop all"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "bear-shop",
          title: "Heritage Shop",
          groups: [{ heading: "Heritage Shop", links: ["Boys", "Girls", "Baby"] }],
          cards: KIDS_CARDS,
        },
      ],
    },
    home: {
      label: "Decor",
      tabs: [
        {
          id: "explore",
          title: "Explore",
          groups: [{ heading: "Explore", links: ["New Arrivals", "Last Minute Gifts", "Seasonal Entertaining", "Home Accents", "The Heritage Shop", "For the Dog Lover"] }],
          cards: HOME_CARDS,
        },
        {
          id: "brands",
          title: "Brands",
          groups: [{ heading: "Home Brands", links: ["KHAITE Home", "Atelier Home", "Studio Home"] }],
          cards: HOME_CARDS,
        },
        {
          id: "bedding",
          title: "Bedding",
          groups: [{ heading: "Bedding", links: ["Shop All", "Bedding Collections", "Duvet Covers", "Throws & Blankets", "Bed Sheets & Pillowcases", "Pillows & Cushions", "Shams"] }],
          cards: HOME_CARDS,
        },
        {
          id: "dining",
          title: "Dining",
          groups: [{ heading: "Dining", links: ["Shop All", "Tableware", "Drinkware", "Barware & Accessories", "Tableware Collections", "Barware Collections", "Artisan Collection"] }],
          cards: HOME_CARDS,
        },
        {
          id: "decor",
          title: "Décor",
          groups: [{ heading: "Décor", links: ["Shop All", "Decorative Accessories", "Frames", "Hurricanes", "Books & Games"] }],
          cards: HOME_CARDS,
        },
        {
          id: "bath",
          title: "Bath",
          groups: [{ heading: "Bath", links: ["Shop All", "Towels & Bath Mats", "Robes"] }],
          cards: HOME_CARDS,
        },
        {
          id: "coffee",
          title: "Atelier Café",
          groups: [{ heading: "Atelier Café", links: ["Shop all"] }],
          cards: HOME_CARDS,
        },
        {
          id: "home-gifting",
          title: "Home Gifting",
          groups: [{ heading: "Home Gifting", links: ["Shop All", "Housewarming Gifts", "Wedding Gifts", "Luxe Gifts", "Umbrellas"] }],
          cards: HOME_CARDS,
        },
        {
          id: "home-services",
          title: "Home Services",
          groups: [{ heading: "Home Services", links: ["Furniture & Rug Care"] }],
          cards: HOME_CARDS,
        },
      ],
    },
    gifts: {
      label: "Gifts",
      tabs: [
        {
          id: "for-everyone",
          title: "For Everyone",
          groups: [{ heading: "For Everyone", links: ["Easy Gifts", "Our Favourite Gifts", "Cable Shop", "Family Style"] }],
          cards: GIFTS_CARDS,
        },
        {
          id: "for-him",
          title: "For Him",
          groups: [{ heading: "For Him", links: ["Shop All Gifts", "Our Favourite Gifts", "Stocking Fillers", "Heritage Shop", "Luxury Gifts", "Personalised Gifts", "Cashmere Shop", "Gifts Under 180 €", "Matching Accessories", "Holiday Edit", "Gift Sets", "Father's Day Gifts"] }],
          cards: GIFTS_CARDS,
        },
        {
          id: "for-her",
          title: "For Her",
          groups: [{ heading: "For Her", links: ["Shop All Gifts", "Our Favourite Gifts", "Stocking Fillers", "Heritage Shop", "Luxury Gifts", "Personalised Gifts", "Cashmere Shop", "Matching Accessories", "Jewellery", "Sleepwear", "Gift Sets", "Atelier Gifts"] }],
          cards: GIFTS_CARDS,
        },
        {
          id: "for-boys",
          title: "For Boys",
          groups: [{ heading: "For Boys", links: ["Shop All Gifts", "Our Favourite Gifts", "Heritage Shop", "Stocking Fillers", "Cashmere Shop", "Gifts Under 120 €"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "for-girls",
          title: "For Girls",
          groups: [{ heading: "For Girls", links: ["Shop All Gifts", "Our Favourite Gifts", "Heritage Shop", "Stocking Fillers", "Cashmere Shop", "Gifts Under 120 €"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "for-baby",
          title: "For Baby",
          groups: [{ heading: "For Baby", links: ["Shop All Gifts", "Our Favourite Gifts", "Heritage Shop", "Cashmere Shop", "Gifts Under 120 €", "Gift Sets"] }],
          cards: KIDS_CARDS,
        },
        {
          id: "for-home",
          title: "For The Home",
          groups: [{ heading: "For The Home", links: ["Shop All Gifts", "Our Favourite Gifts", "Heritage Shop", "Luxury Gifts", "Gifts Under 150 €", "Gift Sets", "For the Dog Lover", "Host and Hostess Gifts", "Wedding Gifts", "Thank You Gifts"] }],
          cards: HOME_CARDS,
        },
        {
          id: "more-ways",
          title: "More Ways To Give",
          groups: [{ heading: "More Ways To Give", links: ["Gift Cards", "Find A Store"] }],
          cards: GIFTS_CARDS,
        },
      ],
    },
    discover: {
      label: "Discover",
      tabs: [
        {
          id: "whats-new",
          title: "What's New",
          groups: [{ heading: "What's New", links: ["Winter Fest", "Fall/Holiday 2026", "The Signature Shirt", "The Gift Guide"] }],
          cards: DEFAULT_CARDS,
        },
        {
          id: "mens-brands",
          title: "Men's Brands",
          groups: [{ heading: "Men's Brands", links: ["KHAITE Men", "Purple Label", "Double Studio", "Men's Golf"] }],
          cards: DEFAULT_CARDS,
        },
        {
          id: "womens-brands",
          title: "Women's Brands",
          groups: [{ heading: "Women's Brands", links: ["KHAITE Collection", "KHAITE Atelier", "KHAITE Studio", "KHAITE Golf"] }],
          cards: [
            { title: "Collection", img: IMG_SATIN, href: "#for-you-section" },
            { title: "Atelier", img: IMG_ATELIER, href: "#atelier" },
            { title: "Evening", img: IMG_WHITE_GOWN, href: "#eveningwear" },
          ],
        },
        {
          id: "kids-baby",
          title: "Kids & Baby",
          groups: [{ heading: "Kids & Baby", links: ["Boys 6-14 Years", "Boys 1½-6 Years", "Girls 7-14 Years", "Girls 1½-6½ Years", "Baby Boy", "Baby Girl", "Mini Me for Boys", "Mini Me for Girls"] }],
          cards: DEFAULT_CARDS,
        },
        {
          id: "home-brands",
          title: "Home Brands",
          groups: [{ heading: "Home Brands", links: ["KHAITE Home", "Atelier Home", "Studio Home", "Atelier Café"] }],
          cards: DEFAULT_CARDS,
        },
        {
          id: "timeless",
          title: "Timeless by Design",
          groups: [{ heading: "Timeless by Design", links: ["Timeless by Design", "Crafted to Endure", "Design With Intent"] }],
          cards: DEFAULT_CARDS,
        },
        {
          id: "restaurants",
          title: "Restaurants",
          groups: [{ heading: "Restaurants", links: ["Atelier Café", "New York City", "Chicago", "Milan", "Paris", "Chengdu"] }],
          cards: DEFAULT_CARDS,
        },
        {
          id: "stores",
          title: "Our Stores",
          groups: [{ heading: "Our Stores", links: ["Flagship Stores", "Find A Store", "Made To Measure"] }],
          cards: DEFAULT_CARDS,
        },
        {
          id: "inspiration",
          title: "Inspiration",
          groups: [{ heading: "Inspiration", links: ["Outfit Style Guides", "Fabric Care Guides", "How to Style Linen", "Men’s Capsule Wardrobe", "A Guide to Types of Bags", "Women’s Timeless Capsule Wardrobe", "Handbag Aftercare", "How to Care for Your Denim"] }],
          cards: DEFAULT_CARDS,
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
                var targetCat = lnk === "Shop all" || lnk === "Shop All" ? activeTab.title : lnk;
                var href =
                  "/category.html?section=" +
                  encodeURIComponent(key) +
                  "&cat=" +
                  encodeURIComponent(targetCat);
                return (
                  '<li style="--item-delay:' +
                  (colIdx * 4 + linkIdx) * 45 +
                  'ms">' +
                  '<a href="' + href + '">' +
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

    var mobileNav = document.getElementById("mobile-drilldown-nav");
    if (mobileNav) {
      mobileNav.innerHTML = Object.keys(FLYOUT_DATA)
        .map(function (key) {
          var item = FLYOUT_DATA[key];
          var subLinks = item.tabs
            .map(function (t) {
              return (
                '<a class="mobile-l2-link" href="/category.html?section=' +
                encodeURIComponent(key) +
                "&cat=" +
                encodeURIComponent(t.title) +
                '">' +
                t.title +
                "</a>"
              );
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
