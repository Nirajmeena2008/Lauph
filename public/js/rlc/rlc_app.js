(function () {
  "use strict";

  window.RLC = {
    version: "3.3",
    events: {
      SCRIPTS_LOADED: new Event("SCRIPTS_LOADED"),
      PRE_ENTER_VIEWPORT: new Event("PRE_ENTER_VIEWPORT"),
      ENTER_VIEWPORT: new Event("ENTER_VIEWPORT"),
      LEAVE_VIEWPORT: new Event("LEAVE_VIEWPORT"),
      FULLY_IN_VIEWPORT: new Event("FULLY_IN_VIEWPORT"),
      IMAGE_READY: new Event("IMAGE_READY"),
      SLIDER_LOADED: new Event("SLIDER_LOADED"),
    },
  };

  function getBreakpoint() {
    return window.matchMedia("(min-width: 768px)").matches ? "desktop" : "mobile";
  }

  function revealBlock(block) {
    block.classList.remove("rlc-pending");
    if (!block.classList.contains("rlc-isvisible")) {
      block.classList.add("rlc-isvisible");
      block.dispatchEvent(window.RLC.events.ENTER_VIEWPORT);
    }
    block.classList.add("rlc-wasviewed", "rlc-animate-in");
  }

  function observeBlocks() {
    var blocks = document.querySelectorAll(".rlc-block");
    if (!("IntersectionObserver" in window)) {
      blocks.forEach(revealBlock);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            revealBlock(entry.target);
          } else if (entry.target.classList.contains("rlc-isvisible")) {
            entry.target.classList.remove("rlc-isvisible");
            entry.target.dispatchEvent(window.RLC.events.LEAVE_VIEWPORT);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px" }
    );

    blocks.forEach(function (block) {
      block.dataset.rlcViewport = getBreakpoint();
      var rect = block.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120) {
        revealBlock(block);
      } else {
        block.classList.add("rlc-pending");
      }
      observer.observe(block);
    });
  }

  window.addEventListener("resize", function () {
    var bp = getBreakpoint();
    document.querySelectorAll(".rlc-block").forEach(function (block) {
      block.dataset.rlcViewport = bp;
    });
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", observeBlocks);
  } else {
    observeBlocks();
  }
})();
