/* Girişteki rakamlar görünür olunca sıfırdan sayarak yerine oturur (yıl hariç). */
export function initCount() {
  const els = [...document.querySelectorAll("[data-count]")];
  if (!els.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  els.forEach((el) => {
    const text = el.textContent;
    const m = text.match(/^([\d.,]+)(.*)$/);
    if (!m) return;
    const sep = m[1].includes(".") ? "." : m[1].includes(",") ? "," : "";
    const target = parseInt(m[1].replace(/[.,]/g, ""), 10);
    if (!target || (target >= 1900 && target < 2100)) return;
    const fmt = (n) => (sep ? n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, sep) : String(n));
    el.textContent = fmt(0) + m[2];
    const start = performance.now() + 500, dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, Math.max(0, (now - start) / dur));
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(target * e)) + m[2];
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
