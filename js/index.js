var darkLightBtn = document.getElementById("theme-toggle-button");
var settingsToggleBtn = document.getElementById("settings-toggle");
var settingsCloseBtn = document.getElementById("close-settings");
var settingSideBar = document.getElementById("settings-sidebar");
var resetBtn = document.getElementById("reset-settings");
var colorButtons = document.querySelectorAll("#theme-colors-grid button");
var alexFontBtn = document.getElementById("alexBtn");
var tajawalFontBtn = document.getElementById("tajawalBtn");
var cairoFontBtn = document.getElementById("cairoBtn");
var filterButtons = document.querySelectorAll(".portfolio-filter");
var portfolioItems = document.querySelectorAll(".portfolio-item");
var carouselTrack = document.getElementById("testimonials-carousel");
var prevBtn = document.getElementById("prev-testimonial");
var nextBtn = document.getElementById("next-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var contactForm = document.querySelector('form[aria-label="نموذج التواصل"]');
var nameInput = document.getElementById("full-name");
var emailInput = document.getElementById("email");
var projectDetails = document.getElementById("project-details");
var projectTypeSelect = document.querySelector('[data-name="project-type"]');
var budgetSelect = document.querySelector('[data-name="budget"]');
var customSelects = document.querySelectorAll(".custom-select-wrapper");
var scrollToTopBtn = document.getElementById("scroll-to-top");
var savedPrimary = localStorage.getItem("primaryColor");
var savedSecondary = localStorage.getItem("secondaryColor");

var html = document.documentElement;
var body = document.body;

var currentIndex = 0;

loadSettings();

darkLightBtn.addEventListener("click", function () {
  toggleTheme();
});

settingsToggleBtn.addEventListener("click", function () {
  settingSideBar.classList.replace("translate-x-full", "translate-x-0");
});

settingsCloseBtn.addEventListener("click", function () {
  settingSideBar.classList.replace("translate-x-0", "translate-x-full");
});

alexFontBtn.addEventListener("click", function () {
  changeFont("alexandria");
});

tajawalFontBtn.addEventListener("click", function () {
  changeFont("tajawal");
});

cairoFontBtn.addEventListener("click", function () {
  changeFont("cairo");
});

Array.from(colorButtons).map(function (btn) {
  return btn.addEventListener("click", function () {
    var primary = this.dataset.primary;
    var secondary = this.dataset.secondary;
    changeColorTheme(primary, secondary);
  });
});

resetBtn.addEventListener("click", function () {
  changeFont("tajawal");

  html.style.removeProperty("--color-primary");
  html.style.removeProperty("--color-secondary");
  localStorage.removeItem("primaryColor");
  localStorage.removeItem("secondaryColor");

  if (html.classList.contains("light")) {
    toggleTheme();
  }
  if (html.classList.contains("light")) {
    html.classList.replace("light", "dark");
    localStorage.setItem("theme", "dark");
  }
});

if (filterButtons.length > 0) {
  Array.from(filterButtons).map(function (btn) {
    return btn.addEventListener("click", function () {
      var filterValue = this.getAttribute("data-filter");

      Array.from(filterButtons).map(function (b) {
        b.classList.remove(
          "active",
          "bg-linear-to-r",
          "from-primary",
          "to-secondary",
          "text-white",
        );
        return b.classList.add(
          "bg-white",
          "dark:bg-slate-800",
          "text-slate-600",
          "dark:text-slate-300",
        );
      });

      this.classList.remove(
        "bg-white",
        "dark:bg-slate-800",
        "text-slate-600",
        "dark:text-slate-300",
      );
      this.classList.add(
        "active",
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
      );

      filterPortfolio(filterValue);
    });
  });
}

if (carouselTrack && testimonialCards.length > 0) {
  updateCarousel();

  nextBtn.addEventListener("click", function () {
    moveCarousel("next");
  });

  prevBtn.addEventListener("click", function () {
    moveCarousel("prev");
  });

  Array.from(indicators).map(function (point, index) {
    return point.addEventListener("click", function () {
      var targetIndex = parseInt(this.getAttribute("data-index"));
      var maxIndex = getMaxIndex();
      if (targetIndex > maxIndex) targetIndex = maxIndex;

      currentIndex = targetIndex;
      updateCarousel();
    });
  });

  window.addEventListener("resize", function () {
    updateCarousel();
  });
}

Array.from(customSelects).map(function (wrapper) {
  var select = wrapper.querySelector(".custom-select");
  var optionsContainer = wrapper.querySelector(".custom-options");
  var options = wrapper.querySelectorAll(".custom-option");
  var selectedText = wrapper.querySelector(".selected-text");

  select.addEventListener("click", function (e) {
    e.stopPropagation();
    closeAllSelects(this);
    optionsContainer.classList.toggle("hidden");
    select.setAttribute(
      "aria-expanded",
      !optionsContainer.classList.contains("hidden"),
    );
    select.classList.toggle("ring-2");
    select.classList.toggle("ring-primary");
  });

  Array.from(options).map(function (option) {
    return option.addEventListener("click", function (e) {
      e.stopPropagation();
      var value = this.getAttribute("data-value");
      var text = this.textContent.trim();

      selectedText.textContent = text;
      selectedText.classList.remove("text-slate-500", "dark:text-slate-400");
      selectedText.classList.add("text-slate-800", "dark:text-white");

      select.setAttribute("data-selected-value", value);

      optionsContainer.classList.add("hidden");
      select.setAttribute("aria-expanded", "false");
      select.classList.remove("ring-2", "ring-primary");

      select.classList.remove("border-red-500");
    });
  });
  return wrapper;
});

document.addEventListener("click", function () {
  closeAllSelects();
});

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    if (validateForm()) {
      Swal.fire({
        title: "تم الإرسال بنجاح!",
        text: "شكراً لتواصلك معنا. سنقوم بالرد عليك في أقرب وقت.",
        icon: "success",
        confirmButtonText: "حسناً",
        confirmButtonColor: "#6366f1",
        background: document.documentElement.classList.contains("dark")
          ? "#1e293b"
          : "#fff",
        color: document.documentElement.classList.contains("dark")
          ? "#fff"
          : "#1e293b",
      });

      contactForm.reset();
      resetCustomSelects();
    }
  });
}

if (scrollToTopBtn) {
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      scrollToTopBtn.classList.remove("opacity-0", "invisible");
      scrollToTopBtn.classList.add("opacity-100", "visible");
    } else {
      scrollToTopBtn.classList.add("opacity-0", "invisible");
      scrollToTopBtn.classList.remove("opacity-100", "visible");
    }
  });

  scrollToTopBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

function toggleTheme() {
  if (html.classList.contains("dark")) {
    html.classList.replace("dark", "light");
    localStorage.setItem("theme", "light");
  } else {
    html.classList.replace("light", "dark");
    localStorage.setItem("theme", "dark");
  }
}

function changeFont(fontName) {
  body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
  body.classList.add("font-" + fontName);

  updateFontUI(fontName);

  localStorage.setItem("font", fontName);
}

function updateFontUI(activeFont) {
  function toggleCheck(btnId, checkClass, isActive) {
    var checkEl = document.querySelector("." + checkClass);
    var btn = document.getElementById(btnId);

    if (checkEl) {
      checkEl.classList.replace(
        isActive ? "opacity-0" : "opacity-1",
        isActive ? "opacity-1" : "opacity-0",
      );
    }
    if (btn) {
      btn.setAttribute("aria-checked", isActive);
      if (isActive) {
        btn.classList.add(
          "active",
          "border-primary",
          "bg-slate-50",
          "dark:bg-slate-800",
        );
      } else {
        btn.classList.remove(
          "active",
          "border-primary",
          "bg-slate-50",
          "dark:bg-slate-800",
        );
      }
    }
  }

  toggleCheck("alexBtn", "alexCheck", activeFont === "alexandria");
  toggleCheck("tajawalBtn", "tajawalCheck", activeFont === "tajawal");
  toggleCheck("cairoBtn", "cairoCheck", activeFont === "cairo");
}

function changeColorTheme(primary, secondary) {
  html.style.setProperty("--color-primary", primary);
  html.style.setProperty("--color-secondary", secondary);

  localStorage.setItem("primaryColor", primary);
  localStorage.setItem("secondaryColor", secondary);
}

function loadSettings() {
  var savedTheme = localStorage.getItem("theme");
  if (savedTheme) {
    html.classList.remove("dark", "light");
    html.classList.add(savedTheme);
  }

  var savedFont = localStorage.getItem("font");
  if (savedFont) {
    changeFont(savedFont);
  } else {
    updateFontUI("tajawal");
  }

  if (savedPrimary && savedSecondary) {
    changeColorTheme(savedPrimary, savedSecondary);
  }
}

function filterPortfolio(category) {
  var filteredItems = Array.from(portfolioItems).filter(function (item) {
    if (category === "all") return true;
    return item.getAttribute("data-category") === category;
  });

  Array.from(portfolioItems).map(function (item) {
    item.classList.add("hidden");

    if (filteredItems.includes(item)) {
      item.classList.remove("hidden");
      item.classList.add("animate-fade-in");
      setTimeout(function () {
        item.classList.remove("animate-fade-in");
      }, 500);
    }
    return item;
  });

  return filteredItems;
}

function getMaxIndex() {
  var containerWidth = carouselTrack.parentElement.offsetWidth;
  var cardWidth = testimonialCards[0].offsetWidth;
  var itemsPerView = Math.round(containerWidth / cardWidth);

  return Math.max(0, testimonialCards.length - itemsPerView);
}

function moveCarousel(direction) {
  var maxIndex = getMaxIndex();

  if (direction === "next") {
    currentIndex++;
    if (currentIndex > maxIndex) {
      currentIndex = 0;
    }
  } else {
    currentIndex--;
    if (currentIndex < 0) {
      currentIndex = maxIndex;
    }
  }
  updateCarousel();
}

function updateCarousel() {
  var cardWidth = testimonialCards[0].offsetWidth;
  var directionModifier = document.documentElement.dir === "rtl" ? 1 : -1;
  var translateX = currentIndex * cardWidth * directionModifier;

  carouselTrack.style.transform = "translateX(" + translateX + "px)";

  updateIndicators();
}

function updateIndicators() {
  Array.from(indicators).map(function (point, index) {
    if (index === currentIndex) {
      point.classList.remove("bg-slate-400", "dark:bg-slate-600");
      point.classList.add("bg-accent");
      point.setAttribute("aria-selected", "true");
    } else {
      point.classList.add("bg-slate-400", "dark:bg-slate-600");
      point.classList.remove("bg-accent");
      point.setAttribute("aria-selected", "false");
    }
    return point;
  });
}

function closeAllSelects(except) {
  Array.from(customSelects).map(function (wrapper) {
    var select = wrapper.querySelector(".custom-select");
    var optionsContainer = wrapper.querySelector(".custom-options");

    if (select !== except) {
      optionsContainer.classList.add("hidden");
      select.setAttribute("aria-expanded", "false");
      select.classList.remove("ring-2", "ring-primary");
    }
    return wrapper;
  });
}

function validateForm() {
  var isValid = true;

  if (nameInput.value.trim().length < 3) {
    showError(nameInput);
    isValid = false;
  } else {
    removeError(nameInput);
  }

  var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailInput.value.trim())) {
    showError(emailInput);
    isValid = false;
  } else {
    removeError(emailInput);
  }

  if (!projectTypeSelect.getAttribute("data-selected-value")) {
    showError(projectTypeSelect);
    isValid = false;
  } else {
    removeError(projectTypeSelect);
  }

  if (!budgetSelect.getAttribute("data-selected-value")) {
    showError(budgetSelect);
    isValid = false;
  } else {
    removeError(budgetSelect);
  }

  if (projectDetails.value.trim().length < 10) {
    showError(projectDetails);
    isValid = false;
  } else {
    removeError(projectDetails);
  }

  return isValid;
}

function showError(element) {
  element.classList.add("border-red-500", "ring-1", "ring-red-500");
  element.classList.remove("border-slate-300", "dark:border-slate-600");
}

function removeError(element) {
  element.classList.remove("border-red-500", "ring-1", "ring-red-500");
  element.classList.add("border-slate-300", "dark:border-slate-600");
}

function resetCustomSelects() {
  Array.from(customSelects).map(function (wrapper) {
    var select = wrapper.querySelector(".custom-select");
    var selectedText = wrapper.querySelector(".selected-text");

    select.removeAttribute("data-selected-value");
    selectedText.textContent =
      select.getAttribute("data-name") === "project-type"
        ? "اختر نوع المشروع"
        : "اختر الميزانية";
    selectedText.classList.add("text-slate-500", "dark:text-slate-400");
    selectedText.classList.remove("text-slate-800", "dark:text-white");
    return wrapper;
  });
}
