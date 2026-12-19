(function(){
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  function speak(t){try{var s=window.speechSynthesis;if(!s)return;s.cancel();var u=new SpeechSynthesisUtterance(t);u.lang="en-US";u.rate=.8;s.speak(u)}catch(e){}}
  var hasG=!!window.gsap;
  if(hasG&&window.ScrollTrigger)gsap.registerPlugin(ScrollTrigger);
  var stars=$("#stars");
  for(var i=0;i<70;i++){var d=document.createElement("i");d.className="star";d.style.cssText="top:"+Math.random()*100+"%;left:"+Math.random()*100+"%;animation-delay:"+(Math.random()*3)+"s;width:"+(2+Math.random()*2)+"px;height:"+(2+Math.random()*2)+"px";stars.appendChild(d)}
  $$(".mq .row").forEach(function(r){r.innerHTML+=r.innerHTML});
  $$(".mq button").forEach(function(b){b.addEventListener("click",function(){speak(b.getAttribute("data-w"))})});

  var Q=[{w:"sun",o:["cat","sun","book"]},{w:"book",o:["sun","book","cat"]},{w:"cat",o:["book","cat","sun"]}];
  var qi=0,score=0,locked=false;
  var optsEl=$("#opts"),fb=$("#fb"),spk=$("#spk"),scn=$("#scn");
  function renderQ(){
    optsEl.innerHTML="";locked=false;fb.textContent="";
    Q[qi].o.forEach(function(k){var b=document.createElement("button");b.type="button";b.className="opt";b.setAttribute("aria-label","صورة");b.innerHTML=window.ART[k];b.addEventListener("click",function(e){pick(k,b,e)});optsEl.appendChild(b)});
    setTimeout(function(){say()},250);
  }
  function say(){spk.classList.add("pl");speak(Q[qi].w);setTimeout(function(){spk.classList.remove("pl")},1400)}
  spk.addEventListener("click",say);
  function burst(x,y){
    if(!hasG||reduce)return;
    for(var i=0;i<14;i++){var s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 64 64");s.setAttribute("class","pst");s.innerHTML='<path d="M32 4l8 17 18 2-13 12 4 18-17-9-17 9 4-18L6 23l18-2Z" fill="'+["#F4A259","#BC4B51","#FFE9B8","#3DDBA0"][i%4]+'"/>';s.style.left=x+"px";s.style.top=y+"px";document.body.appendChild(s);
      gsap.to(s,{x:(Math.random()-.5)*260,y:(Math.random()-.8)*220,rotation:Math.random()*360,scale:Math.random()*1.2+.4,opacity:0,duration:1.1+Math.random()*.5,ease:"power2.out",onComplete:function(){s.remove()}})}
  }
  function pick(k,b,e){
    if(locked)return;
    if(k===Q[qi].w){
      locked=true;b.classList.add("ok");score++;scn.textContent=score;fb.textContent=["Great!","Perfect!","Well done!"][qi%3];
      var r=b.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2);
      if(hasG&&!reduce)gsap.fromTo(b,{scale:1},{scale:1.12,yoyo:true,repeat:1,duration:.18});
      setTimeout(function(){qi=(qi+1)%Q.length;renderQ()},1500);
    }else{
      b.classList.add("no");fb.textContent="Try again";
      if(hasG&&!reduce)gsap.fromTo(b,{x:-8},{x:0,duration:.5,ease:"elastic.out(2,.3)"});
      setTimeout(function(){b.classList.remove("no")},700);
    }
  }
  renderQ();

  var bt=$("#bt"),bs=$("#bs"),bub=$("#bub"),bi=0;
  var BS=[["Hello!","مرحبًا"],["Good morning","صباح الخير"],["Thank you","شكرًا"],["Well done!","أحسنت"],["I am Ramool","أنا رمّول"]];
  if(hasG&&!reduce)setInterval(function(){bi=(bi+1)%BS.length;gsap.to(bub,{scale:.4,opacity:0,duration:.2,onComplete:function(){bt.textContent=BS[bi][0];bs.textContent=BS[bi][1];gsap.to(bub,{scale:1,opacity:1,duration:.5,ease:"back.out(2.4)"})}})},2800);
  $("#catw").addEventListener("click",function(){speak(BS[bi][0])});
  $("#catw").style.cursor="pointer";

  var cat=$("#cat");cat.style.transformOrigin="50% 90%";
  addEventListener("pointermove",function(e){
    var r=cat.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.42;
    var dx=e.clientX-cx,dy=e.clientY-cy,m=Math.max(1,Math.hypot(dx,dy)),k=Math.min(1,m/200)*5;
    var t="translate("+(dx/m*k).toFixed(2)+"px,"+(dy/m*k).toFixed(2)+"px)";
    cat.style.transform="rotate("+(dx/m*k*.8).toFixed(2)+"deg)";
  },{passive:true});

  function counters(){
    $$("[data-n]").forEach(function(el){
      var n=+el.getAttribute("data-n");
      if(!hasG||reduce){el.textContent=n;return}
      var o={v:0};ScrollTrigger.create({trigger:el,start:"top 90%",once:true,onEnter:function(){gsap.to(o,{v:n,duration:1.6,ease:"power2.out",onUpdate:function(){el.textContent=Math.round(o.v)}})}});
    });
  }
  function parents(){
    var rng=$("#rng"),rn=$("#rn"),mg=$("#mg");
    function final(){rng.style.strokeDashoffset=251.3*(1-.82);rn.textContent="82%";$$(".bar i").forEach(function(i){i.style.width=i.getAttribute("data-w")+"%"});mg.textContent=mg.getAttribute("data-t")}
    if(!hasG||reduce){final();return}
    ScrollTrigger.create({trigger:"#pc",start:"top 80%",once:true,onEnter:function(){
      var o={v:0};gsap.to(o,{v:82,duration:1.8,ease:"power3.out",onUpdate:function(){rn.textContent=Math.round(o.v)+"%";rng.style.strokeDashoffset=251.3*(1-o.v/100)}});
      $$(".bar i").forEach(function(i,k){gsap.to(i,{width:i.getAttribute("data-w")+"%",duration:1.4,delay:.2+k*.15,ease:"power3.out"})});
      var t=mg.getAttribute("data-t"),c=0;var iv=setInterval(function(){c++;mg.textContent=t.slice(0,c);if(c>=t.length)clearInterval(iv)},38);
    }});
  }
  counters();parents();
  if(!hasG||reduce){$$(".stn").forEach(function(c){c.classList.add("on")});return}

  var tl=gsap.timeline({defaults:{ease:"power4.out"}});
  var sc=$("#scr"),L=sc.getTotalLength();sc.style.strokeDasharray=L;
  tl.from("#k1",{y:-24,opacity:0,duration:.7})
    .from("#h1 .w i",{yPercent:115,duration:1,stagger:.09},"-=.4")
    .from(sc,{strokeDashoffset:L,duration:.9,ease:"power2.inOut"},"-=.5")
    .from("#ld",{y:20,opacity:0,duration:.7},"-=.6")
    .from("#tk",{y:40,opacity:0,scale:.95,duration:.9,ease:"back.out(1.6)"},"-=.5")
    .from("#sunG",{y:230,duration:2,ease:"power3.out"},0)
    .from(["#L0","#L1","#L2","#L3"],{y:90,opacity:0,duration:1.3,stagger:.12},0.1)
    .from(".lt",{scale:0,rotation:-60,transformOrigin:"50% 50%",duration:.9,ease:"back.out(2.2)",stagger:.1},.9)
    .from("#catw",{y:170,duration:1.1,ease:"back.out(1.4)"},1)
    .from("#bub",{scale:0,duration:.6,ease:"back.out(2.4)"},1.8);
  $$(".lt").forEach(function(t,i){gsap.to(t,{y:i%2?-12:12,rotation:"+="+(i%2?6:-6),duration:2.4+i*.3,yoyo:true,repeat:-1,ease:"sine.inOut",delay:2+i*.2,transformOrigin:"50% 50%"})});
  gsap.to("#cl",{x:-80,duration:30,repeat:-1,yoyo:true,ease:"sine.inOut"});
  gsap.to("#palm",{rotation:2.2,transformOrigin:"996px 392px",duration:2.6,yoyo:true,repeat:-1,ease:"sine.inOut"});
  gsap.to("#cat",{scaleY:1.03,transformOrigin:"50% 100%",duration:1.6,yoyo:true,repeat:-1,ease:"sine.inOut"});

  var st={trigger:".hero",start:"top top",end:"bottom top",scrub:true};
  gsap.to("#sunG",{y:260,scrollTrigger:{trigger:".hero",start:"top top",end:"bottom 30%",scrub:true}});
  gsap.to("#L0",{y:70,scrollTrigger:st});gsap.to("#L1",{y:46,scrollTrigger:st});gsap.to("#L2",{y:22,scrollTrigger:st});
  gsap.to(".hero .txt",{y:-60,opacity:.2,scrollTrigger:{trigger:".hero",start:"top top",end:"70% top",scrub:true}});
  var hero=$(".hero"),ks=[["#L0",8],["#L1",14],["#L2",22],["#lt",-26],["#sunG",-12]];
  hero.addEventListener("pointermove",function(e){
    var r=hero.getBoundingClientRect(),nx=(e.clientX-r.left)/r.width-.5;
    ks.forEach(function(k){gsap.to(k[0],{x:nx*k[1]*2,duration:.9,ease:"power2.out",overwrite:"auto"})});
  });

  var jr=$("#jr"),P=$("path",jr),clr=$("#clr"),trav=$("#trav"),cards=$$(".stn",jr),total=P.getTotalLength();
  function ptY(y){var a=0,b=total,m,p;for(var i=0;i<22;i++){m=(a+b)/2;p=P.getPointAtLength(m);if(p.y<y)a=m;else b=m}return P.getPointAtLength((a+b)/2)}
  trav.style.margin="0";trav.style.transform="translate(-50%,-50%)";
  function setP(p){
    clr.setAttribute("height",p*1000);var pt=ptY(p*1000);trav.style.left=pt.x+"%";trav.style.top=(p*100)+"%";
    cards.forEach(function(c){var f=(c.offsetTop+c.offsetHeight*.5)/jr.offsetHeight;c.classList.toggle("on",p>=f-.02)});
  }
  setP(0);
  ScrollTrigger.create({trigger:jr,start:"top 70%",end:"bottom 55%",scrub:.5,onUpdate:function(s){setP(s.progress)}});
  cards.forEach(function(c,i){gsap.from(c,{opacity:0,y:60,scale:.86,rotation:i%2?5:-5,duration:.9,ease:"back.out(1.5)",scrollTrigger:{trigger:c,start:"top 90%",once:true}})});
  gsap.to(trav,{scale:1.18,duration:.8,yoyo:true,repeat:-1,ease:"sine.inOut"});

  var mag=$("#mag");
  mag.addEventListener("pointermove",function(e){var r=mag.getBoundingClientRect();gsap.to(mag,{x:(e.clientX-r.left-r.width/2)*.3,y:(e.clientY-r.top-r.height/2)*.4,duration:.3})});
  mag.addEventListener("pointerleave",function(){gsap.to(mag,{x:0,y:0,duration:.6,ease:"elastic.out(1,.4)"})});
  gsap.from(".cta .ring",{scale:.6,opacity:0,duration:1.4,stagger:.2,scrollTrigger:{trigger:".cta",start:"top 80%",once:true}});
  addEventListener("load",function(){ScrollTrigger.refresh()});
})();
