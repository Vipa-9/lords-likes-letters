// VIXEN : navigation entre les onglets
(function () {
  const buttons = document.querySelectorAll("nav button[data-t]");
  const sections = document.querySelectorAll("main section");
  const nav = document.querySelector("nav");

  function show(id, fromClick) {
    const target = document.getElementById(id);
    if (!target) return;
    buttons.forEach((b) => b.classList.toggle("on", b.dataset.t === id));
    sections.forEach((s) => s.classList.toggle("on", s === target));
    if (fromClick && nav) {
      const top = nav.offsetTop;
      if (window.scrollY > top) window.scrollTo({ top: top, behavior: "instant" });
    }
    const active = nav && nav.querySelector("button.on");
    if (active) active.scrollIntoView({ block: "nearest", inline: "center" });
  }

  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      show(b.dataset.t, true);
      history.replaceState(null, "", "#" + b.dataset.t);
    })
  );

  if (location.hash) show(location.hash.slice(1), false);
})();
