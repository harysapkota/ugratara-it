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

// ---- Visual redesign enhancements (no content/functionality change) ----
(function(){
  document.documentElement.classList.add('js');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sticky nav: transparent -> solid
  var nav = document.querySelector('.nav');
  function onScrollNav(){ if(nav) nav.classList.toggle('scrolled', window.scrollY > 24); }
  onScrollNav(); window.addEventListener('scroll', onScrollNav, {passive:true});

  // Staggered reveals + animated section dividers
  document.querySelectorAll('.grid3,.grid4').forEach(function(g){
    Array.prototype.forEach.call(g.children, function(c,i){ c.style.setProperty('--d', (i%4)*0.09+'s'); });
  });
  if('IntersectionObserver' in window){
    var sio = new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('inview'); sio.unobserve(e.target); } });
    },{threshold:.08});
    document.querySelectorAll('main>.section').forEach(function(s){ sio.observe(s); });
  } else {
    document.querySelectorAll('main>.section').forEach(function(s){ s.classList.add('inview'); });
  }

  // Card cursor glow
  if(!reduced && window.matchMedia('(hover:hover)').matches){
    document.querySelectorAll('.card').forEach(function(card){
      card.addEventListener('pointermove', function(e){
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX-r.left)+'px');
        card.style.setProperty('--my', (e.clientY-r.top)+'px');
      });
    });
  }

  // Hero: Himalayan ridgelines + network + gold particles, gentle parallax
  var hero = document.querySelector('.hero');
  if(!hero) return;
  var canvas = document.createElement('canvas');
  canvas.className = 'hero-canvas'; canvas.setAttribute('aria-hidden','true');
  hero.insertBefore(canvas, hero.firstChild);
  var ctx = canvas.getContext('2d'), W=0, H=0, pts=[], raf=null, t0=performance.now();
  var px=0, py=0, tx=0, ty=0;
  function resize(){
    var dpr = Math.min(window.devicePixelRatio||1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    canvas.width = W*dpr; canvas.height = H*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    var n = Math.max(26, Math.min(64, Math.floor(W/22)));
    pts = [];
    for(var i=0;i<n;i++) pts.push({x:Math.random()*W, y:Math.random()*H*0.72, r:Math.random()*1.8+0.6,
      vx:(Math.random()-.5)*0.16, vy:(Math.random()-.5)*0.12, gold:Math.random()<0.45});
    if(reduced) draw(0);
  }
  function ridge(base, amp, seed, color, par){
    ctx.beginPath(); ctx.moveTo(-40, H+40);
    for(var x=-40;x<=W+40;x+=14){
      var y = base + Math.sin((x+seed)*0.006)*amp + Math.sin((x+seed*2)*0.017)*amp*0.45
              - Math.abs(Math.sin((x+seed)*0.0035))*amp*1.15 + py*par;
      ctx.lineTo(x+px*par, y);
    }
    ctx.lineTo(W+40,H+40); ctx.closePath(); ctx.fillStyle=color; ctx.fill();
    // gold crest line
    ctx.beginPath();
    for(var x2=-40;x2<=W+40;x2+=14){
      var y2 = base + Math.sin((x2+seed)*0.006)*amp + Math.sin((x2+seed*2)*0.017)*amp*0.45
               - Math.abs(Math.sin((x2+seed)*0.0035))*amp*1.15 + py*par;
      x2===-40 ? ctx.moveTo(x2+px*par,y2) : ctx.lineTo(x2+px*par,y2);
    }
    ctx.strokeStyle='rgba(214,182,109,.38)'; ctx.lineWidth=1.1; ctx.stroke();
  }
  function draw(now){
    ctx.clearRect(0,0,W,H);
    px += (tx-px)*0.045; py += (ty-py)*0.045;
    ridge(H*0.86, 34, 420, 'rgba(22,43,72,.55)', 6);
    ridge(H*0.94, 44, 90,  'rgba(13,24,43,.78)', 12);
    ridge(H*1.03, 52, 760, 'rgba(9,17,31,.94)', 20);
    // network
    for(var i=0;i<pts.length;i++){
      var p=pts[i];
      if(!reduced){ p.x+=p.vx; p.y+=p.vy;
        if(p.x<0||p.x>W)p.vx*=-1; if(p.y<0||p.y>H*0.78)p.vy*=-1; }
      for(var j=i+1;j<pts.length;j++){
        var q=pts[j], dx=p.x-q.x, dy=p.y-q.y, d=dx*dx+dy*dy;
        if(d<150*150){ ctx.beginPath(); ctx.moveTo(p.x+px*4,p.y+py*4); ctx.lineTo(q.x+px*4,q.y+py*4);
          ctx.strokeStyle='rgba(180,200,235,'+(0.13*(1-d/22500))+')'; ctx.lineWidth=1; ctx.stroke(); }
      }
      var tw = reduced ? 0.8 : 0.55+0.45*Math.sin(now*0.0012+i*1.7);
      ctx.beginPath(); ctx.arc(p.x+px*4,p.y+py*4,p.r,0,6.283);
      ctx.fillStyle = p.gold ? 'rgba(214,182,109,'+(0.85*tw)+')' : 'rgba(210,226,250,'+(0.7*tw)+')';
      ctx.fill();
    }
    if(!reduced) raf=requestAnimationFrame(draw);
  }
  resize(); window.addEventListener('resize', resize);
  if(!reduced){
    raf=requestAnimationFrame(draw);
    hero.addEventListener('pointermove', function(e){
      var r=hero.getBoundingClientRect();
      tx=((e.clientX-r.left)/r.width-.5)*2; ty=((e.clientY-r.top)/r.height-.5)*2;
      var inner=hero.querySelector('.hero-in');
      if(inner) inner.style.transform='translate3d('+(tx*-6)+'px,'+(ty*-4)+'px,0)';
    });
    hero.addEventListener('pointerleave', function(){
      tx=0; ty=0; var inner=hero.querySelector('.hero-in'); if(inner) inner.style.transform='';
    });
    // pause off-screen / hidden tab (performance)
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        es.forEach(function(e){
          if(e.isIntersecting && !raf) raf=requestAnimationFrame(draw);
          if(!e.isIntersecting && raf){ cancelAnimationFrame(raf); raf=null; }
        });
      }).observe(hero);
    }
    document.addEventListener('visibilitychange', function(){
      if(document.hidden && raf){ cancelAnimationFrame(raf); raf=null; }
      else if(!document.hidden && !raf) raf=requestAnimationFrame(draw);
    });
  }
})();
