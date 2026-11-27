// Light/dark theme. Load synchronously in <head> so the theme is applied
// before first paint. An explicit choice from the toggle is remembered;
// otherwise the system preference is followed.
(function () {
  var KEY = "theme";
  var LIGHT_BG = "#fdfdfd";
  var DARK_BG = "#1f1f1f";
  var root = document.documentElement;
  var media = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  function storedTheme() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function systemPrefersDark() {
    return !!(media && media.matches);
  }

  function isDark() {
    return root.classList.contains("dark-theme");
  }

  function apply(dark) {
    root.classList.toggle("dark-theme", dark);
    var icon = document.getElementById("light-dark-toggle-icon");
    if (icon) icon.className = dark ? "fa fa-sun-o" : "fa fa-moon-o";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? DARK_BG : LIGHT_BG);
    document.dispatchEvent(
      new CustomEvent("themechange", { detail: { dark: dark } })
    );
  }

  var stored = storedTheme();
  root.classList.toggle(
    "dark-theme",
    stored ? stored === "dark" : systemPrefersDark()
  );

  if (media && media.addEventListener) {
    media.addEventListener("change", function (e) {
      if (!storedTheme()) apply(e.matches);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(isDark());
    var toggle = document.querySelector(".light-dark-toggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var dark = !isDark();
      try {
        localStorage.setItem(KEY, dark ? "dark" : "light");
      } catch (e) {}
      apply(dark);
    });
  });
})();
