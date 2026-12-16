/* Di san Mo Trach | V5.4.0 | Thu vien am nhac */
(function () {
  "use strict";
  const $ = id => document.getElementById(id);
  const langKey = "motrach-language";
  const words = {
    vi: {
      skip:"Bỏ qua điều hướng",brand:"🏛 DI SẢN MỘ TRẠCH",navigation:"Điều hướng chính",
      home:"Trang chủ",heritage:"Di tích",library:"Thư viện",music:"Âm nhạc",libraryFull:"THƯ VIỆN DI SẢN SỐ",
      title:"Âm nhạc Mộ Trạch",tagline:"Giai điệu quê hương – Âm vang di sản",
      intro:"Lắng nghe những ca khúc về Mộ Trạch và quê hương, cùng các giai điệu truyền thống, nhạc xuân và nhạc không lời.",
      browse:"Khám phá danh mục ↓",coverAlt:"Ảnh minh họa đàn bầu và sáo trúc bên sân đình",
      illustration:"Ảnh minh họa nhạc cụ truyền thống",catalog:"Danh mục âm nhạc",catalogIntro:"Tìm và chọn bản nhạc bạn muốn nghe.",
      player:"Trình phát nhạc",selected:"BẢN NHẠC ĐANG CHỌN",noneSelected:"Chưa chọn bản nhạc",selectPrompt:"Chọn một bài trong danh sách để nghe.",
      prev:"⏮ Trước",next:"Tiếp ⏭",shuffle:"Ngẫu nhiên",repeat:"Lặp lại",modeNote:"Phát liên tục, ngẫu nhiên và lặp lại dành cho tệp âm thanh.",
      list:"Danh sách bài hát",searchLabel:"Tìm tên bài, tác giả hoặc ca sĩ",searchPlaceholder:"Nhập từ khóa...",categoryLabel:"Thể loại",
      all:"Tất cả",groupHome:"Mộ Trạch và quê hương",groupTraditional:"Âm nhạc truyền thống và mùa xuân",
      motrach:"Ca khúc về Mộ Trạch",hometown:"Giai điệu quê hương",traditional:"Âm nhạc truyền thống",spring:"Nhạc xuân",instrumental:"Nhạc không lời",
      reset:"Bỏ lọc",retry:"Thử lại",loading:"Đang tải danh mục…",loadError:"Không tải được danh mục",
      loadErrorText:"Vui lòng thử lại. Nếu vẫn gặp lỗi, hãy báo cho quản trị viên.",
      emptyTitle:"Thư viện đang được bổ sung",emptyText:"Chưa có bản nhạc nào được công bố. Mời bạn gửi tư liệu âm nhạc để cùng xây dựng kho lưu trữ quê hương.",
      noMatch:"Không tìm thấy bản nhạc phù hợp",noMatchText:"Thử từ khóa khác hoặc chọn Tất cả thể loại.",
      total:n=>n+" bản nhạc",results:(n,t)=>n+" / "+t+" bản nhạc",omitted:n=>n+" mục dữ liệu chưa hợp lệ (không hiển thị).",
      listen:"Nghe",openVideo:"Xem",selectedTrack:"Đang chọn",audioType:"Âm thanh",videoType:"YouTube",
      composer:"Sáng tác",artist:"Thể hiện",source:"Nguồn",openSource:"Mở nguồn gốc ↗",rights:"Quyền sử dụng",
      cannotPlay:"Không phát được tệp âm thanh. Kiểm tra đường dẫn hoặc dùng trình phát để thử lại.",
      videoPrompt:"Bấm nút phát trên khung video. Nếu video không cho nhúng, hãy mở nguồn trên YouTube.",
      videoFrame:"Trình phát YouTube",endList:"Đã phát hết danh sách âm thanh.",playAudio:"Phát âm thanh",
      contribTitle:"Góp một giai điệu cho quê hương",
      contribText:"Chia sẻ bản thu hoặc đường dẫn chính thức cùng tên tác giả, người biểu diễn và thông tin quyền sử dụng. Ban biên tập sẽ đối chiếu trước khi đưa vào thư viện.",
      contact:"Liên hệ gửi tư liệu →",footer:"Gìn giữ di sản – Kết nối quê hương – Lan tỏa giá trị văn hiến",backLibrary:"← Quay về Thư viện di sản số"
    },
    en: {
      skip:"Skip navigation",brand:"🏛 MO TRACH HERITAGE",navigation:"Main navigation",
      home:"Home",heritage:"Heritage Sites",library:"Library",music:"Music",libraryFull:"DIGITAL HERITAGE LIBRARY",
      title:"Mo Trach Music",tagline:"Melodies of our homeland – Echoes of heritage",
      intro:"Listen to songs about Mo Trach and our homeland, traditional music, spring melodies and instrumental pieces.",
      browse:"Explore the catalogue ↓",coverAlt:"Illustrative image of a Vietnamese monochord and bamboo flute by a temple courtyard",
      illustration:"Illustration of traditional instruments",catalog:"Music catalogue",catalogIntro:"Find and choose the music you would like to hear.",
      player:"Music player",selected:"SELECTED TRACK",noneSelected:"No track selected",selectPrompt:"Choose a track from the catalogue to listen.",
      prev:"⏮ Previous",next:"Next ⏭",shuffle:"Shuffle",repeat:"Repeat",modeNote:"Continuous playback, shuffle and repeat apply to audio files.",
      list:"Track list",searchLabel:"Search titles, composers or performers",searchPlaceholder:"Enter keywords…",categoryLabel:"Category",
      all:"All categories",groupHome:"Mo Trach and our homeland",groupTraditional:"Traditional and spring music",
      motrach:"Songs about Mo Trach",hometown:"Melodies of our homeland",traditional:"Traditional music",spring:"Spring music",instrumental:"Instrumental music",
      reset:"Clear filters",retry:"Retry",loading:"Loading catalogue…",loadError:"Unable to load the catalogue",
      loadErrorText:"Please try again. If the issue persists, contact the site administrator.",
      emptyTitle:"The music library is growing",emptyText:"No tracks have been published yet. Please share music resources to help us build our local heritage collection.",
      noMatch:"No matching tracks",noMatchText:"Try another keyword or select all categories.",
      total:n=>n+" tracks",results:(n,t)=>n+" / "+t+" tracks",omitted:n=>n+" invalid entries were omitted.",
      listen:"Listen",openVideo:"Watch",selectedTrack:"Selected",audioType:"Audio",videoType:"YouTube",
      composer:"Composer",artist:"Performer",source:"Source",openSource:"Open original source ↗",rights:"Usage rights",
      cannotPlay:"The audio file could not be played. Check the link or try again using the player.",
      videoPrompt:"Use the play button in the video frame. If embedding is unavailable, open the original on YouTube.",
      videoFrame:"YouTube player",endList:"End of the audio playlist.",playAudio:"Play audio",
      contribTitle:"Share a melody from our homeland",
      contribText:"Share an audio recording or official link, with the composer, performer and usage rights. The editorial team will review the material before publication.",
      contact:"Contact us to contribute →",footer:"Preserving heritage – Connecting our homeland – Sharing our cultural legacy",backLibrary:"← Back to the Digital Heritage Library"
    }
  };
  let lang = "vi", tracks = [], selected = null, shuffle = false, repeat = false, omitted = 0, loadState = "loading", statusKey = "";
  const validCategories = new Set(["motrach","hometown","traditional","spring","instrumental"]);
  const tr = key => words[lang][key] || key;
  const normalize = val => String(val || "").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/đ/g,"d");
  function title(t) { return lang === "en" && t.titleEn ? t.titleEn : t.title; }
  function description(t) { return lang === "en" && t.descriptionEn ? t.descriptionEn : (t.description || ""); }
  function safeURL(value, base) {
    if (typeof value !== "string" || !value.trim()) return null;
    try { const u = new URL(value,base); return ["http:","https:"].includes(u.protocol) && (u.protocol==="https:" || u.origin===location.origin) ? u.href : null; } catch (_) { return null; }
  }
  function youtubeId(value) {
    if (typeof value !== "string") return null;
    if (/^[A-Za-z0-9_-]{11}$/.test(value)) return value;
    try {
      const u = new URL(value), host = u.hostname.toLowerCase().replace(/^www\./,"");
      if (u.protocol !== "https:") return null;
      let id = "";
      if (host === "youtu.be") id = u.pathname.split("/")[1];
      else if (["youtube.com","m.youtube.com","youtube-nocookie.com"].includes(host)) {
        id = u.searchParams.get("v") || (/^\/(?:embed|shorts|live)\//.test(u.pathname) ? u.pathname.split("/")[2] : "");
      }
      return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? id : null;
    } catch (_) { return null; }
  }
  const siteRoot = new URL("../",location.href);
  function validate(raw,index,usedIds) {
    if (!raw || typeof raw !== "object" || typeof raw.title !== "string" || !raw.title.trim() || !validCategories.has(raw.category)) return null;
    const id = String(raw.id || "track-"+(index+1));
    if (usedIds.has(id)) return null;
    const type = raw.type === "youtube" ? "youtube" : raw.type === "audio" ? "audio" : null;
    if (!type) return null;
    const youtube = type === "youtube" ? youtubeId(raw.src) : null;
    const audioURL = type === "audio" ? safeURL(raw.src,siteRoot) : null;
    if ((type === "youtube" && !youtube) || (type === "audio" && !audioURL)) return null;
    usedIds.add(id);
    const t = {id,type,category:raw.category,title:raw.title.trim(),youtube,audioURL};
    ["titleEn","artist","composer","description","descriptionEn","source","sourceEn","rights","rightsEn"].forEach(k => { if (typeof raw[k] === "string") t[k] = raw[k].trim(); });
    t.sourceUrl = safeURL(raw.sourceUrl,siteRoot) || (youtube ? "https://www.youtube.com/watch?v="+youtube : null);
    return t;
  }
  function meta(t) {
    const m = [tr(t.category)];
    if (t.composer) m.push(tr("composer")+": "+t.composer);
    if (t.artist) m.push(tr("artist")+": "+t.artist);
    return m.join(" · ");
  }
  const matches = () => {
    const q=normalize($("music-query").value.trim()), category=$("music-category").value;
    return tracks.filter(t=>(category==="all"||t.category===category) &&
      (!q||normalize([t.title,t.titleEn,t.artist,t.composer,t.description,t.descriptionEn,tr(t.category)].filter(Boolean).join(" ")).includes(q)));
  };
  function setStatus(key) { statusKey=key; $("music-play-status").textContent=key?tr(key):""; }
  function renderSource(t) {
    const source=$("music-source");source.replaceChildren();source.hidden=true;
    if(!t)return;
    const info=lang==="en"&&t.sourceEn?t.sourceEn:t.source;
    const rights=lang==="en"&&t.rightsEn?t.rightsEn:t.rights;
    function line(label,value) {const p=document.createElement("p"); const b=document.createElement("strong");b.textContent=tr(label)+": ";p.append(b,document.createTextNode(value));source.append(p);}
    if(info)line("source",info);
    if(rights)line("rights",rights);
    if(t.sourceUrl){const a=document.createElement("a");a.href=t.sourceUrl;a.target="_blank";a.rel="noopener noreferrer";a.textContent=tr("openSource");source.append(a);}
    source.hidden=!source.childNodes.length;
  }
  function renderCurrent() {
    $("music-current-title").textContent=selected?title(selected):tr("noneSelected");
    $("music-current-meta").textContent=selected?meta(selected):"";
    $("music-current-desc").textContent=selected?description(selected):"";
    $("music-current-desc").hidden=!selected||!description(selected);
    $("music-prev").disabled=!selected||tracks.length<2;
    $("music-next").disabled=!selected||tracks.length<2;
    const audioSelected=selected&&selected.type==="audio";
    $("music-shuffle").disabled=!audioSelected||tracks.filter(t=>t.type==="audio").length<2;
    $("music-repeat").disabled=!audioSelected;
    $("music-shuffle").setAttribute("aria-pressed",String(shuffle));
    $("music-repeat").setAttribute("aria-pressed",String(repeat));
    $("music-audio").setAttribute("aria-label",tr("playAudio"));
    const iframe=$("music-video").querySelector("iframe");
    if(iframe)iframe.title=tr("videoFrame")+": "+title(selected);
    renderSource(selected);
    setStatus(statusKey);
  }
  function renderList() {
    const found=matches(), list=$("music-list"), empty=$("music-empty");list.replaceChildren();
    $("music-total").textContent=loadState==="loading"?tr("loading"):tr("total")(tracks.length);
    $("music-result").textContent=loadState==="ready"?tr("results")(found.length,tracks.length):tr(loadState==="loading"?"loading":"loadError");
    empty.hidden=loadState==="ready"&&found.length>0;
    $("music-retry").hidden=loadState!=="error";
    if(!empty.hidden){
      const k=loadState==="loading"?"loading":loadState==="error"?"loadError":tracks.length?"noMatch":"emptyTitle";
      $("music-empty-title").textContent=tr(k);
      $("music-empty-text").textContent=loadState==="error"?tr("loadErrorText"):loadState==="loading"?"":tracks.length?tr("noMatchText"):tr("emptyText")+(omitted?" "+tr("omitted")(omitted):"");
    }
    found.forEach(t=>{
      const row=document.createElement("article"); row.className="music-track"+(selected&&selected.id===t.id?" active":"");
      const icon=document.createElement("span");icon.className="music-track-note";icon.setAttribute("aria-hidden","true");icon.textContent=t.type==="youtube"?"▶":"♪";
      const info=document.createElement("div");const h=document.createElement("h3");h.textContent=title(t);const p=document.createElement("p");p.textContent=meta(t)+" · "+tr(t.type==="audio"?"audioType":"videoType");info.append(h,p);
      const b=document.createElement("button");b.type="button";b.textContent=selected&&selected.id===t.id?tr("selectedTrack"):tr(t.type==="audio"?"listen":"openVideo");b.setAttribute("aria-label",tr(t.type==="audio"?"listen":"openVideo")+": "+title(t));b.addEventListener("click",()=>selectTrack(t,true));row.append(icon,info,b);list.append(row);
    });
    if(omitted&&loadState==="ready"&&found.length){const p=document.createElement("p");p.className="music-small music-muted";p.textContent=tr("omitted")(omitted);list.append(p);}
  }
  function renderLanguage() {
    document.documentElement.lang=lang;
    document.title=tr("title")+" | "+(lang==="en"?"Mo Trach Heritage":"Di sản Mộ Trạch");
    document.querySelectorAll("[data-music]").forEach(e=>{if(!["music-current-title","music-empty-title"].includes(e.id))e.textContent=tr(e.dataset.music);});
    document.querySelectorAll("[data-music-aria]").forEach(e=>e.setAttribute("aria-label",tr(e.dataset.musicAria)));
    document.querySelectorAll("[data-music-placeholder]").forEach(e=>e.placeholder=tr(e.dataset.musicPlaceholder));
    document.querySelectorAll("[data-music-label]").forEach(e=>e.label=tr(e.dataset.musicLabel));
    document.querySelectorAll("[data-music-alt]").forEach(e=>e.alt=tr(e.dataset.musicAlt));
    document.querySelectorAll("[data-music-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.musicLang===lang)));
    renderList();renderCurrent();
  }
  function playAudio() {
    const a=$("music-audio");
    const wanted=selected;
    const promise=a.play();
    if(promise&&promise.catch)promise.catch(()=>{if(selected===wanted&&!a.paused)return;if(selected===wanted)setStatus("cannotPlay");});
  }
  function selectTrack(t, play) {
    if(!t)return;
    const a=$("music-audio"), video=$("music-video");
    if(selected&&selected.id===t.id) {if(t.type==="audio"&&play)playAudio();return;}
    selected=null;a.pause();a.removeAttribute("src");a.load();video.replaceChildren();video.hidden=true;a.hidden=true;
    selected=t; $("music-player-prompt").hidden=true;setStatus("");
    if(t.type==="audio"){a.src=t.audioURL;a.hidden=false;a.loop=repeat;if(play)playAudio();}
    else {
      const f=document.createElement("iframe");f.title=tr("videoFrame")+": "+title(t);
      f.src="https://www.youtube-nocookie.com/embed/"+t.youtube+"?rel=0";
      f.allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.referrerPolicy="strict-origin-when-cross-origin";f.allowFullscreen=true;video.append(f);video.hidden=false;setStatus("videoPrompt");
    }
    renderCurrent();renderList();
  }
  function adjacent(direction) {
    if(!selected)return;
    const shown=matches();const pool=shown.some(t=>t.id===selected.id)?shown:tracks;
    const i=pool.findIndex(t=>t.id===selected.id);if(i<0||!pool.length)return;
    selectTrack(pool[(i+direction+pool.length)%pool.length],true);
  }
  function nextAudio() {
    if(!selected||repeat)return;
    const shown=matches().filter(t=>t.type==="audio"), all=tracks.filter(t=>t.type==="audio");
    const pool=shown.some(t=>t.id===selected.id)?shown:all;
    const i=pool.findIndex(t=>t.id===selected.id);
    if(shuffle){const other=pool.filter(t=>t.id!==selected.id);if(other.length){selectTrack(other[Math.floor(Math.random()*other.length)],true);return;}}
    if(i>=0&&i+1<pool.length)selectTrack(pool[i+1],true);else setStatus("endList");
  }
  async function loadCatalogue() {
    loadState="loading";renderList();
    try {
      const embedded=document.getElementById("music-preview-data");
      const raw=embedded?JSON.parse(embedded.textContent):await fetch(new URL("data/am-nhac.json",siteRoot),{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();});
      if(!raw||!Array.isArray(raw.tracks))throw Error("invalid catalogue");
      const used=new Set();tracks=raw.tracks.map((t,i)=>validate(t,i,used)).filter(Boolean);omitted=raw.tracks.length-tracks.length;loadState="ready";
    } catch (_){tracks=[];omitted=0;loadState="error";}
    renderList();renderCurrent();
  }
  function init(){
    try{lang=localStorage.getItem(langKey)==="en"?"en":"vi";}catch(_){}
    document.querySelectorAll("[data-music-lang]").forEach(b=>b.addEventListener("click",()=>{lang=b.dataset.musicLang==="en"?"en":"vi";try{localStorage.setItem(langKey,lang);}catch(_){}renderLanguage();}));
    window.addEventListener("storage",e=>{if(e.key===langKey){lang=e.newValue==="en"?"en":"vi";renderLanguage();}});
    $("music-query").addEventListener("input",renderList);
    $("music-category").addEventListener("change",renderList);
    $("music-reset").addEventListener("click",()=>{$("music-query").value="";$("music-category").value="all";renderList();});
    $("music-retry").addEventListener("click",loadCatalogue);
    $("music-prev").addEventListener("click",()=>adjacent(-1));
    $("music-next").addEventListener("click",()=>adjacent(1));
    $("music-shuffle").addEventListener("click",()=>{shuffle=!shuffle;renderCurrent();});
    $("music-repeat").addEventListener("click",()=>{repeat=!repeat;$("music-audio").loop=repeat;renderCurrent();});
    $("music-audio").addEventListener("ended",nextAudio);
    $("music-audio").addEventListener("playing",()=>setStatus(""));
    $("music-audio").addEventListener("error",()=>{if(selected&&selected.type==="audio"&&$("music-audio").getAttribute("src"))setStatus("cannotPlay");});
    renderLanguage();loadCatalogue();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
