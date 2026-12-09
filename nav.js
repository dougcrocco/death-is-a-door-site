/* Team workspace (team.html): when a tool is shown inside the workspace, hide its own menus and send links to other tools back to the workspace. Opened on its own, a page behaves exactly as before. */
(function(){
var H=null;try{if(window.parent!==window&&window.parent.__didadHub)H=window.parent.__didadHub;}catch(e){}
if(!H)return;
window.__didadInHub=true;
var de=document.documentElement;de.classList.add('in-hub');de.classList.remove('sn-pre');
new MutationObserver(function(){if(de.classList.contains('sn-pre'))de.classList.remove('sn-pre');}).observe(de,{attributes:true,attributeFilter:['class']});
var st=document.createElement('style');st.id='hub-embed-css';
st.textContent='html.in-hub [data-sidenav],html.in-hub [data-sn-show],html.in-hub [data-topbar],html.in-hub [data-navbtn],html.in-hub [data-navlogo],html.in-hub nav[data-tabs],html.in-hub [data-snq],html.in-hub [data-mbar],html.in-hub [data-mx],html.in-hub [data-sn-scrim]{display:none !important}html.in-hub.in-hub body{padding-left:0 !important}html.in-hub.in-hub body::before{display:none !important}';
(document.head||de).appendChild(st);
document.addEventListener('click',function(e){
if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
if(a.target&&a.target!=='_self')return;
var raw=a.getAttribute('href')||'';if(!raw||/^(#|mailto:|tel:|javascript:)/i.test(raw))return;
var u;try{u=new URL(a.href,location.href);}catch(x){return;}
if(u.origin===location.origin&&u.pathname===location.pathname&&u.search===location.search)return;
var ok=false;try{ok=H.route(u.href);}catch(x){}
if(ok)e.preventDefault();
});
})();
/* Team password gate — internal pages only. Skipped for private ?p= links and inside the editor preview. */
(function(){
var LS;try{LS=window.localStorage;}catch(e){return;}
if(/[?&]p=/.test(location.search))return;
try{if(window.top!==window)return;}catch(e){return;}
var URL='https://script.google.com/macros/s/AKfycbxFcWwhdD7p_ik8z8d4CxQK38QbWZ8na921Riq3deBbDcswPMJPL_MFHpkR5TZmkV6hPg/exec';
var DAYS=7,t=+LS.getItem('didad-pass-ts')||0;
if(LS.getItem('didad-pass')&&t&&Date.now()-t<DAYS*864e5)return;
var hide=document.createElement('style');hide.id='didad-gate-css';hide.textContent='html.didad-locked body>*:not(#didad-gate){visibility:hidden!important}html.didad-locked,html.didad-locked body{overflow:hidden!important;background:#0d0c0b!important}';
document.documentElement.classList.add('didad-locked');(document.head||document.documentElement).appendChild(hide);
var M="font-family:'Space Mono',monospace;",G="font-family:'EB Garamond',Georgia,serif;";
var lbl=M+"font-size:10px;letter-spacing:0.16em;text-transform:uppercase;color:#8f887c;";
var inp="background:#0d0c0b;color:#f0eadd;border:1px solid #6d675c;font-size:16px;padding:10px;outline:none;width:100%;box-sizing:border-box;border-radius:0;";
function build(){
if(document.getElementById('didad-gate'))return;
var w=document.createElement('div');w.id='didad-gate';w.setAttribute('data-noprint','');
w.style.cssText='position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;background:#0d0c0b;visibility:visible;';
w.innerHTML='<form style="width:min(100%,400px);background:#16150f;border:1px solid #6d675c;padding:26px;display:flex;flex-direction:column;gap:16px;box-sizing:border-box;box-shadow:0 18px 48px rgba(0,0,0,0.5);">'
+'<div style="display:flex;flex-direction:column;gap:6px;"><span style="'+M+'font-size:10px;letter-spacing:0.18em;text-transform:uppercase;color:#7fa39b;">Death Is a Door · CC Jasper</span>'
+'<span style="font-family:\'Cormorant Garamond\',Georgia,serif;font-weight:300;font-size:30px;line-height:1.1;color:#f0eadd;">Team sign-in</span>'
+'<span style="'+G+'font-size:15px;line-height:1.4;color:#c4bcae;">These pages are for the exhibition team. Enter your name and the team password — you’ll stay signed in on this browser for 7 days.</span></div>'
+'<label style="display:flex;flex-direction:column;gap:6px;"><span style="'+lbl+'">Your name</span><input name="n" autocomplete="name" style="'+inp+G+'"></label>'
+'<label style="display:flex;flex-direction:column;gap:6px;"><span style="'+lbl+'">Team password</span><input name="p" type="password" autocomplete="current-password" style="'+inp+M+'font-size:14px;"></label>'
+'<div data-err style="display:none;'+G+'font-size:14px;color:#e0614f;"></div>'
+'<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:4px;"><a href="./index.html" style="'+M+'font-size:10.5px;letter-spacing:0.12em;text-transform:uppercase;color:#8f887c;text-decoration:none;">← Public site</a>'
+'<button type="submit" style="background:#7fa39b;color:#0d0c0b;border:1px solid #7fa39b;'+M+'font-size:10.5px;letter-spacing:0.12em;text-transform:uppercase;padding:10px 16px;cursor:pointer;">Sign in</button></div></form>';
document.body.appendChild(w);
var f=w.querySelector('form'),n=f.n,p=f.p,err=w.querySelector('[data-err]'),btn=f.querySelector('button');
if(/\/agreements\//.test(location.pathname))w.querySelector('a').setAttribute('href','../site/index.html');
n.value=LS.getItem('didad-who')||'';setTimeout(function(){(n.value?p:n).focus();},50);
function say(m){err.textContent=m;err.style.display=m?'':'none';}
f.addEventListener('submit',function(e){e.preventDefault();var nv=n.value.trim(),pv=p.value.trim();
if(!nv){say('Please enter your name.');n.focus();return;}if(!pv){say('Please enter the team password.');p.focus();return;}
say('');btn.disabled=true;btn.textContent='Checking…';
fetch(URL,{method:'POST',body:JSON.stringify({key:'didad-gate-signin',value:{ts:Date.now()},by:nv,page:'sign-in',log:[],pass:pv})}).then(function(r){return r.json();}).then(function(j){
if(j&&j.ok===false){btn.disabled=false;btn.textContent='Sign in';say(j.error==='auth'?'That password didn’t work.':'Couldn’t check the password — try again.');p.select();return;}
var S=Storage.prototype.setItem;S.call(LS,'didad-who',nv);S.call(LS,'didad-pass',pv);S.call(LS,'didad-pass-ts',String(Date.now()));location.reload();
}).catch(function(){btn.disabled=false;btn.textContent='Sign in';say('Couldn’t reach the server — check your connection and try again.');});});
}
if(document.body)build();else document.addEventListener('DOMContentLoaded',build);
})();

(function(){if(window.__didadHubPage)return;try{window.__uz=parseFloat(localStorage.getItem('didad-doczoom'))||1;}catch(e){window.__uz=1;}
var STEPS=[0.5,0.67,0.8,1,1.25,1.5,2];var M="font-family:'Space Mono',monospace;";
function has(){return !!document.querySelector('doc-page,[data-hasdoc]');}
function css(){if(document.getElementById('zm-css'))return;var s=document.createElement('style');s.id='zm-css';s.textContent="[data-zoomctl]{position:fixed;left:16px;bottom:16px;z-index:80;display:flex;align-items:stretch;background:#0d0c0b;border:1px solid #3a3630;box-shadow:0 6px 18px rgba(0,0,0,0.35);"+M+"font-size:11px;letter-spacing:0.08em;color:#e9e3d6}[data-zoomctl] button{"+M+"font-size:12px;background:transparent;color:#e9e3d6;border:none;cursor:pointer;padding:8px 11px;min-width:34px}[data-zoomctl] button:hover{background:#24211c;color:#7fa39b}[data-zoomctl] [data-zl]{min-width:58px;font-size:10.5px;letter-spacing:0.1em;text-transform:uppercase;border-left:1px solid #2a2722;border-right:1px solid #2a2722}@media screen and (min-width:981px){html.has-sidenav [data-zoomctl],html.sn-pre [data-zoomctl]{left:178px}}@media print{[data-zoomctl]{display:none !important}}";document.head.appendChild(s);}
var el=null;
function set(z){window.__uz=z;try{localStorage.setItem('didad-doczoom',String(z));}catch(e){}window.dispatchEvent(new Event('resize'));lab();}
function lab(){if(!el)return;el.querySelector('[data-zl]').textContent=Math.abs(window.__uz-1)<0.01?'Fit':Math.round(window.__uz*100)+'%';}
function step(d){var i=STEPS.findIndex(function(s){return Math.abs(s-window.__uz)<0.01;});if(i<0)i=3;i=Math.max(0,Math.min(STEPS.length-1,i+d));set(STEPS[i]);}
function build(){css();el=document.createElement('div');el.setAttribute('data-zoomctl','');el.setAttribute('data-noprint','');el.innerHTML='<button type="button" aria-label="Zoom out" title="Zoom out">−</button><button type="button" data-zl="" title="Fit to window">Fit</button><button type="button" aria-label="Zoom in" title="Zoom in">+</button>';var b=el.querySelectorAll('button');b[0].onclick=function(){step(-1);};b[1].onclick=function(){set(1);};b[2].onclick=function(){step(1);};document.body.appendChild(el);lab();}
setInterval(function(){var h=has();if(h&&!el)build();if(el)el.style.display=h?'':'none';},400);
if(window.__uz!==1)setTimeout(function(){window.dispatchEvent(new Event('resize'));},300);
})();
(function(){if(window.__didadHubPage||window.__didadInHub)return;
var GROUPS=[['Prepare',['consignments','checklist','catalog']],['Install',['shipping','install','walkthrough']],['Press',['outreach','submissions','press kit','images','events']],['Sell',['offers']],['Team',['contacts','rsvps','emails']]];
var LABEL={'consignments':'Consignments','checklist':'Checklist','catalog':'Catalog','shipping':'Shipping','install':'Install Planner','walkthrough':'Walkthrough','outreach':'Outreach','press kit':'Press kit','images':'Images','events':'Events','offers':'Offers','desk':'Desk','contacts':'Contacts','rsvps':'RSVPs','emails':'Emails','submissions':'Submissions'};
var ARTISTS=['Aramis Gutierrez','Benjamin Cowan','Charlie Goering','Doug Crocco','Ellen R Hanson','Henry Swanson','Kenny Curwood','L','Megan Lindeman','Meredith Sellers','Pandele Radu','Srijon Chowdhury','Tom DeLaney','unitedfutures'];
var M="font-family:'Space Mono',monospace;";
function norm(s){s=(s||'').replace(/[\u2190\u2197\u2302]/g,'').trim().toLowerCase();return s==='press tracker'?'outreach':s;}
function css(){if(document.getElementById('sn-css'))return;var st=document.createElement('style');st.id='sn-css';st.textContent=
"[data-sidenav]{display:none;position:fixed;top:0;left:0;bottom:0;width:162px;box-sizing:border-box;z-index:70;background:#0d0c0b;border-right:1px solid #2a2722;padding:22px 16px 18px;flex-direction:column;gap:18px;overflow-y:auto;"+M+"}"+
"[data-sidenav]{scrollbar-width:none;-ms-overflow-style:none}[data-sidenav]::-webkit-scrollbar{display:none;width:0;height:0}"+
"[data-sidenav] img{display:block;height:14px;width:auto;margin:0 0 4px 2px}"+
"[data-sn-item]{display:flex;align-items:center;justify-content:space-between;font-family:'EB Garamond',serif;font-size:15px;line-height:1.25;color:#e9e3d6;text-decoration:none;padding:5px 8px;border:1px solid transparent}"+
"[data-sn-item]:hover{color:#7fa39b;background:#16150f}[data-sn-item][data-cur]{background:#e9e3d6;color:#0d0c0b}"+
"[data-sn-desk]{"+M+"font-size:10px !important;letter-spacing:0.12em;text-transform:uppercase;border-color:#3a3630 !important;padding:9px 8px !important}"+
"[data-sn-h]{font-size:8.5px;letter-spacing:0.2em;text-transform:uppercase;color:#6d675c;padding:0 8px 6px}"+
"[data-sn-search]{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;box-sizing:border-box;"+M+"font-size:10px;color:#8f887c;background:#16150f;border:1px solid #3a3630;padding:9px 8px;cursor:pointer;text-align:left}"+
"[data-sn-search]:hover{border-color:#7fa39b;color:#e9e3d6}"+
"[data-sn-live]{margin-top:auto;padding-top:14px !important;"+M+"font-size:9.5px;letter-spacing:0.12em;text-transform:uppercase;color:#7fa39b;text-decoration:none;padding:6px 9px}[data-sn-live]:hover{color:#e9e3d6}"+
"[data-snq]{display:none}"+
"html.sn-anim [data-sidenav]{transition:transform .26s cubic-bezier(.2,.7,.2,1)}html.sn-anim body{transition:padding-left .26s cubic-bezier(.2,.7,.2,1)}html.sn-sliding [data-sidenav]{transform:translateX(-100%)}@media (min-width:981px){html.sn-sliding.has-sidenav body{padding-left:0 !important}}"+
"[data-sn-lrow]{display:flex;align-items:center;justify-content:space-between;gap:8px}[data-sn-hide]{display:none}@media (min-width:981px){html.has-sidenav [data-sn-hide]{display:flex;align-items:center;justify-content:center;position:fixed;top:16px;left:162px;z-index:71;width:22px;height:26px;box-sizing:border-box;font-family:'Space Mono',monospace;font-size:14px;line-height:1;color:#8f887c;background:#0d0c0b;border:1px solid #2a2722;border-left:none;cursor:pointer;padding:0;transition:left .26s cubic-bezier(.2,.7,.2,1),opacity .2s}html.has-sidenav [data-sn-hide]:hover{color:#e9e3d6;border-color:#3a3630}html.sn-sliding [data-sn-hide]{left:0;opacity:0}}"+
"[data-sn-show]{display:none}@media (min-width:981px){html.sn-hidden [data-sn-show]{display:flex;align-items:center;gap:12px;position:fixed;top:0;left:0;background:#0d0c0b;height:56px;padding:0 clamp(14px,3vw,32px);box-sizing:border-box;z-index:61;pointer-events:none}html.sn-hidden [data-sn-show]>*{pointer-events:auto}html.sn-hidden [data-topbar]{position:sticky !important;top:0 !important;z-index:60 !important;background:#0d0c0b !important;padding-left:clamp(170px,14vw,210px) !important;min-height:56px;box-sizing:border-box}html.sn-hidden body{padding-top:0}html.sn-hidden [data-sn-show] img{display:block;height:16px;width:auto}html.sn-hidden [data-sn-show] button{display:flex;align-items:center;justify-content:center;width:24px;height:24px;padding:0;font-family:'Space Mono',monospace;font-size:14px;line-height:1;color:#8f887c;background:transparent;border:1px solid #2a2722;cursor:pointer}html.sn-hidden [data-sn-show] button:hover{color:#e9e3d6;border-color:#3a3630}html.has-sidenav [data-sn-show]{display:none !important}html.sn-hidden [data-navlogo]{display:none !important}html.sn-hidden nav[data-tabs],html.sn-hidden [data-navbtn],html.sn-hidden [data-livelink],html.sn-hidden [data-snq]{display:none !important}html.sn-hidden [data-topbar]{justify-content:flex-start !important;align-items:center !important;gap:12px !important;padding-top:14px !important;padding-bottom:14px !important}html.sn-hidden [data-navlogo]~[data-navlogo]{display:none !important}html.sn-hidden [data-topbar] [data-sn-show]{margin:0}}"+
"@media (min-width:981px){html.has-sidenav body{padding-left:162px !important}html.has-sidenav [data-sidenav]{display:flex}html.has-sidenav nav[data-tabs],html.has-sidenav [data-navlogo],html.has-sidenav [data-navbtn]{display:none !important}html.has-sidenav [data-topbar]:not(:has(> :not(nav):not([data-navlogo]):not([data-navbtn]):not([data-livelink]):not([data-snq]):not(script):not(style))){display:none !important}}"+
"@media (max-width:980px){[data-snq]{display:flex;align-items:center;flex:0 0 auto;"+M+"font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#e9e3d6;background:#16150f;border:1px solid #3a3630;padding:12px 12px;cursor:pointer;margin-left:auto}[data-snq]+[data-navbtn]{margin-left:6px !important}}"+
"@media print{[data-sidenav],[data-snpal]{display:none !important}html.has-sidenav body{padding-left:0 !important}}"+
"[data-snpal]{position:fixed;inset:0;z-index:200;background:rgba(0,0,0,0.6);display:flex;justify-content:center;align-items:flex-start;padding-top:12vh}"+
"[data-snpal]>div{width:min(540px,92vw);background:#16150f;border:1px solid #3a3630;box-shadow:0 18px 40px rgba(0,0,0,0.6);"+M+"}"+
"[data-snpal] input{width:100%;box-sizing:border-box;"+M+"font-size:13px;padding:14px 16px;background:#0d0c0b;color:#e9e3d6;border:none;border-bottom:1px solid #2a2722;outline:none}"+
"[data-snpal] ul{list-style:none;margin:0;padding:6px 0;max-height:52vh;overflow-y:auto}"+
"[data-snpal] li{display:flex;gap:14px;align-items:baseline;padding:9px 16px;cursor:pointer;font-size:11px;color:#e9e3d6}"+
"[data-snpal] li[data-on]{background:#24211c}[data-snpal] li span:first-child{width:64px;flex:0 0 64px;font-size:9px;letter-spacing:0.14em;text-transform:uppercase;color:#6d675c}"+
"[data-snpal] .ft{display:flex;justify-content:space-between;padding:8px 16px;border-top:1px solid #2a2722;font-size:9.5px;color:#6d675c}";
document.head.appendChild(st);}
var links={},nav=null;
function collect(){nav=document.querySelector('nav[data-tabs]');if(!nav)return false;links={};nav.querySelectorAll('a').forEach(function(a){var k=norm(a.textContent);if(k&&!links[k])links[k]=a;});if(!links['images']&&links['desk']){var ic=document.createElement('a');var idh=links['desk'].getAttribute('href')||'desk.html';ic.setAttribute('href',idh.replace(/desk\.html.*$/,'image-bank.html'));ic.textContent='Images';ic.setAttribute('style',links['desk'].nextElementSibling?links['desk'].nextElementSibling.getAttribute('style')||'':'');var ilm=nav.querySelector('[data-livemenu]');nav.insertBefore(ic,ilm||null);links['images']=ic;}if(!links['contacts']&&links['desk']){var c=document.createElement('a');var dh=links['desk'].getAttribute('href')||'desk.html';c.setAttribute('href',dh.replace(/desk\.html.*$/,'contacts.html'));c.textContent='Contacts';c.setAttribute('style',links['desk'].nextElementSibling?links['desk'].nextElementSibling.getAttribute('style')||'':'');c.setAttribute('data-sn-synth','');var lm=nav.querySelector('[data-livemenu]');nav.insertBefore(c,lm||null);links['contacts']=c;}if(!links['rsvps']&&links['desk']){var rv=document.createElement('a');var rdh=links['desk'].getAttribute('href')||'desk.html';rv.setAttribute('href',rdh.replace(/desk\.html.*$/,'rsvps.html'));rv.textContent='RSVPs';rv.setAttribute('style',links['desk'].nextElementSibling?links['desk'].nextElementSibling.getAttribute('style')||'':'');rv.setAttribute('data-sn-synth','');var rlm=nav.querySelector('[data-livemenu]');nav.insertBefore(rv,rlm||null);links['rsvps']=rv;}if(!links['emails']&&links['desk']){var em=document.createElement('a');var edh=links['desk'].getAttribute('href')||'desk.html';em.setAttribute('href',edh.replace(/desk\.html.*$/,'emails.html'));em.textContent='Emails';em.setAttribute('style',links['desk'].nextElementSibling?links['desk'].nextElementSibling.getAttribute('style')||'':'');em.setAttribute('data-sn-synth','');var elm=nav.querySelector('[data-livemenu]');nav.insertBefore(em,elm||null);links['emails']=em;}if(!links['submissions']&&links['desk']){var sb=document.createElement('a');var sdh=links['desk'].getAttribute('href')||'desk.html';sb.setAttribute('href',sdh.replace(/desk\.html.*$/,'submissions.html'));sb.textContent='Submissions';sb.setAttribute('style',links['desk'].nextElementSibling?links['desk'].nextElementSibling.getAttribute('style')||'':'');sb.setAttribute('data-sn-synth','');var slm=nav.querySelector('[data-livemenu]');nav.insertBefore(sb,slm||null);links['submissions']=sb;}if(!links['install']&&links['shipping']){var ia=document.createElement('a');ia.setAttribute('href',(links['shipping'].getAttribute('href')||'shipping.html').replace(/shipping\.html/,'install.html'));if(links['shipping'].getAttribute('data-ag'))ia.setAttribute('data-ag','install.html');ia.textContent='Install';ia.setAttribute('style',links['shipping'].getAttribute('style')||'');ia.setAttribute('data-sn-synth','');links['shipping'].parentNode.insertBefore(ia,links['shipping'].nextSibling);links['install']=ia;}return true;}
function isCur(a){var p=location.pathname.split('/').pop()||'index.html';var raw=(a.getAttribute('data-ag')||a.getAttribute('href')||'');if(/^https?:/.test(raw))return false;var h=raw.split('#')[0].split('?')[0].split('/').pop();if(norm(a.textContent)==='walkthrough')return false;return h===p;}
function mk(a,label,extra){var c=a.cloneNode(false);c.removeAttribute('style');c.removeAttribute('class');c.textContent=label;c.setAttribute('data-sn-item','');if(extra)c.setAttribute(extra,'');if(isCur(a))c.setAttribute('data-cur','');return c;}
function buildSide(){if(document.querySelector('[data-sidenav]'))return;var s=document.createElement('aside');s.setAttribute('data-sidenav','');s.setAttribute('data-noprint','');
var lg=document.createElement('a');var d=links['desk'];if(d){lg=d.cloneNode(false);lg.removeAttribute('style');}else lg.href='desk.html';lg.title='Exhibition Desk';var im=document.createElement('img');var bl=document.querySelector('[data-navlogo] img,img[src*="ccj-logo-light"]');im.src=bl?bl.getAttribute('src'):'art/ccj-logo-light.png';im.alt='CC Jasper';lg.textContent='';lg.appendChild(im);s.appendChild(lg);
var sb=document.createElement('button');sb.type='button';sb.setAttribute('data-sn-search','');sb.innerHTML='<span>Jump to…</span><span>'+(/Mac|iP/.test(navigator.platform)?'⌘K':'Ctrl K')+'</span>';sb.onclick=openPal;s.appendChild(sb);
if(d)s.appendChild(mk(d,'⌂ Desk','data-sn-desk'));
GROUPS.forEach(function(g){var box=document.createElement('div');box.style.cssText='display:flex;flex-direction:column;gap:2px';var h=document.createElement('div');h.setAttribute('data-sn-h','');h.textContent=g[0];box.appendChild(h);var any=false;g[1].forEach(function(k){if(links[k]){box.appendChild(mk(links[k],LABEL[k]));any=true;}});if(any)s.appendChild(box);});
var lv=links['live site'];var l=lv?lv.cloneNode(false):document.createElement('a');if(!lv){l.href='https://dougcrocco.github.io/death-is-a-door-site/';l.target='_blank';l.rel='noopener';}l.removeAttribute('style');l.textContent='Exhibition site ↗';l.setAttribute('data-sn-live','');s.appendChild(l);
var hb=document.createElement('button');hb.type='button';hb.setAttribute('data-sn-hide','');hb.textContent='×';hb.title='Hide side menu';hb.setAttribute('aria-label','Hide side menu');hb.onclick=function(){snSet(true);};hb.setAttribute('data-noprint','');
document.body.appendChild(s);document.body.appendChild(hb);var sb2=document.createElement('div');sb2.setAttribute('data-sn-show','');sb2.setAttribute('data-noprint','');var sl=lg.cloneNode(true);sl.removeAttribute('data-sn-item');sb2.appendChild(sl);var spb=document.createElement('button');spb.type='button';spb.title='Show side menu';spb.setAttribute('aria-label','Show side menu');spb.textContent='+';spb.onclick=function(){snSet(false);};sb2.appendChild(spb);document.body.appendChild(sb2);
var hid=false;try{hid=localStorage.getItem('didad-sn-hidden')==='1';}catch(e){}snSet(hid,true);}
function snPlace(){var b=document.querySelector('[data-sn-show]');if(b&&b.parentNode!==document.body)document.body.appendChild(b);}
function snSet(h,init){snPlace();try{localStorage.setItem('didad-sn-hidden',h?'1':'0');}catch(e){}var de=document.documentElement;var fin=function(){window.dispatchEvent(new Event('resize'));};if(init||!window.matchMedia('(min-width:981px)').matches){de.classList.toggle('has-sidenav',!h);de.classList.toggle('sn-hidden',!!h);if(h)de.classList.remove('sn-pre');snPlace();setTimeout(fin,0);return;}if(h){de.classList.add('sn-anim','sn-sliding');de.classList.remove('sn-pre');setTimeout(function(){de.classList.remove('has-sidenav','sn-sliding','sn-anim');de.classList.add('sn-hidden');snPlace();fin();},260);}else{de.classList.remove('sn-hidden');snPlace();de.classList.add('has-sidenav','sn-sliding');void de.offsetWidth;de.classList.add('sn-anim');requestAnimationFrame(function(){de.classList.remove('sn-sliding');setTimeout(function(){de.classList.remove('sn-anim');fin();},270);});}}
function buildQ(){var b=document.querySelector('[data-navbtn]');if(!b||document.querySelector('[data-snq]'))return;var q=document.createElement('button');q.type='button';q.setAttribute('data-snq','');q.setAttribute('data-noprint','');q.setAttribute('aria-label','Jump to');q.textContent='⌕ Jump';q.onclick=openPal;b.parentNode.insertBefore(q,b);}
function entries(){var E=[];Object.keys(links).forEach(function(k){if(k==='live site')return;E.push({k:'Page',t:LABEL[k]||links[k].textContent.trim(),a:links[k]});});ARTISTS.forEach(function(n){E.push({k:'Artist',t:n+' — agreement',artist:n});});if(links['live site'])E.push({k:'Link',t:'Exhibition site ↗',a:links['live site']});return E;}
function go(e){if(e.a){e.a.click();return;}var c=links['consignments'];if(!c)return;var t=c.cloneNode(false);var q='?artist='+encodeURIComponent(e.artist);if(t.hasAttribute('data-ag'))t.setAttribute('data-ag',t.getAttribute('data-ag').split('?')[0]+q);t.setAttribute('href',(c.getAttribute('href')||'').split('?')[0]+q);t.style.display='none';document.body.appendChild(t);t.click();}
var pal=null;
function closePal(){if(pal){pal.remove();pal=null;}}
function openPal(){if(pal)return;collect();var E=entries();pal=document.createElement('div');pal.setAttribute('data-snpal','');pal.setAttribute('data-noprint','');pal.innerHTML='<div><input placeholder="Jump to a page or artist…" aria-label="Jump to"><ul></ul><div class="ft"><span>↑↓ to move · Enter to open</span><span>Esc to close</span></div></div>';document.body.appendChild(pal);
var inp=pal.querySelector('input'),ul=pal.querySelector('ul'),cur=0,shown=[];
function draw(){var v=inp.value.trim().toLowerCase();shown=E.filter(function(e){return !v||(e.t+' '+e.k).toLowerCase().indexOf(v)>=0;}).slice(0,12);if(cur>=shown.length)cur=0;ul.innerHTML='';shown.forEach(function(e,i){var li=document.createElement('li');if(i===cur)li.setAttribute('data-on','');li.innerHTML='<span></span><span></span>';li.children[0].textContent=e.k;li.children[1].textContent=e.t;li.onmouseenter=function(){cur=i;draw();};li.onclick=function(){closePal();go(e);};ul.appendChild(li);});if(!shown.length){var li=document.createElement('li');li.textContent='No matches';li.style.color='#6d675c';ul.appendChild(li);}}
inp.oninput=function(){cur=0;draw();};inp.onkeydown=function(ev){if(ev.key==='ArrowDown'){ev.preventDefault();cur=Math.min(cur+1,shown.length-1);draw();}else if(ev.key==='ArrowUp'){ev.preventDefault();cur=Math.max(cur-1,0);draw();}else if(ev.key==='Enter'){ev.preventDefault();var e=shown[cur];if(e){closePal();go(e);}}else if(ev.key==='Escape'){closePal();}};
pal.addEventListener('mousedown',function(ev){if(ev.target===pal)closePal();});draw();setTimeout(function(){inp.focus();},0);}
document.addEventListener('keydown',function(ev){if((ev.metaKey||ev.ctrlKey)&&(ev.key==='k'||ev.key==='K')){if(!document.querySelector('nav[data-tabs]'))return;ev.preventDefault();pal?closePal():openPal();}else if(ev.key==='Escape'&&pal){closePal();}});
css();var n=0,iv;function tick(){if(collect()){buildSide();buildQ();if(document.querySelector('[data-snq]')||++n>120){clearInterval(iv);}}else if(++n>160){clearInterval(iv);document.documentElement.classList.remove('sn-pre');}}tick();iv=setInterval(tick,50);if(document.querySelector('[data-sidenav]')&&!document.documentElement.classList.contains('sn-hidden'))document.documentElement.classList.add('has-sidenav');
})();
(function(){if(window.__didadHubPage||window.__didadInHub)return;var de=document.documentElement;
var st=document.createElement('style');st.id='sn-mob-css';st.textContent="@media screen and (max-width:980px){[data-topbar]{position:sticky !important;top:0 !important;z-index:60 !important;background:#0d0c0b !important}"+
"[data-sidenav]{display:flex !important;width:min(280px,84vw) !important;z-index:120 !important;transform:translateX(-102%);visibility:hidden;transition:transform .26s cubic-bezier(.2,.7,.2,1),visibility 0s linear .26s;box-shadow:none}"+
"html.sn-mob [data-sidenav]{transform:none;visibility:visible;transition:transform .26s cubic-bezier(.2,.7,.2,1);box-shadow:8px 0 30px rgba(0,0,0,0.5)}"+
"[data-sn-scrim]{position:fixed;inset:0;z-index:110;background:rgba(0,0,0,0.55);opacity:0;pointer-events:none;transition:opacity .2s}html.sn-mob [data-sn-scrim]{opacity:1;pointer-events:auto}html.sn-mob body{overflow:hidden}"+
"[data-sidenav] [data-sn-item]{padding-top:10px !important;padding-bottom:10px !important}[data-mnav]{display:none !important}}";
document.head.appendChild(st);
var sc=document.createElement('div');sc.setAttribute('data-sn-scrim','');sc.setAttribute('data-noprint','');document.body.appendChild(sc);
var mob=function(){return window.matchMedia('(max-width:980px)').matches;};
var close=function(){de.classList.remove('sn-mob');};
sc.addEventListener('click',close);
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-navbtn]');if(b&&mob()){e.preventDefault();e.stopImmediatePropagation();de.classList.toggle('sn-mob');return;}if(de.classList.contains('sn-mob')&&e.target.closest&&e.target.closest('[data-sidenav] a'))close();},true);
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
window.addEventListener('resize',function(){if(!mob())close();});
})();
(function(){if(window.__didadHubPage||window.__didadInHub)return;var de=document.documentElement;
var st=document.createElement('style');st.id='sn-mob2-css';st.textContent="[data-mbar],[data-mx]{display:none}@media screen and (max-width:980px){[data-topbar] [data-navbtn],[data-topbar] [data-snq],[data-topbar] [data-navlogo],[data-topbar] [data-livelink]{display:none !important}[data-topbar]{min-height:56px;box-sizing:border-box;padding-left:clamp(150px,40vw,190px) !important}"+
"[data-mbar]{display:flex;align-items:center;gap:12px;position:fixed;top:0;left:0;height:56px;padding:0 16px;box-sizing:border-box;z-index:62;background:#0d0c0b}[data-mbar] img{display:block;height:15px;width:auto}"+
"[data-mbar] button,[data-mx]{display:flex;align-items:center;justify-content:center;width:30px;height:30px;padding:0;font-family:'Space Mono',monospace;font-size:16px;line-height:1;color:#c4bcae;background:transparent;border:1px solid #3a3630;cursor:pointer}"+
"[data-mx]{position:fixed;top:13px;left:calc(min(280px,84vw) + 8px);z-index:125;background:#0d0c0b;opacity:0;pointer-events:none;transition:opacity .2s}html.sn-mob [data-mx]{display:flex;opacity:1;pointer-events:auto}html.sn-mob [data-mbar] button{visibility:hidden}}"+
"@media print{[data-mbar],[data-mx]{display:none !important}}";document.head.appendChild(st);
var b=document.createElement('div');b.setAttribute('data-mbar','');b.setAttribute('data-noprint','');
var a=document.createElement('a');a.href=(document.querySelector('[data-sidenav] a[href]')||{}).href||'desk.html';var im=document.createElement('img');im.alt='CC Jasper';
var src=document.querySelector('[data-navlogo] img, [data-sidenav] img');im.src=src?src.src:'art/ccj-logo-light.png';a.appendChild(im);b.appendChild(a);
var p=document.createElement('button');p.type='button';p.setAttribute('aria-label','Open menu');p.textContent='+';p.onclick=function(){de.classList.add('sn-mob');};b.appendChild(p);document.body.appendChild(b);
var x=document.createElement('button');x.type='button';x.setAttribute('data-mx','');x.setAttribute('data-noprint','');x.setAttribute('aria-label','Close menu');x.textContent='×';x.onclick=function(){de.classList.remove('sn-mob');};document.body.appendChild(x);
var fix=function(){var s=document.querySelector('[data-navlogo] img, [data-sidenav] img');if(s&&im.src!==s.src)im.src=s.src;var l=document.querySelector('[data-sidenav] a[href]');if(l)a.href=l.href;};setTimeout(fix,300);setTimeout(fix,1500);
})();
(function(){if(window.__didadHubPage)return;if(!/claudeusercontent|localhost/.test(location.hostname))return;var inAg=/\/agreements\//.test(location.pathname);
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(!h||/^(https?:|mailto:|tel:|#|javascript:)/i.test(h))return;var n=h;
if(inAg){if(/^\.\.\/(?!agreements\/|site\/)/.test(h))n=h.replace(/^\.\.\//,'../site/');}else{if(/^agreements\//.test(h))n='../'+h;}
if(n!==h){e.preventDefault();e.stopImmediatePropagation();if(a.target==='_blank')window.open(n,'_blank');else location.href=n;}},true);})();
(function(){if(window.__didadHubPage)return;var de=document.documentElement,K='didad-layout';var cmp=true;try{if(localStorage.getItem(K)==='classic')localStorage.removeItem(K);}catch(e){}
function apply(){de.classList.toggle('cmp',cmp);}apply();
try{if(cmp){var pg='didad-howto:'+location.pathname.split('/').pop();if(localStorage.getItem(pg)==null)Storage.prototype.setItem.call(localStorage,pg,'0');}}catch(e){}
var st=document.createElement('style');st.id='cmp-css';st.textContent="html.cmp h1{font-size:clamp(28px,3vw,38px) !important;line-height:1.05 !important}html.cmp h1[style*='border-bottom']{margin-bottom:14px !important;padding-bottom:12px !important}"+
"html.cmp [data-phead]{gap:12px 40px !important}html.cmp [data-phead] p{font-size:17px !important;line-height:1.45 !important;margin:0 !important}html.cmp [data-infobox]{gap:8px !important}html.cmp [data-infobox] [style*='font-size:16px']{font-size:15px !important}"+
"html.cmp details[data-howwrap]{margin-top:10px !important}html.cmp details[data-howwrap]:not([open])>summary{opacity:.85}"+
"[data-cmp-tog]{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:auto;padding:8px 9px;font-family:'Space Mono',monospace;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:#8f887c;background:transparent;border:1px solid #2a2722;cursor:pointer;width:100%;box-sizing:border-box}[data-cmp-tog]:hover{color:#e9e3d6;border-color:#3a3630}";
document.head.appendChild(st);
function addTog(){var s=document.querySelector('[data-sidenav]');if(!s)return false;if(s.querySelector('[data-cmp-tog]'))return true;var b=document.createElement('button');b.type='button';b.setAttribute('data-cmp-tog','');b.title='Switch page layout — compact tops or the classic layout';var lab=function(){b.innerHTML='<span>Layout</span><span style="color:#e9e3d6">'+(cmp?'Compact':'Classic')+'</span>';};lab();b.onclick=function(){cmp=!cmp;try{localStorage.setItem(K,cmp?'compact':'classic');}catch(e){}apply();lab();};var lvL=s.querySelector('[data-sn-live]');if(lvL){s.insertBefore(b,lvL);lvL.style.marginTop='0';b.style.marginTop='auto';}else s.appendChild(b);return true;}
})();

(function(){if(window.__didadHubPage)return;var s=document.createElement('style');s.id='didad-darkbg';s.textContent='@media screen{html body{background:#0d0c0b}}';(document.head||document.documentElement).appendChild(s);})();
