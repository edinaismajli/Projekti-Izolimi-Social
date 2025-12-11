document.addEventListener("DOMContentLoaded", function () {
  const body = document.querySelector(".main-body") || document.body;

 
  const cookieNotice = document.getElementById("cookie-notice");
  const acceptButton = document.getElementById("accept-cookies");
  const cookieName = "porti_shpreses_cookies_accepted";

  function getCookie(name) {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
  }
  function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    const expires = "expires=" + date.toUTCString();
    // Path=/ siguron që cookie të jetë në të gjitha faqet
    document.cookie =
      name + "=" + value + ";" + expires + ";path=/;SameSite=Lax";
  }

  if (!getCookie(cookieName)) {
    if (cookieNotice) {
      cookieNotice.style.display = "flex";
    }
  }

  if (acceptButton) {
    acceptButton.addEventListener("click", function () {
      setCookie(cookieName, "true", 365);
      if (cookieNotice) {
        cookieNotice.style.display = "none";
      }
    });
  }

  // ----------------------------------------------------
  // 2. Funksionaliteti i Kontrastit të Lartë (Zgjidhja e Problemeve me Shikim)
  // ----------------------------------------------------
  const contrastToggle = document.getElementById("contrast-toggle");
  const contrastKey = "high_contrast_mode";

  // Ngarkon gjendjen e kontrastit nga seanca e fundit
  if (localStorage.getItem(contrastKey) === "true") {
    body.classList.add("high-contrast");
  }

  if (contrastToggle) {
    contrastToggle.addEventListener("click", function () {
      body.classList.toggle("high-contrast");
      localStorage.setItem(
        contrastKey,
        body.classList.contains("high-contrast")
      );
    });
  }

  // ----------------------------------------------------
  // 3. Kontrolli i Madhësisë së Shkronjave (Zmadhuesi)
  // ----------------------------------------------------
  const fontIncrease = document.getElementById("font-increase");
  const fontDecrease = document.getElementById("font-decrease");
  const fontKey = "font_size_setting";

  let currentFontSize = localStorage.getItem(fontKey) || "normal";
  if (currentFontSize !== "normal") {
    body.classList.add(currentFontSize);
  }

  function updateFontClasses(newSize) {
    body.classList.remove("large-font", "xl-font");
    if (newSize !== "normal") {
      body.classList.add(newSize);
    }
    currentFontSize = newSize;
    localStorage.setItem(fontKey, currentFontSize);
  }

  if (fontIncrease) {
    fontIncrease.addEventListener("click", function () {
      if (currentFontSize === "normal") {
        updateFontClasses("large-font");
      } else if (currentFontSize === "large-font") {
        updateFontClasses("xl-font");
      }
    });
  }

  if (fontDecrease) {
    fontDecrease.addEventListener("click", function () {
      if (currentFontSize === "xl-font") {
        updateFontClasses("large-font");
      } else if (currentFontSize === "large-font") {
        updateFontClasses("normal");
      }
    });
  }
});