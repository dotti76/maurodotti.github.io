(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");
  root.classList.add("js");

  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var navList = document.getElementById("primary-navigation");
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-list a"));

  function setNavState(open) {
    if (!navToggle || !navList) {
      return;
    }
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    document.body.classList.toggle("nav-open", open);
  }

  if (navToggle && navList) {
    navToggle.addEventListener("click", function () {
      setNavState(navToggle.getAttribute("aria-expanded") !== "true");
    });

    navLinks.forEach(function (link) {
      link.addEventListener("click", function () {
        setNavState(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && document.body.classList.contains("nav-open")) {
        setNavState(false);
        navToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!document.body.classList.contains("nav-open")) {
        return;
      }
      if (!navList.contains(event.target) && !navToggle.contains(event.target)) {
        setNavState(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) {
        setNavState(false);
      }
    });
  }

  function updateHeader() {
    if (header) {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    }
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (revealItems.length && "IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -40px 0px"
    });

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));

  if (sections.length && "IntersectionObserver" in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) {
          return;
        }
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var roles = Array.prototype.slice.call(document.querySelectorAll(".role[data-tags]"));

  if (filterButtons.length && roles.length) {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-filter");

        filterButtons.forEach(function (item) {
          var active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });

        roles.forEach(function (role) {
          var tags = (role.getAttribute("data-tags") || "").split(/\s+/);
          var visible = filter === "all" || tags.indexOf(filter) !== -1;
          role.classList.toggle("is-hidden", !visible);
          if (!visible) {
            role.open = false;
          }
        });
      });
    });
  }

  function fallbackCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.top = "-1000px";
    document.body.appendChild(field);
    field.select();
    try {
      document.execCommand("copy");
    } catch (error) {
      return false;
    } finally {
      document.body.removeChild(field);
    }
    return true;
  }

  var copyButton = document.querySelector("[data-copy-email]");

  if (copyButton) {
    var originalLabel = copyButton.textContent;

    copyButton.addEventListener("click", function () {
      var email = copyButton.getAttribute("data-copy-email") || "";

      function confirmCopy() {
        copyButton.textContent = "Email copied";
        window.setTimeout(function () {
          copyButton.textContent = originalLabel;
        }, 2200);
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(confirmCopy).catch(function () {
          fallbackCopy(email);
          confirmCopy();
        });
      } else {
        fallbackCopy(email);
        confirmCopy();
      }
    });
  }
})();
