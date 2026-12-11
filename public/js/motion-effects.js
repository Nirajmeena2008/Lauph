(function () {
  "use strict";

  var M = window.Motion;
  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!M || prefersReducedMotion) {
    window.MotionEffects = {
      openModal: function () {},
      animatePanel: function () {},
      popBag: function () {},
    };
    return;
  }

  var animate = M.animate;
  var stagger = M.stagger;
  var inView = M.inView;
  var hover = M.hover;
  var press = M.press;
  var spring = M.spring;

  var LUXURY_EASE = [0.22, 1, 0.36, 1];

  function initProductGridInView() {
    var grid = document.querySelector("#for-you-prod-recs-tab .product-grid");
    if (!grid || typeof inView !== "function") return;

    inView(
      grid,
      function () {
        var cards = grid.querySelectorAll(".product-card");
        if (!cards.length) return;
        animate(
          cards,
          { y: [18, 0], scale: [0.985, 1] },
          {
            duration: 0.65,
            delay: stagger(0.08),
            ease: LUXURY_EASE,
          }
        );
      },
      { amount: 0.15 }
    );
  }

  function initTactileButtons() {
    if (typeof press === "function") {
      press(".btn-outline, .btn-primary, .tab-btn", function (el) {
        animate(el, { scale: 0.96 }, { type: spring, stiffness: 500, damping: 30 });
        return function () {
          animate(el, { scale: 1 }, { type: spring, stiffness: 420, damping: 24 });
        };
      });
    }

    if (typeof hover === "function" && typeof press === "function") {
      hover(".icon-btn", function (el) {
        animate(el, { scale: 1.08 }, { type: spring, stiffness: 420, damping: 24 });
        return function () {
          animate(el, { scale: 1 }, { type: spring, stiffness: 420, damping: 24 });
        };
      });
      press(".icon-btn", function (el) {
        animate(el, { scale: 0.92 }, { type: spring, stiffness: 520, damping: 28 });
        return function () {
          animate(el, { scale: 1 }, { type: spring, stiffness: 420, damping: 24 });
        };
      });
    }
  }

  function initHeroLinksEntrance() {
    var links = document.querySelectorAll(".hero-links a");
    if (!links.length) return;
    animate(
      links,
      { y: [10, 0] },
      { duration: 0.7, delay: stagger(0.07, { startDelay: 0.25 }), ease: LUXURY_EASE }
    );
  }

  window.MotionEffects = {
    openModal: function (card) {
      if (!card) return;
      animate(
        card,
        { opacity: [0, 1], y: [20, 0], scale: [0.97, 1] },
        { duration: 0.38, ease: LUXURY_EASE }
      );
    },
    animatePanel: function (panel) {
      if (!panel) return;
      animate(
        panel,
        { opacity: [0, 1], y: [10, 0] },
        { duration: 0.35, ease: LUXURY_EASE }
      );
    },
    popBag: function (badge) {
      if (!badge) return;
      animate(
        badge,
        { scale: [1, 1.38, 1] },
        { type: spring, stiffness: 520, damping: 16 }
      );
    },
  };

  function init() {
    initProductGridInView();
    initTactileButtons();
    initHeroLinksEntrance();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
