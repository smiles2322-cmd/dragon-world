/* Dragon World: Elder Realms Unlock via native StoreKit 2 (Capacitor plugin StoreKitPaywall). */
(function () {
  "use strict";
  var PRODUCT_ID = "com.dragonworld.app.full";
  var FALLBACK_PRICE = "$2.99";
  var KEY = "dragonworld.elder.unlocked";
  var Cap = window.Capacitor;
  var native = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform() && Cap.getPlatform() === "ios");
  var SK = native && Cap.registerPlugin ? Cap.registerPlugin("StoreKitPaywall") : null;
  var price = FALLBACK_PRICE;
  var lastFocus = null;
  var listeners = [];

  function unlocked() { try { return localStorage.getItem(KEY) === "1"; } catch (e) { return false; } }
  function setUnlocked(v) {
    try { if (v) localStorage.setItem(KEY, "1"); else localStorage.removeItem(KEY); } catch (e) {}
    listeners.forEach(function (fn) { try { fn(!!v); } catch (e) {} });
    document.dispatchEvent(new CustomEvent("elderchange", { detail: { unlocked: !!v } }));
  }
  function $(id) { return document.getElementById(id); }
  function status(msg) { var s = $("pwStatus"); if (s) s.textContent = msg || ""; if (msg && window.DWAnnounce) window.DWAnnounce(msg); }
  function setPrice(p) {
    price = p || FALLBACK_PRICE;
    if ($("pwPrice")) $("pwPrice").textContent = price;
    if ($("pwBuyPrice")) $("pwBuyPrice").textContent = price;
  }

  async function refreshProduct() {
    if (!SK) return;
    try {
      var p = await SK.getProduct({ productId: PRODUCT_ID });
      if (p && p.displayPrice) setPrice(p.displayPrice);
    } catch (e) {}
  }
  async function refreshEntitlement() {
    if (!SK) return;
    try {
      var r = await SK.checkEntitlement({ productId: PRODUCT_ID });
      if (r && typeof r.unlocked === "boolean" && r.unlocked !== unlocked()) setUnlocked(r.unlocked);
    } catch (e) {}
  }

  function focusables(root) {
    return Array.prototype.slice.call(root.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])')).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
  }
  function open(trigger) {
    lastFocus = trigger || document.activeElement;
    var ov = $("paywall");
    ov.hidden = false;
    document.body.style.overflow = "hidden";
    status(unlocked() ? "The Elder Realms are already unlocked." : "");
    $("pwBuy").hidden = unlocked();
    refreshProduct();
    setTimeout(function () { $("pwClose").focus(); }, 30);
  }
  function close() {
    var ov = $("paywall");
    if (ov.hidden) return;
    ov.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  async function buy() {
    if (unlocked()) { status("The Elder Realms are already unlocked."); return; }
    if (!SK) {
      status("Purchases are completed in the Dragon World iPhone and iPad app through the App Store. The free realms stay fully playable here.");
      return;
    }
    status("Contacting the App Store.");
    $("pwBuy").disabled = true;
    try {
      var r = await SK.purchase({ productId: PRODUCT_ID });
      if (r && r.unlocked) {
        setUnlocked(true);
        status("Thank you. The Elder Realms are unlocked.");
        $("pwBuy").hidden = true;
      } else if (r && r.status === "pending") {
        status("The purchase is pending approval. The Elder Realms unlock when it is approved.");
      } else {
        status("Purchase cancelled. Nothing was charged.");
      }
    } catch (e) {
      status("The purchase could not be completed. " + ((e && e.message) || "Please try again."));
    } finally {
      $("pwBuy").disabled = false;
    }
  }

  async function restore(fromButton) {
    if (!SK) {
      var msg = "Restore Purchases is available in the Dragon World iPhone and iPad app.";
      if (!$("paywall").hidden) status(msg); else if (window.DWAnnounce) window.DWAnnounce(msg);
      return;
    }
    if (!$("paywall").hidden) status("Restoring purchases.");
    try {
      var r = await SK.restore({ productId: PRODUCT_ID });
      if (r && r.unlocked) {
        setUnlocked(true);
        var ok = "Purchases restored. The Elder Realms are unlocked.";
        if (!$("paywall").hidden) status(ok); if (window.DWAnnounce) window.DWAnnounce(ok);
        $("pwBuy").hidden = true;
      } else {
        var none = "No previous Elder Realms purchase was found for this Apple Account.";
        if (!$("paywall").hidden) status(none); if (window.DWAnnounce) window.DWAnnounce(none);
      }
    } catch (e) {
      var err = "Restore could not be completed. " + ((e && e.message) || "Please try again.");
      if (!$("paywall").hidden) status(err); if (window.DWAnnounce) window.DWAnnounce(err);
    }
  }

  function init() {
    $("pwClose").addEventListener("click", close);
    $("pwBuy").addEventListener("click", buy);
    $("pwRestore").addEventListener("click", function () { restore(true); });
    $("paywall").addEventListener("click", function (e) { if (e.target === $("paywall")) close(); });
    document.addEventListener("keydown", function (e) {
      var ov = $("paywall");
      if (ov.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "Tab") {
        var f = focusables(ov.querySelector(".paywall"));
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    if (SK && SK.addListener) {
      SK.addListener("entitlementChanged", function (d) {
        if (d && d.productId === PRODUCT_ID) setUnlocked(!!d.unlocked);
      });
    }
    refreshEntitlement();
    if (new URLSearchParams(location.search).has("paywall")) setTimeout(function () { open(null); }, 250);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();

  window.DWStore = {
    productId: PRODUCT_ID,
    isNative: native,
    isUnlocked: unlocked,
    open: open,
    close: close,
    restore: restore,
    price: function () { return price; },
    onChange: function (fn) { listeners.push(fn); }
  };
})();
