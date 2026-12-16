/* V5.3.9 - Dich khoi Khong gian di san Mo Trach */
(function () {
  "use strict";

  const translations = {
    "danh-nhan.html": [
      "Distinguished Scholars and Academic Heritage",
      "Celebrating the scholarly tradition of Mo Trach, the Village of Doctoral Laureates."
    ],
    "gia-pha.html": [
      "Lineages and Genealogies",
      "Discover our roots and preserve family traditions."
    ],
    "van-hoa.html": [
      "Culture and Festivals",
      "Preserving customs, festivals and the cultural identity of our homeland."
    ],
    "thu-vien.html": [
      "Digital Heritage Library",
      "Preserving photographs, videos, books and historical documents."
    ],
    "hom-nay.html": [
      "Mo Trach Today",
      "Planning, transport, construction and the development of our homeland."
    ],
    "trong-toi.html": [
      "Mo Trach in My Heart",
      "Share memories of home and connect generations near and far."
    ]
  };

  function init() {
    const hub = document.getElementById("heritage-hub");
    if (!hub) return;

    const items = [];

    function add(node, english) {
      if (node) items.push({
        node: node,
        vi: node.textContent,
        en: english
      });
    }

    add(hub.querySelector(".heritage-hub-kicker"),
        "PRESERVATION – PROMOTION – CONNECTION");

    add(hub.querySelector("#heritage-hub-title"),
        "Mo Trach Heritage Hub");

    add(hub.querySelector(".heritage-hub-heading p"),
        "Preserving traditional values – Connecting generations – Looking to the future.");

    hub.querySelectorAll(".heritage-hub-card").forEach(function (card) {
      const link = card.querySelector(".heritage-hub-link");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const file = href.split(/[?#]/)[0].split("/").pop();
      const words = translations[file];

      if (!words) return;

      add(card.querySelector("h3"), words[0]);
      add(card.querySelector("p"), words[1]);
      add(link, "Learn more →");
    });

    function syncLanguage() {
      const en = (document.documentElement.lang || "vi")
        .toLowerCase().startsWith("en");

      items.forEach(function (item) {
        const text = en ? item.en : item.vi;

        if (item.node.textContent !== text) {
          item.node.textContent = text;
        }
      });
    }

    syncLanguage();

    if (typeof MutationObserver === "function") {
      new MutationObserver(syncLanguage)
        .observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["lang"]
        });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
