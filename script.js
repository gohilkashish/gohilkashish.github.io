const words=["Operations & Administrative Associate","Client Asset Transfers · Compliance Checks","Process Improver · Detail Lover","Based in the Greater Toronto Area"];
let w=0,c=0,del=false;const t=document.getElementById('type');
(function tick(){const s=words[w];t.textContent=s.slice(0,c);
 if(!del&&c++===s.length){del=true;return setTimeout(tick,1500)}
 if(del&&c--===0){del=false;w=(w+1)%words.length}
 setTimeout(tick,del?30:70)})();
const g=document.getElementById('glow');
addEventListener('mousemove',e=>{g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'});
addEventListener('scroll',()=>{const h=document.documentElement;
 document.getElementById('bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');
 e.target.querySelectorAll('[data-n]').forEach(n=>{if(n.done)return;n.done=1;const to=+n.dataset.n;let i=0;
 const id=setInterval(()=>{i++;n.textContent=i+(i===to?(n.dataset.s||''):'');if(i>=to)clearInterval(id)},150)})}}),{threshold:.15});
document.querySelectorAll('.rev').forEach(el=>io.observe(el));
document.querySelectorAll('.card').forEach(cd=>{
 cd.addEventListener('mousemove',e=>{const r=cd.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  cd.style.transform=`perspective(600px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-6px)`});
 cd.addEventListener('mouseleave',()=>cd.style.transform='')});
document.getElementById('theme').onclick=()=>document.body.classList.toggle('light');
