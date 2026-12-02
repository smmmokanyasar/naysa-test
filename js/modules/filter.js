/* Ürün kataloğu: sekme düğmeleriyle gruplara göre süzme. JS yoksa düğmeler gizli kalır, tüm ürünler görünür. */
export function initFilter() {
  const bar = document.querySelector(".filters");
  const grid = document.querySelector("[data-product-grid]");
  if (!bar || !grid) return;
  bar.hidden = false;
  const btns = [...bar.querySelectorAll("[data-filter]")];
  const cards = [...grid.children];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const apply = (f) => {
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === f)));
    cards.forEach((c) => {
      const show = f === "all" || (f === "printed" ? c.dataset.printed === "1" : c.dataset.cat === f);
      c.hidden = !show;
      if (show && !reduce) {
        c.classList.remove("is-in");
        void c.offsetWidth; // animasyonu yeniden başlat
        c.classList.add("is-in");
      }
    });
  };
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (b) apply(b.dataset.filter);
  });
}
