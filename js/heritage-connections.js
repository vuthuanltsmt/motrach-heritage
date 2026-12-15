/**
 * Di sản Mộ Trạch V5.2.3 — navigation between existing heritage records.
 * No database writes, no new genealogical claims, no external calls.
 */
(() => {
    "use strict";

    const page = window.location.pathname.split("/").pop();
    const profileIds = new Map([
        ["Vũ Hữu", "vu-huu"],
        ["Vũ Bạt Tụy", "vu-bat-tuy"],
        ["Vũ Duy Đoán", "vu-duy-doan"],
        ["Vũ Duy Khuông", "vu-duy-khuong"]
    ]);

    function profileHref(id) {
        return "danh-nhan-chi-tiet.html?id=" + encodeURIComponent(id);
    }

    function anchor(label, href, className) {
        const a = document.createElement("a");
        a.textContent = label;
        a.href = href;
        a.className = className;
        return a;
    }

    function updateFamilyLinks() {
        // Only upgrade links already present in the published genealogy cards.
        // Filtering and resetting may recreate these cards.
        const list = document.getElementById("gpList");
        if (list) {
            list.querySelectorAll(".gp-related-people a.gp-related-link").forEach(a => {
                const existing = new URL(a.href, document.baseURI);
                if (existing.origin !== window.location.origin ||
                    existing.pathname.split("/").pop() !== "danh-nhan.html") return;
                const id = profileIds.get(existing.searchParams.get("q"));
                if (id) a.href = profileHref(id);
            });
        }

        const ancestor = document.querySelector(".gp-ancestor-content");
        if (ancestor && !ancestor.querySelector("[data-mt-profile-link]")) {
            const a = anchor("Hồ sơ danh nhân Vũ Hồn →", profileHref("vu-hon"), "gp-related-link");
            a.setAttribute("data-mt-profile-link", "vu-hon");
            const p = document.createElement("p");
            p.append(a);
            ancestor.append(p);
        }
    }

    function updateTombLink() {
        if (new URLSearchParams(window.location.search).get("id") !== "1") return;
        const content = document.getElementById("detail-content");
        const firstSection = content?.querySelector("section.qr-section:not([data-mt-related-profile])");
        // Do not alter the loading/error state or other monuments.
        if (!firstSection) return;
        const english = document.documentElement.lang.toLowerCase().startsWith("en") ||
            /introduction/i.test(firstSection.querySelector("h2")?.textContent || "");
        const headingText = english ? "Related historical figure" : "Danh nhân liên quan";
        const linkText = english ? "Vũ Hồn – profile (Vietnamese) →" : "Xem hồ sơ danh nhân Vũ Hồn →";
        let related = content.querySelector("[data-mt-related-profile]");
        if (!related) {
            related = document.createElement("section");
            related.className = "qr-section";
            related.setAttribute("data-mt-related-profile", "vu-hon");
            const heading = document.createElement("h2");
            heading.textContent = headingText;
            const a = anchor(linkText, profileHref("vu-hon"), "qr-nav-button");
            related.append(heading, a);
            firstSection.insertAdjacentElement("beforebegin", related);
        } else {
            const heading = related.querySelector("h2");
            const a = related.querySelector("a");
            if (heading && heading.textContent !== headingText) heading.textContent = headingText;
            if (a && a.textContent !== linkText) a.textContent = linkText;
        }
    }

    function observe(target, update) {
        update();
        if (!target) return;
        // Only watch the existing component, not all page activity.
        const observer = new MutationObserver(update);
        observer.observe(target, { childList: true, subtree: true });
    }

    function init() {
        if (page === "gia-pha.html") {
            observe(document.getElementById("gpList"), updateFamilyLinks);
        } else if (page === "detail.html" &&
            new URLSearchParams(window.location.search).get("id") === "1") {
            observe(document.getElementById("detail-content"), updateTombLink);
            // When a language switch updates the root element without replacing
            // the content, refresh the translated label too.
            new MutationObserver(updateTombLink).observe(document.documentElement,
                { attributes: true, attributeFilter: ["lang"] });
        }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
    else init();
})();
