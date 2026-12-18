(()=>{const figure=document.querySelector('.bhfull figure');if(!figure)return;
const slider=document.querySelector('#bhTime'),btn=document.querySelector('#bhPlay'),txt=document.querySelector('#bhRead'),en=document.documentElement.lang==='en',t=(a,b)=>en?b:a;
const series=JSON.parse(document.querySelector('#bhPoints').textContent),ts=[...new Set([680,...series.flat().map(p=>p[0])])].sort((a,b)=>a-b);
const cursor=document.querySelector('#bhCross'),dot=[document.querySelector('#bhOne'),document.querySelector('#bhTwo')];
let timer;slider.max=ts.length-1;
function draw(i){
 slider.value=i;const time=ts[i],x=t=>55+(t-680)*610/520,y=m=>239-m*196/2;
 cursor.setAttribute('d','M'+x(time)+' 43V239');
 let labs=series.map((arr,j)=>{const p=arr.filter(p=>p[0]<=time).pop();dot[j].style.visibility=p?'visible':'hidden';if(!p)return t('未检测到','not detected');
 dot[j].setAttribute('cx',x(p[0]));dot[j].setAttribute('cy',y(p[1]));
 return p[1].toFixed(4)+(p[0]===time?'':' @ '+p[0])});
 txt.textContent='mt = '+time.toFixed(2)+'   ·   Ⅰ '+labs[0]+'   ·   Ⅱ '+labs[1];
}
function stop(){clearInterval(timer);timer=null;btn.textContent=t('回放','Replay')}
btn.onclick=()=>{if(timer)return stop();if(+slider.value>=ts.length-1)draw(0);btn.textContent=t('暂停','Pause');timer=setInterval(()=>{draw(Math.min(+slider.value+3,ts.length-1));if(+slider.value>=ts.length-1)stop()},45)};
slider.oninput=()=>{stop();draw(+slider.value)};draw(ts.length-1);
})();