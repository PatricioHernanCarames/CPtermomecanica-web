(function () {
  const config = window.CPTERMOMECANICA_CONFIG || {};
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const clientAccessButtons = document.querySelectorAll("[data-client-access]");
  const portalNotice = document.querySelector("[data-portal-notice]");
  const apiStatus = document.querySelector("[data-api-status]");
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

  clientAccessButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.preventDefault();

      if (portalNotice) {
        portalNotice.hidden = false;
        portalNotice.focus();
      }
    });
  });

  function setApiStatus(state, label) {
    if (!apiStatus) return;

    apiStatus.textContent = label;
    apiStatus.dataset.state = state;
  }

  async function checkApiHealth() {
    if (!config.API_BASE_URL || !config.PUBLIC_HEALTH_PATH) return;

    setApiStatus("checking", "Comprobando API publica...");

    try {
      const response = await fetch(config.API_BASE_URL + config.PUBLIC_HEALTH_PATH, {
        method: "GET",
        cache: "no-store"
      });

      if (response.ok) {
        setApiStatus("online", "API publica operativa");
        return;
      }

      setApiStatus("degraded", "API publica sin respuesta OK");
    } catch (error) {
      setApiStatus("offline", "API publica no disponible desde el navegador");
    }
  }

  checkApiHealth();
})();
