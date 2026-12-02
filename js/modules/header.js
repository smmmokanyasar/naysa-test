/* Üst bilgi: kaydırınca katılaşma, mobil menü, görünen bölümün menüde işaretlenmesi. */
export function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const toggle = header.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-menu");

  // Sayfanın koyu giriş bloğunun üstündeyken cam/koyu, aşağı inince beyaz
  const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobil menü
  if (toggle && menu) {
    const label = toggle.querySelector(".visually-hidden");
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      label.textContent = open ? toggle.dataset.close : toggle.dataset.open;
      menu.hidden = !open;
      document.body.classList.toggle("menu-open", open);
      header.classList.toggle("menu-is-open", open);
      if (open) menu.querySelector("a")?.focus();
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) { setOpen(false); toggle.focus(); }
    });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", (m) => { if (m.matches) setOpen(false); });
  }

  // Görünen bölüme göre menü bağlantısını işaretle
  const links = [...header.querySelectorAll('.site-nav__list a[href^="#"]')];
  if (!links.length || !("IntersectionObserver" in window)) return;
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const a = byId.get(en.target.id);
      if (a && en.isIntersecting) {
        links.forEach((l) => l.classList.remove("is-active"));
        a.classList.add("is-active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
}
