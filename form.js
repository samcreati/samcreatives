// Paste your Google Apps Script Web App URL here (see README.txt, step 3).
var FORM_URL = "PASTE_APPS_SCRIPT_URL_HERE";

document.querySelectorAll("form[data-form]").forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = form.querySelector(".msg.ok"), err = form.querySelector(".msg.err");
    ok.style.display = "none"; err.style.display = "none";
    if (!form.checkValidity()) { form.reportValidity(); return; }
    var hp = form.querySelector('[name="website_url_hp"]');
    if (hp && hp.value) { return; } // spam bot
    var data = new URLSearchParams(new FormData(form));
    data.append("form_type", form.getAttribute("data-form"));
    var btn = form.querySelector('button[type="submit"]'); btn.disabled = true;
    fetch(FORM_URL, { method: "POST", mode: "no-cors", body: data })
      .then(function () { ok.style.display = "block"; form.reset(); })
      .catch(function () { err.style.display = "block"; })
      .finally(function () { btn.disabled = false; });
  });
});
