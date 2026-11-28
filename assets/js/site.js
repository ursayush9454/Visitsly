/* Visitsly — small shared script for landing pages & blog (menu, dropdown, optional analytics hook). */
(function () {
  var btn = document.getElementById("menuBtn"), links = document.getElementById("navLinks");
  if (btn && links) {
    btn.addEventListener("click", function () {
      var o = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", o ? "true" : "false");
    });
  }
  document.querySelectorAll(".dd > button").forEach(function (b) {
    b.addEventListener("click", function () { b.parentNode.classList.toggle("open"); });
  });
  /* Dormant analytics hook: does nothing until a GA4 gtag() exists on the page (add GA4 only after consent is in place). */
  document.addEventListener("click", function (e) {
    var el = e.target.closest && e.target.closest("[data-ev]");
    if (el && typeof window.gtag === "function") {
      window.gtag("event", el.getAttribute("data-ev"), { cta_location: el.getAttribute("data-loc") || "" });
    }
  });
})();
