const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const siteHeader = document.querySelector(".site-header");
const signupForm = document.querySelector(".signup-form");
const consoleSelect = signupForm?.querySelector('select[name="console"]');
const periodSelect = signupForm?.querySelector('select[name="period"]');
const gameCheckboxes = signupForm?.querySelectorAll('input[name="games"]');
const year = document.querySelector("#year");

const addGameToForm = (game) => {
  gameCheckboxes?.forEach((checkbox) => {
    if (checkbox instanceof HTMLInputElement && checkbox.value === game) {
      checkbox.checked = true;
    }
  });
};

if (year) {
  year.textContent = new Date().getFullYear();
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href")?.slice(1);
    const target = targetId ? document.getElementById(targetId) : null;

    if (!target) {
      return;
    }

    event.preventDefault();

    if (link.dataset.console && consoleSelect instanceof HTMLSelectElement) {
      consoleSelect.value = link.dataset.console;
    }

    if (link.dataset.period && periodSelect instanceof HTMLSelectElement) {
      periodSelect.value = link.dataset.period;
    }

    if (link.dataset.game) {
      addGameToForm(link.dataset.game);
    }

    if (siteNav && navToggle) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }

    requestAnimationFrame(() => {
      const headerHeight = siteHeader?.offsetHeight || 0;
      const offset = headerHeight + 32;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });

      history.pushState(null, "", `#${targetId}`);
    });
  });
});

if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const submitButton = signupForm.querySelector('button[type="submit"]');

    if (submitButton instanceof HTMLButtonElement) {
      submitButton.textContent = "Заявка принята";
      submitButton.disabled = true;
    }
  });
}
