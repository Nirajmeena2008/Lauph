(function () {
  "use strict";

  function GlobalePriceConverter() {
    this.priceElements = [];
    this.requestDataObj = {};
    this.responseDataObj = {};
  }

  GlobalePriceConverter.prototype.generateRequest = function () {
    var self = this;
    this.priceElements.forEach(function (el) {
      var isDiscount = el.dataset.isDiscount === "true";
      var key = el.dataset.originalPrice + "_" + isDiscount;
      if (!(key in self.requestDataObj)) {
        self.requestDataObj[key] = {
          originalPrice: el.dataset.originalPrice,
          isDiscount: el.dataset.isDiscount || "false",
        };
      }
    });
  };

  GlobalePriceConverter.prototype.sendRequest = function (onSuccess) {
    if (
      !window.scriptLoaderData ||
      !window.scriptLoaderData.globaleConvertPriceUrl ||
      Object.keys(this.requestDataObj).length === 0
    ) {
      return;
    }
    var self = this;
    var xhr = new XMLHttpRequest();
    xhr.open("POST", window.scriptLoaderData.globaleConvertPriceUrl, true);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4 && xhr.status === 200) {
        try {
          self.responseDataObj = JSON.parse(xhr.responseText);
          onSuccess.call(self);
        } catch (err) {
          // Keep original price if response is malformed
        }
      }
    };
    xhr.send(JSON.stringify(this.requestDataObj));
  };

  GlobalePriceConverter.prototype.replacePriceValue = function () {
    var self = this;
    if (Object.keys(this.responseDataObj).length === 0) return;
    this.priceElements.forEach(function (el) {
      var key = el.dataset.originalPrice + "_" + (el.dataset.isDiscount === "true");
      if (key in self.responseDataObj) {
        el.textContent = self.responseDataObj[key];
        el.dataset.convertedCurrency = "INR";
      }
    });
    document.dispatchEvent(new CustomEvent("GLOBALE_PRICES_CONVERTED"));
  };

  GlobalePriceConverter.prototype.convertPrices = function () {
    this.priceElements = Array.prototype.slice.call(
      document.querySelectorAll("[data-original-price]")
    );
    this.requestDataObj = {};
    this.responseDataObj = {};
    this.generateRequest();
    this.sendRequest(this.replacePriceValue);
  };

  function runConverter() {
    new GlobalePriceConverter().convertPrices();
  }

  window.GlobalePriceConverter = GlobalePriceConverter;

  if (/complete|interactive|loaded/.test(document.readyState)) {
    runConverter();
  } else {
    document.addEventListener("DOMContentLoaded", runConverter);
  }
})();
