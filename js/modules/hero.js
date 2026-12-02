/* Giriş videosu: hareket azaltma veya veri tasarrufu açıksa oynatılmaz, poster görseli kalır. */
export function initHero() {
  const v = document.querySelector("[data-hero-video]");
  if (!v) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection && navigator.connection.saveData;
  if (reduce || saveData) {
    v.removeAttribute("autoplay");
    v.pause();
    return;
  }
  const play = () => v.play().catch(() => {});
  play();
  // Sekme görünmezken durdur, geri gelince devam et
  document.addEventListener("visibilitychange", () => (document.hidden ? v.pause() : play()));
}
