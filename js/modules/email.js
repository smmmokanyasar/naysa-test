/* E-posta adresi sayfa kaynağında ters yazılır; burada birleştirilir (spam botlarına karşı). */
export let EMAIL = "";

export function initEmail() {
  document.querySelectorAll("a[data-e]").forEach((a) => {
    const e = a.dataset.e.split("").reverse().join("");
    EMAIL = e;
    a.href = "mailto:" + e;
    a.textContent = e;
  });
}
