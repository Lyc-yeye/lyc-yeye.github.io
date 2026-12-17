'use strict';
const en=document.documentElement.lang==="en",t=(a,b)=>en?b:a,gallery=t("gallery.html","gallery-en.html");
const $=x=>document.getElementById(x);
if(window.legacyIds.includes(location.hash.slice(1)))location.replace(gallery+location.hash);
const chart=$('wave'),c=chart.getContext('2d'),step=$('step');
let field=0,frame=60,playing=false,last=0,raf=0;
function paint(){
 const surf=window.flowData, rad=surf.r[frame],v=surf.v[frame][field],hi=Math.max(...v);
 c.clearRect(0,0,1120,680);
 const at=(x,y)=>{let r=Math.hypot(x,y),u=r*512-.5,k=Math.floor(Math.max(0,u)),w=Math.max(0,u)-k;
 const val=(v[Math.min(511,k)]*(1-w)+v[Math.min(511,k+1)]*w)/hi;
 return [556+(x-.41*y)*611,426+(.24*x+.59*y)*437-Math.max(0,val)*265,val]};
 c.lineWidth=1.4;
 for(let j=0;j<=80;j++){
  const y=(j-40)*.017,pts=[];
  for(let i=0;i<=240;i++)pts.push(at((i-120)*.00575,y));
  const curve=pts.slice();
  const radius=(v.indexOf(hi)+.5)/512;
  if(radius>Math.abs(y)){
    const xx=Math.sqrt(radius*radius-y*y);
    if(xx<.689){curve.push(at(-xx,y),at(xx,y));curve.sort((a,b)=>a[0]-b[0]);}
  }
  c.beginPath();c.moveTo(...curve[0].slice(0,2));for(let p of curve)c.lineTo(p[0],p[1]);
  c.lineTo(pts[240][0],690);c.lineTo(pts[0][0],690);c.closePath();c.fillStyle='#edf6ff';c.fill();
  
  const grad=c.createLinearGradient(0,426+.59*y*437-265,0,426+.59*y*437);
  ['#e17626','#f3b253','#179cb5','#1671c3','#569cdd','#b8d9f2'].forEach((col,i)=>grad.addColorStop([0,.15,.4,.68,.91,1][i],col));
  c.strokeStyle=grad;c.lineWidth=1.7;c.beginPath();
  curve.forEach(([x,Y],n)=>n?c.lineTo(x,Y):c.moveTo(x,Y));c.stroke();
  if(j<80){c.strokeStyle='#318fd33d';c.lineWidth=1;c.beginPath();for(let k=0;k<=240;k+=6){const a=pts[k],b=at((k-120)*.00575,y+.017);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}c.stroke()}
 }
 c.save();c.globalCompositeOperation='destination-in';
 let g=c.createLinearGradient(0,0,0,680);g.addColorStop(0,'#000');g.addColorStop(.74,'#000');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,1120,680);
 g=c.createLinearGradient(0,0,1120,0);g.addColorStop(0,'transparent');g.addColorStop(.18,'#000');g.addColorStop(.82,'#000');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,1120,680);c.restore();
 c.fillStyle='#204a75';c.font='24px Consolas,monospace';c.fillText('R = '+rad.toFixed(4),4,69);
 $('read').textContent='t = '+(frame*.0025).toFixed(4);step.value=frame;
}
const play=$('play');
function toggle(run){cancelAnimationFrame(raf);playing=run;play.textContent=run?'Ⅱ':'▶';play.setAttribute('aria-label',run?t('暂停','Pause'):t('播放','Play'));if(run){if(frame===80){frame=1;paint()}last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(t){if(!playing)return;if(t-last>=150){last=t;frame++;paint();if(frame>=80){toggle(false);return}}raf=requestAnimationFrame(tick)}
step.oninput=()=>{toggle(false);frame=+step.value;paint()};play.onclick=()=>toggle(!playing);
function bind(sel,fn){const buttons=document.querySelectorAll(sel);buttons.forEach((b,n)=>b.onclick=()=>{buttons.forEach(a=>a.setAttribute('aria-pressed',String(a===b)));fn(n)})}
bind('.fields button',n=>{field=n;paint()});paint();
const meta=en?[
['Black hole ringdown','THEORY  /  01','Late signal at x = 50 on a finite domain. Archived wave result.','Field relative L₂','3.56 × 10⁻⁸','#3f69c4'],
['Lid-driven cavity','FLUIDS  /  02','Horizontal velocity on the vertical centerline at Re = 400. Pressure offsets aligned.','Max. relative L₂','0.0406%','#057b71'],
['Two-step flow','FLUIDS  /  03','5120² run compared with a 6144² reference on a common 32² grid.','Max. relative L₂','0.6407%','#b26432']]:[
['黑洞铃宕','理论物理  /  01','有限区间内，观察 x = 50 处的晚期信号。此处仅展示历史波动结果。','场相对 L₂','3.56 × 10⁻⁸','#3f69c4'],
['顶盖方腔流','流体力学  /  02','Re = 400，沿竖直中心线查看水平速度。压力按常数平移后核对。','各场最大相对 L₂','0.0406%','#057b71'],
['台阶流','流体力学  /  03','5120² 求解，在 32² 公共网格上与 6144² 独立参考对照。','各场最大相对 L₂','0.6407%','#b26432']];
window.featured.forEach(({id,series},k)=>{
 const [title,group,desc,metric,value,col]=meta[k],pts=series.points;
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),X=Math.min(...xs),Y=Math.min(...ys);
 const path=pts.map(([x,y],i)=>(i?'L':'M')+(4+312*(x-X)/(Math.max(...xs)-X)).toFixed(2)+' '+(110-99*(y-Y)/(Math.max(...ys)-Y)).toFixed(2)).join(' ');
 let a=document.createElement('a');a.href=gallery+'#'+id;a.className='card';a.innerHTML='<small>'+group+'</small><h3>'+title+'<span>↗</span></h3><svg viewBox="0 0 320 140" role="img" aria-label="'+series.y+' vs '+series.x+'"><path stroke="#dfe9ed" d="M4 10H316 M4 44H316 M4 77H316 M4 111H316"/><path fill="none" stroke="'+col+'" stroke-width="2.6" stroke-linejoin="round" d="'+path+'"/><text x="4" y="134" font-size="12" font-family="Consolas,monospace" fill="#617987">'+series.y+'  vs  '+series.x+'</text></svg><p>'+desc+'</p><div class="metric">'+metric+'<b>'+value+'</b></div>';$('cards').append(a)
});
const heat="import pinnsolve as ps\n\nproblem = {\n  \"variables\": [\"y\", \"t\"],\n  \"unknowns\": [\"u\"],\n  \"domain\": {\"y\": [0, 1], \"t\": [0, 0.8]},\n  \"equations\": [\"D(u,t)=0.08*D(u,y,2)\"],\n  \"conditions\": [\n    {\"on\": {\"t\": 0}, \"equation\": \"u=sin(pi*y)\"},\n    {\"on\": {\"y\": 0}, \"equation\": \"u=0\"},\n    {\"on\": {\"y\": 1}, \"equation\": \"u=0\"},\n  ],\n  \"query_grid\": [33, 33],\n}\nmodel = ps.solve(problem)\nprint(model.predict([[0.5, 0.2]]))";
const samples=[heat,...['tp.example("rt")','fm.example("couette")'].map((s,i)=>'import pinnsolve as ps\n\nproblem = ps.'+s+'\nmodel = ps.solve(problem)\nprint(model.converged)\nprint(model.predict([['+(i?'0.5, 0.2':'-0.05, 0.10')+']]))')];
function code(n){
$('snippet').textContent=samples[n];$('source').href='https://github.com/Lyc-yeye/PINNSOLVE/blob/main/'+['01_heat.py','02_theory_rt.py','03_fluid_couette.py'][n];
const pi=Math.PI,s=Math.sin,e=Math.exp,f=[y=>s(pi*y)*e(-.016*pi*pi),x=>Math.sqrt(2.25-(x+.05)**2),y=>.15+.78*y+.24*s(pi*y)*e(-.0146*pi*pi)-.09*s(2*pi*y)*e(-.0584*pi*pi)][n];
const x0=n===1?-.55:0,Y0=n===1?1.4:0,Y1=n===1?1.52:1,ax=n===1?'x':'y',v=n===1?'z':'u',y=a=>230-(a-Y0)/(Y1-Y0)*198,mid=f(x0+.5);
$('probe').textContent=(n===1?'z(−0.05, 0.10)':'u(0.5, 0.2)')+' ≈ '+mid.toFixed(6);
let lines='',d='';
for(let i=0;i<=4;i++){const a=230-i*49.5,b=56+i*103;lines+='<path stroke="#d6e4f3" d="M56 '+a+'H468"/><text x="46" y="'+(a+5)+'" text-anchor="end">'+(Y0+(Y1-Y0)*i/4).toFixed(2)+'</text><text x="'+b+'" y="254" text-anchor="middle">'+(x0+i/4).toFixed(2)+'</text>'}
for(let j=0;j<=200;j++)d+=(j?'L':'M')+(56+j*2.06)+' '+y(f(x0+j/200));
$('plot').innerHTML='<svg viewBox="0 0 500 285" fill="#476785" font-size="15" role="img" aria-label="'+$('probe').textContent+'"><text x="18" y="17">'+v+'</text>'+lines+'<path d="'+d+'" fill="none" stroke="#1970c3" stroke-width="3.5"/><path stroke-dasharray="4 4" stroke="#bd6222" d="M262 230V'+y(mid)+'"/><circle cx="262" cy="'+y(mid)+'" r="6" fill="#db6a24"/><text x="258" y="279">'+ax+'</text></svg>';
$('eq').textContent=['t = 0.2   ·   u = sin(πy) exp(−0.08π²t)','y = 0.10   ·   z = √(2.25 − (x + 0.05)²)','t = 0.2   ·   u = 0.15 + 0.78y + 0.24 sin(πy) e⁻ᵃ − 0.09 sin(2πy) e⁻⁴ᵃ,   a = 0.073π²t'][n]
}
bind('.tabs button',code);code(0);
$('copy').onclick=async()=>{let el=$('copy');try{await navigator.clipboard.writeText($('snippet').textContent);el.textContent=t('已复制','Copied')}catch{let r=document.createRange();r.selectNodeContents($('snippet'));getSelection().removeAllRanges();getSelection().addRange(r);el.textContent='Ctrl+C'}setTimeout(()=>el.textContent=t('复制代码','Copy code'),2000)};