/* Di sản Mộ Trạch | V5.3.7 | Hiệu ứng hoa đào độc lập cho trang chủ */
(function () {
  "use strict";

  const CONFIG = Object.freeze({
    mode: "auto", // "auto": theo ngày; "always": luôn bật; "off": tắt hẳn.
    start: "2026-12-16",
    end: "2027-02-28",
    petals: 20,
    imageName: "banner-tet-2027-sen-vang-v2.webp"
  });

  function vietnamDate() {
    try {
      const part = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Ho_Chi_Minh", year: "numeric", month: "2-digit", day: "2-digit"
      }).formatToParts(new Date());
      const values = Object.fromEntries(part.map(x => [x.type, x.value]));
      return values.year + "-" + values.month + "-" + values.day;
    } catch (_) {
      return new Date(Date.now() + 7 * 3600000).toISOString().slice(0, 10);
    }
  }

  function activeSeason() {
    if (CONFIG.mode === "always") return true;
    if (CONFIG.mode !== "auto") return false;
    const day = vietnamDate();
    return day >= CONFIG.start && day <= CONFIG.end;
  }

  function rand(min, max) { return min + Math.random() * (max - min); }

  function start() {
    // Chỉ chạy ở trang chủ website hoặc bản xem trước mở từ máy tính.
    const isHome = /^\/(?:index\.html)?$/i.test(location.pathname);
    const isLocalPreview = location.protocol === "file:" && /\/(?:XEM-TRUOC|index)\.html$/i.test(location.pathname);
    if ((!isHome && !isLocalPreview) || !activeSeason()) return;
    if (document.getElementById("mt-home-petal-stage")) return;

    const img = Array.from(document.querySelectorAll(".tet-banner img")).find(el => {
      try { return new URL(el.src, document.baseURI).pathname.split("/").pop() === CONFIG.imageName; }
      catch (_) { return false; }
    });
    if (!img) return;
    const root = img.closest(".tet-banner");
    if (!root || !root.contains(img)) return;

    const stage = document.createElement("div");
    stage.id = "mt-home-petal-stage";
    stage.className = "mt-home-petal-stage";

    // Hai dải bên cạnh, tránh tiêu đề trung tâm và câu đối ở hai mép.
    const frag = document.createDocumentFragment();
    for (let i = 0; i < CONFIG.petals; i++) {
      const particle = document.createElement("span");
      particle.className = "mt-home-petal";
      particle.setAttribute("aria-hidden", "true");
      const left = i % 2 === 0 ? rand(14, 24) : rand(76, 86);
      const duration = rand(8, 15);
      particle.style.setProperty("--mt-left", left.toFixed(2) + "%");
      particle.style.setProperty("--mt-size", rand(8, 16).toFixed(1) + "px");
      particle.style.setProperty("--mt-duration", duration.toFixed(2) + "s");
      particle.style.setProperty("--mt-delay", (-rand(0, duration)).toFixed(2) + "s");
      particle.style.setProperty("--mt-drift", rand(-16, 16).toFixed(1) + "px");
      particle.style.setProperty("--mt-rotation", rand(0, 340).toFixed(1) + "deg");
      particle.style.setProperty("--mt-opacity", rand(.52, .90).toFixed(2));
      frag.appendChild(particle);
    }
    stage.appendChild(frag);

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "mt-home-petal-toggle";
    stage.appendChild(toggle);

    let off = false, onscreen = true;
    try { off = sessionStorage.getItem("motrach-home-petals-off") === "1"; } catch (_) {}

    function syncControl() {
      stage.classList.toggle("mt-home-petal-off", off);
      stage.classList.toggle("mt-home-petal-paused", document.hidden || !onscreen);
      const en = document.documentElement.lang.toLowerCase().startsWith("en");
      const label = off
        ? (en ? "Resume falling peach petals" : "Bật hiệu ứng hoa đào")
        : (en ? "Pause falling peach petals" : "Tắt hiệu ứng hoa đào");
      const symbol = off ? "▶" : "Ⅱ";
      if (toggle.textContent !== symbol) toggle.textContent = symbol;
      if (toggle.getAttribute("aria-label") !== label) toggle.setAttribute("aria-label", label);
      if (toggle.getAttribute("title") !== label) toggle.setAttribute("title", label);
    }

    toggle.addEventListener("click", () => {
      off = !off;
      try { sessionStorage.setItem("motrach-home-petals-off", off ? "1" : "0"); } catch (_) {}
      syncControl();
    });

    // Đặt lớp trang trí đúng kích thước ảnh; không phủ vùng nút bên dưới.
    if (getComputedStyle(root).position === "static") root.classList.add("mt-home-petal-root");
    root.appendChild(stage);

    function alignStage() {
      const imageBox = img.getBoundingClientRect();
      const rootBox = root.getBoundingClientRect();
      stage.style.setProperty("--mt-stage-left", (imageBox.left - rootBox.left - root.clientLeft) + "px");
      stage.style.setProperty("--mt-stage-top", (imageBox.top - rootBox.top - root.clientTop) + "px");
      stage.style.setProperty("--mt-stage-width", imageBox.width + "px");
      stage.style.setProperty("--mt-stage-height", imageBox.height + "px");
      stage.style.setProperty("--mt-fall", (imageBox.height + 44) + "px");
      stage.hidden = !imageBox.width || !imageBox.height;
    }

    alignStage();
    img.addEventListener("load", alignStage);
    window.addEventListener("resize", alignStage, { passive: true });
    if (typeof ResizeObserver === "function") {
      const observer = new ResizeObserver(alignStage);
      observer.observe(img);
      observer.observe(root);
    }

    if (typeof IntersectionObserver === "function") {
      const observer = new IntersectionObserver(entries => {
        onscreen = Boolean(entries[0] && entries[0].isIntersecting);
        syncControl();
      });
      observer.observe(img);
    }
    document.addEventListener("visibilitychange", syncControl);
    if (typeof MutationObserver === "function") {
      new MutationObserver(syncControl).observe(document.documentElement, {
        attributes: true, attributeFilter: ["lang"]
      });
    }

    syncControl();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();
