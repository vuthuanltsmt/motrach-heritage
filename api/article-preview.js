const https = require("node:https");
const dns = require("node:dns").promises;
const SUPABASE_URL = "https://vcstrvqubskhnvococjs.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Pkv5q3IjDqhGCApiE8xr2Q_rURmjGMw";

function sendJson(res, status, payload) {
  res.status(status).json(payload);
}

function getBearerToken(req) {
  const auth = req.headers.authorization || "";
  if (!auth.startsWith("Bearer ")) {
    return "";
  }
  return auth.slice(7).trim();
}

async function verifyAdmin(accessToken) {
  const authHeaders = {
    apikey: SUPABASE_PUBLISHABLE_KEY,
    Authorization: `Bearer ${accessToken}`
  };

  const userResponse = await fetch(
    `${SUPABASE_URL}/auth/v1/user`,
    { headers: authHeaders, signal: AbortSignal.timeout(4000) }
  );

  if (!userResponse.ok) {
    return { ok: false, status: 401 };
  }

  const user = await userResponse.json();

  if (!user || !user.id) {
    return { ok: false, status: 401 };
  }

  const adminUrl =
    `${SUPABASE_URL}/rest/v1/admins` +
    `?user_id=eq.${encodeURIComponent(user.id)}` +
    `&select=user_id&limit=1`;

  const adminResponse = await fetch(
    adminUrl,
    { headers: authHeaders, signal: AbortSignal.timeout(4000) }
  );

  if (!adminResponse.ok) {
    return { ok: false, status: 403 };
  }

  const rows = await adminResponse.json();

  if (!Array.isArray(rows) || rows.length === 0) {
    return { ok: false, status: 403 };
  }

  return { ok: true, user };
}

// Only public HTTPS on port 443; resolve all IPv4 answers and pin one.
// No cookies, forwarding credentials, scripts, proxy or unrestricted redirects.
function publicIp(ip){
  const a=ip.split(".").map(Number);if(a.length!==4||a.some(n=>!Number.isInteger(n)||n<0||n>255))return false;
  const [x,y,z]=a;
  return !(x===0||x===10||x===127||x>=224||(x===100&&y>=64&&y<=127)||
    (x===169&&y===254)||(x===172&&y>=16&&y<=31)||(x===192&&(y===0||y===168||(y===88&&z===99)))||
    (x===198&&(y===18||y===19||y===51&&z===100))||(x===203&&y===0&&z===113));
}
async function readPage(input,deadline,depth=0){
  if(depth>3||Date.now()>=deadline)throw new Error("Quá giới hạn chuyển hướng hoặc thời gian.");
  let u;try{u=new URL(input);}catch{throw new Error("Đường dẫn không hợp lệ.");}
  if(u.protocol!=="https:"||u.username||u.password||(u.port&&u.port!=="443")||!u.hostname.includes(".")||u.hostname.endsWith(".")||/^[\d.]+$/.test(u.hostname))throw new Error("Chỉ tự động lấy thông tin từ tên miền HTTPS công khai.");
  const ips=await Promise.race([dns.resolve4(u.hostname),new Promise((_,reject)=>{const t=setTimeout(()=>reject(new Error("Không phân giải được tên miền.")),Math.max(1,deadline-Date.now()));t.unref();})]);
  if(!ips.length||!ips.every(publicIp))throw new Error("Địa chỉ nguồn không được hỗ trợ.");
  const ip=ips[0];
  const result=await new Promise((resolve,reject)=>{
    const r=https.request(u,{method:"GET",family:4,agent:false,lookup:(_host,opts,cb)=>opts.all?cb(null,[{address:ip,family:4}]):cb(null,ip,4),headers:{"User-Agent":"MoTrachArticlePreview/1.0","Accept":"text/html","Accept-Encoding":"identity"}},res=>{
      if(res.statusCode>=300&&res.statusCode<400&&res.headers.location){res.destroy();resolve({redirect:new URL(res.headers.location,u).href});return;}
      if(res.statusCode!==200||!/^text\/html\b/i.test(res.headers["content-type"]||"")){res.destroy();reject(new Error("Nguồn không cung cấp trang HTML có thể đọc."));return;}
      if(res.headers["content-encoding"]&&res.headers["content-encoding"]!=="identity"){res.destroy();reject(new Error("Nguồn dùng định dạng nén không hỗ trợ."));return;}
      let bytes=0;const parts=[];
      res.on("data",c=>{bytes+=c.length;if(bytes>524288){res.destroy();reject(new Error("Trang nguồn quá lớn."));}else parts.push(c);});
      res.on("end",()=>resolve({html:Buffer.concat(parts).toString("utf8"),url:u.href}));res.on("error",reject);
    });
    const timer=setTimeout(()=>r.destroy(new Error("Nguồn phản hồi quá chậm.")),Math.max(1,deadline-Date.now()));
    r.on("error",reject);r.on("close",()=>clearTimeout(timer));r.end();
  });
  return result.redirect?readPage(result.redirect,deadline,depth+1):result;
}
function clean(s,max){
  return String(s||"").replace(/<[^>]*>/g,"").replace(/&(?:amp|quot|apos|lt|gt|#39|#160|nbsp|#\d+|#x[\da-f]+);/gi,m=>{
    const named={"&amp;":"&","&quot;":'"',"&apos;":"'","&lt;":"<","&gt;":">","&#39;":"'","&#160;":" ","&nbsp;":" "};if(named[m.toLowerCase()])return named[m.toLowerCase()];
    const n=m.startsWith("&#x")?parseInt(m.slice(3,-1),16):parseInt(m.slice(2,-1),10);return n>0&&n<=0x10ffff?String.fromCodePoint(n):"";
  }).replace(/\s+/g," ").trim().slice(0,max);
}
function metadata(html,url){
  const map={};
  for(const m of html.matchAll(/<meta\b(?:[^>"']|"[^"]*"|'[^']*')*>/gi)){
    const attrs={};
    for(const a of m[0].matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g))attrs[a[1].toLowerCase()]=a[2]??a[3]??a[4];
    const k=(attrs.property||attrs.name||"").toLowerCase();
    if(k&&attrs.content&&!map[k])map[k]=attrs.content;
  }
  return {title:clean(map["og:title"]||map["twitter:title"]||html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1],250),
    description:clean(map["og:description"]||map.description||map["twitter:description"],500),
    source:clean(map["og:site_name"]||new URL(url).hostname,150)};
}
module.exports=async function handler(req,res){
  res.setHeader("Cache-Control","no-store");
  if(req.method!=="POST"){res.setHeader("Allow","POST");return sendJson(res,405,{error:"Chỉ hỗ trợ POST."});}
  const token=getBearerToken(req);if(!token)return sendJson(res,401,{error:"Bạn cần đăng nhập quản trị."});
  try{
    const check=await verifyAdmin(token);if(!check.ok)return sendJson(res,check.status,{error:"Không có quyền quản trị."});
    const {url}=typeof req.body==="string"?JSON.parse(req.body):req.body||{};
    if(typeof url!=="string"||url.length>2048)return sendJson(res,400,{error:"Đường dẫn không hợp lệ."});
    const page=await readPage(url,Date.now()+6500);
    return sendJson(res,200,metadata(page.html,page.url));
  }catch(e){return sendJson(res,422,{error:"Không thể lấy metadata từ nguồn này."});}
};
