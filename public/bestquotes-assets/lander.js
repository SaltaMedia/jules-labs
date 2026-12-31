(function () {
  var c = window.LANDER, d = document, version = d.body.dataset.version;
  var live = c.liveHosts.test(location.hostname);
  window.dataLayer = window.dataLayer || [];

  if (!live) {
    var note = d.createElement("p");
    note.className = "demo-bar";
    note.textContent = "Demo page. Not a live BestQuotes offer." +
      (d.querySelector("form.zip") ? " ZIP codes are not sent." : " Not endorsed by the companies shown.");
    d.body.prepend(note);
  }

  d.querySelectorAll("form.zip").forEach(function (f) {
    var input = f.elements.zipcode;
    input.addEventListener("input", function () {
      input.value = input.value.replace(/\D/g, "").slice(0, 5);
      f.classList.remove("bad"); input.removeAttribute("aria-invalid");
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!/^\d{5}$/.test(input.value)) {
        f.classList.add("bad"); input.setAttribute("aria-invalid", "true"); input.focus(); return;
      }
      if (!live) {
        var m = f.querySelector(".demo-msg") || f.appendChild(d.createElement("p"));
        m.className = "demo-msg"; m.setAttribute("role", "status");
        m.textContent = "Demo only. On the live page, this opens the BestQuotes form.";
        return;
      }
      // Keep every inbound parameter (wl, sub IDs, gclid, utm...) exactly as received.
      var q = new URLSearchParams(location.search);
      q.set("zipcode", input.value);
      window.dataLayer.push({ event: "lander_zip_submit", lander_version: version });
      location.assign(c.nextStep + "?" + q.toString());
    });
  });

  // Buttons further down the page return to the ZIP field and focus it.
  d.querySelectorAll("[data-to-zip]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      var i = d.querySelector("form.zip input");
      i.scrollIntoView({ block: "center" }); i.focus({ preventScroll: true });
    });
  });

  var bar = d.querySelector(".sticky");
  if (bar && "IntersectionObserver" in window) {
    new IntersectionObserver(function (x) { bar.hidden = x[0].isIntersecting; })
      .observe(d.querySelector("form.zip"));
  }

  if (!live) return;
  function add(src, attrs) {
    var s = d.createElement("script"); s.async = true; s.src = src;
    for (var k in attrs || {}) s.setAttribute(k, attrs[k]);
    d.head.appendChild(s);
  }
  window.OptanonWrapper = window.OptanonWrapper || function () {};
  if (c.oneTrustId) add("https://cdn.cookielaw.org/scripttemplates/otSDKStub.js", { "data-domain-script": c.oneTrustId });
  if (c.gtmId) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    add("https://www.googletagmanager.com/gtm.js?id=" + c.gtmId);
  }
})();
