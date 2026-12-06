// Lords, Likes & Letters — navigation entre les onglets d'une fiche
(function () {
  const buttons = document.querySelectorAll("nav button[data-t]");
  const sections = document.querySelectorAll("main section");
  const main = document.querySelector("main");
  const nav = document.querySelector("nav");

  // Sur téléphone, c'est la page entière qui défile (et non la zone <main>)
  const pageScrolls = () => main && getComputedStyle(main).overflowY === "visible";

  function show(id, fromClick) {
    const target = document.getElementById(id);
    if (!target) return;
    buttons.forEach((b) => b.classList.toggle("on", b.dataset.t === id));
    sections.forEach((s) => s.classList.toggle("on", s === target));

    if (pageScrolls()) {
      // remonte au début de l'onglet, juste sous l'en-tête
      const header = document.querySelector("header");
      if (fromClick && header) {
        // la barre d'onglets est collante : on vise le bas de l'en-tête
        const top = header.getBoundingClientRect().bottom + window.scrollY;
        if (window.scrollY > top) window.scrollTo({ top: top, behavior: "instant" });
      }
      // garde l'onglet actif visible dans la barre qui glisse
      const active = nav && nav.querySelector("button.on");
      if (active) active.scrollIntoView({ block: "nearest", inline: "center" });
    } else if (main) {
      main.scrollTop = 0;
    }
  }

  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      show(b.dataset.t, true);
      history.replaceState(null, "", "#" + b.dataset.t);
    })
  );

  // Permet de partager un lien direct vers un onglet, ex. adeline.html#histoire
  if (location.hash) show(location.hash.slice(1), false);
})();
