/**
 * Di sản Mộ Trạch V5.3.3 — unified search on the existing search page.
 * Public/static data plus only published posts. No writes, no privileged keys.
 */
const KINDS = {
    all: "Tất cả", heritage: "🏛️ Di tích", person: "🎓 Danh nhân",
    family: "🌳 Gia phả", lineage: "🏘️ Dòng họ",
    post: "📰 Bài viết", library: "📚 Tư liệu"
};
const ACTIONS = {
    heritage: "Xem di tích →", person: "Xem hồ sơ →",
    family: "Xem gia phả →", lineage: "Xem dòng họ →",
    post: "Đọc bài →", library: "Mở mục tư liệu →"
};
const PAGE_SIZE = 20;
const POST_LIMIT = 500;
const MAX_QUERY = 180;

function normalizeText(value) {
    return String(value ?? "").toLowerCase().normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d")
        .replace(/[^a-z0-9\s]/g," ").replace(/\s+/g," ").trim();
}
function tokenize(value) { return [...new Set(normalizeText(value).split(" ").filter(Boolean))]; }
function levenshtein(a,b) {
    let prev=Array.from({length:b.length+1},(_,i)=>i);
    for(let i=1;i<=a.length;i++) {
        const cur=[i];
        for(let j=1;j<=b.length;j++) cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
        prev=cur;
    }
    return prev[b.length];
}
function fuzzyTokenMatch(q,c) {
    if(q.length<4 || c.length<3) return false;
    const max=q.length>=8?2:1;
    return Math.abs(q.length-c.length)<=max && levenshtein(q,c)<=max;
}
function makeDoc(d) {
    const title=String(d.title||"").trim(), secondary=String(d.secondary||""),
        body=String(d.body||"");
    const nt=normalizeText(title), ns=normalizeText(secondary), nb=normalizeText(body);
    return {...d,title,secondary,body,_title:nt,_secondary:ns,_body:nb,
        titleWords:tokenize(nt),secondaryWords:tokenize(ns),bodySet:new Set(tokenize(nb)),
        fuzzyWords:tokenize(nt+" "+ns+" "+nb).slice(0,1000)};
}
function calculateScore(doc,query) {
    const nq=normalizeText(query),tokens=tokenize(query).slice(0,16);
    if(!tokens.length) return 0;
    let score=0;
    if(doc._title===nq) score+=300;
    else if(doc._title.includes(nq)) score+=130;
    if(doc._secondary.includes(nq)) score+=65;
    if(doc._body.includes(nq)) score+=40;
    for(const token of tokens) {
        if(doc.titleWords.includes(token)) score+=40;
        else if(doc.secondaryWords.includes(token)) score+=24;
        else if(doc.bodySet.has(token)) score+=12;
        else if(token.length>=3 && doc.titleWords.some(w=>w.startsWith(token))) score+=20;
        else if(token.length>=3 && doc.secondaryWords.some(w=>w.startsWith(token))) score+=10;
        else if(doc.fuzzyWords.some(w=>fuzzyTokenMatch(token,w))) score+=5;
        else return 0;
    }
    return score;
}
function rankDocuments(documents,query,filter="all") {
    return documents.filter(d=>filter==="all"||d.kind===filter)
        .map(d=>({doc:d,score:calculateScore(d,query)})).filter(r=>r.score>0)
        .sort((a,b)=>b.score-a.score || String(b.doc.date||"").localeCompare(String(a.doc.date||"")) ||
            a.doc.title.localeCompare(b.doc.title,"vi")).map(r=>r.doc);
}
function stripHtml(value) {
    const template=document.createElement("template");
    template.innerHTML=String(value??"");
    template.content.querySelectorAll("script,style,noscript").forEach(n=>n.remove());
    template.content.querySelectorAll("p,br,div,li,h1,h2,h3,h4,h5,h6,td,blockquote").forEach(n=>n.after(document.createTextNode(" ")));
    return (template.content.textContent||"").replace(/\s+/g," ").trim();
}
function snippet(doc,query) {
    const body=doc.body || doc.secondary || "";
    const words=body.split(/\s+/), tokens=tokenize(query);
    const index=words.findIndex(w=>tokens.includes(normalizeText(w)));
    const start=Math.max(0,index-12),end=Math.min(words.length,start+44);
    return (start>0?"… ":"")+words.slice(start,end).join(" ")+(end<words.length?" …":"");
}
function safeDocument(d) {
    if(!d || !Object.hasOwn(ACTIONS,d.kind) || !d.title || !d.url) return null;
    try {
        const url=new URL(d.url,document.baseURI);
        if(url.origin!==location.origin || !url.pathname.startsWith("/pages/")) return null;
        if(!/^https?:$/.test(url.protocol)) return null;
        return makeDoc({...d,url:url.pathname.split("/").pop()+url.search+url.hash});
    } catch {return null;}
}
async function jsonSource(url) {
    const response=await fetch(url);
    if(!response.ok) throw Error("Không tải được dữ liệu "+url);
    const data=await response.json();
    if(!Array.isArray(data)) throw Error("Dữ liệu không hợp lệ");
    return data;
}
async function loadStatic() {
    return (await jsonSource("../data/search-index.json?v=5.3")).map(safeDocument).filter(Boolean);
}
async function loadLineages() {
    const data=await jsonSource("../data/search-index-bo-sung.json?v=5.3.3");
    return data.filter(d=>d&&d.kind==="lineage").map(safeDocument).filter(Boolean);
}
async function loadHeritage() {
    const data=await jsonSource("../data/heritage.json");
    return data.map(item=>safeDocument({kind:"heritage",title:item.name||"",
        secondary:[item.subtitle,item.type,item.location].filter(Boolean).join(" · "),
        body:[item.description,item.history].filter(Boolean).join(" "),
        url:"detail.html?id="+encodeURIComponent(item.id)})).filter(Boolean);
}
async function loadPosts() {
    // A failure to import or query Supabase must not disable local categories.
    const {supabase}=await import("./supabase-client.js");
    const documents=[];
    let capped=false;
    for(let start=0;start<=POST_LIMIT;start+=100) {
        const {data,error}=await supabase.from("posts")
            .select("id,title,slug,excerpt,content,published_at,created_at")
            .eq("status","published").order("published_at",{ascending:false,nullsFirst:false})
            .order("id",{ascending:true}).range(start,start===POST_LIMIT?start:start+99);
        if(error) throw error;
        const rows=data||[];
        if(start===POST_LIMIT) {capped=rows.length>0;break;}
        for(const p of rows) {
            if(!p.title || !p.slug) continue;
            const excerpt=stripHtml(p.excerpt),content=stripHtml(p.content);
            const d=safeDocument({kind:"post",title:p.title,secondary:excerpt,body:[excerpt,content].join(" "),
                date:p.published_at||p.created_at||"",url:"post.html?slug="+encodeURIComponent(p.slug)});
            if(d) documents.push(d);
        }
        if(rows.length<100) break;
    }
    return {documents,capped};
}
function element(tag,className,text) {
    const e=document.createElement(tag);
    if(className) e.className=className;
    if(text!==undefined) e.textContent=text;
    return e;
}
function formatDate(value) {
    const date=new Date(value);
    return Number.isFinite(date.getTime())?new Intl.DateTimeFormat("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"}).format(date):"";
}

function initializeSearch() {
    const form=document.getElementById("searchForm"),input=document.getElementById("searchInput"),
        results=document.getElementById("searchResults"),meta=document.getElementById("resultMeta"),
        filters=document.querySelector(".filters");
    if(!form||!input||!results||!meta||!filters) return;
    const params=new URLSearchParams(location.search);
    let activeFilter=Object.hasOwn(KINDS,params.get("type"))?params.get("type"):"all";
    let docs=[],shown=PAGE_SIZE,deferTimer,loading=true,warnings=[];
    input.maxLength=MAX_QUERY;
    input.value=(params.get("q")||"").slice(0,MAX_QUERY);
    meta.setAttribute("aria-live","polite");
    const note=element("p","search-help");note.setAttribute("role","status");
    meta.before(note);
    const buttons=new Map();
    filters.replaceChildren();
    Object.entries(KINDS).forEach(([key,label])=>{
        const b=element("button","filter-btn",label);b.type="button";b.dataset.filter=key;
        b.addEventListener("click",()=>{activeFilter=key;runSearch();});
        buttons.set(key,b);filters.append(b);
    });
    const help=document.querySelector(".search-help");
    if(help) help.textContent="Tìm không dấu, gần đúng khi gõ sai nhẹ; lọc theo 6 nhóm nội dung.";
    const state=text=>results.replaceChildren(element("div","state-box",text));
    function syncUrl() {
        const url=new URL(location.href),q=input.value.trim().slice(0,MAX_QUERY);
        if(q) url.searchParams.set("q",q);else url.searchParams.delete("q");
        if(activeFilter!=="all") url.searchParams.set("type",activeFilter);else url.searchParams.delete("type");
        history.replaceState(null,"",url);
    }
    function refresh() {
        const query=input.value.trim().slice(0,MAX_QUERY);
        const ready=docs.filter(d=>activeFilter==="all"||d.kind===activeFilter);
        for(const [key,b] of buttons) {
            const num=key==="all"?docs.length:docs.filter(d=>d.kind===key).length;
            b.textContent=KINDS[key]+(loading?"":" ("+num+")");
            b.classList.toggle("active",key===activeFilter);
            b.setAttribute("aria-pressed",String(key===activeFilter));
        }
        note.textContent=(loading?"Đang tải các nguồn dữ liệu… ":"")+warnings.join(" ");
        if(!normalizeText(query)) {
            meta.textContent="Đã tải "+ready.length+" nội dung"+(activeFilter==="all"?".":" trong nhóm "+KINDS[activeFilter]+".");
            state("Nhập từ khóa để tìm kiếm, ví dụ: Vũ Hồn, Thế Khoa Đường, văn bia.");
            return;
        }
        const matched=rankDocuments(docs,query,activeFilter);
        meta.textContent="Tìm thấy "+matched.length+" kết quả cho “"+query+"”"+(loading?" (đang tải thêm dữ liệu).":".");
        if(!matched.length) {state(loading?"Đang tải dữ liệu…":"Chưa tìm thấy nội dung phù hợp. Thử từ khóa ngắn hơn hoặc chọn Tất cả.");return;}
        const fragment=document.createDocumentFragment();
        for(const item of matched.slice(0,shown)) {
            const card=element("article","result-card"),top=element("div","result-top");
            top.append(element("span","result-type",KINDS[item.kind]));
            if(item.date&&formatDate(item.date)) top.append(element("span","result-date","📅 "+formatDate(item.date)));
            const title=element("h2","result-title"),link=element("a","",item.title);
            link.href=item.url;title.append(link);card.append(top,title);
            if(item.secondary&&item.kind!=="post") card.append(element("div","result-extra",item.secondary));
            card.append(element("p","result-context",snippet(item,query)));
            const more=element("a","result-link",ACTIONS[item.kind]);more.href=item.url;card.append(more);
            fragment.append(card);
        }
        if(matched.length>shown) {
            const b=element("button","filter-btn","Xem thêm ("+(matched.length-shown)+" kết quả còn lại)");
            b.type="button";b.addEventListener("click",()=>{const first=shown;shown+=PAGE_SIZE;refresh();results.querySelectorAll(".result-title a")[first]?.focus();});
            fragment.append(b);
        }
        results.replaceChildren(fragment);
    }
    function runSearch() {shown=PAGE_SIZE;syncUrl();refresh();}
    form.addEventListener("submit",e=>{e.preventDefault();clearTimeout(deferTimer);runSearch();});
    input.addEventListener("input",()=>{clearTimeout(deferTimer);deferTimer=setTimeout(runSearch,230);});
    const sources={static:[],heritage:[],post:[],lineage:[]};
    function merge() {
        const byUrl=new Map();
        const staticDocs = sources.heritage.length
            ? sources.static.filter(d => d.kind !== "heritage")
            : sources.static;
        for(const d of [...staticDocs,...sources.heritage,...sources.post,...sources.lineage]) byUrl.set(d.url,d);
        docs=[...byUrl.values()];
        refresh();
    }
    // All sources load independently so a failure does not suppress other results.
    let remaining=4;
    function finish() {remaining--;loading=remaining>0;merge();}
    loadStatic().then(d=>{sources.static=d;}).catch(()=>warnings.push("Chưa tải được danh nhân, gia phả hoặc tư liệu.")).finally(finish);
    loadHeritage().then(d=>{sources.heritage=d;}).catch(()=>warnings.push("Chưa tải được mô tả di tích đầy đủ; dùng chỉ mục dự phòng nếu có.")).finally(finish);
    loadPosts().then(({documents,capped})=>{
        sources.post=documents;
        if(capped) warnings.push("Bài viết: chỉ tra cứu 500 bài công khai mới nhất.");
    }).catch(()=>warnings.push("Chưa tải được bài viết; các nhóm còn lại vẫn có thể tra cứu.")).finally(finish);
    loadLineages().then(d=>{sources.lineage=d;})
        .catch(()=>warnings.push("Chưa tải được dữ liệu dòng họ; các nhóm còn lại vẫn có thể tra cứu."))
        .finally(finish);
    refresh();
}
if(typeof document!=="undefined") initializeSearch();
export {normalizeText,makeDoc,calculateScore,rankDocuments,snippet,safeDocument};
