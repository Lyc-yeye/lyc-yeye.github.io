'use strict';
const $=x=>document.getElementById(x),en=document.documentElement.lang==='en',t=(z,e)=>en?e:z,esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),fmt=x=>Number(x.toPrecision(6)).toString();
let timer,active;
const title=d=>en?d.eng:d.title,domain=d=>d.domain==='diffusion'?t('扩散方程','Diffusion'):d.domain==='fluid'?t('流体力学','Fluid mechanics'):t('理论物理','Theoretical physics'),state=d=>d.status==='verified'?t('范围内通过','Verified in scope'):t('受限','Limited');
function select(id,reset){
 clearInterval(timer);
 let records=DATA.filter(d=>['all',d.domain,d.status,d.release].includes($('filter').value)&&[d.id,d.title,d.eng,d.eq,d.intro,d.cite.map(c=>c[0])].join(' ').toLowerCase().includes($('search').value.trim().toLowerCase()));
 if(!records.length&&reset){$('filter').value='all';$('search').value='';records=DATA}
 $('count').textContent=records.length+' / '+DATA.length;
 active=records.find(d=>d.id===id)||records[0];$('list').innerHTML=records.map(d=>'<a '+(d===active?'aria-current="page" ':'')+'href="#'+d.id+'"><small>'+String(DATA.indexOf(d)+1).padStart(2,'0')+(d.release?'　0.3.0a1 · ':'　')+state(d)+'</small>'+esc(title(d))+'</a>').join('');
 if(!active){$('entry').textContent=t('暂无匹配，请修改关键词或筛选范围。','No matches. Adjust your search or filter.');return}
 $('allCases').setAttribute('aria-pressed',$('filter').value==='all'?'true':'false');
 $('newCases').setAttribute('aria-pressed',$('filter').value==='0.3.0a1'?'true':'false');
 const scope=$('filter').value==='0.3.0a1'?'?release=0.3.0a1':'';
 if(location.search!==scope || location.hash!=='#'+active.id){try{history.replaceState(null,'',location.pathname+scope+'#'+active.id)}catch{location.hash=active.id}}
 const sel=$('list').querySelector('[aria-current]');$('list').scrollTop=sel.offsetTop-65;
 const d=active,i=DATA.indexOf(d),s=d.series,pts=s.points;document.title=title(d)+' · PINNSOLVE';
 const demo=i>=53&&i<=55?'flow':i===25?'mach':[45,46,48].includes(i)?'vortices':'',hash=i===54?'#permuted':i===55?'#control':'';
 const links=d.cite.map(([a,b])=>'<a target="_blank" rel="noopener" href="'+(b.startsWith('10.48550/')?'https://arxiv.org/abs/'+b.split('arXiv.')[1]:b.startsWith('10.')?'https://doi.org/'+b:b)+'">'+esc(a)+' ↗</a>').join('');
 const stats=Object.entries(d.metrics).map(([k,v])=>'<div class="stat" title="'+k+'">'+(en?k.replaceAll('_',' ').replace('l2','L₂'):labels[k]||k)+'<b>'+(k.includes('relative')?fmt(v*100)+'%':fmt(v))+'</b></div>').join('');
 $('entry').innerHTML='<div class="line"><small>'+domain(d)+'　/　'+d.id+'</small><span class="pill '+d.status+'">'+state(d)+'</span></div><h1>'+esc(title(d))+'</h1>'+(d.release?'<div class="line links"><a class="btn" href="v2/'+d.id+'.json">'+t('输入 JSON','Input JSON')+' ↗</a><a class="btn" href="v2/'+d.id+'.csv" download>'+t('完整 CSV','Full CSV')+' ↓</a><small>0.3.0a1 / Windows CPU</small></div>':'')+'<p>'+esc(d.intro[+en])+(!en?esc(d.description):'')+'</p>'+
 '<div id="plotbox"><div class="line"><b>'+esc(s.y)+t(' 随 ',' vs ')+esc(s.x)+t(' 的变化','')+'</b><code id="value"></code></div><svg id="chart" role="img" aria-label="'+esc(title(d))+'"></svg><div class="line"><button id="play"></button><input aria-label="'+t('测点','Sample')+'" type="range" min="0" max="'+(pts.length-1)+'" value="0" id="cursor"><code id="pos"></code><button id="csv">'+(d.release?t('曲线 CSV','Curve CSV'):t('导出 CSV','CSV ↓'))+'</button></div></div>'+
 '<h3>'+t('控制方程与条件','Governing equations and conditions')+'</h3><div class="formula">'+esc(d.eq)+(d.domainBox?'<br><code>'+esc(d.domainBox)+'</code>':'')+'</div>'+
 '<h3>'+t('解析解或验证方法','Solution or validation method')+'</h3><p>'+esc(d.ref[+en])+'</p>'+(d.extra?'<pre>'+esc(d.extra)+'</pre>':'')+(demo?'<a href="'+demo+t('','-en')+'.html'+hash+'">'+t('查看流场动画','Open animation')+' ↗</a>':'')+
 '<h3>'+t('验证指标','Recorded metrics')+'</h3><div class="audit">'+stats+'</div>'+
 (d.release?'<h3>'+t('本地复现','Reproduce locally')+'</h3><pre style="white-space:pre-wrap;overflow-wrap:anywhere">import pinnsolve as ps\nq = ps.example("'+d.id+'")\nmodel = ps.solve(q)\nprint(model.predictions)</pre><p>'+t('曲线来自 0.3.0a1 安装包。下载完整 CSV 可查看其他测点或观测量。','Data from the installed 0.3.0a1 package. Download the full CSV for all recorded samples.')+'</p>':'<div class="ref"><h3>'+t('参考文献与致谢','References and acknowledgements')+'</h3>'+links+'<p>'+t('感谢作者提供理论、基准或验证方法。图中为项目历史输出。参数变体和自建几何以本页说明为准，所引文献不代表作者为项目背书。','We thank the authors for the theory, benchmarks and methods. Curves are project outputs. Local parameters and geometries are specified here. No endorsement is implied.')+'</p></div>');
 const chart=$('chart'),cursor=$('cursor'),play=$('play'),min=(k)=>Math.min(...pts.map(p=>p[k])),max=k=>Math.max(...pts.map(p=>p[k]));
 const lo=min(0),hi=max(0),pad=Math.max((max(1)-min(1))*.08,Math.abs(max(1))*.002,1e-20),a=min(1)-pad,b=max(1)+pad;
 const width=chart.clientWidth<500?410:760,w=width-103,X=x=>80+w*(x-lo)/(hi-lo),Y=y=>226-201*(y-a)/(b-a);
 function tick(v){return v===0?'0':Math.abs(v)<.001?v.toExponential(1):String(+v.toPrecision(4))}
 chart.setAttribute('viewBox','0 0 '+width+' 275');let markup='';
 for(let j=0;j<=4;j++){const x=80+w*j/4,y=226-201*j/4;markup+='<path d="M80 '+y+'h'+w+'" stroke="#d9e5f3"/><text fill="#476581" x="71" y="'+(y+5)+'" text-anchor="end">'+tick(a+(b-a)*j/4)+'</text><text fill="#476581" x="'+x+'" y="251" text-anchor="middle">'+tick(lo+(hi-lo)*j/4)+'</text>'}
 const path=pts.map(([x,y],j)=>(j?'L':'M')+X(x)+' '+Y(y)).join('');
 chart.innerHTML='<g font-size="14" font-family="Consolas,monospace">'+markup+'</g><path d="'+path+'" fill="none" stroke="#176fb7" stroke-width="2.7" stroke-linejoin="round"/>'+(pts.length<16?pts.map(([x,y])=>'<circle fill="#176fb7" cx="'+X(x)+'" cy="'+Y(y)+'" r="3.8"/>').join(''):'')+'<path id="cross" stroke="#cd6525" stroke-dasharray="4 4"/><circle id="dot" fill="#d26b27" r="6" stroke="#fff" stroke-width="2"/>';
 function show(j){const [x,y]=pts[j];$('cross').setAttribute('d','M'+X(x)+' 25V226');$('dot').setAttribute('cx',X(x));$('dot').setAttribute('cy',Y(y));$('value').textContent=s.x+' = '+fmt(x)+'  ·  '+s.y+' = '+fmt(y);$('pos').textContent=(j+1)+' / '+pts.length;cursor.value=j}
 function pause(){clearInterval(timer);timer=null;play.textContent=t('回放','Replay')}
 pause();show(0);
 cursor.oninput=()=>{pause();show(+cursor.value)};
 play.onclick=()=>{if(timer)return pause();if(+cursor.value===pts.length-1)show(0);play.textContent=t('暂停','Pause');timer=setInterval(()=>{show(+cursor.value+1);if(+cursor.value===pts.length-1)pause()},Math.max(50,Math.min(700,6000/pts.length)))};
 chart.onpointerdown=chart.onpointermove=e=>{if(!e.buttons&&e.type==='pointermove')return;pause();let box=chart.getBoundingClientRect(),x=(e.clientX-box.left)/box.width*width;show(pts.reduce((best,p,j)=>Math.abs(X(p[0])-x)<Math.abs(X(pts[best][0])-x)?j:best,0))};
 $('csv').onclick=()=>{const csv=[[s.x,s.y],...pts].map(row=>row.join(',')).join('\r\n'),el=document.createElement('a');el.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));el.download=d.id+'.csv';el.click();setTimeout(()=>URL.revokeObjectURL(el.href),3000)}
}
$('search').oninput=$('filter').onchange=()=>select(active?.id,false);
window.onhashchange=()=>{if(!$('list').querySelector('a[href="#'+location.hash.slice(1).replace(/[^\w.-]/g,'')+'"]')){$('search').value='';$('filter').value='all'}select(location.hash.slice(1),true)};
$('list').onclick=e=>{if(e.target.closest('a'))setTimeout(()=>$('entry').scrollIntoView({block:'start'}),20)};

function scopeTo(v){
 $('search').value=''; $('filter').value=v;
 select('',false);
}
$('allCases').onclick=()=>scopeTo('all');
$('newCases').onclick=()=>scopeTo('0.3.0a1');
if(new URLSearchParams(location.search).get('release')==='0.3.0a1') $('filter').value='0.3.0a1';
select(location.hash.slice(1),true);
