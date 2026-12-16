/* V5.4.0 | Loi vao am nhac, dung cho Trang chu va Thu vien */
(function () {
  "use strict";
  const current = document.currentScript;
  if (!current || !current.src) return;
  const root = new URL("../", current.src);

  function init() {
    const anchor = document.querySelector("[data-music-entry]") ||
      document.querySelector("#heritage-hub .heritage-hub-inner");
    if (!anchor || document.getElementById("mt-music-entry")) return;

    const style = document.createElement("style");
    style.textContent = [
      "#mt-music-entry{display:flex;align-items:center;gap:24px;box-sizing:border-box;width:100%;max-width:1560px;margin:32px auto 0;padding:20px 26px;color:#fff1d4;background:linear-gradient(115deg,#561810,#8b291d);border:1px solid #c59e60;border-radius:18px;text-decoration:none!important;min-width:0;box-shadow:0 8px 25px #54251015}",
      "#mt-music-entry img{width:150px;height:96px;object-fit:cover;border-radius:12px;flex-shrink:0}",
      "#mt-music-entry .mt-music-entry-copy{flex:1;min-width:0}",
      "#mt-music-entry strong{display:block;color:#fff1d4;font-size:clamp(23px,2.2vw,32px);line-height:1.3;overflow-wrap:anywhere}",
      "#mt-music-entry small{display:block;font-size:18px;line-height:1.6;color:#f5e2cc;margin-top:6px}",
      "#mt-music-entry .mt-music-entry-action{white-space:nowrap;background:#f5dfb0;color:#681b15;padding:12px 20px;border-radius:10px;font-size:17px;font-weight:700}",
      "#mt-music-entry:hover .mt-music-entry-action{background:#fff0cd}",
      "#mt-music-entry:focus-visible{outline:3px solid #b98b33;outline-offset:4px}",
      "@media(max-width:650px){#mt-music-entry{display:grid;grid-template-columns:minmax(0,1fr);gap:15px;padding:19px;margin-top:22px}#mt-music-entry img{width:100%;height:auto;aspect-ratio:16/7}#mt-music-entry small{font-size:16px}#mt-music-entry .mt-music-entry-action{justify-self:start;white-space:normal;font-size:16px}}"
    ].join("\n");
    document.head.append(style);

    const link = document.createElement("a");
    link.id="mt-music-entry";
    link.href=new URL("pages/am-nhac.html",root).href;
    const image=document.createElement("img");
    image.src=new URL("images/am-nhac-motrach.webp",root).href;
    image.alt="";image.loading="lazy";image.width=150;image.height=96;
    const copy=document.createElement("span");copy.className="mt-music-entry-copy";
    const title=document.createElement("strong"), description=document.createElement("small");
    copy.append(title,description);
    const action=document.createElement("span");action.className="mt-music-entry-action";
    link.append(image,copy,action);anchor.append(link);

    function sync() {
      const en=(document.documentElement.lang||"vi").toLowerCase().startsWith("en");
      title.textContent=en?"Mo Trach Music":"Âm nhạc Mộ Trạch";
      description.textContent=en?"Songs of our homeland, traditional music, spring melodies and instrumental pieces.":"Ca khúc quê hương, âm nhạc truyền thống, nhạc xuân và nhạc không lời.";
      action.textContent=en?"Explore music →":"Khám phá âm nhạc →";
    }
    sync();
    if(typeof MutationObserver==="function") new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
