/* Chỉ nâng cao trải nghiệm lọc, không thay đổi dữ liệu hoặc kết nối Supabase. */
(() => {
  'use strict';
  const root = document.querySelector('.dh-page');
  if (!root) return;
  const byId = id => document.getElementById(id);
  const input = byId('dh-query'), controls = byId('dh-controls'), filters = byId('dh-filters');
  const results = byId('dh-results'), empty = byId('dh-empty'), clear = byId('dh-clear');
  if (!input || !controls || !filters || !results || !empty || !clear) return;
  const buttons = [...filters.querySelectorAll('button[data-filter]')];
  const normalize = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('vi').replace(/đ/g,'d').replace(/[^a-z0-9\s]/g,' ').replace(/\s+/g,' ').trim();
  const records = [...root.querySelectorAll('.dh-record')].map(el => ({el,group:el.dataset.group,index:normalize(el.querySelector('h3').textContent+' '+el.dataset.search+' '+el.textContent)}));
  const groupNames = new Set(buttons.map(b=>b.dataset.filter));
  let active='all';
  const url = new URL(location.href);
  input.value = (url.searchParams.get('q')||'').slice(0,180);
  active = groupNames.has(url.searchParams.get('nhom')) ? url.searchParams.get('nhom') : 'all';
  function apply(sync=true) {
    const q=normalize(input.value);
    const tokens=q.split(' ').filter(Boolean);
    let n=0;
    for(const r of records){
      const visible=(active==='all'||r.group===active)&&tokens.every(t=>r.index.split(' ').includes(t)||r.index.includes(t));
      r.el.hidden=!visible;
      if(visible)n++;
    }
    for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.filter===active));
    results.textContent='Hiển thị '+n+'/'+records.length+' hồ sơ';
    empty.hidden=n!==0;
    if(sync){
      const u=new URL(location.href);
      if(q)u.searchParams.set('q',input.value.trim());else u.searchParams.delete('q');
      if(active!=='all')u.searchParams.set('nhom',active);else u.searchParams.delete('nhom');
      try { history.replaceState(null,'',u); } catch (_) { /* xem trực tiếp bằng file:// vẫn lọc được */ }
    }
  }
  input.maxLength=180;
  input.addEventListener('input',()=>apply());
  clear.addEventListener('click',()=>{input.value='';active='all';apply();input.focus();});
  for(const b of buttons)b.addEventListener('click',()=>{active=b.dataset.filter;apply();});
  function openRecord(){
    const hash=location.hash.slice(1);
    const found=records.find(r=>r.el.id===hash);
    if(!found)return;
    if(found.el.hidden){input.value='';active='all';apply();}
    found.el.querySelector('details').open=true;
    requestAnimationFrame(()=>found.el.scrollIntoView({block:'start',behavior:'auto'}));
  }
  controls.hidden=false;
  apply(false);
  openRecord();
  window.addEventListener('hashchange',openRecord);
})();
