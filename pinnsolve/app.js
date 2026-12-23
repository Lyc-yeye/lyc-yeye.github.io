'use strict';
const one=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const en=document.documentElement.lang==='en';
const byLang=(zh,eng)=>en?eng:zh;
if(one('.lang')) one('.lang').addEventListener('click',function(){this.href=this.href.split('#')[0]+location.hash});
all('[data-figure]').forEach(el=>el.onclick=()=>{
  all('[data-figure]').forEach(b=>b.setAttribute('aria-pressed',String(b===el)));
  all('.herofig').forEach(f=>f.hidden=f.dataset.id!==el.dataset.figure);
});
if(one('.filters')){
 const filters=all('[data-filter]'), search=one('input[type=search]');
 const apply=()=>{
   const hash=location.hash.slice(1);
   const legacy=all('.card').find(card=>card.dataset.legacy===hash);
   if(legacy){ location.replace(legacy.href);return; }
   const k=filters.some(b=>b.dataset.filter===hash)?hash:'all';
   const query=search.value.trim().toLowerCase();
   let count=0,previews=0;
   const section=filters.find(b=>b.dataset.filter===k).closest('.sector');
   all('.sector').forEach(g=>g.classList.toggle('current',g===section));
   one('.filters').classList.toggle('expanded',!!section);
   filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===k)));
   all('.card').forEach(card=>{
     const g=card.dataset.group;
     const match=k==='all'||g===k||(k==='physics'&&['gravity','holo'].includes(g))||
        (k==='fluids'&&['1','2','3'].includes(g));
     card.hidden=!match||!card.dataset.tags.toLowerCase().includes(query);
     if(!card.hidden) count++;
   });
   all('[data-geo]').forEach(card=>{
     const match=k==='all'||k==='geophysics'||k===card.dataset.geo;
     card.hidden=!match||!card.dataset.tags.toLowerCase().includes(query);
     if(!card.hidden) previews++;
   });
   one('.geo').hidden=!previews;
   one('.cards').hidden=!count;
   one('.search a').hidden=!count;
   const totals=[];
   if(count)totals.push(byLang(count+' 个算例',count+' case'+(count===1?'':'s')));
   if(previews)totals.push(byLang(previews+' 个预告',previews+' preview'+(previews===1?'':'s')));
   one('#count').textContent=totals.join(' · ')||byLang('没有匹配的算例','No matches');
 };
 filters.forEach(b=>b.onclick=()=>{
   search.value='';
   location.hash=b.dataset.filter;
   apply();
 });
 search.oninput=apply;
 window.addEventListener('hashchange',apply);
 apply();
}
if(one('#auto')){
 const box=one('#auto'), script=one('#script');
 const toggle=()=>{
   const on=box.checked;
   all('.snippet').forEach((s,i)=>s.hidden=i!==Number(!on));
   script.href='plots/'+(on?'report':'plot')+'-'+script.dataset.tag+'.py';
   one('#format').textContent=on?'PNG + HTML':'PNG';
   one('.noteLink').hidden=!on;
 };
 box.onchange=toggle;
 window.addEventListener('pageshow',toggle);
 toggle();
 const btn=one('.copy');
 btn.onclick=async()=>{
   const code=one('.snippet:not([hidden])');
   try{
     await navigator.clipboard.writeText(code.textContent);
     btn.textContent=byLang('已复制','Copied');
   }catch{
     const range=document.createRange();
     range.selectNodeContents(code);
     const sel=getSelection();
     sel.removeAllRanges();sel.addRange(range);
     btn.textContent=byLang('已选中，按 Ctrl+C','Selected. Press Ctrl+C');
   }
   setTimeout(()=>btn.textContent=byLang('复制代码','Copy'),2200);
 };
}

if(one('#solver-code')){
  const source=one('#solver-code').textContent;
  let href=null;
  function updateSolver(){
    if(href)URL.revokeObjectURL(href);
    const text=source.replaceAll('report=True','report='+(one('#solve-report').checked?'True':'False'))
      .replaceAll('animation=True','animation='+(one('#solve-gif').checked?'True':'False'));
    one('#solver-code').textContent=text;
    href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
    one('#solver-file').href=href;
  }
  one('#solve-report').onchange=one('#solve-gif').onchange=updateSolver;
  window.addEventListener('pageshow',updateSolver);
}
