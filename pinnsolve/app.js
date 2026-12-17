'use strict';
const $=x=>document.getElementById(x);
if(window.legacyIds.includes(location.hash.slice(1)))location.replace('gallery.html'+location.hash);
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
  c.lineTo(pts[240][0],690);c.lineTo(pts[0][0],690);c.closePath();c.fillStyle='#0a2431';c.fill();
  
  const grad=c.createLinearGradient(0,426+.59*y*437-265,0,426+.59*y*437);
  ['#ffc277','#fff1ac','#66f2cf','#18b6af','#266378','#1a4658'].forEach((col,i)=>grad.addColorStop([0,.15,.4,.68,.91,1][i],col));
  c.strokeStyle=grad;c.lineWidth=1.7;c.beginPath();
  curve.forEach(([x,Y],n)=>n?c.lineTo(x,Y):c.moveTo(x,Y));c.stroke();
  if(j<80){c.strokeStyle='#73cacf38';c.lineWidth=1;c.beginPath();for(let k=0;k<=240;k+=6){const a=pts[k],b=at((k-120)*.00575,y+.017);c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1])}c.stroke()}
 }
 c.save();c.globalCompositeOperation='destination-in';
 let g=c.createLinearGradient(0,0,0,680);g.addColorStop(0,'#000');g.addColorStop(.74,'#000');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,1120,680);
 g=c.createLinearGradient(0,0,1120,0);g.addColorStop(0,'transparent');g.addColorStop(.18,'#000');g.addColorStop(.82,'#000');g.addColorStop(1,'transparent');c.fillStyle=g;c.fillRect(0,0,1120,680);c.restore();
 c.fillStyle='#d1e7e9';c.font='24px Consolas,monospace';c.fillText('R = '+rad.toFixed(4),4,69);
 $('read').textContent='t = '+(frame*.0025).toFixed(4);step.value=frame;
}
const play=$('play');
function toggle(run){cancelAnimationFrame(raf);playing=run;play.textContent=run?'Ⅱ':'▶';play.setAttribute('aria-label',run?'暂停':'播放');if(run){if(frame===80){frame=1;paint()}last=performance.now();raf=requestAnimationFrame(tick)}}
function tick(t){if(!playing)return;if(t-last>=150){last=t;frame++;paint();if(frame>=80){toggle(false);return}}raf=requestAnimationFrame(tick)}
step.oninput=()=>{toggle(false);frame=+step.value;paint()};play.onclick=()=>toggle(!playing);
function bind(sel,fn){const buttons=document.querySelectorAll(sel);buttons.forEach((b,n)=>b.onclick=()=>{buttons.forEach(a=>a.setAttribute('aria-pressed',String(a===b)));fn(n)})}
bind('.fields button',n=>{field=n;paint()});paint();
const meta=[
['黑洞铃宕','理论物理  /  01','有限区间内，观察 x = 50 处的晚期信号。此处仅展示历史波动结果。','场相对 L₂','3.56 × 10⁻⁸','#3f69c4'],
['顶盖方腔流','流体力学  /  02','Re = 400，沿竖直中心线查看水平速度。压力按常数平移后核对。','各场最大相对 L₂','0.0406%','#057b71'],
['台阶流','流体力学  /  03','5120² 求解，在 32² 公共网格上与 6144² 独立参考对照。','各场最大相对 L₂','0.6407%','#b26432']];
window.featured.forEach(({id,series},k)=>{
 const [title,group,desc,metric,value,col]=meta[k],pts=series.points;
 const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]),X=Math.min(...xs),Y=Math.min(...ys);
 const path=pts.map(([x,y],i)=>(i?'L':'M')+(4+312*(x-X)/(Math.max(...xs)-X)).toFixed(2)+' '+(110-99*(y-Y)/(Math.max(...ys)-Y)).toFixed(2)).join(' ');
 let a=document.createElement('a');a.href='gallery.html#'+id;a.className='card';a.innerHTML='<small>'+group+'</small><h3>'+title+'<span>↗</span></h3><svg viewBox="0 0 320 140" role="img" aria-label="'+series.y+' 随 '+series.x+' 变化"><path stroke="#dfe9ed" d="M4 10H316 M4 44H316 M4 77H316 M4 111H316"/><path fill="none" stroke="'+col+'" stroke-width="2.6" stroke-linejoin="round" d="'+path+'"/><text x="4" y="134" font-size="12" font-family="Consolas,monospace" fill="#617987">'+series.y+'  vs  '+series.x+'</text></svg><p>'+desc+'</p><div class="metric">'+metric+'<b>'+value+'</b></div>';$('cards').append(a)
});
const samples=[
['# 在完整解压后的目录中运行\npython install_here.py\n\n# 选择一个示例\npython 01_heat.py\npython 02_theory_rt.py\npython 03_fluid_couette.py','安装命令适用于完整 ZIP。单独下载 wheel 时，在文件所在目录执行 python -m pip install --no-index --no-deps ./pinnsolve-0.2.0rc3-1-py3-none-win_amd64.whl'],
['import pinnsolve as ps\n\nproblem = ps.tp.example("rt")\nmodel = ps.solve(problem)\nprint(model.converged)\nprint(model.predict([[-0.05, 0.10]]))','矩形边界上的静态极小面。中心深度的解析参考值为 1.5。'],
['import pinnsolve as ps\n\nproblem = ps.fm.example("couette")\nmodel = ps.solve(problem)\nprint(model.converged)\nprint(model.predict([[0.5, 0.2]]))','非稳态 Couette 流。在 y = 0.5、t = 0.2 处，速度解析参考值约为 0.74779306。']];
function code(n){$('snippet').textContent=samples[n][0];$('info').textContent=samples[n][1]}
bind('.tabs button:not(#copy)',code);code(0);
$('copy').onclick=async()=>{let el=$('copy');try{await navigator.clipboard.writeText($('snippet').textContent);el.textContent='已复制'}catch{let r=document.createRange();r.selectNodeContents($('snippet'));getSelection().removeAllRanges();getSelection().addRange(r);el.textContent='按 Ctrl+C'}setTimeout(()=>el.textContent='复制',2300)};
