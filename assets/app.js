// Minimal feed filter. No dependencies.
(function () {
  var bar = document.querySelector(".filters");
  if (!bar) return;
  var posts = Array.prototype.slice.call(document.querySelectorAll(".post"));
  var buttons = Array.prototype.slice.call(bar.querySelectorAll("button"));

  function apply(platform) {
    posts.forEach(function (p) {
      var match = platform === "all" || p.getAttribute("data-platform") === platform;
      p.style.display = match ? "" : "none";
    });
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === platform));
    });
  }

  bar.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-filter]");
    if (btn) apply(btn.getAttribute("data-filter"));
  });

  apply("all");
})();
