/** V5.3: Accept links to the existing library search, without modifying its data. */
(() => {
    function init() {
        const query = new URLSearchParams(location.search).get("q");
        const field = document.getElementById("tvSearch");
        if (!query || !field) return;
        field.value = query.slice(0, 200);
        field.dispatchEvent(new Event("input", { bubbles: true }));
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
    else init();
})();
