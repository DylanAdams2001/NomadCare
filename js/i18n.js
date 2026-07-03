/* Runs early (in <head>) to redirect first-time visitors to the
   German site when their browser locale is German. A manual toggle
   click or a prior visit (stored in localStorage) always wins, so
   this only fires once per visitor. */
(function () {
  var STORAGE_KEY = "nc_lang";
  var path = window.location.pathname;
  var isDe = /\/de\//.test(path);
  var stored = null;

  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch (e) {
    /* localStorage unavailable (private mode, etc.) — skip detection */
    return;
  }

  if (isDe) {
    localStorage.setItem(STORAGE_KEY, "de");
    return;
  }

  if (stored) return;

  var browserLang = (navigator.language || navigator.userLanguage || "").toLowerCase();
  if (browserLang.indexOf("de") === 0) {
    localStorage.setItem(STORAGE_KEY, "de");
    var file = path.split("/").pop() || "index.html";
    window.location.replace("de/" + file);
    return;
  }

  localStorage.setItem(STORAGE_KEY, "en");
})();
