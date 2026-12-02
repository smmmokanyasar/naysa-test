/* Naysa Plastik v2 — sayfa davranışları (modüller) */
import { initEmail } from "./modules/email.js";
import { initHeader } from "./modules/header.js";
import { initReveal } from "./modules/reveal.js";
import { initHero } from "./modules/hero.js";
import { initForm } from "./modules/form.js";
import { initMap } from "./modules/map.js";
import { initMobileBar } from "./modules/mobile-bar.js";
import { initCount } from "./modules/count.js";
import { initFilter } from "./modules/filter.js";

window.__naysaReady = true;

const strings = (() => {
  try { return JSON.parse(document.getElementById("i18n").textContent); } catch { return {}; }
})();

initEmail();
initHeader();
initReveal();
initHero();
initForm(strings);
initMap(strings);
initMobileBar();
initCount();
initFilter();
