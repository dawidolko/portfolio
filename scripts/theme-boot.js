/*
 * Runs in the head of every page before the first paint, so a visitor never sees the wrong theme first.
 * scripts/static-routes.js puts it inline and adds its hash to the Content-Security-Policy.
 */
(function () {
  var theme;
  try {
    theme = localStorage.getItem("theme");
  } catch (error) {
    theme = null;
  }
  if (theme !== "day" && theme !== "night") {
    theme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day";
  }
  document.documentElement.setAttribute("data-theme", theme);
  if (theme === "night") document.querySelector('meta[name="theme-color"]').setAttribute("content", "#0d2330");
})();
