/**
 * copy.js — single responsibility: clipboard copying.
 * Takes the "Copiar" / "¡Copiado!" labels from i18n via the given t() function.
 */

export function initCopy({ t }) {
  // Desktop keeps the real mailto: the click opens the mail client.
  // Touch devices copy instead: no mail app is guaranteed there.
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  document.querySelectorAll("[data-copy-mail]").forEach(function (link) {
    if (!finePointer) return;
    link.classList.add("is-mail-desktop");
    const hint = link.querySelector("[data-copy-label]");
    if (hint) hint.hidden = true;
  });

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    if (finePointer && btn.hasAttribute("data-copy-mail")) return;
    const label = btn.querySelector("[data-copy-label]");

    btn.addEventListener("click", function (event) {
      // On touch devices the mailto would hijack the tap: copy instead.
      // Long-press still offers the native "open link" menu.
      if (btn.hasAttribute("data-copy-mail")) event.preventDefault();

      const value = btn.getAttribute("data-copy") || "";

      const done = function () {
        if (!label) return;
        label.textContent = t("contact.copied") || "¡Copiado!";
        window.setTimeout(function () {
          label.textContent = t("contact.copy") || "";
        }, 1600);
      };

      const fallback = function () {
        const input = document.createElement("textarea");
        input.value = value;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        try {
          document.execCommand("copy");
          done();
        } catch {
          /* ignore: copying is not critical */
        }
        document.body.removeChild(input);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
  });
}
