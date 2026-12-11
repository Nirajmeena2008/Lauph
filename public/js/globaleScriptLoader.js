(function () {
  "use strict";

  var dataEl = document.getElementById("globale-script-loader-data");
  if (!dataEl) return;

  window.scriptLoaderData = JSON.parse(dataEl.textContent || "{}");
  window.globaleObject = "gle";
  window.gle =
    window.gle ||
    function () {
      (window.gle.q = window.gle.q || []).push(Array.prototype.slice.call(arguments));
    };
  window.gle.m = window.scriptLoaderData.clientJsMerchantId;
  window.gle.v = window.scriptLoaderData.apiVersion;

  window.gle("SetMerchantParameters", window.scriptLoaderData.clientSettings || {});
  window.gle("ScriptsURL", window.scriptLoaderData.clientJsDomain || "");
  window.gle("SetCookieDomain", window.scriptLoaderData.cookieDomain || "127.0.0.1");

  if (window.scriptLoaderData.globaleOperatedCountry) {
    window.gle(
      "LoadWelcome",
      window.scriptLoaderData.country,
      window.scriptLoaderData.culture,
      window.scriptLoaderData.currency
    );
  }
})();
