(function(){"use strict";
var root=document.documentElement, awId=root.getAttribute("data-aw")||"", awLead=root.getAttribute("data-aw-lead")||"", awCall=root.getAttribute("data-aw-call")||"", gaId=root.getAttribute("data-ga")||"";
var y=document.getElementById("yr"); if(y) y.textContent=new Date().getFullYear();
var gate=document.getElementById("cc"), KEY="bg-consent", started=false, q=[];
function startTrackers(){
  if(started) return; started=true;
  if(!awId&&!gaId) return;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments)};
  window.gtag("consent","default",{ad_storage:"granted",ad_user_data:"granted",ad_personalization:"denied",analytics_storage:"granted"});
  window.gtag("js",new Date());
  if(gaId) window.gtag("config",gaId);
  if(awId) window.gtag("config",awId,{allow_enhanced_conversions:true});
  if(!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')){var g=document.createElement("script");g.async=true;g.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(gaId||awId);document.head.appendChild(g)}
}
function e164(p){var d=String(p||"").replace(/[^0-9+]/g,"");if(d.indexOf("+")===0)return d;if(d.indexOf("0")===0)return "+44"+d.slice(1);return d?"+"+d:""}
function fire(lead){
  if(!window.gtag) return;
  if(lead.wa){ if(gaId) window.gtag("event","contact_whatsapp"); return }
  if(lead.call){ if(gaId) window.gtag("event","contact_call"); if(awId&&awCall) window.gtag("event","conversion",{send_to:awId+"/"+awCall}); return }
  if(lead.email||lead.phone) window.gtag("set","user_data",{email:lead.email||undefined,phone_number:e164(lead.phone)||undefined});
  if(gaId) window.gtag("event","generate_lead",{service:lead.service,method:lead.channel});
  if(awId&&awLead) window.gtag("event","conversion",{send_to:awId+"/"+awLead});
}

window.bgAdsLead=function(lead){ if(!awId&&!gaId) return; if(!started){q.push(lead);return} fire(lead) };
function flush(){var c=q.slice();q.length=0;c.forEach(fire)}

document.addEventListener("click",function(e){var w=e.target&&e.target.closest?e.target.closest('a[href*="wa.me"]'):null;if(w&&gaId){if(started)window.gtag("event","contact_whatsapp");else q.push({wa:1});return}var a=e.target&&e.target.closest?e.target.closest('a[href^="tel:"]'):null;if(!a||(!awCall&&!gaId))return;if(!started){q.push({call:1});return}fire({call:1})});
if(gate&&(awId||gaId)){
  var stored=null; try{stored=localStorage.getItem(KEY)}catch(e){}
  if(stored==="yes"){startTrackers();flush()}
  else if(stored!=="no"){gate.hidden=false}
  gate.addEventListener("click",function(e){
    var b=e.target&&e.target.closest?e.target.closest("[data-cc]"):null; if(!b) return;
    var yes=b.getAttribute("data-cc")==="yes";
    try{localStorage.setItem(KEY,yes?"yes":"no")}catch(e2){}
    gate.hidden=true;
    if(yes){startTrackers();flush()} else q.length=0;
  });
}

if(!document.body.classList.contains("lp")) return;

var hm=document.getElementById("heroMedia");
if(hm){var hv=hm.querySelector("video"),narrow=window.matchMedia("(max-width: 900px), (orientation: portrait)").matches,u=hv&&hv.getAttribute(narrow?"data-m":"data-d");if(u){hv.muted=true;hv.src=u;var hp=hv.play();if(hp&&hp.catch)hp.catch(function(){})}}

var still=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var vids=Array.prototype.slice.call(document.querySelectorAll("video[data-inview]"));
if(still||!("IntersectionObserver" in window)) vids.forEach(function(v){v.controls=true});
else { var io=new IntersectionObserver(function(es){es.forEach(function(en){var v=en.target;if(en.isIntersecting){v.preload="auto";var p=v.play();if(p&&p.catch)p.catch(function(){v.controls=true})}else v.pause()})},{threshold:.35}); vids.forEach(function(v){io.observe(v)}) }

Array.prototype.forEach.call(document.querySelectorAll(".ba-pair"),function(ba){
  var set=function(x){var r=ba.getBoundingClientRect();var p=Math.min(100,Math.max(0,((x-r.left)/r.width)*100));ba.style.setProperty("--pos",p.toFixed(2)+"%")};
  var drag=false;
  ba.addEventListener("pointerdown",function(e){drag=true;ba.setPointerCapture(e.pointerId);set(e.clientX)});
  ba.addEventListener("pointermove",function(e){if(drag)set(e.clientX)});
  ["pointerup","pointercancel"].forEach(function(t){ba.addEventListener(t,function(){drag=false})});
});
})();
