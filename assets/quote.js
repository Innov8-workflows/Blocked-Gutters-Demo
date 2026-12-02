(function(){"use strict";
var host=document.getElementById("qfHost"); if(!host) return;
var PROPERTY=[{"id":"terrace","name":"Terrace","desc":"Mid-terrace house","price":89},{"id":"end_terrace","name":"End of Terrace","desc":"End-terrace house","price":109},{"id":"semi","name":"Semi-detached","desc":"Semi-detached house","price":119},{"id":"bungalow","name":"Bungalow","desc":"Single storey property","price":119},{"id":"detached","name":"Detached","desc":"Up to 4 bedrooms","price":139}], ADDONS=[{"id":"conservatory","name":"Conservatory","desc":"Conservatory gutter cleared","price":15},{"id":"loft","name":"Loft conversion","desc":"Loft conversion or dormer gutter cleared","price":15},{"id":"garage","name":"Garage","desc":"Garage gutter cleared","price":10}], AREAS=[{"id":"KT","town":"Kingston upon Thames"},{"id":"GU","town":"Guildford"},{"id":"RH","town":"Redhill and Reigate"},{"id":"SM","town":"Sutton"},{"id":"CR","town":"Croydon"},{"id":"TW","town":"Twickenham"},{"id":"SW","town":"South West London"}], STEPS=5;
var D=host.dataset, state={property:null,addons:[],area:null,done:false}, step=1, timer=null;
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var byId=function(list,id){for(var i=0;i<list.length;i++) if(list[i].id===id) return list[i]; return null};
var prop=function(){return byId(PROPERTY,state.property)}, area=function(){return byId(AREAS,state.area)};
var addonNames=function(){return state.addons.map(function(id){return byId(ADDONS,id).name})};
var total=function(){return prop().price+state.addons.reduce(function(n,id){return n+byId(ADDONS,id).price},0)};

function house(x,w,h,hi){var y=64-h;return '<path d="M'+x+' '+y+' L'+(x+w/2)+' '+(y-18)+' L'+(x+w)+' '+y+'" /><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(hi?' class="hi"':'')+' /><rect x="'+(x+w/2-5)+'" y="'+(64-16)+'" width="10" height="16" />'}
function icon(id){
  var g="";
  if(id==="terrace") g=house(14,30,30)+house(45,30,30,1)+house(76,30,30);
  else if(id==="end_terrace") g=house(14,30,30)+house(45,30,30)+house(76,30,30,1);
  else if(id==="semi") g=house(26,34,30,1)+house(60,34,30);
  else if(id==="bungalow") g=house(28,64,20,1);
  else if(id==="detached") g=house(38,44,34,1);
  else if(id==="conservatory") g=house(22,42,32)+'<path d="M64 46 L80 36 L96 46" /><rect x="64" y="46" width="32" height="18" class="hi" />';
  else if(id==="loft") g=house(34,52,28)+'<rect x="52" y="22" width="16" height="12" class="hi" />';
  else if(id==="garage") g=house(18,44,32)+'<rect x="66" y="42" width="36" height="22" class="hi" /><path d="M72 50 H96 M72 56 H96" />';
  return '<svg viewBox="0 0 120 72" width="120" height="72" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M6 64 H114" />'+g+'</svg>';
}
function progress(){for(var i=1;i<=STEPS;i++) document.getElementById("qfP"+i).className=i<=step?"on":""; document.getElementById("qfCount").textContent="Step "+step+" of "+STEPS}
function go(n){step=n; render(); var c=document.querySelector(".qf-card"); if(c&&c.getBoundingClientRect().top<0) c.scrollIntoView({block:"start"})}
function render(){ if(timer){clearInterval(timer);timer=null} progress(); [0,renderProperty,renderAddons,renderArea,renderPrice,renderBooking][step]() }
function opts(list,sel,extra){return '<div class="qf-opts'+(extra||"")+'">'+list.map(function(o){var on=sel(o);return '<button type="button" class="qf-opt'+(on?" on":"")+'" data-id="'+o.id+'" aria-pressed="'+on+'">'+(o.town?'<span class="qf-pc">'+o.id+'</span>':'<span class="qf-ic">'+icon(o.id)+'</span>')+'<span class="qf-name">'+esc(o.town||o.name)+'</span>'+(o.desc?'<span class="qf-desc">'+esc(o.desc)+'</span>':"")+'</button>'}).join("")+'</div>'}
function renderProperty(){
  host.innerHTML='<p class="qf-note">Standard domestic properties of up to two storeys only</p><h3>What\'s your property type?</h3><p class="qf-sub">Tap your property type to get started.</p>'+opts(PROPERTY,function(o){return state.property===o.id});
  each(".qf-opt",function(b){b.onclick=function(){state.property=b.dataset.id;state.done=false;go(2)}});
}
function renderAddons(){
  host.innerHTML='<h3>Any extra gutters?</h3><p class="qf-sub">Tap any that apply to your property, or skip if there are none.</p>'+opts(ADDONS,function(o){return state.addons.indexOf(o.id)>-1})+'<div class="qf-nav"><button type="button" class="qf-ghost" id="qfBack">Back</button><button type="button" class="btn btn-brand" id="qfNext">'+(state.addons.length?"Continue":"None, continue")+'</button></div>';
  each(".qf-opt",function(b){b.onclick=function(){var id=b.dataset.id,i=state.addons.indexOf(id); if(i>-1) state.addons.splice(i,1); else state.addons.push(id); state.done=false; render()}});
  document.getElementById("qfBack").onclick=function(){go(1)}; document.getElementById("qfNext").onclick=function(){go(3)};
}
function renderArea(){
  host.innerHTML='<h3>Which area are you in?</h3><p class="qf-sub">Choose the area that matches the start of your postcode.</p>'+opts(AREAS,function(o){return state.area===o.id}," qf-areas")+'<div class="qf-nav"><button type="button" class="qf-ghost" id="qfBack">Back</button></div>';
  each(".qf-opt",function(b){b.onclick=function(){state.area=b.dataset.id;state.done=false;go(4)}});
  document.getElementById("qfBack").onclick=function(){go(2)};
}
function renderPrice(){
  if(state.done) return showPrice();
  var p=prop(), a=area(), checks=["Checking your "+p.name.toLowerCase()+" property", state.addons.length?"Adding "+addonNames().join(", ").toLowerCase():"Checking for extra gutter runs", "Checking availability in "+a.town, "Working out your fixed price"];
  var dur=window.matchMedia("(prefers-reduced-motion: reduce)").matches?1200:3600, t0=Date.now();
  host.innerHTML='<div class="qf-calc" aria-live="polite"><h3>Working out your fixed price</h3><p class="qf-sub" id="qfStatus">'+esc(checks[0])+'</p><div class="qf-bar"><span id="qfBar"></span></div><ul class="qf-checks">'+checks.map(function(c){return "<li>"+esc(c)+"</li>"}).join("")+'</ul></div>';
  var bar=document.getElementById("qfBar"), status=document.getElementById("qfStatus"), items=host.querySelectorAll(".qf-checks li");
  timer=setInterval(function(){
    var raw=Math.min(1,(Date.now()-t0)/dur), idx=Math.min(checks.length-1,Math.floor(raw*checks.length));
    bar.style.width=Math.round(raw*100)+"%"; status.textContent=raw>=1?"Your price is ready":checks[idx];
    for(var i=0;i<items.length;i++) items[i].className=(i<idx||raw>=1)?"ok":(i===idx?"now":"");
    if(raw>=1){clearInterval(timer);timer=null;state.done=true;setTimeout(showPrice,350)}
  },60);
}
function showPrice(){
  var p=prop(), a=area(), extras=addonNames();
  host.innerHTML='<div class="qf-price"><p class="qf-plabel">Your fixed price gutter clearance</p><h3>'+esc(p.name)+(p.id==="detached"?" (up to 4 bedrooms)":"")+'</h3><p class="qf-amount">\u00a3'+total()+'</p><p class="qf-vat">Including VAT, with no hidden extras</p><p class="qf-sum"><strong>'+a.id+'</strong>, '+esc(a.town)+(extras.length?"<br>Includes: "+esc(extras.join(", ")):"")+'</p><div class="qf-offer"><p><strong>Book today and receive FREE downpipe filters</strong> to prevent future drainage issues, worth up to \u00a3100.<small>Subject to safe ladder access.</small></p></div><p class="qf-pay">You only pay on completion of satisfactory works.</p><div class="qf-nav qf-nav--stack"><button type="button" class="btn btn-brand" id="qfBook">Book now</button><button type="button" class="qf-ghost" id="qfChange">Change my answers</button></div></div>';
  document.getElementById("qfBook").onclick=function(){go(5)}; document.getElementById("qfChange").onclick=function(){go(1)};
}
function weekdays(){var out=[],d=new Date();d.setHours(12,0,0,0);while(out.length<40){d.setDate(d.getDate()+1);var day=d.getDay();if(day===0||day===6)continue;out.push('<option>'+d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"})+'</option>')}return out.join("")}
function postcode(raw){var pc=raw.toUpperCase().replace(/[^A-Z0-9]/g,"");return pc.length>3?pc.slice(0,-3)+" "+pc.slice(-3):pc}
function field(id,label,attrs){return '<div class="qf-field"><label for="'+id+'">'+label+'</label><input id="'+id+'" '+attrs+' required></div>'}
function renderBooking(){
  var p=prop(), a=area();
  host.innerHTML='<h3>Your contact details</h3><p class="qf-sub">Lock in your fixed price of <strong>\u00a3'+total()+'</strong> and the free downpipe filters. We\'ll confirm your exact time by phone or email.</p><div class="qf-chips"><span>'+esc(p.name)+'</span>'+addonNames().map(function(n){return "<span>+ "+esc(n)+"</span>"}).join("")+'<span>'+a.id+", "+esc(a.town)+'</span><span class="hl">FREE downpipe filters</span></div><form id="qfForm" autocomplete="on" novalidate>'
    +field("qfName","Name",'name="name" autocomplete="name"')
    +'<fieldset class="qf-addr"><legend>Property address</legend>'
    +field("qfPc","Postcode",'name="postal-code" autocomplete="postal-code" autocapitalize="characters" placeholder="e.g. '+a.id+'1 2AB" pattern="[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}"')+'<p class="qf-warn" id="qfPcNote" hidden></p>'
    +field("qfLine1","House number or name, and street",'name="address-line1" autocomplete="address-line1"')
    +field("qfTown","Town or city",'name="address-level2" autocomplete="address-level2"')+'</fieldset>'
    +field("qfPhone","Phone",'name="tel" type="tel" autocomplete="tel" inputmode="tel" pattern="[+]?[0-9 ]{10,15}"')
    +field("qfEmail","Email",'name="email" type="email" autocomplete="email"')
    +'<div class="qf-field"><label for="qfDate">Preferred date <span class="qf-hint">(Monday to Friday)</span></label><select id="qfDate" name="date" required><option value="">Choose a weekday</option>'+weekdays()+'</select><p class="qf-hint">We\'ll try to fit your preferred date, but you\'ll be given our earliest availability for your postcode.</p></div>'
    +'<p class="qf-err" id="qfErr" hidden>Please fill in every field, with a valid postcode, phone number and email.</p>'
    +'<div class="qf-nav"><button type="button" class="qf-ghost" id="qfBack">Back</button><button type="submit" class="btn btn-brand" data-track="whatsapp">Confirm booking, \u00a3'+total()+'</button></div><p class="qf-hint">This opens WhatsApp with your booking written out. Nothing is sent until you press send, and your details only go to Blocked Gutters.</p></form>';
  document.getElementById("qfBack").onclick=function(){state.done=true;go(4)};
  var form=document.getElementById("qfForm"), pc=document.getElementById("qfPc"), note=document.getElementById("qfPcNote");
  pc.onblur=function(){ if(!pc.value.trim()) return; pc.value=postcode(pc.value); var pre=(pc.value.match(/^[A-Z]+/)||[""])[0], off=pre&&pre!==a.id; note.hidden=!off; if(off) note.textContent="This postcode doesn't start with "+a.id+" ("+a.town+"). Please double check it, and we'll confirm we cover your area." };
  form.onsubmit=function(e){
    e.preventDefault();
    var ok=true; each("#qfForm input, #qfForm select",function(i){var good=i.value.trim()&&i.checkValidity(); i.classList.toggle("bad",!good); if(!good) ok=false});
    document.getElementById("qfErr").hidden=ok; if(!ok) return;
    var v=function(id){return document.getElementById(id).value.trim()};
    send({name:v("qfName"),address:[v("qfLine1"),v("qfTown"),postcode(v("qfPc"))].join(", "),phone:v("qfPhone"),email:v("qfEmail"),date:v("qfDate")});
  };
}

function send(b){
  var p=prop(), a=area(), extras=addonNames().join(", ")||"None";
  var msg="Hi "+D.owner+", I'd like to book a gutter clearance from the instant quote on your website.\n\nProperty: "+p.name+"\nExtra gutters: "+extras+"\nArea: "+a.id+", "+a.town+"\nFixed price: \u00a3"+total()+" including VAT, with the free downpipe filters\n\nName: "+b.name+"\nAddress: "+b.address+"\nPhone: "+b.phone+"\nEmail: "+b.email+"\nPreferred date: "+b.date;
  var url="https://wa.me/"+D.wa+"?text="+encodeURIComponent(msg);
  window.open(url,"_blank","noopener");
  var first=esc(b.name.split(" ")[0]||"");
  host.innerHTML='<div class="qf-price"><h3>Nearly done, '+first+'</h3><p class="qf-amount">\u00a3'+total()+'</p><p class="qf-sub">WhatsApp has opened with your booking written out. Press send there and we\'ll come back to you to arrange the date and time.</p><p class="qf-sub">WhatsApp didn\'t open? <a href="'+url+'" target="_blank" rel="noopener" data-track="whatsapp">Open it here</a>, call <a href="tel:'+D.tel+'" data-track="call">'+D.phone+'</a> or email <a href="mailto:'+D.email+'">'+D.email+'</a>.</p><div class="qf-nav qf-nav--stack"><button type="button" class="qf-ghost" id="qfChange">Start again</button></div></div>';
  document.getElementById("qfChange").onclick=function(){state={property:null,addons:[],area:null,done:false};go(1)};
}
function each(sel,fn){Array.prototype.forEach.call(document.querySelectorAll(sel),fn)}
render();
})();
