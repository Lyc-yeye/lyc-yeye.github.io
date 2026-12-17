(function(){try{
 const DATA=window.SEDOV,get=x=>document.getElementById(x),ball=get('sphere'),graph=get('profiles'),b=ball.getContext('2d'),g=graph.getContext('2d'),temp=document.createElement('canvas'),ctx=temp.getContext('2d');
const names=['Standard','Variant','Control'],fields=['Density  ρ','Radial velocity  u','Pressure  p'],colors=['#6debd1','#82bcff','#ff9673'],gamma=['1.4','5/3','1.5'],gold='#ffbf83',muted='#a8c0ce',line='#264356',white='#f5f7f9',dark='#071724';
let which=location.hash==="#control"?2:location.hash==="#permuted"?1:0,field=0,frame=20,playing=false,az=.72,mouse=-1,slice=false,drag=null,delay=0,last=0;
const pct=x=>(100*x).toFixed(4)+'%',clamp=(x,a=0,c=1)=>Math.min(c,Math.max(a,x)),fmt=x=>x===0?'0':x>=100||x<.001?x.toExponential(2):Number(x.toPrecision(4)).toString();
const dense=DATA[0].v.length===81;
function sample(){
 const d=DATA[which],f=dense?frame:frame/20,i=Math.floor(f),j=Math.ceil(f),a=f-i,R=d.r[i]*(1-a)+d.r[j]*a;
 if(i===j)return {R,V:d.v[i]};
 let V=[[],[],[]];
 for(let k=0;k<3;k++)for(let z=0;z<512;z++){
 let r=(z+.5)/512/R;
 const grab=n=>d.v[n][k][clamp(Math.floor(512*r*d.r[n]),0,511)];
 V[k].push((1-a)*grab(i)+a*grab(j))}
 return {R,V}
}
function label(c,x,y,s,n,col=white,align='left',bold=false){c.font=(bold?'600 ':'')+n+'px "Segoe UI","Microsoft YaHei",sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y)}
function stroke(c,x1,y1,x2,y2,col=line,w=2){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
const palette=[[12,33,56],[26,67,109],[18,135,162],[58,211,190],[243,234,159],[254,159,75],[246,100,53],[255,233,184]];
const lut=Array.from({length:1024},(_,i)=>{let z=i*7/1023,k=Math.min(6,z|0);return palette[k].map((a,j)=>a+(palette[k+1][j]-a)*(z-k))});
function sphere({R,V}){
 const c=b,X=480,Y=412,S=630,top=Math.max(...V[field]),v=V[field];
 c.fillStyle=dark;c.fillRect(0,0,960,864);
 for(let j=1;j<4;j++){c.strokeStyle=line;c.lineWidth=1.5;c.beginPath();c.arc(X,Y,j*.2*S,0,2*Math.PI);c.stroke()}
 let rad=Math.max(4,Math.round(S*(slice ? .6:R))),size=rad*2;
 temp.width=temp.height=size;let pic=ctx.createImageData(size,size),rgb=pic.data,si=Math.sin(az),co=Math.cos(az),se=.43,ce=Math.sqrt(1-se*se);
 const index=v.map(x=>clamp(Math.floor(1023*Math.sqrt(Math.max(0,x)/top)),0,1023));
 for(let p=0;p<size;p++){let y=(rad-p-.5)/rad;
 for(let q=0;q<size;q++){let x=(q+.5-rad)/rad,r2=x*x+y*y,ix=4*(p*size+q);if(r2>1)continue;
 let z=Math.sqrt(1-r2),a=-si*x-co*se*y+co*ce*z,h=co*x-si*se*y+si*ce*z,k=ce*y+se*z;
 if(slice||Math.min(a,h,k)>=0){
 let l=a/(co*ce),m=h/(si*ce),n=k/se,dd=Math.min(l,m,n),rr=slice ? .6*Math.sqrt(r2):R*Math.sqrt(r2+(z-dd)**2),shade=slice?1:dd===l ? .77:dd===m ? .9:1;
 let col=lut[index[Math.min(511,Math.floor(rr*512))]];
 let mark=Math.abs(rr-R)<.0013&&slice?65:0;
 for(let f=0;f<3;f++)rgb[ix+f]=shade*col[f]+mark
 }else{
 let light=.25+.73*Math.max(0,-.48*x+.54*y+.65*z)+.24*(1-z)**3;
 let grid=Math.min(Math.abs(Math.sin(12*Math.atan2(h,a))),Math.abs(Math.sin(12*Math.asin(clamp(k,-1,1)))))<.028?15:0;
 rgb[ix]=232*light+19+grid;rgb[ix+1]=122*light+24+grid;rgb[ix+2]=54*light+35+grid}
 rgb[ix+3]=clamp((1-r2)*rad*.65)*255}}
 ctx.putImageData(pic,0,0);c.drawImage(temp,X-rad,Y-rad);
 label(c,45,47,fields[field],29,muted);label(c,916,47,'R = '+R.toFixed(5),31,gold,'right',true);
 for(let i=0;i<512;i++){let v=lut[i*2];c.fillStyle='rgb('+v.join(',')+')';c.fillRect(224+i,788,1,12)}
 label(c,208,794,'0',24,muted,'right');label(c,752,794,fmt(top),24,muted)
}
function profiles({R,V}){
 g.fillStyle=dark;g.fillRect(0,0,1080,850);
 const x=72,w=935,h=155;
 for(let k=0;k<3;k++){
 let y=95+247*k,top=Math.max(...V[k]),col=colors[k];label(g,x,y-44,fields[k],32,col,'left',true);
 label(g,x+w,y-44,mouse<0?'Peak '+fmt(top):'r = '+mouse.toFixed(3)+'    '+fmt(V[k][Math.floor(mouse*512)]),27,white,'right');
 for(let j=0;j<=2;j++)stroke(g,x,y+j*h/2,x+w,y+j*h/2);
 for(let j=0;j<=3;j++)stroke(g,x+j*w/3,y,x+j*w/3,y+h,line,1);
 stroke(g,x+w*R/.6,y-4,x+w*R/.6,y+h,gold,2);
 g.beginPath();for(let j=0;j<307;j++){let a=x+(j+.5)/512/.6*w,b=y+h*(1-clamp(V[k][j]/top));if(!j)g.moveTo(a,b);else g.lineTo(a,b)}
 g.lineWidth=4;g.strokeStyle=col;g.stroke();
 g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.fillStyle=col+'12';g.fill();
 if(mouse>=0)stroke(g,x+w*mouse/.6,y,x+w*mouse/.6,y+h,white,1.5)
 }
 for(let j=0;j<=3;j++)label(g,x+j*w/3,779,(j/5).toFixed(1),25,muted,'center');
 label(g,x+w/2,820,'Radius r',25,muted,'center')
}
function render(){
 let v=sample();sphere(v);profiles(v);get('params').textContent='γ = '+gamma[which]+'　 E = '+DATA[which].e+'　 ρ₀ = '+DATA[which].rho;
 get('clock').textContent='t = '+(frame/400).toFixed(4);get('slider').value=frame;
 get('toggle').textContent=playing?'Pause':'Play'
}
function pick(id,fn){let list=Array.from(get(id).children);list.forEach((btn,n)=>btn.onclick=()=>{list.forEach(b=>b.classList.remove('on'));btn.classList.add('on');fn(n);render()})}
pick('fields',n=>field=n);pick('runs',n=>which=n);get('runs').children[which].click();
get('slider').oninput=e=>{playing=false;frame=Number(e.target.value);render()};
get('toggle').onclick=()=>{playing=!playing;last=performance.now();render()};
get('cut').onclick=()=>{slice=!slice;get('cut').textContent=slice?'Cutaway':'Midplane';get('hint').textContent=slice?'Central plane · r = 0 to 0.6':'Drag horizontally to rotate';render()};
get('export').onclick=()=>{let q=document.createElement('canvas');q.width=2040;q.height=1010;let c=q.getContext('2d');c.fillStyle=dark;c.fillRect(0,0,q.width,q.height);c.drawImage(ball,0,93);c.drawImage(graph,960,93);label(c,40,53,'pinnsolve    /    Sedov–Taylor    ·    '+names[which]+'     '+get('params').textContent,36);label(c,1980,53,get('clock').textContent,36,gold,'right');label(c,40,970,'Sedov–Taylor'+'    ·    球对称重建，颜色按本帧Peak平方根缩放，金线表示数值Front。',24,muted);let a=document.createElement('a');a.href=q.toDataURL();a.download='Sedov_'+which+'_'+frame+'.png';a.click()};
ball.onpointerdown=e=>{drag=e.clientX;ball.setPointerCapture(e.pointerId)};
ball.onpointerup=ball.onpointercancel=()=>drag=null;
ball.onpointermove=e=>{if(drag!==null){az=clamp(az+(e.clientX-drag)*.008,.1,1.47);drag=e.clientX;sphere(sample())}};
graph.onpointermove=e=>{let r=graph.getBoundingClientRect();mouse=clamp(((e.clientX-r.left)/r.width*1080-72)/935)*.6;profiles(sample())};
graph.onpointerleave=()=>{mouse=-1;profiles(sample())};
function tick(t){if(playing&&t-last>=(frame===80?1400:112)/Number(get('speed').value)){last=t;frame=frame===80?(dense?1:20):frame+1;render()}requestAnimationFrame(tick)}
render();get('active').hidden=false;get('backup').hidden=true;if(window.matchMedia&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){playing=true;get('toggle').textContent='Pause'}requestAnimationFrame(tick);
 }catch(err){document.getElementById('message').hidden=false;console.error(err)}})();