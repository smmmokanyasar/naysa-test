/* Telefonda alttaki WhatsApp + Katalog çubuğu: girişi geçince görünür, iletişim bölümünde gizlenir. */
export function initMobileBar() {
  const bar = document.querySelector("[data-mobile-bar]");
  if (!bar || !("IntersectionObserver" in window)) return;
  const top = document.querySelector(".hero__block, .page-hero__block");
  const contact = document.getElementById("contact");
  let pastTop = !top;
  let inContact = false;
  const update = () => bar.classList.toggle("is-visible", pastTop && !inContact);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.target === top) pastTop = !en.isIntersecting;
      if (en.target === contact) inContact = en.isIntersecting;
    });
    update();
  });
  if (top) io.observe(top);
  if (contact) io.observe(contact);
  update();
}
