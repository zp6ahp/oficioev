/**
 * works.js — keeps the WhatsApp links on the work cards in the current language.
 *
 * Example cards open a chat with a short pre-filled message. Client cards keep
 * their live-site link; their separate WhatsApp button uses the same localized
 * message. Messages are rebuilt whenever the interface language changes.
 */

export function initWorkLinks({ t }) {
  const cards = Array.from(document.querySelectorAll(".work-card:not(.work-card--client)"));
  const contacts = Array.from(document.querySelectorAll("[data-work-wa]"));
  if (!cards.length && !contacts.length) return;

  function update() {
    const prefix = t("works.waPrefix");
    if (!prefix) return;

    cards.forEach(function (card) {
      const title = card.querySelector("h3");
      if (!title) return;

      const message = prefix + title.textContent.trim();
      card.setAttribute("href", "https://wa.me/595995690990?text=" + encodeURIComponent(message));
    });

    contacts.forEach(function (link) {
      const title = link.getAttribute("data-work-title") || "";
      const message = prefix + title;
      link.setAttribute("href", "https://wa.me/595995690990?text=" + encodeURIComponent(message));
    });
  }

  document.addEventListener("oficioev:languagechange", update);
  update();
}
