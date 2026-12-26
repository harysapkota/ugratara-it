const fmt=tz=>new Intl.DateTimeFormat('en-AU',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:tz}).format(new Date());
function clocks(){const k=fmt('Asia/Kathmandu'),s=fmt('Australia/Sydney');
 document.querySelectorAll('#npt,#npt2').forEach(e=>e.textContent=k);
 const el=document.getElementById('syd');if(el)el.textContent=s;}
clocks();setInterval(clocks,20000);
document.getElementById('yr').textContent=new Date().getFullYear();
// reveal
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.12});
document.querySelectorAll('.reveal').forEach(e=>io.observe(e));
// contour reacts to cursor + glow
const topo=document.querySelector('.topo'),glow=document.createElement('div');glow.className='glow';document.body.appendChild(glow);
addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';
 if(topo){const x=(e.clientX/innerWidth-.5)*26,y=(e.clientY/innerHeight-.5)*18;topo.style.transform=`translate(${-x}px,${-y}px) scale(1.03)`}});
// altitude meter: Kathmandu 1400m -> Everest 8849m concept as you scroll
const alt=document.createElement('div');alt.className='altitude';alt.innerHTML='ALTITUDE <b id="altm">1,400m</b> · KATHMANDU → EVEREST';document.body.appendChild(alt);
addEventListener('scroll',()=>{const p=scrollY/Math.max(1,document.body.scrollHeight-innerHeight);
 const m=Math.round(1400+p*(8849-1400));const el=document.getElementById('altm');if(el)el.textContent=m.toLocaleString()+'m'},{passive:true});
// magnetic primary CTAs
document.querySelectorAll('.btn-red').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();
 b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.12}px,${(e.clientY-r.top-r.height/2)*.18}px)`});
 b.addEventListener('pointerleave',()=>b.style.transform='')});
// tag pickers (single budget, multi need)
function picker(id,single){const box=document.getElementById(id);if(!box)return;
 box.addEventListener('click',e=>{const b=e.target.closest('.pick');if(!b)return;
  if(single)box.querySelectorAll('.pick').forEach(x=>x.setAttribute('aria-pressed','false'));
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')})}
picker('needTags',false);picker('budgetTags',true);
const picked=id=>[...document.querySelectorAll('#'+id+' .pick[aria-pressed="true"]')].map(x=>x.textContent.trim());
document.getElementById('scope').addEventListener('submit',e=>{e.preventDefault();
 const f=new FormData(e.target),name=f.get('name'),email=f.get('email');
 if(!name||!email){document.getElementById('formNote').textContent='Please add your name and email first.';return}
 const body=`Name: ${name}\nEmail: ${email}\nI need: ${picked('needTags').join(', ')||'-'}\nBudget: ${picked('budgetTags').join(', ')||'-'}\n\nBrief:\n${f.get('brief')||''}`;
 location.href=`mailto:hari.sapkota@ugrataraadvisors.com.np?subject=${encodeURIComponent('Ugratara IT project — '+name)}&body=${encodeURIComponent(body)}`});
