// Shows one language at a time: ?lang=tr|en wins, then the browser language.
(function () {
  var q = new URLSearchParams(location.search).get("lang");
  var lang = q === "tr" || q === "en" ? q : ((navigator.language || "en").toLowerCase().indexOf("tr") === 0 ? "tr" : "en");
  document.documentElement.lang = lang;
  document.body.classList.add("lang-" + lang);
  var links = document.querySelectorAll(".langs a");
  for (var i = 0; i < links.length; i++) {
    if (links[i].getAttribute("data-lang") === lang) links[i].classList.add("on");
  }
})();
