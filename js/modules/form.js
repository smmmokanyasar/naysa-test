/* Randevu / teklif formu: veriyi sitede tutmaz.
   "E-posta ile gönder" e-posta uygulamasını, "WhatsApp ile gönder" WhatsApp'ı hazır mesajla açar.
   E-posta açılmazsa kopyalama ve WhatsApp seçeneği sunar. */
import { EMAIL } from "./email.js";

function copyText(text, btn, s) {
  const original = btn.textContent;
  const done = () => { btn.textContent = s.copied; setTimeout(() => (btn.textContent = original), 2200); };
  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch { /* yok say */ }
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
  else fallback();
}

export function initForm(s) {
  const form = document.getElementById("quote-form");
  if (!form) return;
  const $ = (id) => document.getElementById(id);
  const status = $("form-status");

  // ?urun=atlet gibi bir adresle gelindiyse ürünü önceden seç
  const pre = new URLSearchParams(location.search).get("urun");
  if (pre && $("f-product")) $("f-product").value = pre;

  form.addEventListener("input", (e) => e.target.removeAttribute("aria-invalid"));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const via = e.submitter && e.submitter.dataset.send === "wa" ? "wa" : "mail";
    const v = (id) => ($(id)?.value || "").trim();
    const missing = ["f-company", "f-person", "f-qty", "f-phone"].filter((id) => !v(id));
    status.hidden = false;
    status.className = "quote-form__status is-error";
    if (missing.length) {
      missing.forEach((id) => $(id).setAttribute("aria-invalid", "true"));
      status.textContent = s.msg_missing;
      $(missing[0]).focus();
      return;
    }
    if (!$("f-consent").checked) {
      status.textContent = s.msg_consent;
      $("f-consent").focus();
      return;
    }

    const sel = $("f-product");
    const product = sel.value ? sel.options[sel.selectedIndex].textContent : "-";
    const lines = [
      s.mail_company + v("f-company"),
      s.mail_person + v("f-person"),
      s.mail_phone + v("f-phone"),
      s.mail_email + (v("f-email") || "-"),
      s.mail_product + product,
      s.mail_qty + v("f-qty"),
    ];
    if (v("f-message")) lines.push("", s.mail_note + v("f-message"));
    const body = lines.join("\n");
    const subject = s.mail_subject + v("f-company");
    const waHref = form.dataset.wa + "?text=" + encodeURIComponent(subject + "\n\n" + body);

    status.className = "quote-form__status";
    if (via === "wa") {
      window.open(waHref, "_blank", "noopener");
      const p = document.createElement("p");
      p.textContent = s.msg_wa;
      status.replaceChildren(p);
      return;
    }

    window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    const p1 = document.createElement("p");
    p1.textContent = s.msg_opened;
    const p2 = document.createElement("p");
    p2.textContent = s.msg_fallback.replace("%E", EMAIL);
    const alt = document.createElement("div");
    alt.className = "quote-form__alt";
    const copy = document.createElement("button");
    copy.type = "button";
    copy.className = "btn btn--light btn--sm";
    copy.textContent = s.copy;
    copy.addEventListener("click", () => copyText(subject + "\n\n" + body, copy, s));
    const wa = document.createElement("a");
    wa.className = "btn btn--wa btn--sm";
    wa.target = "_blank";
    wa.rel = "noopener";
    wa.href = waHref;
    wa.textContent = s.wa_send;
    alt.append(copy, wa);
    status.replaceChildren(p1, p2, alt);
  });
}
