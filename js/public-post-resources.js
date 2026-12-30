import {BUCKET,el,button,filesOf,linksOf,safeUrl,sizeLabel,extension} from "./post-resources.js";
export function renderResources(client,post,lang){
  const root=document.getElementById("articleResources");root.replaceChildren();
  const en=lang==="en";const text=(vi,eng)=>en?eng:vi;
  const docs=filesOf(post),links=linksOf(post);
  root.hidden=!docs.length&&!links.length;
  function heading(t){root.append(el("h2",t,"pr-heading"));}
  if(docs.length){
    heading(text("Tài liệu đính kèm","Attachments"));
    docs.forEach(d=>{
      const row=el("div",undefined,"pr-item");const title=el("strong",d.name||text("Tài liệu","Document"));
      const controls=el("div",undefined,"pr-actions");const note=el("small");note.setAttribute("role","status");
      const preview=el("div");let frame=null;
      async function signed(download){
        const {data,error}=await client.storage.from(BUCKET).createSignedUrl(d.path,300,download?{download:String(d.name||"document").replace(/[\r\n]/g," ").slice(0,180)}:{});
        if(error||!data?.signedUrl)throw new Error(text("Không thể mở tài liệu. Hãy thử lại.","Could not open document. Please retry."));
        return data.signedUrl;
      }
      const dl=button(text("Tải xuống","Download"),async()=>{
        dl.disabled=true;note.textContent="";
        try{const a=el("a");a.href=await signed(true);a.rel="noopener noreferrer";a.click();}
        catch(e){note.textContent=e.message;}finally{dl.disabled=false;}
      });
      if(extension(d.path)==="pdf"){
        const view=button(text("Xem PDF","View PDF"),async()=>{
          if(frame){preview.replaceChildren();frame=null;view.textContent=text("Xem PDF","View PDF");return;}
          view.disabled=true;note.textContent="";
          try{
            const url=await signed(false);
            const a=el("a",text("Mở PDF ở tab mới","Open PDF in new tab"));a.href=url;a.target="_blank";a.rel="noopener noreferrer";
            frame=el("iframe");frame.title=d.name||"PDF";frame.src=url;frame.className="pr-pdf";frame.loading="lazy";
            preview.append(a,frame);view.textContent=text("Đóng PDF","Close PDF");
          }catch(e){note.textContent=e.message;}finally{view.disabled=false;}
        });controls.append(view);
      }
      controls.append(dl);row.append(title,el("small",extension(d.path).toUpperCase()+" · "+sizeLabel(Number(d.size)||0)),controls,note,preview);root.append(row);
    });
  }
  if(links.length){
    heading(text("Bài báo và nguồn tham khảo","Articles and references"));
    links.forEach(l=>{
      const row=el("div",undefined,"pr-item");const url=safeUrl(l.url);
      const a=el("a",(en&&l.title_en)||l.title||new URL(url).hostname,"pr-link");a.href=url;a.target="_blank";a.rel="noopener noreferrer";
      row.append(a,el("small",text("Nguồn: ","Source: ")+(l.source||new URL(url).hostname)+" · "+new URL(url).hostname));
      const desc=(en&&l.description_en)||l.description;if(desc)row.append(el("p",desc));
      const read=el("a",text("Đọc bài viết gốc ↗","Read original article ↗"),"pr-button");read.href=url;read.target="_blank";read.rel="noopener noreferrer";row.append(read);root.append(row);
    });
  }
}
