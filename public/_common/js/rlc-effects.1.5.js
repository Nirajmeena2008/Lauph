(function () {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    function updateHeader() {
      if (header.classList.contains("is-solid-header")) {
        header.classList.add("is-scrolled");
        return;
      }
      header.classList.toggle("is-scrolled", window.scrollY > 60);
    }
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  // Exact port of 20260915-homepage.js waterScript() SVG turbulence ripple on #rlc-hero .rlc-copygroup
  function runHeroWaterRipple() {
    if (prefersReducedMotion) return;
    var turbulence = document.getElementById("turbulence");
    var displacement = document.getElementById("displacement");
    var copyEls = document.querySelectorAll("#rlc-hero .rlc-copygroup");
    if (!turbulence || !displacement || !copyEls.length) return;

    var duration = 5000;
    var baseScale = 30;
    var attackDuration = 150;
    var startTime = performance.now();

    copyEls.forEach(function (el) {
      el.classList.add("rlc-loaded");
      el.style.filter = "url(#water-distortion)";
      el.style.willChange = "filter";
    });

    function tick(now) {
      var elapsed = now - startTime;
      var t = Math.min(elapsed / duration, 1);

      var envelope;
      if (elapsed < attackDuration) {
        var attackT = elapsed / attackDuration;
        envelope = 1 - Math.pow(1 - attackT, 3);
      } else {
        var decayT = (elapsed - attackDuration) / (duration - attackDuration);
        envelope = Math.pow(1 - decayT, 2);
      }

      var time = elapsed / 1000;
      var frequency1 = 0.015 + Math.sin(time * 0.5) * 0.005;
      var frequency2 = 0.01 + Math.cos(time * 0.3) * 0.003;
      turbulence.setAttribute("baseFrequency", frequency1 + " " + frequency2);
      displacement.setAttribute("scale", (baseScale * envelope).toFixed(2));

      if (t < 1) {
        requestAnimationFrame(tick);
      } else {
        copyEls.forEach(function (el) {
          el.style.filter = "none";
          el.style.willChange = "auto";
        });
      }
    }

    requestAnimationFrame(tick);
  }

  // Port of rlc-effects.1.5.js .rlc-fadelines (split into lines and stagger opacity on scroll)
  function initFadeLines() {
    var fadeLines = document.querySelectorAll(".rlc-fadelines");
    fadeLines.forEach(function (el) {
      var text = el.textContent.trim();
      if (!text) return;
      var words = text.split(/\s+/);
      var chunkSize = Math.max(4, Math.ceil(words.length / 3));
      var lines = [];
      for (var i = 0; i < words.length; i += chunkSize) {
        lines.push(words.slice(i, i + chunkSize).join(" "));
      }
      el.innerHTML = lines
        .map(function (line, idx) {
          return (
            '<span class="rlc-line" style="transition-delay:' +
            (idx * 0.16).toFixed(2) +
            's">' +
            line +
            "</span>"
          );
        })
        .join(" ");
    });
  }

  // Port of rlc-effects.1.5.js scroll-scrubbed .rlc-img-zoomout, .rlc-copy-fadeup, .rlc-copy-drift, .rlc-fadelines
  function initScrollEffects() {
    if (prefersReducedMotion) {
      document.querySelectorAll(".rlc-copy-fadeup, .rlc-fadelines").forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    var zoomContainers = document.querySelectorAll(".rlc-img-zoomout");
    var copyDrifts = Array.prototype.slice.call(document.querySelectorAll(".rlc-copy-drift"));
    var fadeUps = Array.prototype.slice.call(document.querySelectorAll(".rlc-copy-fadeup"));
    var fadeLines = document.querySelectorAll(".rlc-fadelines");
    var parallaxEls = document.querySelectorAll("[data-rlc-parallax]");
    var rafId = null;

    var driftState = copyDrifts.map(function () {
      return { current: 0, initialized: false };
    });
    var fadeState = fadeUps.map(function () {
      return { opacity: 1, y: 0, initialized: false };
    });

    function clamp01(v) {
      return Math.max(0, Math.min(1, v));
    }

    function updateOnScroll() {
      var vh = window.innerHeight || 800;
      var isMobile = window.matchMedia && !window.matchMedia("(min-width: 768px)").matches;
      var vStop = isMobile ? 48 : 80;
      var ease = 0.16;
      var needsMoreFrames = false;

      // .rlc-copy-drift: smooth scrubbed sticky pinning (matches GSAP scrub: 0.1)
      copyDrifts.forEach(function (el, idx) {
        var par = el.closest(".rlc-padding") || el.parentElement;
        if (!par) return;
        var rect = par.getBoundingClientRect();
        var maxUp = -(par.offsetHeight - el.offsetHeight - 48);
        if (maxUp > 0) maxUp = 0;
        var targetDy = Math.max(maxUp, Math.min(0, vh - vStop - rect.bottom));
        var st = driftState[idx];
        if (!st.initialized) {
          st.current = targetDy;
          st.initialized = true;
        } else {
          st.current += (targetDy - st.current) * ease;
          if (Math.abs(targetDy - st.current) > 0.08) {
            needsMoreFrames = true;
          } else {
            st.current = targetDy;
          }
        }
        el.style.transform = "translate3d(0, " + st.current.toFixed(2) + "px, 0)";
      });

      // .rlc-img-zoomout: scale 1.08 -> 1.0 from top=bottom to top=25%
      zoomContainers.forEach(function (cont) {
        var img = cont.querySelector(".rlc-image");
        if (!img) return;
        var rect = cont.getBoundingClientRect();
        var progress = clamp01((vh - rect.top) / (vh * 0.75));
        var scale = 1.08 - 0.08 * progress;
        img.style.transform = "scale(" + scale.toFixed(4) + ")";
      });

      // .rlc-copy-fadeup: smooth scrubbed opacity & y translation
      fadeUps.forEach(function (el, idx) {
        var par = el.closest(".duo-card, .editorial-feature") || el.parentElement;
        if (!par) return;
        var rect = par.getBoundingClientRect();
        var progress = clamp01((vh + 80 - rect.top) / (vh * 0.45));
        var targetOpacity = progress;
        var targetY = (1 - progress) * 24;
        var st = fadeState[idx];
        if (!st.initialized) {
          st.opacity = targetOpacity;
          st.y = targetY;
          st.initialized = true;
        } else {
          st.opacity += (targetOpacity - st.opacity) * ease;
          st.y += (targetY - st.y) * ease;
          if (Math.abs(targetY - st.y) > 0.08 || Math.abs(targetOpacity - st.opacity) > 0.004) {
            needsMoreFrames = true;
          } else {
            st.opacity = targetOpacity;
            st.y = targetY;
          }
        }
        el.style.opacity = st.opacity.toFixed(3);
        el.style.transform = "translate3d(0, " + st.y.toFixed(2) + "px, 0)";
        if (st.opacity > 0.25) el.classList.add("is-revealed");
      });

      // .rlc-fadelines: reveal staggered lines at top 88%
      fadeLines.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.88) {
          el.classList.add("is-revealed");
        }
      });

      // Hero subtle scroll parallax
      parallaxEls.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        var speed = parseFloat(el.getAttribute("data-rlc-parallax")) || 0.14;
        var progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        var offset = Math.max(-32, Math.min(32, progress * -75 * speed));
        el.style.transform = "translate3d(0, " + offset.toFixed(2) + "px, 0) scale(1.05)";
      });

      if (needsMoreFrames) {
        rafId = requestAnimationFrame(updateOnScroll);
      } else {
        rafId = null;
      }
    }

    window.addEventListener(
      "scroll",
      function () {
        if (!rafId) {
          rafId = requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );
    updateOnScroll();
  }

  function initFlyouts() {
    var menuBtn = document.getElementById("menu-toggle-btn");
    var menuDrawer = document.getElementById("rlc-flyout-drawer");
    var menuClose = document.getElementById("flyout-close-btn");
    var searchBtn = document.getElementById("search-toggle-btn");
    var searchBar = document.getElementById("rlc-search-overlay");
    var searchClose = document.getElementById("search-close-btn");

    if (menuBtn && menuDrawer) {
      menuBtn.addEventListener("click", function () {
        menuDrawer.classList.add("is-open");
        menuDrawer.setAttribute("aria-hidden", "false");
      });
    }
    if (menuClose && menuDrawer) {
      menuClose.addEventListener("click", function () {
        menuDrawer.classList.remove("is-open");
        menuDrawer.setAttribute("aria-hidden", "true");
      });
    }
    if (menuDrawer) {
      menuDrawer.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          menuDrawer.classList.remove("is-open");
          menuDrawer.setAttribute("aria-hidden", "true");
        });
      });
    }

    if (searchBtn && searchBar) {
      searchBtn.addEventListener("click", function () {
        searchBar.classList.toggle("is-open");
        var input = searchBar.querySelector("input");
        if (searchBar.classList.contains("is-open") && input) input.focus();
      });
    }
    if (searchClose && searchBar) {
      searchClose.addEventListener("click", function () {
        searchBar.classList.remove("is-open");
      });
    }
  }

  function init() {
    initHeaderScroll();
    initFadeLines();
    initScrollEffects();
    initFlyouts();
    setTimeout(runHeroWaterRipple, 350);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
