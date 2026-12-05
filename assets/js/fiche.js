// Lords, Likes & Letters — navigation entre les onglets d'une fiche
(function () {
  const buttons = document.querySelectorAll("nav button[data-t]");
  const sections = document.querySelectorAll("main section");
  const main = document.querySelector("main");

  function show(id) {
    const target = document.getElementById(id);
    if (!target) return;
    buttons.forEach((b) => b.classList.toggle("on", b.dataset.t === id));
    sections.forEach((s) => s.classList.toggle("on", s === target));
    if (main) main.scrollTop = 0;
  }

  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      show(b.dataset.t);
      history.replaceState(null, "", "#" + b.dataset.t);
    })
  );

  // Permet de partager un lien direct vers un onglet, ex. adeline.html#histoire
  if (location.hash) show(location.hash.slice(1));
})();
