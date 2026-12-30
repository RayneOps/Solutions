document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target && e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("contact-form-status");
      if (!validate(form)) {
        if (status) status.textContent = "Please correct the highlighted fields and try again.";
        return;
      }
      var endpoint = window.RAYNEOPS_CONTACT_ENDPOINT || "/api/contact";
      fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.value.trim(),
          email: form.email.value.trim(),
          company: form.company ? form.company.value.trim() : "",
          service_interest: form.service_interest.value,
          message: form.message.value.trim()
        })
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (status) status.textContent = data && data.ok ? "Thank you. Your enquiry has been received." : "Your enquiry could not be delivered. Please try again later.";
        })
        .catch(function () {
          if (status) status.textContent = "Your enquiry could not be delivered. Please try again later.";
        });
    });
  }

  function validate(form) {
    var ok = true;
    var name = form.name;
    var email = form.email;
    var message = form.message;
    if (!name.value.trim()) { ok = false; name.setAttribute("aria-invalid", "true"); }
    if (!email.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { ok = false; email.setAttribute("aria-invalid", "true"); }
    if (!message.value.trim() || message.value.trim().length < 10) { ok = false; message.setAttribute("aria-invalid", "true"); }
    if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { ok = false; email.setAttribute("aria-invalid", "true"); }
    return ok;
  }
});
