const root=document.documentElement;
const saved=localStorage.getItem('ugratara-theme');
if(saved)root.dataset.theme=saved;
else if(matchMedia('(prefers-color-scheme: dark)').matches)root.dataset.theme='dark';
document.querySelector('[data-theme-toggle]')?.addEventListener('click',()=>{
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  localStorage.setItem('ugratara-theme',root.dataset.theme);
});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('quote-form')?.addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const subject=encodeURIComponent('Ugratara IT quote request — '+(f.get('service')||'IT services'));
  const body=encodeURIComponent(
    'Name: '+(f.get('name')||'')+'\nBusiness: '+(f.get('business')||'')+
    '\nEmail: '+(f.get('email')||'')+'\nService: '+(f.get('service')||'')+
    '\n\nWhat do you need?\n'+(f.get('message')||''));
  location.href='mailto:hari.sapkota@ugrataraadvisors.com.np?subject='+subject+'&body='+body;
});
