/* Di sản Mộ Trạch | V5.3.6 | Banner Tết dùng chung
 * Cấu hình duy nhất cho tất cả trang đã nhúng tệp này.
 */
(function () {
  "use strict";

  const CONFIG = Object.freeze({
    // "auto": theo khoảng ngày; "always": luôn hiện; "off": tắt.
    mode: "auto",
    // Tính theo giờ Việt Nam, bao gồm cả ngày bắt đầu và ngày kết thúc.
    start: "2026-12-16",
    end: "2027-02-28",
    desktopImage: "tet-motrach-2027.webp",
    smallImage: "tet-motrach-2027-small.webp",
    alt: "Mộ Trạch nghinh xuân – Xuân Đinh Mùi 2027. Tranh dân gian với hoa đào, bánh chưng và mái đình."
  });

  // Tự tìm đường dẫn ảnh từ vị trí tệp JS (kể cả các trang trong thư mục con).
  const script = document.currentScript;
  const scriptURL = script && script.src;
  if (!scriptURL) return;
  const imagesURL = new URL("../images/", scriptURL);

  function vietnamDate() {
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Ho_Chi_Minh", year: "numeric",
        month: "2-digit", day: "2-digit"
      }).formatToParts(new Date());
      const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
      return values.year + "-" + values.month + "-" + values.day;
    } catch (_) {
      // Việt Nam dùng UTC+7; dùng ngày sau khi dịch giờ nếu Intl không hỗ trợ.
      return new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
    }
  }

  function enabled() {
    if (CONFIG.mode === "always") return true;
    if (CONFIG.mode !== "auto") return false;
    const today = vietnamDate();
    return today >= CONFIG.start && today <= CONFIG.end;
  }

  function findAnchor() {
    // Có thể chỉ định điểm chèn thủ công cho trang đặc biệt.
    const explicit = document.querySelector("[data-mt-tet-footer-anchor]");
    if (explicit) return explicit;
    // Chỉ nhận chân trang cấp trang, không lấy footer của bài viết hay hộp thoại.
    const candidates = Array.from(document.querySelectorAll(
      "footer, [role='contentinfo'], #footer, #site-footer, .site-footer, .footer"
    )).filter(el => !el.closest("main, article, aside, nav, header, dialog, template, [hidden]"));
    return candidates.find(el => !candidates.some(other => other !== el && other.contains(el))) || null;
  }

  function insertBanner() {
    if (!enabled() || document.getElementById("mt-tet-footer")) return;
    const anchor = findAnchor();
    // Không tự ý sửa trang khi không xác định được chân trang.
    if (!anchor || !anchor.parentNode) return;

    const banner = document.createElement("div");
    banner.id = "mt-tet-footer";
    banner.className = "mt-tet-footer";
    const picture = document.createElement("picture");

    const source = document.createElement("source");
    source.media = "(max-width: 600px)";
    source.type = "image/webp";
    source.srcset = new URL(CONFIG.smallImage, imagesURL).href;
    picture.appendChild(source);

    const img = document.createElement("img");
    img.alt = CONFIG.alt;
    img.width = 1920;
    img.height = 640;
    img.loading = "lazy";
    img.decoding = "async";
    img.setAttribute("fetchpriority", "low");
    // Nếu ảnh lỗi, loại riêng banner, giữ nguyên chân trang.
    img.addEventListener("error", () => banner.remove(), { once: true });
    img.src = new URL(CONFIG.desktopImage, imagesURL).href;
    picture.appendChild(img);
    banner.appendChild(picture);

    anchor.parentNode.insertBefore(banner, anchor);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", insertBanner, { once: true });
  } else {
    insertBanner();
  }
})();
