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
