// Google-meting (GA4 + Google Ads), alleen na toestemming.
// Vul hieronder de ID's in om het aan te zetten. Zolang ga4 en ads leeg zijn gebeurt er niets:
// geen cookiemelding, geen verzoek aan Google.
(function(){
var CFG={
  ga4:'G-DH80SDPHH8',                      // Google Analytics 4 (property Okuré)
  ads:'AW-18645489648',                    // Google Ads (account Okuré 201-732-4229)
  labels:{call:'ynkSCMmFwtUdEPCv7rpF',whatsapp:'uiDJCMyFwtUdEPCv7rpF',form:'pXYRCMaFwtUdEPCv7rpF'} // conversielabels uit Google Ads
};
if(self!==top||(!CFG.ga4&&!CFG.ads)) return;
var d=document,KEY='okure-toestemming',MAX=180*864e5,PHONE='31684505763';
var en=d.documentElement.lang.slice(0,2)==='en';
var TXT=en?{
  label:'Cookies',
  text:'May we use Google cookies to see whether our ads lead to calls and enquiries? What you enter in a form is never sent to Google.',
  yes:'Accept',no:'Decline',more:'Privacy',set:'Cookie settings'
}:{
  label:'Cookies',
  text:'Mogen we cookies van Google gebruiken om te zien of onze advertenties telefoontjes en aanvragen opleveren? Wat u in een formulier invult, gaat nooit naar Google.',
  yes:'Accepteren',no:'Weigeren',more:'Privacy',set:'Cookie-instellingen'
};
var on=false,bar=null,memo=null;

function read(){try{var c=JSON.parse(localStorage.getItem(KEY));if(c&&Date.now()-c.t<MAX)return c.v}catch(e){}return memo}
function save(v){memo=v;try{localStorage.setItem(KEY,JSON.stringify({v:v,t:Date.now()}))}catch(e){}}

window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments)}

function start(){
  if(on) return; on=true;
  gtag('consent','default',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'denied'});
  gtag('set',{allow_google_signals:false,allow_ad_personalization_signals:false});
  gtag('js',new Date());
  if(CFG.ga4) gtag('config',CFG.ga4);
  if(CFG.ads) gtag('config',CFG.ads);
  var s=d.createElement('script');s.async=true;
  s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(CFG.ga4||CFG.ads);
  d.head.appendChild(s);
}
function hit(event,kind){
  if(!on) return;
  if(CFG.ga4) gtag('event',event,{send_to:CFG.ga4});
  if(CFG.ads&&CFG.labels[kind]) gtag('event','conversion',{send_to:CFG.ads+'/'+CFG.labels[kind]});
}

// --- wat telt: bellen, WhatsApp en een verzonden aanvraag (geen sollicitaties)
d.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[href]');if(!a) return;
  var h=a.getAttribute('href');
  if(h.indexOf('tel:')===0&&h.indexOf(PHONE)>-1) hit('bel_klik','call');
  else if(h.indexOf('wa.me/'+PHONE)>-1) hit('whatsapp_klik','whatsapp');
},true);
d.addEventListener('okure:verzonden',function(e){if(e.detail!=='sollicitatie') hit('formulier_verzonden','form')});

// --- cookies van Google weghalen als iemand de toestemming intrekt
function wipe(){
  d.cookie.split(';').forEach(function(c){
    var n=c.split('=')[0].trim();if(!/^(_ga|_gcl|_gid|_gat)/.test(n)) return;
    var root=location.hostname.split('.').slice(-2).join('.');
    ['','; domain='+location.hostname,'; domain=.'+root].forEach(function(x){d.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+x});
  });
}
var foot=d.querySelector('footer'),priv=foot&&foot.querySelector('a[href*="privacy"]');
function close(){if(bar){bar.remove();bar=null}}
function choose(v){
  save(v);close();
  if(v==='ja') start();
  else{wipe();if(on) location.reload()}
}
function show(focus){
  if(bar) return;
  bar=d.createElement('div');bar.className='ck';bar.setAttribute('role','region');bar.setAttribute('aria-label',TXT.label);
  var p=d.createElement('p');p.textContent=TXT.text+' ';
  if(priv){var a=d.createElement('a');a.href=priv.getAttribute('href');a.textContent=TXT.more;p.appendChild(a)}
  var w=d.createElement('div');w.className='ck-b';
  [['nee',TXT.no],['ja',TXT.yes]].forEach(function(x){
    var b=d.createElement('button');b.type='button';b.textContent=x[1];
    b.addEventListener('click',function(){choose(x[0])});w.appendChild(b)});
  bar.appendChild(p);bar.appendChild(w);
  var first=d.querySelector('.skip');d.body.insertBefore(bar,first?first.nextSibling:d.body.firstChild);
  if(focus) w.firstChild.focus();
}
if(priv){
  var set=d.createElement('button');set.type='button';set.className='ck-set';set.textContent=TXT.set;
  set.addEventListener('click',function(){show(true)});
  priv.insertAdjacentElement('afterend',set);
}
var c=read();
if(c==='ja') start(); else if(c!=='nee') show(false);
})();
