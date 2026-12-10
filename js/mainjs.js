(function(){
  var d=document,root=d.documentElement,rm=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function safe(fn){try{return fn()}catch(e){}}

  /* year */
  d.getElementById('year').textContent=new Date().getFullYear();

  /* theme */
  var themeBtn=d.getElementById('theme');
  function setTheme(t){root.setAttribute('data-theme',t);themeBtn.textContent=t==='dark'?'☾':'☀';
    var m=d.querySelector('meta[name=theme-color]');if(m)m.content=t==='dark'?'#080B0C':'#F3F6F4';safe(function(){localStorage.setItem('lb-theme',t)})}
  setTheme(safe(function(){return localStorage.getItem('lb-theme')})||'dark');
  themeBtn.addEventListener('click',function(){setTheme(root.getAttribute('data-theme')==='dark'?'light':'dark')});

  /* language */
  var langBtn=d.getElementById('lang'),els=d.querySelectorAll('[data-en]');
  els.forEach(function(el){el.setAttribute('data-es',el.innerHTML)});
  function setLang(l){
    els.forEach(function(el){el.innerHTML=el.getAttribute(l==='en'?'data-en':'data-es')});
    root.lang=l;langBtn.textContent=l==='en'?'ES':'EN';
    d.title=l==='en'?'Lluc Barruguer · Video game & XR development':'Lluc Barruguer · Desarrollo de videojuegos y XR';
    safe(function(){localStorage.setItem('lb-lang',l)})}
  var saved=safe(function(){return localStorage.getItem('lb-lang')});
  if(!saved&&(navigator.language||'').toLowerCase().indexOf('es')!==0&&(navigator.language||'').toLowerCase().indexOf('ca')!==0)saved='en';
  if(saved==='en')setLang('en');
  langBtn.addEventListener('click',function(){setLang(root.lang==='en'?'es':'en')});

  /* mobile menu */
  var menu=d.getElementById('menu'),mb=d.getElementById('menuBtn');
  mb.addEventListener('click',function(){var o=menu.classList.toggle('open');mb.setAttribute('aria-expanded',o)});
  menu.addEventListener('click',function(e){if(e.target.tagName==='A'){menu.classList.remove('open');mb.setAttribute('aria-expanded',false)}});

  /* reveal */
  var rv=d.querySelectorAll('.rv,.label');
  if('IntersectionObserver' in window&&!rm){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    rv.forEach(function(el){io.observe(el)});
  }else rv.forEach(function(el){el.classList.add('in')});

  /* active section */
  var links={};d.querySelectorAll('.menu a').forEach(function(a){links[a.getAttribute('href').slice(1)]=a});
  if('IntersectionObserver' in window){
    var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){Object.keys(links).forEach(function(k){links[k].classList.toggle('active',k===e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
    Object.keys(links).forEach(function(k){var s=d.getElementById(k);if(s)so.observe(s)});
  }

  /* spotlight on tiles */
  d.querySelectorAll('.glow').forEach(function(t){
    t.addEventListener('pointermove',function(e){var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px')});
  });

  /* hero parallax */
  var floor=d.getElementById('floor'),glow=d.getElementById('glow');
  if(!rm&&matchMedia('(pointer:fine)').matches){
    d.querySelector('.hero').addEventListener('pointermove',function(e){
      var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);
      floor.style.setProperty('--px',(x*-8)+'px');
      glow.style.setProperty('--gx',(x*40)+'px');glow.style.setProperty('--gy',(y*30)+'px');
    });
  }

  /* ivy rail + progress */
  var svg=d.getElementById('ivy'),p=d.getElementById('ivyPath'),g=d.getElementById('ivyGhost'),bar=d.getElementById('progress'),len=1;
  function buildIvy(){
    var h=innerHeight,seg=240,x=20,dstr='M20 0',i=0;
    svg.setAttribute('viewBox','0 0 40 '+h);
    for(var y=0;y<h;y+=seg,i++){
      var nx=i%2?32:8,y1=y+seg*.4,y2=y+seg*.7,ye=y+seg;
      dstr+=' C '+x+' '+y1+', '+nx+' '+y2+', '+(i%2?8:32)+' '+ye;
      x=(i%2?8:32);
    }
    p.setAttribute('d',dstr);g.setAttribute('d',dstr);
    len=p.getTotalLength();p.style.strokeDasharray=len;
  }
  var tick=false;
  function update(){
    tick=false;
    var max=d.documentElement.scrollHeight-innerHeight,pr=max>0?Math.min(1,Math.max(0,scrollY/max)):0;
    bar.style.transform='scaleX('+pr+')';
    p.style.strokeDashoffset=rm?0:len*(1-pr);
  }
  buildIvy();update();
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(update)}},{passive:true});
  addEventListener('resize',function(){buildIvy();update()});

  /* timeline nodes */
  d.querySelectorAll('.tl li').forEach(function(li){if(rm)li.classList.add('in')});

  /* contact */
  var user='llucbafar',host='gmail.com',addr=user+'@'+host;
  d.getElementById('mailBtn').href='mailto:'+addr;
  var toast=d.getElementById('toast');
  d.getElementById('copyBtn').addEventListener('click',function(){
    function ok(){toast.classList.add('show');setTimeout(function(){toast.classList.remove('show')},1800)}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(addr).then(ok,function(){})}
    else{var t=d.createElement('textarea');t.value=addr;d.body.appendChild(t);t.select();safe(function(){d.execCommand('copy')});d.body.removeChild(t);ok()}
  });
})();
