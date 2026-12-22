(function(){
var d=document,r=d.documentElement;
// --- anti-clickjacking: GitHub Pages cannot send frame-ancestors / X-Frame-Options,
// so refuse to render inside another site's frame and break out to the real page.
if(self!==top){r.style.display='none';try{top.location.replace(self.location.href)}catch(e){}return}
r.classList.add('js');
var cs=getComputedStyle(r),T=function(n){return cs.getPropertyValue(n).trim()};
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function mix(a,b,t){var x=parseInt(a.slice(1),16),y=parseInt(b.slice(1),16);var c=[16,8,0].map(function(s){return Math.round(((x>>s)&255)*(1-t)+((y>>s)&255)*t)});return 'rgb('+c.join(',')+')'}
function clamp(v){return Math.max(0,Math.min(1,v))}

// --- street scene: windows go out, one stays lit
var scene=d.querySelector('.scene'),stage=d.querySelector('.stage'),houses=d.querySelector('.street .houses');
var wins=[].slice.call(d.querySelectorAll('.street .win:not(#ours)'));
var ours=d.getElementById('ours');
var intro=0;
function paint(p){
  stage.style.setProperty('--sky-top',mix(T('--dusk-top'),T('--night-top'),p));
  stage.style.setProperty('--sky',mix(T('--dusk-bottom'),T('--night-bottom'),p));
  stage.style.setProperty('--stars',clamp((p-.35)/.5));
  stage.style.setProperty('--moon',clamp(p*1.2));
  stage.style.setProperty('--glow',clamp((p-.45)/.4));
  stage.style.setProperty('--p',p);
  if(houses) houses.style.filter='brightness('+(1-p*.6)+')';
  wins.forEach(function(w){var o=+w.dataset.o;w.style.fill=p>o?T('--win-off'):T('--win-on')});
  if(ours) ours.style.fill=T('--win-ours');
}
function sceneP(){
  if(!scene) return 0;
  var rect=scene.getBoundingClientRect(),total=scene.offsetHeight-innerHeight;
  return clamp(-rect.top/Math.max(total,1));
}
if(stage){
  if(reduce){paint(1)}
  else{
    var start=null;
    (function tick(ts){ if(!start)start=ts; intro=clamp((ts-start)/2600)*.3; paint(Math.max(intro,sceneP())); if(intro<.3) requestAnimationFrame(tick)})(performance.now());
    addEventListener('scroll',function(){requestAnimationFrame(function(){paint(Math.max(intro,sceneP()))})},{passive:true});
  }
}

var hd=d.querySelector('.hd');
// --- menu (opens from the header, closes on Escape, outside tap or link)
var mb=d.querySelector('.menu'),mn=d.getElementById('mnav');
function setMenu(open){if(!mb||!mn)return;mn.hidden=!open;mb.setAttribute('aria-expanded',open);
  var p=mb.querySelector('path');if(p)p.setAttribute('d',open?'M6 6l12 12M18 6L6 18':'M4 8h16M4 16h16');
  if(open)hd.classList.add('solid');else hdState()}
if(mb&&mn){mb.addEventListener('click',function(){setMenu(mn.hidden)});
 mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){setMenu(false)})});
 d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!mn.hidden){setMenu(false);mb.focus()}});
 d.addEventListener('click',function(e){if(!mn.hidden&&!hd.contains(e.target))setMenu(false)});
 addEventListener('resize',function(){if(innerWidth>=1180&&!mn.hidden)setMenu(false)})}
// --- header solid after the scene
function hdState(){if(!hd)return;if(!scene||(mn&&!mn.hidden)){hd.classList.add('solid');return}hd.classList.toggle('solid',scrollY>scene.offsetHeight-80)}
addEventListener('scroll',hdState,{passive:true});hdState();

// --- hours: pinned sideways scroll on wide screens
var hrs=d.querySelector('.hours'),track=d.querySelector('.track');
function setupHours(){
  if(!hrs||!track) return;
  var wide=innerWidth>=900&&!reduce;
  hrs.classList.toggle('pinned',wide);
  if(!wide){track.style.removeProperty('--tx');return}
  var dist=Math.max(0,track.scrollWidth-innerWidth+40);
  hrs.style.setProperty('--hh',(innerHeight+dist)+'px');
  hrs._dist=dist;
}
function moveHours(){
  if(!hrs||!hrs.classList.contains('pinned')) return;
  var rect=hrs.getBoundingClientRect(),total=hrs.offsetHeight-innerHeight;
  var q=clamp(-rect.top/Math.max(total,1));
  track.style.setProperty('--tx',(-q*hrs._dist)+'px');
}
setupHours();addEventListener('resize',function(){setupHours();moveHours()});
addEventListener('scroll',function(){requestAnimationFrame(moveHours)},{passive:true});
d.querySelectorAll('.hnav button').forEach(function(b){b.addEventListener('click',function(){track.scrollBy({left:(+b.dataset.dir)*track.querySelector('.hcard').offsetWidth,behavior:reduce?'auto':'smooth'})})});

// --- reveal (sides only)
var rv=d.querySelectorAll('.rv');
if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -10% 0px'});rv.forEach(function(e){io.observe(e)})}else rv.forEach(function(e){e.classList.add('in')});

// --- back to top
var tt=d.querySelector('.totop');
addEventListener('scroll',function(){tt.classList.toggle('show',scrollY>innerHeight)},{passive:true});
tt.addEventListener('click',function(){scrollTo({top:0,behavior:reduce?'auto':'smooth'});var t=d.getElementById('top');if(t)t.focus({preventScroll:true})});

// --- dropdown navigation (click/tap, hover on desktop, Escape, outside click)
var dds=[].slice.call(d.querySelectorAll('.dd'));
function closeDD(ex){dds.forEach(function(x){if(x!==ex){x.classList.remove('open');var b=x.querySelector('button');if(b)b.setAttribute('aria-expanded','false')}})}
dds.forEach(function(dd){var btn=dd.querySelector('button'),t;
  btn.addEventListener('click',function(e){e.stopPropagation();var o=!(dd.classList.contains('open')&&dd.dataset.via==='click');dd.dataset.via=o?'click':'';closeDD(dd);dd.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)});
  if(matchMedia('(hover:hover)').matches){
    dd.addEventListener('mouseenter',function(){clearTimeout(t);closeDD(dd);if(!dd.classList.contains('open'))dd.dataset.via='hover';dd.classList.add('open');btn.setAttribute('aria-expanded','true')});
    dd.addEventListener('mouseleave',function(){t=setTimeout(function(){dd.dataset.via='';dd.classList.remove('open');btn.setAttribute('aria-expanded','false')},160)});
  }
  dd.addEventListener('focusout',function(e){if(!dd.contains(e.relatedTarget)){dd.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
});
d.addEventListener('click',function(e){if(!e.target.closest('.dd'))closeDD()});
d.addEventListener('keydown',function(e){if(e.key==='Escape'&&dds.some(function(x){return x.classList.contains('open')})){var o=dds.filter(function(x){return x.classList.contains('open')})[0];closeDD();o.querySelector('button').focus()}});

// --- forms: send to Branch's form relay; if that fails, offer phone/WhatsApp or the email fallback
function collect(f){var data={},lines=[],seen={};
  [].forEach.call(f.elements,function(el){if(!el.name||seen[el.name]||el.type==='file')return;seen[el.name]=1;
    if(el.type==='radio'){var c=f.querySelector('input[name="'+el.name+'"]:checked');if(c){data[el.name]=c.value;lines.push(c.value)}return}
    var v=String(el.value).slice(0,+el.getAttribute('maxlength')||1500);data[el.name]=v;
    if(el.name==='website')return;
    var lab=el.closest('label');var name=lab?lab.childNodes[0].textContent.trim():el.name;
    if(v)lines.push(name+': '+v)});
  return {data:data,lines:lines}}
function mailFallback(f){var c=collect(f);
  location.href='mailto:'+f.dataset.mail+'?subject='+encodeURIComponent(f.dataset.subject)+'&body='+encodeURIComponent(c.lines.join('\n'))}
d.querySelectorAll('form.form').forEach(function(f){
  var ok=f.querySelector('.ok'),err=f.querySelector('.senderr'),btn=f.querySelector('button[type="submit"]');
  var fb=f.querySelector('.mailfb');if(fb)fb.addEventListener('click',function(){mailFallback(f)});
  f.addEventListener('submit',function(e){
    if(f.getAttribute('action')&&f.getAttribute('action')!=='#')return;
    e.preventDefault();
    if(!f.dataset.endpoint||!window.fetch){mailFallback(f);return}
    var c=collect(f);c.data.form=f.dataset.form;c.data.lang=f.dataset.lang;c.data.page=location.pathname;
    var fi=f.querySelector('input[type="file"]'),file=fi&&fi.files&&fi.files[0];
    if(file&&(file.size>(+fi.dataset.max||4194304)||!/\.(pdf|docx?)$/i.test(file.name))){fi.setCustomValidity('x');fi.reportValidity();fi.setCustomValidity('');return}
    if(err)err.hidden=true;if(ok)ok.style.display='none';
    btn.disabled=true;btn.setAttribute('aria-busy','true');
    (file?new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1]||'')};r.onerror=rej;r.readAsDataURL(file)}):Promise.resolve(''))
      .then(function(b64){if(b64)c.data[fi.name]={name:file.name,data:b64};
        return fetch(f.dataset.endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(c.data)})})
      .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
      .then(function(res){if(!res||!res.success)throw new Error('fail');
        f.reset();if(ok){ok.style.display='block';ok.focus()}
        d.dispatchEvent(new CustomEvent('okure:verzonden',{detail:f.dataset.form}))})
      .catch(function(){if(err){err.hidden=false}else{mailFallback(f)}})
      .then(function(){btn.disabled=false;btn.removeAttribute('aria-busy')});
  });
});
})();
