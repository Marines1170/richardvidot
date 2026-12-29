(function () {
  /* =========================================================================
     NEWSLETTER CONFIGURATION (Single spot to update once Beehiiv is live)
     1. NEWSLETTER_URL: Full Beehiiv subscribe page URL (used by all
        "Newsletter" nav buttons & "Click here for our newsletter" buttons).
        Leave "" to fall back to the on-page #newsletter section.
     2. NEWSLETTER_ACTION_URL: Optional POST endpoint for the inline sign-up
        form. Leave "" to fall back to mailto:richmindsetdevelopment@gmail.com.
     ========================================================================= */
  var NEWSLETTER_URL = "https://richmindsetletter.beehiiv.com/subscribe";
  var NEWSLETTER_ACTION_URL = "";
  var FALLBACK_EMAIL = "richmindsetdevelopment@gmail.com";

  document.querySelectorAll("[data-newsletter-link]").forEach(function (link) {
    if (NEWSLETTER_URL) {
      link.setAttribute("href", NEWSLETTER_URL);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener");
    } else {
      link.setAttribute("href", "#newsletter");
    }
  });

  var toggle = document.querySelector(".nav-toggle");
  var links = document.getElementById("nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  function mountYouTubeIframe(container, videoId, title) {
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId) + "?autoplay=1&rel=0";
    iframe.title = title || "Richard Vidot Sr. video";
    iframe.loading = "lazy";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    container.innerHTML = "";
    container.appendChild(iframe);
  }

  var rvPlayer = document.getElementById("rv-player");
  var rvTitle = document.getElementById("rv-title");
  var rvDesc = document.getElementById("rv-desc");

  if (rvPlayer) {
    rvPlayer.addEventListener("click", function () {
      var vid = rvPlayer.getAttribute("data-video-id");
      var title = rvPlayer.getAttribute("data-video-title");
      if (vid && !rvPlayer.querySelector("iframe")) {
        mountYouTubeIframe(rvPlayer, vid, title);
      }
    });
  }

  var rvEps = document.querySelectorAll(".rv-ep");
  rvEps.forEach(function (btn) {
    btn.addEventListener("click", function () {
      rvEps.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var id = btn.getAttribute("data-ep-id");
      var title = btn.getAttribute("data-ep-title");
      var desc = btn.getAttribute("data-ep-desc");
      if (rvTitle) rvTitle.textContent = title;
      if (rvDesc) rvDesc.textContent = desc;
      if (rvPlayer) {
        rvPlayer.setAttribute("data-video-id", id);
        rvPlayer.setAttribute("data-video-title", title);
        mountYouTubeIframe(rvPlayer, id, title);
      }
    });
  });

  // Newsletter form
  document.querySelectorAll("[data-newsletter-form]").forEach(function (nlForm) {
    nlForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = nlForm.querySelector(".nl-status");
      var firstName = (nlForm.elements.firstName && nlForm.elements.firstName.value || "").trim();
      var email = (nlForm.elements.email && nlForm.elements.email.value || "").trim();
      if (!firstName || !email || email.indexOf("@") < 1 || email.indexOf(".") < 3) {
        if (status) {
          status.style.color = "#b23b3b";
          status.textContent = "Please enter your first name and a valid email address.";
        }
        return;
      }
      if (NEWSLETTER_ACTION_URL) {
        if (status) {
          status.style.color = "";
          status.textContent = "Subscribing...";
        }
        fetch(NEWSLETTER_ACTION_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ firstName: firstName, email: email })
        }).then(function () {
          if (status) status.textContent = "Thanks, " + firstName + "! Check your inbox to confirm.";
          nlForm.reset();
        }).catch(function () {
          if (status) status.textContent = "Something went wrong. Please try again or email " + FALLBACK_EMAIL + ".";
        });
      } else {
        if (status) {
          status.style.color = "";
          status.textContent = "Opening your email app to confirm your sign-up...";
        }
        var subject = "Newsletter sign-up";
        var body = "Please add me to The Rich Mindset Letter.\n\nFirst name: " + firstName + "\nEmail: " + email;
        if (NEWSLETTER_URL) { var em = nlForm.querySelector('input[type="email"]'); window.open(NEWSLETTER_URL + (em && em.value ? "?email=" + encodeURIComponent(em.value.trim()) : ""), "_blank", "noopener"); } else { window.location.href = "mailto:" + FALLBACK_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body); }
      }
    });
  });

  // Contact form
  var form = document.getElementById("inquiry-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var org = form.elements.org.value.trim();
      var topic = form.elements.topic.value;
      var message = form.elements.message.value.trim();
      if (!name || !email || email.indexOf("@") < 1) {
        status.textContent = "Please enter your name and a valid email address.";
        status.style.color = "#b23b3b";
        return;
      }
      var subject = topic + " - " + name;
      var body = "Name: " + name + "\nEmail: " + email + (org ? "\nOrganization: " + org : "") + "\nInterested in: " + topic + "\n\n" + message;
      status.style.color = "";
      status.textContent = "Opening your email app...";
      window.location.href = "mailto:" + form.getAttribute("data-to") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }
})();
