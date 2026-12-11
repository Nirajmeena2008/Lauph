(function () {
  "use strict";

  window.digitalData = window.digitalData || {
    page: {
      pageName: "rl-global:in:en:home",
      siteSection: "home",
      locale: "en_IN",
      currency: "INR",
    },
    user: {
      country: "IN",
      abBucket: "Geo_iINrUS_dEU",
    },
    event: [],
    attributes: {},
  };

  function sendAepBeacon(eventPayload) {
    if (!navigator.sendBeacon) {
      fetch("/api/aep/collect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(eventPayload),
      }).catch(function () {});
      return;
    }
    var blob = new Blob([JSON.stringify(eventPayload)], {
      type: "application/json",
    });
    navigator.sendBeacon("/api/aep/collect", blob);
  }

  function observePersonalizationImpressions() {
    var seen = sessionStorage.getItem("userPZImpressions")
      ? sessionStorage.getItem("userPZImpressions").split("|")
      : [];
    var targets = document.querySelectorAll("[class*='pz-']");
    if (!targets.length || !("IntersectionObserver" in window)) return;

    var observer = new IntersectionObserver(function (entries) {
      var newlySeen = [];
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.forEach(function (cls) {
          if (/^pz-/.test(cls)) {
            var id = cls.substring(3);
            if (seen.indexOf(id) === -1) {
              seen.push(id);
              newlySeen.push(id);
            }
          }
        });
      });
      if (newlySeen.length > 0) {
        sessionStorage.setItem("userPZImpressions", seen.join("|"));
        var evt = { eventName: "pzImpression", experience: newlySeen.join("|") };
        window.digitalData.event.push(evt);
        sendAepBeacon({ event: evt, page: window.digitalData.page });
      }
    });

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  window.AEPTrack = {
    emailSignup: function (location) {
      var evt = { eventName: "emailSignup", emailSignupLocation: location };
      window.digitalData.event.push(evt);
      window.digitalData.attributes.emailSignupLocation = location;
      sendAepBeacon({ event: evt, page: window.digitalData.page });
    },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", observePersonalizationImpressions);
  } else {
    observePersonalizationImpressions();
  }
})();
