(function(){"use strict";
var host=document.getElementById("qfHost"); if(!host) return;
var SERVICES=[{"id":"gutter","name":"Gutter cleaning","desc":"Gutters cleared and downpipes checked"},{"id":"roof","name":"Roof steam cleaning","desc":"Moss lifted with super heated steam"},{"id":"fascia","name":"New fascias, soffits and gutters","desc":"The old roofline replaced in UPVC"}], PROPERTY=[{"id":"terrace","name":"Terrace","desc":"Mid-terrace house"},{"id":"end_terrace","name":"End of Terrace","desc":"End-terrace house"},{"id":"semi","name":"Semi-detached","desc":"Semi-detached house"},{"id":"bungalow","name":"Bungalow","desc":"Single storey property"},{"id":"detached","name":"Detached","desc":"Detached house"},{"id":"flats","name":"Flats","desc":"A block or a converted house"},{"id":"commercial","name":"Commercial","desc":"Shop, office or other premises"}], ADDONS=[{"id":"conservatory","name":"Conservatory","desc":"A conservatory or lean-to"},{"id":"loft","name":"Loft conversion","desc":"A loft conversion or dormer"},{"id":"garage","name":"Garage","desc":"A garage or outbuilding"}], AREAS=[{"id":"KT","town":"Kingston upon Thames"},{"id":"GU","town":"Guildford"},{"id":"RH","town":"Redhill and Reigate"},{"id":"SM","town":"Sutton"},{"id":"CR","town":"Croydon"},{"id":"TW","town":"Twickenham"},{"id":"SW","town":"South West London"}], STEPS=5;
var D=host.dataset, OFF=0, SHOW=STEPS;
var fresh=function(){return {service:null,property:null,addons:[],area:null}}, state=fresh(), step=1;
if(D.preset&&SERVICES.some(function(s){return s.id===D.preset})){OFF=1;SHOW=STEPS-1;state.service=D.preset;step=2;fresh=function(){return {service:D.preset,property:null,addons:[],area:null}}}
var MAILS=D.email.split(","), KEYS=(D.w3||"").split(",").filter(Boolean);
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
var byId=function(list,id){for(var i=0;i<list.length;i++) if(list[i].id===id) return list[i]; return null};
var svc=function(){return byId(SERVICES,state.service)}, prop=function(){return byId(PROPERTY,state.property)}, area=function(){return byId(AREAS,state.area)};
var addonNames=function(){return state.addons.map(function(id){return byId(ADDONS,id).name})};

function house(x,w,h,hi){var y=64-h;return '<path d="M'+x+' '+y+' L'+(x+w/2)+' '+(y-18)+' L'+(x+w)+' '+y+'" /><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"'+(hi?' class="hi"':'')+' /><rect x="'+(x+w/2-5)+'" y="'+(64-16)+'" width="10" height="16" />'}
function icon(id){
  var g="";
  if(id==="terrace") g=house(14,30,30)+house(45,30,30,1)+house(76,30,30);
  else if(id==="end_terrace") g=house(14,30,30)+house(45,30,30)+house(76,30,30,1);
  else if(id==="semi") g=house(26,34,30,1)+house(60,34,30);
  else if(id==="bungalow") g=house(28,64,20,1);
  else if(id==="detached") g=house(38,44,34,1);
  else if(id==="flats") g='<rect x="38" y="10" width="44" height="54" class="hi" /><path d="M48 22 H56 M64 22 H72 M48 34 H56 M64 34 H72 M48 46 H56 M64 46 H72" /><rect x="55" y="52" width="10" height="12" />';
  else if(id==="commercial") g='<rect x="22" y="24" width="76" height="40" class="hi" /><path d="M22 36 H98" /><rect x="30" y="42" width="24" height="14" /><rect x="66" y="42" width="24" height="14" /><rect x="55" y="46" width="10" height="18" />';
  else if(id==="conservatory") g=house(22,42,32)+'<path d="M64 46 L80 36 L96 46" /><rect x="64" y="46" width="32" height="18" class="hi" />';
  else if(id==="loft") g=house(34,52,28)+'<rect x="52" y="22" width="16" height="12" class="hi" />';
  else if(id==="none") g=house(38,44,34);
  else if(id==="garage") g=house(18,44,32)+'<rect x="66" y="42" width="36" height="22" class="hi" /><path d="M72 50 H96 M72 56 H96" />';
  else if(id==="gutter") g=house(34,52,30)+'<path d="M30 34 H90" class="hi" /><path d="M88 34 V64" class="hi" />';
  else if(id==="roof") g='<path d="M26 40 L60 14 L94 40 Z" class="hi" /><rect x="34" y="40" width="52" height="24" /><rect x="55" y="48" width="10" height="16" />';
  else if(id==="fascia") g=house(34,52,30)+'<rect x="30" y="31" width="60" height="7" class="hi" />';
  return '<svg viewBox="0 0 120 72" width="120" height="72" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M6 64 H114" />'+g+'</svg>';
}
function progress(){for(var i=1;i<=SHOW;i++) document.getElementById("qfP"+i).className=i<=step-OFF?"on":""; document.getElementById("qfCount").textContent="Step "+(step-OFF)+" of "+SHOW}
function go(n){step=n; render(); var c=document.querySelector(".qf-card"); if(c&&c.getBoundingClientRect().top<0) c.scrollIntoView({block:"start"})}
function render(){ progress(); [0,renderService,renderProperty,renderAddons,renderArea,renderDetails][step]() }
function opts(list,sel,extra){return '<div class="qf-opts'+(extra||"")+'">'+list.map(function(o){var on=sel(o);return '<button type="button" class="qf-opt'+(on?" on":"")+'" data-id="'+o.id+'" aria-pressed="'+on+'">'+(o.town?'<span class="qf-pc">'+o.id+'</span>':'<span class="qf-ic">'+icon(o.id)+'</span>')+'<span class="qf-name">'+esc(o.town||o.name)+'</span>'+(o.desc?'<span class="qf-desc">'+esc(o.desc)+'</span>':"")+'</button>'}).join("")+'</div>'}
var back=function(n){return '<button type="button" class="qf-ghost" id="qfBack" data-to="'+n+'">Back</button>'};
function wireBack(){var b=document.getElementById("qfBack"); if(b) b.onclick=function(){go(+b.dataset.to)}}
function renderService(){
  host.innerHTML='<h3>What do you need?</h3><p class="qf-sub">Tap the service to get started.</p>'+opts(SERVICES,function(o){return state.service===o.id}," qf-services");
  each(".qf-opt",function(b){b.onclick=function(){state.service=b.dataset.id;go(2)}});
}
function renderProperty(){
  host.innerHTML='<h3>What\'s your property type?</h3><p class="qf-sub">Tap the one that fits best.</p>'+opts(PROPERTY,function(o){return state.property===o.id})+(OFF?'':'<div class="qf-nav">'+back(1)+'</div>');
  each(".qf-opt",function(b){b.onclick=function(){state.property=b.dataset.id;go(3)}});
  wireBack();
}
function renderAddons(){
  host.innerHTML='<h3>Any of these on the property?</h3><p class="qf-sub">Tap any that apply, or skip if there are none.</p>'+opts(ADDONS.concat([{id:"none",name:"None",desc:"None of these, carry on"}]),function(o){return state.addons.indexOf(o.id)>-1})+'<div class="qf-nav">'+back(2)+'<button type="button" class="btn btn-brand" id="qfNext">'+(state.addons.length?"Continue":"None, continue")+'</button></div>';
  each(".qf-opt",function(b){b.onclick=function(){var id=b.dataset.id,i=state.addons.indexOf(id); if(id==="none"){state.addons=[];go(4);return} if(i>-1) state.addons.splice(i,1); else state.addons.push(id); render()}});
  wireBack(); document.getElementById("qfNext").onclick=function(){go(4)};
}
function renderArea(){
  host.innerHTML='<h3>Which area are you in?</h3><p class="qf-sub">Choose the area that matches the start of your postcode.</p>'+opts(AREAS,function(o){return state.area===o.id}," qf-areas")+'<div class="qf-nav">'+back(3)+'</div>';
  each(".qf-opt",function(b){b.onclick=function(){state.area=b.dataset.id;go(5)}});
  wireBack();
}
function postcode(raw){var pc=raw.toUpperCase().replace(/[^A-Z0-9]/g,"");return pc.length>3?pc.slice(0,-3)+" "+pc.slice(-3):pc}

function line1(house,street){return street.toLowerCase().indexOf(house.toLowerCase())===0?street:house+" "+street}
function field(id,label,attrs){return '<div class="qf-field"><label for="'+id+'">'+label+'</label><input id="'+id+'" '+attrs+' required></div>'}
function renderDetails(){
  var s=svc(), p=prop(), a=area();
  host.innerHTML='<h3>Where shall we send your quote?</h3><p class="qf-sub">'+(s.id==="gutter"?"We\'ll come back to you with your fixed quote by phone or email.":"We\'ll come back to you by phone or email, and arrange a visit if we need one to quote accurately.")+' You only pay on completion of satisfactory works.</p><div class="qf-chips"><span>'+esc(s.name)+'</span><span>'+esc(p.name)+'</span>'+addonNames().map(function(n){return "<span>+ "+esc(n)+"</span>"}).join("")+'<span>'+a.id+", "+esc(a.town)+'</span>'+'</div><form id="qfForm" autocomplete="on" novalidate>'
    +field("qfName","Name",'name="name" autocomplete="name"')
    +'<fieldset class="qf-addr"><legend>Property address</legend>'
    +field("qfPc","Postcode",'name="postal-code" autocomplete="postal-code" autocapitalize="characters" placeholder="e.g. '+a.id+'1 2AB" pattern="[A-Za-z]{1,2}[0-9][A-Za-z0-9]? ?[0-9][A-Za-z]{2}"')+'<p class="qf-warn" id="qfPcNote" hidden></p>'
    +field("qfHouse","House number or name",'name="house" autocomplete="off"')
    +field("qfStreet","Street",'name="address-line1" autocomplete="address-line1" pattern=".*[A-Za-z]{3,}.*" title="The name of your street, for example High Street"')
    +field("qfTown","Town or city",'name="address-level2" autocomplete="address-level2"')+'</fieldset>'
    +field("qfPhone","Phone",'name="tel" type="tel" autocomplete="tel" inputmode="tel" pattern="[+]?[0-9 ]{10,15}"')
    +field("qfEmail","Email",'name="email" type="email" autocomplete="email"')
    +'<input type="checkbox" name="botcheck" id="qfBot" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">'
    +'<p class="qf-err" id="qfErr" hidden>Please fill in every field, with your street name, a valid postcode, phone number and email.</p>'
    +'<div class="qf-nav">'+back(4)+'<span class="qf-send"><button type="submit" class="btn btn-brand" value="whatsapp" data-track="whatsapp">Send by WhatsApp</button><button type="submit" class="btn qf-mail" value="email" data-track="email">Send by email</button></span></div></form>';
  wireBack();
  var form=document.getElementById("qfForm"), pc=document.getElementById("qfPc"), note=document.getElementById("qfPcNote");
  pc.onblur=function(){ if(!pc.value.trim()) return; pc.value=postcode(pc.value); var pre=(pc.value.match(/^[A-Z]+/)||[""])[0], off=pre&&pre!==a.id; note.hidden=!off; if(off) note.textContent="This postcode doesn't start with "+a.id+" ("+a.town+"). Please double check it, and we'll confirm we cover your area." };
  form.onsubmit=function(e){
    e.preventDefault();
    var ok=true; each("#qfForm input:not([name=botcheck])",function(i){var good=i.value.trim()&&i.checkValidity(); i.classList.toggle("bad",!good); if(!good) ok=false});
    document.getElementById("qfErr").hidden=ok; if(!ok) return;
    var v=function(id){return document.getElementById(id).value.trim()};
    send({name:v("qfName"),address:[line1(v("qfHouse"),v("qfStreet")),v("qfTown"),postcode(v("qfPc"))].join(", "),phone:v("qfPhone"),email:v("qfEmail")}, e.submitter&&e.submitter.value==="email"?"email":"whatsapp", e.submitter);
  };
}

function send(b,channel,btn){
  var s=svc(), p=prop(), a=area(), extras=addonNames().join(", ")||"None";
  var lines=["Service: "+s.name,"Property: "+p.name,"Also on the property: "+extras,"Area: "+a.id+", "+a.town,"","Name: "+b.name,"Address: "+b.address,"Phone: "+b.phone,"Email: "+b.email];
  var msg="Hi "+D.owner+", I'd like a quote, from the quote form on your website"+(D.from?" ("+D.from+")":"")+".\n\n"+lines.join("\n");
  var ad=clickIds();
  if(window.bgAdsLead&&!sent){sent=true;try{window.bgAdsLead({service:s.name,channel:channel,email:b.email,phone:b.phone})}catch(e){}}

  if(window.bgLead&&!logged){logged=true;try{window.bgLead({type:"Quote form",name:b.name,phone:b.phone,email:b.email,service:s.name,area:a.id+", "+a.town+" ("+b.address+")",details:["Property: "+p.name,"Also on the property: "+extras,"Sent by: "+(channel==="email"?"email":"WhatsApp")].join(" | "),source:D.from||(location.pathname.indexOf("/contact")>-1?"contact page form":"quote form"),botcheck:(document.getElementById("qfBot")||{}).checked?"bot":""})}catch(e){}}
  var next=s.id==="gutter"?"with your fixed quote":"about your quote";
  var subject="Quote request: "+s.name+", "+p.name+", "+a.id;
  var mailto="mailto:"+MAILS.join(",")+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(msg);
  if(channel==="email"&&KEYS.length){
    if(btn){btn.disabled=true;btn.textContent="Sending..."}
    Promise.all(KEYS.map(function(k){return fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(Object.assign({access_key:k,subject:subject,from_name:"Blocked Gutters website",name:b.name,email:b.email,phone:b.phone,address:b.address,service:s.name,property:p.name,extras:extras,area:a.id+", "+a.town,message:msg},D.from?{page:D.from}:{},(document.getElementById("qfBot")||{}).checked?{botcheck:true}:{},ad))}).then(function(r){return r.json()}).then(function(j){if(!j.success) throw new Error("not sent")})}))
      .then(function(){done(b,"<p class=\"qf-sub\">Your request has been sent. We\'ll come back to you "+next+".</p>")})
      .catch(function(){window.location.href=mailto;done(b,opened("Your email app",mailto,true))});
    return;
  }
  var mail=channel==="email", url=mail?mailto:"https://wa.me/"+D.wa+"?text="+encodeURIComponent(msg);
  if(mail) window.location.href=url; else window.open(url,"_blank","noopener");
  done(b,opened(mail?"Your email app":"WhatsApp",url,mail));
}
function opened(app,url,mail){var next=svc().id==="gutter"?"with your fixed quote":"about your quote";return '<p class="qf-sub">'+app+' has opened with your request written out. Press send there and we\'ll come back to you '+next+'.</p><p class="qf-sub">It didn\'t open? <a href="'+url+'"'+(mail?'':' target="_blank" rel="noopener"')+' data-track="'+(mail?"email":"whatsapp")+'">Open it here</a>'+(D.lp?'':', call <a href="tel:'+D.tel+'" data-track="call">'+D.phone+'</a>')+' or email <a href="mailto:'+MAILS[0]+'">'+MAILS[0]+'</a>.</p>'}

function clickIds(){var out={};try{var q=new URLSearchParams(location.search);["gclid","gbraid","wbraid","utm_source","utm_medium","utm_campaign","utm_term","utm_content"].forEach(function(k){var v=q.get(k);if(v)out[k]=String(v).slice(0,200)})}catch(e){}return out}
var sent=false, logged=false;
function done(b,html){
  host.innerHTML='<div class="qf-price"><h3>'+(html.indexOf("has been sent")>-1?"Thank you, ":"Nearly done, ")+esc(b.name.split(" ")[0]||"")+'</h3>'+html+'<div class="qf-nav qf-nav--stack"><button type="button" class="qf-ghost" id="qfChange">Start again</button></div></div>';
  document.getElementById("qfChange").onclick=function(){state=fresh();sent=false;logged=false;go(1+OFF)};
}
function each(sel,fn){Array.prototype.forEach.call(document.querySelectorAll(sel),fn)}
render();
})();
