(function () {
  var root = document.documentElement;
  var btn = document.getElementById("themeToggle");

  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  function setLabel() { btn.textContent = isDark() ? "Light mode" : "Dark mode"; }

  try {
    var saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  setLabel();

  btn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    setLabel();
  });

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  var links = [].slice.call(document.querySelectorAll("nav ul a"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id);
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    links.forEach(function (a) {
      var s = document.querySelector(a.getAttribute("href"));
      if (s) io.observe(s);
    });
  }

  var box = document.createElement("div");
  var big = document.createElement("img");
  box.className = "lightbox";
  box.hidden = true;
  box.appendChild(big);
  document.body.appendChild(box);

  function openBox() { big.src = this.src; big.alt = this.alt; box.hidden = false; }
  function closeBox() { box.hidden = true; }

  [].forEach.call(document.querySelectorAll(".shot img, .certimg"), function (img) {
    img.tabIndex = 0;
    img.addEventListener("click", openBox);
    img.addEventListener("keydown", function (e) { if (e.key === "Enter") openBox.call(img); });
  });
  box.addEventListener("click", closeBox);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeBox(); });
})();
