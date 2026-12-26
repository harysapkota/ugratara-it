// Kathmandu clock
function tick(){var el=document.querySelector('[data-npt]');if(!el)return;try{el.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Kathmandu'}).format(new Date())}catch(e){}}
tick();setInterval(tick,30000);
// mobile menu
var mb=document.querySelector('[data-menu]');if(mb)mb.addEventListener('click',function(){var n=document.getElementById('mainnav');var o=n.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
// reveal
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{threshold:.12}):null;
document.querySelectorAll('.reveal').forEach(function(el){io?io.observe(el):el.classList.add('in')});
// synthetic extraction demo
var fields=[['Vendor','Himalayan Supplies Pvt. Ltd.','98%'],['Invoice no.','INV-2083-041','99%'],['Date','26 Dec 2026','97%'],['Bill to','Kathmandu Retail Group','96%'],['Subtotal','NPR 2,75,000','98%'],['VAT 13%','NPR 35,750','98%'],['Total due','NPR 3,10,750','99%'],['Duplicate check','No match found','—']];
document.querySelectorAll('[data-demo-run]').forEach(function(btn){btn.addEventListener('click',function(){var out=btn.closest('.demo').querySelector('[data-demo-out]');out.innerHTML='<p class="muted">Extracting… (simulation)</p>';var i=0;var t=setInterval(function(){if(i===0)out.innerHTML='';if(i>=fields.length){clearInterval(t);out.innerHTML+='<p class="muted">Demo complete — synthetic data, nothing uploaded. Export: Excel / CSV.</p>';return}var f=fields[i++];out.innerHTML+='<div class="field"><span>'+f[0]+'</span><b>'+f[1]+'</b><span class="conf">'+f[2]+'</span></div>'},260)})});
// estimator
var base={website:60000,webapp:350000,ai:250000,managed:15000,cloud:80000};
document.querySelectorAll('[data-estimator]').forEach(function(form){form.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(form);var mult=parseFloat(d.get('size'))*parseFloat(d.get('complexity'));var feat=0;d.getAll('feat').forEach(function(v){feat+=parseFloat(v)});var mid=base[d.get('type')]*mult*(1+feat);var lo=Math.round(mid*0.8/5000)*5000,hi=Math.round(mid*1.3/5000)*5000;var per=d.get('type')==='managed'?' / month':' one-off';form.querySelector('[data-est-out]').textContent='Indicative: NPR '+lo.toLocaleString('en-IN')+' – '+hi.toLocaleString('en-IN')+per+' (excl. tax/licences). Book a consultation for a fixed quote.'})});
// booking mailto
document.querySelectorAll('[data-booking]').forEach(function(form){form.addEventListener('submit',function(e){e.preventDefault();var d=new FormData(form);var body='Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nNeed: '+d.get('need')+'\nPreferred time: '+d.get('time')+'\n\nBrief:\n'+d.get('brief');location.href='mailto:hari.sapkota@ugrataraadvisors.com.np?subject='+encodeURIComponent('Consultation request — '+d.get('need'))+'&body='+encodeURIComponent(body)})});
