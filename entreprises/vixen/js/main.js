// VIXEN : date du jour et inscription à la lettre
(function () {
  const today = document.getElementById("today");
  if (today) {
    const d = new Date();
    const txt = d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    today.textContent = "Londres · " + txt;
  }

  const form = document.getElementById("nl");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      if (!input.value) return;
      form.querySelector(".ok").hidden = false;
      input.value = "";
    });
  }
})();
