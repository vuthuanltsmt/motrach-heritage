import {BUCKET, MAX, TYPES, extension, safeUrl, validateFile, el, button, filesOf, linksOf, sizeLabel, removeFiles} from "./post-resources.js";
export function createResources(client){
  const root=document.getElementById("postResourcesEditor");
  const fileInput=document.getElementById("resourceFiles");
  const fileList=document.getElementById("resourceFileList");
  const linkList=document.getElementById("resourceLinkList");
  const notice=document.getElementById("resourceNotice");
  let docs=[], links=[], original=[], staged=new Set(), busy=false;
  const say=t=>notice.textContent=t;
  function move(arr,i,delta){ const j=i+delta;if(j<0||j>=arr.length)return;[arr[i],arr[j]]=[arr[j],arr[i]];render(); }
  function controls(arr,i){
    const c=el("div",undefined,"pr-actions");
    const up=button("↑",()=>move(arr,i,-1)), down=button("↓",()=>move(arr,i,1));
    up.disabled=i===0;down.disabled=i===arr.length-1;
    up.setAttribute("aria-label","Đưa lên");down.setAttribute("aria-label","Đưa xuống");
    c.append(up,down,button("Xóa",()=>{arr.splice(i,1);render();}));return c;
  }
  function field(label,value,fn,type="text"){
    const wrap=el("label",label,"pr-field");const input=el("input");input.type=type;input.value=value||"";input.addEventListener("input",()=>fn(input.value));wrap.append(input);return wrap;
  }
  function render(){
    fileList.replaceChildren();linkList.replaceChildren();
    docs.forEach((d,i)=>{
      const row=el("div",undefined,"pr-item");
      row.append(el("strong",d.name),el("small",sizeLabel(d.size)+(d.file?" · Chưa lưu":" · Đã lưu")),controls(docs,i));fileList.append(row);
    });
    links.forEach((l,i)=>{
      const row=el("div",undefined,"pr-item");
      row.append(field("Đường dẫn bài báo",l.url,v=>l.url=v,"url"),
        field("Tiêu đề",l.title,v=>l.title=v),field("Tên nguồn",l.source,v=>l.source=v),
        field("Mô tả ngắn (tự viết hoặc được phép sử dụng)",l.description,v=>l.description=v),
        field("Tiêu đề tiếng Anh (tùy chọn)",l.title_en,v=>l.title_en=v),
        field("Mô tả tiếng Anh (tùy chọn)",l.description_en,v=>l.description_en=v),
        controls(links,i));
      const auto=button("Lấy thông tin từ link",async ()=>{
        const url=safeUrl(l.url); if(!url){say("Vui lòng nhập đường dẫn HTTP/HTTPS hợp lệ.");return;}
        auto.disabled=true;say("Đang lấy thông tin...");
        try{
          const {data}=await client.auth.getSession();
          const token=data.session?.access_token;
          if(!token)throw new Error("Phiên đăng nhập đã hết hạn.");
          const r=await fetch("/api/article-preview",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({url})});
          const m=await r.json();if(!r.ok)throw new Error(m.error||"Không lấy được thông tin.");
          if(busy||!links.includes(l)||safeUrl(l.url)!==url)return;
          l.title=l.title||m.title||"";l.source=l.source||m.source||new URL(url).hostname;
          l.description=l.description||m.description||"";render();say("Đã lấy thông tin. Kiểm tra tiêu đề, nguồn và mô tả trước khi lưu.");
        }catch(e){say(e.message+" Bạn vẫn có thể nhập thủ công.");}
        finally{auto.disabled=false;}
      });
      row.append(auto);linkList.append(row);
    });
  }
  fileInput.addEventListener("change",()=>{
    try{
      const list=[...fileInput.files];if(docs.length+list.length>MAX)throw new Error("Tối đa 10 tài liệu mỗi bài.");
      list.forEach(validateFile);docs.push(...list.map(file=>({file,name:file.name,size:file.size})));say("");render();
    }catch(e){say(e.message);}finally{fileInput.value="";}
  });
  document.getElementById("resourceAddLink").addEventListener("click",()=>{
    if(links.length>=MAX){say("Tối đa 10 liên kết mỗi bài.");return;}
    links.push({url:"",title:"",source:"",description:""});render();
  });
  function load(post){docs=filesOf(post).map(x=>({...x}));original=docs.map(x=>x.path);links=linksOf(post).map(x=>({...x}));render();}
  function validate(){
    if(links.length>MAX||docs.length>MAX)throw new Error("Quá số lượng tài liệu hoặc liên kết.");
    const result=links.map(l=>{
      const url=safeUrl(l.url);if(!url||url.length>2048)throw new Error("Có đường dẫn bài báo không hợp lệ.");
      const trim=(v,n)=>String(v||"").trim().slice(0,n);
      return {url,title:trim(l.title,250)||new URL(url).hostname,source:trim(l.source,150)||new URL(url).hostname,description:trim(l.description,500),title_en:trim(l.title_en,250),description_en:trim(l.description_en,500)};
    });
    docs.forEach(d=>{if(d.file)validateFile(d.file);});return result;
  }
  async function prepare(userId){
    const external_links=validate();
    // Keep successful staged uploads in memory for retry if the database write fails.
    for(const d of docs){
      if(!d.file)continue;
      const ext=extension(d.name), path=userId+"/"+crypto.randomUUID()+"."+ext;
      const {error}=await client.storage.from(BUCKET).upload(path,d.file,{contentType:TYPES[ext],upsert:false});
      if(error)throw new Error("Không tải được "+d.name+": "+error.message);
      staged.add(path);d.path=path;d.mime=TYPES[ext];delete d.file;
    }
    return {attachments:docs.map(({path,name,size,mime})=>({path,name,size,mime})),external_links};
  }
  async function committed(post){
    const keep=new Set(filesOf(post).map(d=>d.path));const removed=[...original,...staged].filter(p=>!keep.has(p));staged.clear();
    load(post);await removeFiles(client,removed);
  }
  return {load,validate,prepare,committed,hasContent:()=>docs.length>0||links.some(l=>safeUrl(l.url)),setBusy:v=>{busy=v;root.disabled=busy;root.inert=busy;}};
}
