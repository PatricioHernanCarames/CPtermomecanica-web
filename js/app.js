(function () {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const year = document.querySelector("[data-current-year]");
  const themeButtons = document.querySelectorAll("[data-theme-option]");
  const themeStorageKey = "cp-theme";

  function readTheme() {
    const theme = document.documentElement.dataset.theme;
    return theme === "light" || theme === "dark" ? theme : "auto";
  }

  function updateThemeControls(theme) {
    themeButtons.forEach(function (button) {
      const isActive = button.dataset.themeOption === theme;
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    updateThemeControls(theme);

    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch (error) {
      // The selected theme still applies when storage is unavailable.
    }
  }

  updateThemeControls(readTheme());

  themeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setTheme(button.dataset.themeOption);
    });
  });

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (navToggle && navMenu) {
    const navLabel = navToggle.querySelector(".sr-only");
    function setNavOpen(isOpen) {
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navMenu.classList.toggle("is-open", isOpen);
      if (navLabel) navLabel.textContent = isOpen ? "Cerrar menú" : "Abrir menú";
    }
    function closeNavOnEscape(event) {
      if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
        setNavOpen(false);
        navToggle.focus();
      }
    }
    navToggle.addEventListener("click", function () {
      setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });
    navToggle.addEventListener("keydown", closeNavOnEscape);
    navMenu.addEventListener("keydown", closeNavOnEscape);
    navMenu.addEventListener("click", function (event) {
      if (event.target instanceof HTMLAnchorElement) setNavOpen(false);
    });
  }
})();
