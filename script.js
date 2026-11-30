// Edit these values to update the links, email and photo.
var CONFIG = {
  github: "https://github.com/radhikab1",
  linkedin: "https://www.linkedin.com/in/radhika-bajaj01/",
  email: "radhika3663@gmail.com",
  photo: "assets/photo.jpeg"
};

function $(id) { return document.getElementById(id); }

// Contact links (header and contact banner)
["gh", "gh2"].forEach(function (id) { if ($(id)) $(id).href = CONFIG.github; });
["li", "li2"].forEach(function (id) { if ($(id)) $(id).href = CONFIG.linkedin; });
["mail", "mail2"].forEach(function (id) { if ($(id)) $(id).href = "mailto:" + CONFIG.email; });
if ($("emailtext")) $("emailtext").textContent = CONFIG.email;
if ($("yr")) $("yr").textContent = new Date().getFullYear();

// Photo
if (CONFIG.photo && $("photo")) {
  var img = new Image();
  img.alt = "Radhika Bajaj";
  img.src = CONFIG.photo;
  $("photo").textContent = "";
  $("photo").appendChild(img);
}

// Copy email button
if ($("copy")) {
  $("copy").addEventListener("click", function () {
    var b = this;
    try {
      navigator.clipboard.writeText(CONFIG.email).then(function () {
        b.textContent = "Copied";
        setTimeout(function () { b.textContent = "Copy"; }, 1500);
      }, function () {});
    } catch (e) {}
  });
}