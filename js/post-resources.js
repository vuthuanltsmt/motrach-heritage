// Shared, dependency-free validation for article resources.
export const BUCKET = "post-documents";
export const LIMIT = 20 * 1024 * 1024;
export const MAX = 10;
export const TYPES = {
  pdf:"application/pdf", doc:"application/msword",
  docx:"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls:"application/vnd.ms-excel", xlsx:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  ppt:"application/vnd.ms-powerpoint", pptx:"application/vnd.openxmlformats-officedocument.presentationml.presentation",
  zip:"application/zip"
};
export function extension(name){ return String(name).split(".").pop().toLowerCase(); }
export function safeUrl(value){
  try { const u=new URL(String(value).trim()); return ["https:","http:"].includes(u.protocol)&&!u.username&&!u.password ? u.href : ""; } catch { return ""; }
}
export function validPath(path){ return typeof path==="string" && /^[a-f0-9-]{36}\/[a-f0-9-]{36}\.(pdf|docx?|xlsx?|pptx?|zip)$/.test(path); }
export function validateFile(file){
  if(!TYPES[extension(file.name)]) throw new Error("Định dạng tệp không được hỗ trợ: "+file.name);
  if(!file.size || file.size>LIMIT) throw new Error("Tệp phải có dung lượng từ 1 byte đến 20 MB: "+file.name);
}
export function el(tag, text, cls){
  const node=document.createElement(tag);
  if(text!==undefined) node.textContent=text;
  if(cls) node.className=cls;
  return node;
}
export function button(text, action){
  const b=el("button",text,"pr-button"); b.type="button"; b.addEventListener("click",action); return b;
}
export function filesOf(post){return Array.isArray(post?.attachments)?post.attachments.filter(x=>x&&validPath(x.path)):[];}
export function linksOf(post){return Array.isArray(post?.external_links)?post.external_links.filter(x=>x&&safeUrl(x.url)):[];}
export function sizeLabel(n){return n>=1048576?(n/1048576).toFixed(1)+" MB":Math.max(1,Math.ceil(n/1024))+" KB";}
export async function removeFiles(client, paths){
  if(!paths.length) return;
  try { const {error}=await client.storage.from(BUCKET).remove([...new Set(paths.filter(validPath))]); if(error) console.warn("Không dọn được tài liệu:",error); }
  catch (e){console.warn("Không dọn được tài liệu:",e);}
}
