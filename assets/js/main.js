document.addEventListener("DOMContentLoaded", function () {
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.querySelector(".nav-menu");
  var contactForm = document.querySelector("[data-contact-form]");

  function syncHeaderState() {
    if (!header) {
      return;
    }
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  syncHeaderState();
  window.addEventListener("scroll", syncHeaderState);

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      navMenu.classList.toggle("is-open", !isExpanded);
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navMenu.classList.remove("is-open");
      });
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var formData = new FormData(contactForm);
      var subject = String(formData.get("subject") || "Demande de contact");
      var fullName = String(formData.get("full_name") || "");
      var email = String(formData.get("email") || "");
      var phone = String(formData.get("phone") || "");
      var company = String(formData.get("company") || "");
      var message = String(formData.get("message") || "");
      var details = [
        "Nom : " + fullName,
        "Email : " + email,
        phone ? "Telephone : " + phone : "",
        company ? "Structure : " + company : "",
        "",
        "Message :",
        message
      ].filter(Boolean).join("\n");

      var mailto = "mailto:contact@g-poseded.com?subject=" +
        encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(details);

      window.location.href = mailto;
    });
  }
});
