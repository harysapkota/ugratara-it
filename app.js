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

// ---- Full premium animation upgrade (visual only; content preserved) ----
(function(){
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var mobile=window.innerWidth<760;
  if(reduced) return;

  // Scroll progress + parallax (single rAF-throttled scroll handler)
  var bar=document.createElement('div');bar.className='scroll-progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
  ['orb orb-a','orb orb-b','orb orb-c'].forEach(function(c){var o=document.createElement('div');o.className=c;o.setAttribute('aria-hidden','true');document.body.appendChild(o);});
  var ticking=false;
  function onScroll(){
    var max=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.transform='scaleX('+(max>0?Math.min(1,window.scrollY/max):0)+')';
    var y=window.scrollY;
    document.querySelectorAll('.orb').forEach(function(o,i){o.style.translate='0 '+(y*(0.04+i*0.025))+'px';});
    var contours=document.querySelector('.contours');
    if(contours&&y<window.innerHeight)contours.style.translate='0 '+(y*0.16)+'px';
    ticking=false;
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
  onScroll();

  // Marquee from existing chip/tag words only (decorative duplicate)
  var words=[],seen={};
  document.querySelectorAll('.chips span,.tag').forEach(function(el){
    var w=el.textContent.trim();if(w&&w.length<34&&!seen[w]){seen[w]=1;words.push(w);}
  });
  var hero=document.querySelector('.hero');
  if(hero&&words.length>3){
    var mq=document.createElement('div');mq.className='marquee';mq.setAttribute('aria-hidden','true');
    var track=document.createElement('div');track.className='marquee-track';
    for(var r=0;r<2;r++)words.forEach(function(w){var s=document.createElement('span');s.textContent=w;track.appendChild(s);});
    mq.appendChild(track);hero.insertAdjacentElement('afterend',mq);
  }

  // Stagger delays for section children
  document.querySelectorAll('main>.section').forEach(function(sec){
    Array.prototype.forEach.call(sec.querySelectorAll('.reveal'),function(el,i){
      if(!el.style.getPropertyValue('--d'))el.style.setProperty('--d',((i%6)*0.09)+'s');
    });
  });

  // Counters where a real number leads the text (e.g. "16 free browser tools")
  var counters=[];
  document.querySelectorAll('.card h3,.card p,.lead').forEach(function(el){
    var m=el.textContent.trim().match(/^(\d{1,3})(\s.*)$/s);
    if(m&&+m[1]>1&&+m[1]<=200)counters.push({el:el,end:+m[1],suffix:m[2]});
  });
  if(counters.length&&'IntersectionObserver' in window){
    var cio=new IntersectionObserver(function(es){es.forEach(function(e){
      if(!e.isIntersecting)return;cio.unobserve(e.target);
      var c=counters.filter(function(x){return x.el===e.target;})[0];if(!c)return;
      var t0=performance.now();
      (function step(now){var p=Math.min(1,(now-t0)/1300),ease=1-Math.pow(1-p,3);
        c.el.textContent=Math.round(c.end*ease)+c.suffix;
        if(p<1)requestAnimationFrame(step);})(t0);
    });},{threshold:.4});
    counters.forEach(function(c){cio.observe(c.el);});
  }

  // Particle network per section (sparse, pauses off-screen)
  document.querySelectorAll('main>.section').forEach(function(sec){
    var cv=document.createElement('canvas');cv.className='section-canvas';cv.setAttribute('aria-hidden','true');
    sec.insertBefore(cv,sec.firstChild);
    var ctx=cv.getContext('2d'),W=0,H=0,pts=[],raf=null;
    function size(){var dpr=Math.min(window.devicePixelRatio||1,1.5);
      W=sec.clientWidth;H=sec.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
      var n=mobile?8:20;pts=[];
      for(var i=0;i<n;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.18,gold:Math.random()<.5});}
    function draw(){ctx.clearRect(0,0,W,H);
      for(var i=0;i<pts.length;i++){var p=pts[i];p.x+=p.vx;p.y+=p.vy;
        if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
        for(var j=i+1;j<pts.length;j++){var q=pts[j],dx=p.x-q.x,dy=p.y-q.y,d=dx*dx+dy*dy;
          if(d<170*170){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
            ctx.strokeStyle='rgba(154,123,52,'+(0.16*(1-d/28900))+')';ctx.lineWidth=1;ctx.stroke();}}
        ctx.beginPath();ctx.arc(p.x,p.y,1.6,0,6.283);
        ctx.fillStyle=p.gold?'rgba(214,182,109,.75)':'rgba(86,120,175,.65)';ctx.fill();}
      raf=requestAnimationFrame(draw);}
    size();window.addEventListener('resize',size);
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){es.forEach(function(e){
        if(e.isIntersecting&&!raf&&!document.hidden)raf=requestAnimationFrame(draw);
        if(!e.isIntersecting&&raf){cancelAnimationFrame(raf);raf=null;}
      });}).observe(sec);
    }
    document.addEventListener('visibilitychange',function(){
      if(document.hidden&&raf){cancelAnimationFrame(raf);raf=null;}});
  });

  if(!hover) return; // below: pointer-only effects (desktop)

  // Cursor glow + trail
  var glow=document.createElement('div');glow.className='cursor-glow';glow.setAttribute('aria-hidden','true');document.body.appendChild(glow);
  var gx=innerWidth/2,gy=innerHeight/2,tx=gx,ty=gy,lastTrail=0;
  document.addEventListener('pointermove',function(e){
    tx=e.clientX;ty=e.clientY;
    var now=performance.now();
    if(now-lastTrail>55){lastTrail=now;var d=document.createElement('div');d.className='trail-dot';
      d.style.left=tx+'px';d.style.top=ty+'px';document.body.appendChild(d);
      setTimeout(function(){d.remove();},820);}
  },{passive:true});
  (function glowLoop(){gx+=(tx-gx)*.08;gy+=(ty-gy)*.08;
    glow.style.transform='translate('+(gx-210)+'px,'+(gy-210)+'px)';
    requestAnimationFrame(glowLoop);})();

  // Magnetic buttons
  document.querySelectorAll('.btn').forEach(function(btn){
    btn.addEventListener('pointermove',function(e){var r=btn.getBoundingClientRect();
      btn.style.transform='translate('+((e.clientX-r.left-r.width/2)*.22)+'px,'+((e.clientY-r.top-r.height/2)*.32-2)+'px)';});
    btn.addEventListener('pointerleave',function(){btn.style.transform='';});
  });

  // Ripple
  document.addEventListener('click',function(e){
    var btn=e.target.closest('.btn');if(!btn)return;
    var r=btn.getBoundingClientRect(),s=document.createElement('span');s.className='ripple';
    var size=Math.max(r.width,r.height)*2.2;s.style.width=s.style.height=size+'px';
    s.style.left=(e.clientX-r.left)+'px';s.style.top=(e.clientY-r.top)+'px';
    btn.appendChild(s);setTimeout(function(){s.remove();},780);
  });

  // 3D tilt cards / panels
  document.querySelectorAll('.card,.invoice,.extract,.estimator').forEach(function(el){
    el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();
      var rx=((e.clientY-r.top)/r.height-.5)*-7,ry=((e.clientX-r.left)/r.width-.5)*9;
      el.style.transform='perspective(900px) rotateX('+rx+'deg) rotateY('+ry+'deg) translateY(-6px)';});
    el.addEventListener('pointerleave',function(){el.style.transform='';});
  });

  // Page transition fade for internal navigation
  document.addEventListener('click',function(e){
    var a=e.target.closest('a');if(!a)return;
    var href=a.getAttribute('href')||'';
    if(e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;
    if(!href||href.charAt(0)==='#'||/^(mailto:|tel:|https?:\/\/)/.test(href))return;
    e.preventDefault();document.body.classList.add('page-out');
    setTimeout(function(){location.href=href;},320);
  });
})();

/* Theme toggle */
(function(){
  var btn=document.querySelector('[data-theme-toggle]');if(!btn)return;
  function apply(t){
    document.documentElement.dataset.theme=t;
    var light=t==='light';
    btn.querySelector('.theme-icon').textContent=light?'☾':'☀';
    btn.setAttribute('aria-pressed',light?'true':'false');
    btn.setAttribute('aria-label',light?'Switch to dark navy theme':'Switch to light theme');
    var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',light?'#F8F7F4':'#101C32');
  }
  apply(document.documentElement.dataset.theme==='light'?'light':'dark');
  btn.addEventListener('click',function(){
    var next=document.documentElement.dataset.theme==='light'?'dark':'light';
    apply(next);try{localStorage.setItem('ugratara-theme',next)}catch(e){}
  });
})();
