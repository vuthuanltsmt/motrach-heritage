/* V5.2.4 – Copy link on HTML-rendered profiles. No dependency on the full dataset. */
(() => {
    "use strict";
    const button = document.querySelector("[data-dn-copy]");
    const field = document.querySelector(".dn-profile-url");
    const status = document.querySelector("[data-dn-copy-status]");
    if (!button || !field || !status) return;
    button.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(field.value);
            status.textContent = "Đã sao chép đường dẫn.";
        } catch {
            field.focus();
            field.select();
            status.textContent = "Hãy nhấn Ctrl+C để sao chép đường dẫn đã chọn.";
        }
    });
})();
;(() => {
  if (!/^\/pages\/danh-nhan-[^/]+\.html$/i.test(location.pathname)) return;

  if (!document.querySelector('link[href*="tet-footer.css"]')) {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/css/tet-footer.css?v=1";
    document.head.appendChild(css);
  }

  if (!document.querySelector('script[src*="tet-footer.js"]')) {
    const js = document.createElement("script");
    js.src = "/js/tet-footer.js?v=1";
    document.head.appendChild(js);
  }
})();
