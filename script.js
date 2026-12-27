const canvas=document.getElementById('sky'),ctx=canvas.getContext('2d');
const modal=document.getElementById('modal'),messageBox=document.getElementById('message'),foundLabel=document.getElementById('found');
const messages=[
'امیدوارم هر روزت به قشنگی نوری باشه که از ستاره‌ها می‌رسه.',
'بودنت می‌تونه یک روز معمولی رو به یک خاطره‌ی قشنگ تبدیل کنه.',
'برای تو آرزو می‌کنم دلت همیشه روشن و خیالت آسوده باشه.',
'اگر دنیا یک آسمون بزرگ باشه، تو یکی از قشنگ‌ترین نقطه‌هاشی.',
'گاهی یک نفر، فقط با بودنش، به لحظه‌ها معنی تازه‌ای می‌ده.',
'این ستاره رو به نیت لبخندهای بیشترت روشن گذاشتم. ✨'
];
let stars=[],found=new Set(),w=0,h=0,dpr=1;
function resize(){
 dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;
 canvas.width=w*dpr;canvas.height=h*dpr;canvas.style.width=w+'px';canvas.style.height=h+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
 const count=Math.max(85,Math.min(180,Math.floor(w*h/6000)));
 stars=Array.from({length:count},(_,i)=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.4+.35,phase:Math.random()*6.28,speed:Math.random()*.018+.004,index:i<6?i:-1,special:i<6}));
 stars.slice(0,6).forEach((s,i)=>{s.x=w*(.13+(i%3)*.36)+(Math.random()-.5)*35;s.y=h*(.25+Math.floor(i/3)*.19)+(Math.random()-.5)*35;s.r=2.3});
}
function draw(){
 ctx.clearRect(0,0,w,h);
 for(const s of stars){s.phase+=s.speed;const a=.45+(Math.sin(s.phase)+1)*.25;
  ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(245,231,255,${a})`;ctx.shadowBlur=s.special?15:5;ctx.shadowColor=s.special?'#ffc2e4':'#cbbaff';ctx.fill();
  if(s.special){ctx.beginPath();ctx.moveTo(s.x-6,s.y);ctx.lineTo(s.x+6,s.y);ctx.moveTo(s.x,s.y-6);ctx.lineTo(s.x,s.y+6);ctx.strokeStyle=`rgba(255,190,225,${a*.55})`;ctx.lineWidth=.7;ctx.stroke()}
 }
 ctx.shadowBlur=0;requestAnimationFrame(draw);
}
function showMessage(i){if(i<0||i>=messages.length)return;messageBox.textContent=messages[i];modal.hidden=false;
 if(!found.has(i)){found.add(i);foundLabel.textContent=String(found.size).replace(/[0-9]/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])}}
function closeModal(){modal.hidden=true}
canvas.addEventListener('pointerup',e=>{
 if(e.target.closest('button')||!modal.hidden)return;
 const x=e.clientX,y=e.clientY;let nearest=null,dist=Infinity;
 for(const s of stars){if(!s.special)continue;const d=Math.hypot(s.x-x,s.y-y);if(d<dist){dist=d;nearest=s}}
 if(nearest&&dist<48)showMessage(nearest.index);
});
window.addEventListener('resize',resize);
document.getElementById('exploreBtn').addEventListener('click',()=>document.querySelector('.hint').scrollIntoView({behavior:'smooth',block:'center'}));
document.getElementById('close').addEventListener('click',closeModal);document.getElementById('ok').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
document.getElementById('surpriseBtn').addEventListener('click',()=>{const t=document.getElementById('surpriseText');t.hidden=!t.hidden;document.getElementById('surpriseBtn').textContent=t.hidden?'یک حرف دیگه مونده...':'با مهر برای تو ♡'});
resize();draw();