(function(){
  "use strict";
  var WA = "447931902710";

  (function(){
    var toast, t;
    document.addEventListener("click", function(e){
      var a = e.target.closest && e.target.closest("[data-soon]");
      if (!a) return;
      e.preventDefault();
      if (!toast){ toast = document.createElement("div"); toast.className = "soon-toast"; toast.setAttribute("role", "status"); document.body.appendChild(toast); }
      toast.textContent = a.getAttribute("data-soon");
      requestAnimationFrame(function(){ toast.classList.add("show"); });
      clearTimeout(t); t = setTimeout(function(){ toast.classList.remove("show"); }, 3200);
    });
  })();

  (function(){
    var pre = Array.prototype.slice.call(document.querySelectorAll(".rv"));
    pre.forEach(function(el){ el.classList.remove("rv"); });
    if (!("IntersectionObserver" in window)) return;
    var GROUPS = [
      ".pad > .wrap.center",
      ".svc-grid > .svc-photo", ".see-all",
      ".ba-cases > .case", ".clip-grid > .clip",
      ".gal-grid > .gal-item",
      ".why-photo", ".why-list > li",
      ".rev-score", ".rev-view", ".rev-ctrls",
      ".about-photo", ".about-grid > div:last-child",
      ".area-wrap > div:first-child", ".chips", ".map-card",
      ".contact-info", ".form",
      ".final-cta .wrap"
    ];
    var els = pre.slice();
    GROUPS.forEach(function(sel){ document.querySelectorAll(sel).forEach(function(el){ if (els.indexOf(el) < 0) els.push(el); }); });
    var fold = window.innerHeight;
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        el.classList.add("in");
        var d = parseFloat(el.style.getPropertyValue("--rv-d")) || 0;
        setTimeout(function(){ el.classList.remove("rv", "in"); el.style.removeProperty("--rv-d"); }, (d + .9) * 1000);
      });
    }, { rootMargin:"0px 0px -8% 0px", threshold:0.08 });
    els.forEach(function(el){
      if (el.hidden || el.getBoundingClientRect().top < fold) return;
      var sibs = Array.prototype.filter.call(el.parentElement.children, function(c){ return els.indexOf(c) > -1; });
      var i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty("--rv-d", Math.min(i * 0.08, 0.4) + "s");
      el.classList.add("rv", "rv-pre");
      io.observe(el);
    });
    void document.body.offsetHeight;
    document.querySelectorAll(".rv-pre").forEach(function(el){ el.classList.remove("rv-pre"); });
  })();

  (function(){
    var vids = document.querySelectorAll(".clip video");
    if (!vids.length) return;
    vids.forEach(function(v){ v.muted = true; });
    if (!("IntersectionObserver" in window)){ vids.forEach(function(v){ v.setAttribute("controls", ""); }); return; }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting){ var p = en.target.play(); if (p && p.catch) p.catch(function(){ en.target.setAttribute("controls", ""); }); }
        else en.target.pause();
      });
    }, {threshold:0.25});
    vids.forEach(function(v){ io.observe(v); });
  })();

  document.querySelectorAll(".vid[data-yt]").forEach(function(b){
    b.addEventListener("click", function(){
      if (b.classList.contains("playing")) return;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + b.getAttribute("data-yt") + "?autoplay=1&rel=0";
      f.title = b.getAttribute("aria-label").replace(/^Play video: /, "");
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      b.classList.add("playing");
      b.appendChild(f);
    });
  });

  document.getElementById("yr").textContent = new Date().getFullYear();

  (function(){
    var b = document.getElementById("burger"), m = document.getElementById("mobileMenu"); if (!b || !m) return;
    b.addEventListener("click", function(){
      var open = m.classList.toggle("open");
      b.setAttribute("aria-expanded", open);
    });
    m.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ m.classList.remove("open"); b.setAttribute("aria-expanded", false); }); });
  })();

  (function(){
    var clips = Array.prototype.slice.call(document.querySelectorAll("#heroMedia .hero-clip"));

    var narrow = window.matchMedia("(max-width: 900px), (orientation: portrait)").matches;
    clips.forEach(function(v){ var u = narrow ? v.getAttribute("data-m") : v.getAttribute("data-d"); if (u && !v.getAttribute("src")) v.src = u; });
    var slides = Array.prototype.slice.call(document.querySelectorAll("#heroMedia .hero-slide"));
    if (!clips.length){
      if (slides.length > 1){
        var si = 0;
        setInterval(function(){ if (document.hidden) return; slides[si].classList.remove("on"); si = (si + 1) % slides.length; slides[si].classList.add("on"); }, 6000);
      }
      return;
    }
    var FADE = 900, LEAD = 1.0, cur = 0, fading = false;
    function play(v){ v.muted = true; var p = v.play(); if (p && p.catch) p.catch(function(){}); }
    clips.forEach(function(v){ v.muted = true; });
    play(clips[0]);
    if (clips.length === 1){ clips[0].loop = true; return; }
    clips[0].addEventListener("playing", function(){ clips.forEach(function(v){ if (v.preload !== "auto"){ v.preload = "auto"; v.load(); } }); }, {once:true});
    function next(){
      fading = true;
      var out = clips[cur], n = (cur + 1) % clips.length, inc = clips[n];
      if (!inc.seeking && inc.readyState >= 1) inc.currentTime = 0;
      play(inc);
      out.classList.remove("top"); out.classList.add("under");
      inc.classList.add("top");
      cur = n;
      setTimeout(function(){
        out.classList.remove("under");
        out.pause();
        if (!out.seeking && out.readyState >= 2) out.currentTime = 0;
        fading = false;
      }, FADE + 150);
    }
    (function tick(){
      var v = clips[cur];
      if (!fading && v.duration && v.currentTime >= v.duration - LEAD) next();
      requestAnimationFrame(tick);
    })();
    document.addEventListener("visibilitychange", function(){ if (!document.hidden) play(clips[cur]); });
  })();

  (function(){
    var vids = document.querySelectorAll(".case-frame video");
    if (!vids.length) return;
    vids.forEach(function(v){ v.muted = true; v.controls = false; v.removeAttribute("controls"); });
    if (!("IntersectionObserver" in window)){ vids.forEach(function(v){ v.play().catch(function(){}); }); return; }
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if (en.isIntersecting) en.target.play().catch(function(){});
        else en.target.pause();
      });
    }, {threshold:0, rootMargin:"200px 0px 200px 0px"});
    vids.forEach(function(v){ io.observe(v); });
  })();

  document.querySelectorAll(".ba-slider").forEach(function(s){
    var range = s.querySelector(".ba-range"), dragging = false, touched = false;
    function set(p){ p = Math.max(0, Math.min(100, p)); s.style.setProperty("--pos", p + "%"); range.value = Math.round(p); }
    function fromX(x){ var r = s.getBoundingClientRect(); set((x - r.left) / r.width * 100); }
    s.addEventListener("pointerdown", function(e){ if (e.pointerType !== "mouse") return; dragging = true; touched = true; s.setPointerCapture(e.pointerId); fromX(e.clientX); });
    s.addEventListener("pointermove", function(e){ if (dragging) fromX(e.clientX); });
    ["pointerup", "pointercancel", "pointerleave"].forEach(function(t){ s.addEventListener(t, function(){ dragging = false; }); });
    var tx = 0, ty = 0, horiz = null;
    s.addEventListener("touchstart", function(e){ tx = e.touches[0].clientX; ty = e.touches[0].clientY; horiz = null; touched = true; }, {passive:true});
    s.addEventListener("touchmove", function(e){
      var t = e.touches[0];
      if (horiz === null) horiz = Math.abs(t.clientX - tx) > Math.abs(t.clientY - ty);
      if (horiz){ e.preventDefault(); fromX(t.clientX); }
    }, {passive:false});
    range.addEventListener("input", function(){ touched = true; set(+range.value); });

    if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches){
      var io = new IntersectionObserver(function(en){
        if (!en[0].isIntersecting) return;
        io.disconnect();
        var steps = [50, 30, 70, 50], i = 0;
        (function next(){ if (touched || i >= steps.length) return; animate(steps[i++], next); })();
      }, {threshold:.6});
      io.observe(s);
    }
    function animate(to, done){
      var from = parseFloat(s.style.getPropertyValue("--pos")) || 50, t0 = null;
      function step(t){
        if (touched) return;
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / 650), e = k < .5 ? 2*k*k : 1 - Math.pow(-2*k + 2, 2) / 2;
        set(from + (to - from) * e);
        if (k < 1) requestAnimationFrame(step); else setTimeout(done, 120);
      }
      requestAnimationFrame(step);
    }
  });

  (function(){

    var reviews = [
      {src:"g", h:"John White", w:"Google review", t:"Great team, impressed with the work done cleaning our gutters, they were on time, clean and friendly. Would recommend them to anyone needing gutters cleaned"},
      {src:"c", h:"Verified reviewer", w:"Job location SM2", t:"Great service. Professional  and friendly and always leaves everything clean and tidy. Would highly recommend for gutter cleaning which we had done."},
      {src:"g", h:"Stephanie", w:"Google review", t:"Fantastic company - sent an enquiry- booked work in for next day, with recent heavy rains all problems fixed at a far price. Can’t ask for more"},
      {src:"c", h:"Amanda R", w:"Job location GU21", t:"Really efficient in mending and then also clearing my gutter. Heavy rained followed quite quickly after the repair and everything was secure and working beautifully. Polite and courteous tradesman and easy to book in."},
      {src:"g", h:"J A", w:"Google review", t:"Really great service from these guys today. I had to postpone once due to personal issues, and they had to postpone once due to adverse weather, but they were understanding and helpful throughout. Had the gutters cleared, with repair work done where needed, and bird spikes fitted. All for a fixed price. I won’t be using anyone else for my gutter work. Highly recommended!"},
      {src:"c", h:"Kevin P", w:"Job location KT5", t:"Great communication and advise from first contact. Competitive quote. Max who carried out the work was friendly efficient and tidy. Recommend all round."},
      {src:"g", h:"Tade", w:"Google review", t:"Block Gutters have done a fantastic job from the initial quote right through to completion. We had a blocked gutter and a few fascias that needed replacing. They cleared and repaired the gutters and replaced the fascias to a high standard. Very well priced and extremely professional service from start to finish. Would highly recommend."},
      {src:"c", h:"Mark R", w:"Job location KT11", t:"Arrived early and completed both jobs to a high standard. Good communication. Recommended."},
      {src:"g", h:"Paul", w:"Google review", t:"Fantastic service from Blocked Gutters. Pete arrived on time and done a great job. If we have any problems in the future will definitely use them again."},
      {src:"c", h:"Lisa M", w:"Job location SM5", t:"Very clear pricing, speedy response and after today's rain the problem seems to have been resolved."},
      {src:"g", h:"Chris", w:"Google review", t:"Blocked Gutters turned up on time and did a really good job plus an extra job. Would really recommend them."},
      {src:"c", h:"Rajen J", w:"Job location SM6", t:"Matt came over to my house to clear my gutters which were full off leaves. He also helpfully noticed that one of the pipes were slightly broken and he fixed it. He was friendly, on time and did the job perfectly."},
      {src:"g", h:"Francesca", w:"Google review", t:"Kieran was easy to deal with and I was recommended to him from a family member. They came round and sealed my gutter and put it back together for a very reasonable price, considering it was so high up. Will definitely recommend and use again if needs be"},
      {src:"c", h:"Helen A", w:"Job location RH6", t:"Max arrived in time and completed the work effectively. The communication and booking process was super easy and fast and a fair price for the work done."}
    ];    var STAR = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>';
    var LOGOS = {
      g: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>',
      f: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>'
      ,
      c: '<span class="rev-logo" style="display:block;width:34px;height:34px;background:center/contain no-repeat;background-image:var(--a-badge-checkatrade-webp)"></span>'
    };
    var FOOT = { g: "Review left on Google", f: "Recommended on Facebook", c: "Review left on Checkatrade, rated 10/10" };
    var track = document.getElementById("revTrack"), dotsWrap = document.getElementById("revDots");
    function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
    reviews.forEach(function(r){
      var cell = document.createElement("div");
      cell.className = "rev-cell";
      cell.innerHTML =
        '<article class="rev-card">' +
          '<div class="rev-top"><div class="rev-av">' + (LOGOS[r.src] || LOGOS.g) + '</div>' +
          '<div class="rev-who"><b>' + esc(r.h) + '</b><span>' + esc(r.w) + '</span></div></div>' +
          '<div class="rev-stars" role="img" aria-label="Rated 5 out of 5">' + STAR + STAR + STAR + STAR + STAR + '</div>' +
          '<div class="rev-body"><p>' + esc(r.t) + '</p><button type="button" class="rev-more" hidden>Read more</button></div>' +
          '<div class="rev-foot">' + esc(r.foot || FOOT[r.src] || ("Verified " + r.src + " review" + (r.d ? ", " + r.d : ""))) + '</div>' +
        '</article>';
      track.appendChild(cell);
    });
    function clampCheck(){
      track.querySelectorAll(".rev-card").forEach(function(card){
        if (card.classList.contains("open")) return;
        var p = card.querySelector(".rev-body p");
        card.querySelector(".rev-more").hidden = p.scrollHeight <= p.clientHeight + 2;
      });
    }
    track.addEventListener("click", function(e){
      var b = e.target.closest(".rev-more");
      if (!b) return;
      var card = b.closest(".rev-card"), open = card.classList.toggle("open");
      b.textContent = open ? "Show less" : "Read more";
    });
    clampCheck();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(clampCheck);
    window.addEventListener("resize", clampCheck);
    function perView(){ return window.innerWidth <= 680 ? 1 : (window.innerWidth <= 1024 ? 2 : 3); }
    var pv = perView(), page = 0, timer;
    function pages(){ return Math.max(1, Math.ceil(reviews.length / pv)); }
    function buildDots(){
      dotsWrap.innerHTML = "";
      for (var i = 0; i < pages(); i++){
        (function(i){
          var b = document.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", "Reviews page " + (i+1));
          b.addEventListener("click", function(){ go(i); reset(); });
          dotsWrap.appendChild(b);
        })(i);
      }
    }
    function go(n){
      var pc = pages();
      page = (n + pc) % pc;
      track.style.transform = "translateX(-" + (page*100) + "%)";
      dotsWrap.querySelectorAll("button").forEach(function(b, k){ b.classList.toggle("active", k === page); });
    }
    function reset(){ clearInterval(timer); timer = setInterval(function(){ go(page+1); }, 6500); }
    buildDots(); go(0); reset();
    var view = document.getElementById("revView");
    view.addEventListener("mouseenter", function(){ clearInterval(timer); });
    view.addEventListener("mouseleave", reset);
    document.getElementById("revPrev").addEventListener("click", function(){ go(page-1); reset(); });
    document.getElementById("revNext").addEventListener("click", function(){ go(page+1); reset(); });
    var sx = 0, sy = 0;
    view.addEventListener("touchstart", function(e){ sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive:true});
    view.addEventListener("touchend", function(e){
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)){ go(page + (dx < 0 ? 1 : -1)); reset(); }
    }, {passive:true});
    window.addEventListener("resize", function(){
      var n = perView();
      if (n !== pv){ pv = n; buildDots(); go(0); reset(); }
    });
    document.addEventListener("visibilitychange", function(){ if (document.hidden) clearInterval(timer); else reset(); });
  })();

})();
