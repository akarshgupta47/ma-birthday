const $=s=>document.querySelector(s),cv=$('#fx'),cx=cv.getContext('2d');
const COLORS=['#ff4f87','#ffc23c','#2fd5c0','#fff7ea','#ff7a00'];let bits=[];
const fit=()=>{cv.width=innerWidth;cv.height=innerHeight};fit();addEventListener('resize',fit);
function burst(x,y,n=90){for(let i=0;i<n;i++){const a=Math.random()*6.28,s=3+Math.random()*9;
bits.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-5,r:3+Math.random()*5,c:COLORS[i%5],rot:Math.random()*6,life:140+Math.random()*60})}}
(function loop(){cx.clearRect(0,0,cv.width,cv.height);
bits=bits.filter(b=>b.life-->0);for(const b of bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.22;b.vx*=.99;b.rot+=.15;
cx.save();cx.translate(b.x,b.y);cx.rotate(b.rot);cx.globalAlpha=Math.min(1,b.life/40);cx.fillStyle=b.c;cx.fillRect(-b.r,-b.r/2,b.r*2,b.r);cx.restore()}
requestAnimationFrame(loop)})();

function hearts(){const h=document.createElement('span');h.className='heart';h.textContent=['💖','💗','✨','🌸','💛'][Math.random()*5|0];
h.style.left=Math.random()*100+'%';h.style.fontSize=14+Math.random()*26+'px';h.style.animationDuration=6+Math.random()*7+'s';
$('#hearts').appendChild(h);setTimeout(()=>h.remove(),13000)}

function openCard(){const e=$('#env');if(e.classList.contains('open'))return;e.classList.add('open');
burst(innerWidth/2,innerHeight/2,120);
setTimeout(()=>{$('#gate').classList.add('gone');$('#card').hidden=false;window.scrollTo(0,0);
setInterval(hearts,700);document.querySelectorAll('.ch,.pol').forEach(el=>el.classList.add('reveal'));watch();
for(let i=0;i<4;i++)setTimeout(()=>burst(Math.random()*innerWidth,innerHeight*.3,70),i*350)},900);
setTimeout(()=>$('#gate').style.display='none',1900)}
$('#env').addEventListener('click',openCard);
$('#env').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openCard()}});

function watch(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el))}

const cake=$('#cake');
function blow(){if(cake.classList.contains('out'))return;cake.classList.add('out');
$('#cakehint').textContent='your wish is on its way, Mummy. 💫';
const r=cake.getBoundingClientRect();burst(r.left+r.width/2,r.top,160);setTimeout(()=>burst(innerWidth/2,innerHeight/3,140),400)}
cake.addEventListener('click',blow);
cake.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();blow()}});

$('#boom').addEventListener('click',()=>{for(let i=0;i<8;i++)setTimeout(()=>burst(Math.random()*innerWidth,Math.random()*innerHeight*.7,100),i*220);
for(let i=0;i<25;i++)setTimeout(hearts,i*80)});
