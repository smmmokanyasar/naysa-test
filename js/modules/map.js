/* Google haritası yalnız ziyaretçi isteyince yüklenir (çerez onayı gerekmez). */
export function initMap(s) {
  const box = document.getElementById("map");
  const btn = document.getElementById("map-load");
  if (!box || !btn) return;
  btn.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = box.dataset.src;
    f.title = s.map_title || "Map";
    f.loading = "lazy";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    box.replaceChildren(f);
  });
}
