
// (() => {

//   const languageWrapper = document.querySelector(".language-wrapper");
//   const languageBtn = document.getElementById("languageBtn");
//   const currentLanguage = document.getElementById("currentLanguage");

//   const languageDropdown = document.getElementById("languageDropdown");

//   const supportedLanguages = ["fa", "en", "ar"];
//   const storageKey = "aminshir-language";

//   // Detect language from URL
//   function getLanguageFromURL() {

//     const path = window.location.pathname;

//     const match = path.match(/^\/(fa|en|ar)(\/|$)/i);

//     if (match) {
//       return match[1].toLowerCase();
//     }

//     // Fallback to saved language
//     const savedLanguage = localStorage.getItem(storageKey);

//     if (supportedLanguages.includes(savedLanguage)) {
//       return savedLanguage;
//     }

//     return "fa";
//   }

//   // Set current language
//   function setLanguage(language) {

//     if (!supportedLanguages.includes(language)) return;

//     currentLanguage.textContent = language.toUpperCase();

//     localStorage.setItem(storageKey, language);

//     // Update active language option
//     document.querySelectorAll(".language-option").forEach(option => {

//       const optionLanguage = option.querySelector("span:last-child");

//       const isActive = optionLanguage?.textContent.trim().toLowerCase() === language;

//       option.classList.toggle("active", isActive);

//       if (isActive) {
//         option.setAttribute("aria-current", "page");
//       } else {
//         option.removeAttribute("aria-current");
//       }

//     });

//   }

//   // Initialize language
//   const currentLang = getLanguageFromURL();

//   setLanguage(currentLang);

//   // Show / Hide dropdown
//   languageBtn?.addEventListener("click", (e) => {

//     e.stopPropagation();

//     const isOpen = languageWrapper.classList.toggle("open");

//     languageBtn.setAttribute("aria-expanded", isOpen);

//   });

//   // Close dropdown when clicking outside
//   document.addEventListener("click", (e) => {

//     if (!languageWrapper?.contains(e.target)) {

//       languageWrapper?.classList.remove("open");

//       languageBtn?.setAttribute("aria-expanded", "false");

//     }

//   });

//   // Close dropdown with Escape
//   document.addEventListener("keydown", (e) => {

//     if (e.key === "Escape") {

//       languageWrapper?.classList.remove("open");

//       languageBtn?.setAttribute("aria-expanded", "false");

//     }

//   });

//   // Save selected language before navigation
//   languageDropdown?.querySelectorAll(".language-option").forEach(option => {

//     option.addEventListener("click", () => {

//       const language = option.querySelector("span:last-child")?.textContent
//         .trim()
//         .toLowerCase();

//       if (supportedLanguages.includes(language)) {
//         localStorage.setItem(storageKey, language);
//       }

//     });

//   });

// })();







(() => {

  const languageWrapper = document.querySelector(".language-wrapper");
  const languageBtn = document.getElementById("languageBtn");
  const currentLanguage = document.getElementById("currentLanguage");
  const languageDropdown = document.getElementById("languageDropdown");

  // Sidebar elements
  const openMenu = document.getElementById("openMenu");
  const closeMenu = document.getElementById("closeMenu");
  const sidebarOverlay = document.getElementById("sidebarOverlay");

  const supportedLanguages = ["fa", "en", "ar"];
  const storageKey = "aminshir-language";

  // Sidebar controls
  function toggleSidebar(state) {
    document.body.classList.toggle("sidebar-open", state);
    document.body.style.overflow = state ? "hidden" : "";
  }

  openMenu?.addEventListener("click", () => {
    toggleSidebar(true);
  });

  closeMenu?.addEventListener("click", () => {
    toggleSidebar(false);
  });

  sidebarOverlay?.addEventListener("click", () => {
    toggleSidebar(false);
  });

  // Detect language from URL
  function getLanguageFromURL() {

    const path = window.location.pathname;

    const match = path.match(/^\/(fa|en|ar)(\/|$)/i);

    if (match) {
      return match[1].toLowerCase();
    }

    const savedLanguage = localStorage.getItem(storageKey);

    if (supportedLanguages.includes(savedLanguage)) {
      return savedLanguage;
    }

    return "fa";
  }

  // Set current language
  function setLanguage(language) {

    if (!supportedLanguages.includes(language)) return;

    if (currentLanguage) {
      currentLanguage.textContent = language.toUpperCase();
    }

    localStorage.setItem(storageKey, language);

    document.querySelectorAll(".language-option").forEach(option => {

      const optionLanguage = option.querySelector("span:last-child");

      const isActive = optionLanguage?.textContent.trim().toLowerCase() === language;

      option.classList.toggle("active", isActive);

      if (isActive) {
        option.setAttribute("aria-current", "page");
      } else {
        option.removeAttribute("aria-current");
      }

    });

  }

  // Initialize language
  const currentLang = getLanguageFromURL();
  setLanguage(currentLang);

  // Show / Hide dropdown
  languageBtn?.addEventListener("click", (e) => {

    e.stopPropagation();

    const isOpen = languageWrapper.classList.toggle("open");

    languageBtn.setAttribute("aria-expanded", isOpen);

  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {

    if (!languageWrapper?.contains(e.target)) {

      languageWrapper?.classList.remove("open");

      languageBtn?.setAttribute("aria-expanded", "false");

    }

  });

  // Close menus with Escape
  document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

      toggleSidebar(false);

      languageWrapper?.classList.remove("open");

      languageBtn?.setAttribute("aria-expanded", "false");

    }

  });

  // Save selected language before navigation
  // languageDropdown?.querySelectorAll(".language-option").forEach(option => {

  //   option.addEventListener("click", () => {

  //     const language = option.querySelector("span:last-child")?.textContent
  //       .trim()
  //       .toLowerCase();

  //     if (supportedLanguages.includes(language)) {
  //       localStorage.setItem(storageKey, language);
  //     }

  //     toggleSidebar(false);

  //   });

  // });

  // Language switching + preserve query parameters
document.querySelectorAll(".language-option").forEach(option => {

    option.addEventListener("click", (e) => {

        e.preventDefault();

        const language = option.querySelector("span:last-child")
            ?.textContent.trim().toLowerCase();

        if (!supportedLanguages.includes(language)) return;

        // Save selected language
        localStorage.setItem(storageKey, language);

        // Get the target language URL
        const targetUrl = new URL(
            option.href,
            window.location.origin
        );

        // Preserve current query parameters
        targetUrl.search = window.location.search;

        // Preserve hash if present
        targetUrl.hash = window.location.hash;

        // Close menus
        toggleSidebar(false);
        languageWrapper?.classList.remove("open");
        languageBtn?.setAttribute("aria-expanded", "false");

        // Navigate
        window.location.href = targetUrl.href;

    });

});

})();



/* =================================
   HEADER HIDE / SHOW ON SCROLL
================================= */

const header = document.querySelector(".hero-header");

let lastScrollY = window.scrollY;

const scrollThreshold = 10;
const topOffset = 100;

window.addEventListener("scroll", () => {

  const currentScrollY = window.scrollY;

  // Always show header near the top
  if (currentScrollY <= topOffset) {
    header.classList.remove("header-hidden");
    header.classList.add("header-visible");

    lastScrollY = currentScrollY;
    return;
  }

  // Ignore tiny scroll movements
  if (Math.abs(currentScrollY - lastScrollY) < scrollThreshold) {
    return;
  }

  // Scrolling down → hide header
  if (currentScrollY > lastScrollY) {
    header.classList.add("header-hidden");
    header.classList.remove("header-visible");
  }

  // Scrolling up → show header
  else {
    header.classList.remove("header-hidden");
    header.classList.add("header-visible");
  }

  lastScrollY = currentScrollY;

}, { passive: true });
