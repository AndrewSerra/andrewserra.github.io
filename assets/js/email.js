(function () {
  var nodes = document.querySelectorAll(".js-email");
  for (var i = 0; i < nodes.length; i++) {
    var node = nodes[i];
    var user = node.getAttribute("data-user");
    var domain = node.getAttribute("data-domain");
    var tld = node.getAttribute("data-tld");
    if (!user || !domain || !tld) continue;
    var address = user + "@" + domain + "." + tld;
    var link = document.createElement("a");
    link.href = "mailto:" + address;
    link.textContent = address;
    node.textContent = "";
    node.appendChild(link);
  }
})();
