(function(){
var EXEC='https://script.google.com/macros/s/AKfycbzsTKwDljk0yxB9c6nk8ezzdghoimdILVkFj6b9FGhJxJtU_cYgAag2nWD5fQt0IvGkew/exec';
var Q=new URLSearchParams(location.search);
var CODE=(Q.get('s')||'').replace(/[^a-zA-Z0-9]/g,'');
var OPEN=Q.get('open')==='1';
var KEY='gram_'+(CODE||'guest');
var app=document.getElementById('app');
var PASS=0.8, NEED=5; // 5 من 6
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
var P=load();
function beacon(o){if(!CODE)return;try{var u=EXEC+'?api=grs&s='+encodeURIComponent(CODE);for(var k in o)u+='&'+k+'='+encodeURIComponent(o[k]);fetch(u).catch(function(){})}catch(e){}}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function hl(s){return s.replace(/\*([^*]+)\*/g,'<b>$1</b>')}
var RUN=/[A-Za-z*'’][A-Za-z0-9*'’ \.\-\/,!?:=+_\u2014]*[A-Za-z0-9*'’.!?_]|[A-Za-z]/g;
function F(s){s=esc(s);return s.replace(RUN,function(m){return '<span class="en">'+hl(m)+'</span>'})}
function isEn(s){return !/[\u0600-\u06FF]/.test(s)}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}
function unlocked(i){return OPEN||i==0||(P[ST[i-1].id]&&P[ST[i-1].id].pass)}
function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
function img(n,c){return '<div class="ch '+(c||'')+'"><img src="img/'+n+'.jpg" alt=""></div>'}
function stars(n){var s='';for(var i=1;i<=3;i++)s+=(i<=n?'⭐':'☆');return s}

/* ================= الرئيسية ================= */
function home(){
  stopPlayer();
  var done=0;ST.forEach(function(s){if(P[s.id]&&P[s.id].pass)done++});
  var h='<div class="top"><h1>تأسيس القواعد</h1><span class="cn">'+done+' / '+ST.length+'</span></div>'+
  '<div class="hero">'+img('boy')+'<div style="flex:1"><h2>ابدأ من الصفر</h2><p>كل مرحلة: شرح متحرك، ثم تدريب بتفسير، ثم اختبار. اجتز الاختبار بنسبة 80% لتفتح المرحلة التالية.</p><div class="bar"><i style="width:'+(done/ST.length*100)+'%"></i></div></div></div><div class="list">';
  var cur=-1;for(var i=0;i<ST.length;i++){if(!(P[ST[i].id]&&P[ST[i].id].pass)){cur=i;break}}
  ST.forEach(function(s,i){
    var u=unlocked(i),r=P[s.id]||{};
    var cls='sg'+(u?'':' lock')+(r.pass?' done':'')+(i==cur&&u?' cur':'');
    h+='<button class="'+cls+'" data-i="'+i+'"><div class="ic">'+(u?s.ic:'🔒')+'</div><div class="tx"><div class="n">المرحلة '+(i+1)+'</div><div class="tt">'+esc(s.t)+'</div><div class="sm">'+esc(s.sum)+'</div></div><div class="st">'+(r.pass?stars(r.stars):(u?'◀':''))+'</div></button>';
  });
  h+='</div>';
  app.innerHTML=h;
  [].forEach.call(app.querySelectorAll('.sg'),function(b){b.onclick=function(){var i=+b.dataset.i;if(!unlocked(i)){b.animate([{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'none'}],{duration:260});return}stageMenu(i)}});
}

/* ================= قائمة المرحلة ================= */
function stageMenu(i){onHome=false;
  var s=ST[i],r=P[s.id]||{};
  app.innerHTML='<div class="top"><button class="bk" id="b">‹ الرئيسية</button><span class="cn">المرحلة '+(i+1)+'</span></div>'+
  '<div class="rs"><div style="font-size:60px">'+s.ic+'</div><h2 style="font-size:24px;margin:4px 0">'+esc(s.t)+'</h2><p class="msg">'+esc(s.sum)+'</p>'+
  (r.pass?'<div class="stars">'+stars(r.stars)+'</div><div class="lvl a">أفضل نتيجة: '+r.best+'%</div>':'')+
  '<div class="btns"><button class="p" id="e">1 · الشرح المتحرك</button><button id="p">2 · التدريب (مع تفسير كل إجابة)</button><button class="g" id="t">3 · اختبار الإتقان</button></div></div>';
  document.getElementById('b').onclick=home;
  document.getElementById('e').onclick=function(){explain(i)};
  document.getElementById('p').onclick=function(){practice(i)};
  document.getElementById('t').onclick=function(){test(i)};
}

/* ================= الشرح ================= */
var timer=null,playing=true,cur=0,left=0,t0=0,SC=[],CI=0;
function stopPlayer(){clearTimeout(timer)}
function sceneHTML(c){
  var d=0.3,h='',n=0;
  function R(x,delay,cls){return '<div class="rv '+(cls||'')+'" style="animation-delay:'+delay.toFixed(1)+'s">'+x+'</div>'}
  var title='<div class="ttl">'+F(c.t)+'</div>'+(c.s?'<div class="sub">'+F(c.s)+'</div>':'');
  var dur=10;
  if(c.k=='intro'){
    h=title+'<div class="mas ch">'+'<img src="img/'+c.img+'.jpg" alt="" style="width:100%"></div>'+R('<div class="say en">'+hl(esc(c.say))+'</div>',1.2,'pp');
    dur=10;
  }else if(c.k=='rule'){
    h=title;
    if(c.big){h+='<div class="bigs">'+c.big.map(function(b,k){return R('<span class="big">'+F(b)+'</span>',d+k*.5,'pp')}).join('')+'</div>';d+=c.big.length*.5+.4}
    h+='<div class="ex">'+c.ex.map(function(e,k){return R('<div class="exr"><div class="a en">'+hl(esc(e[0]))+'</div><div class="b">'+F(e[1])+'</div></div>',d+k*1.9)}).join('')+'</div>';d+=c.ex.length*1.9;
    if(c.note){h+=R('<div class="note">'+F(c.note)+'</div>',d+.2);d+=2}
    dur=Math.max(11,d+5);
  }else if(c.k=='cmp'){
    h=title;
    [c.a,c.b].forEach(function(x){
      h+=R('<div class="cm"><div class="h"><span class="e en">'+hl(esc(x.h))+'</span><span class="a">'+F(x.ar)+'</span></div><div class="ex">'+x.ex.map(function(e){return '<div class="exr"><div class="a en">'+hl(esc(e[0]))+'</div><div class="b">'+F(e[1])+'</div></div>'}).join('')+'</div></div>',d);
      d+=1.6+x.ex.length*.9;
    });
    if(c.note){h+=R('<div class="note">'+F(c.note)+'</div>',d);d+=1.5}
    dur=Math.max(12,d+5);
  }else if(c.k=='tbl'){
    var cols=c.head.length;
    h=title+'<div class="tb">'+R('<div class="tr hd c'+cols+'">'+c.head.map(function(x){return '<span>'+F(x)+'</span>'}).join('')+'</div>',.2);
    c.rows.forEach(function(r,k){h+=R('<div class="tr c'+cols+'">'+r.map(function(x){return '<span>'+F(x)+'</span>'}).join('')+'</div>',.8+k*1.3)});
    h+='</div>';dur=Math.max(11,c.rows.length*1.3+6);
  }else if(c.k=='err'){
    h=title+'<div class="er">';
    c.list.forEach(function(e,k){h+=R('<div class="erw"><div class="w">✗ '+esc(e[0])+'</div><div class="k">✓ '+esc(e[1])+'</div><div class="y">'+F(e[2])+'</div></div>',.4+k*2.4)});
    h+='</div>';dur=c.list.length*2.4+6;
  }
  return {html:h,dur:dur};
}
function explain(i){onHome=false;
  stopPlayer();CI=i;var s=ST[i];SC=s.sc.map(sceneHTML);cur=0;playing=true;
  app.innerHTML='<div class="top"><button class="bk" id="b">‹ المرحلة</button><h1 style="font-size:16px">'+esc(s.t)+'</h1><span class="cn" dir="ltr" id="cnt"></span></div><div class="prog" id="prog"></div>'+
  '<div class="stage" id="stage"></div><div class="cap" id="cap"></div><div class="ctr"><button id="nx">التالي</button><button class="main" id="pp">إيقاف</button><button id="pv">السابق</button></div>';
  var st=document.getElementById('stage'),pg=document.getElementById('prog');
  SC.forEach(function(x,k){st.insertAdjacentHTML('beforeend','<section class="sc">'+x.html+'</section>');pg.insertAdjacentHTML('beforeend','<i><b></b></i>')});
  document.getElementById('b').onclick=function(){stopPlayer();stageMenu(i)};
  document.getElementById('nx').onclick=function(){if(cur>=SC.length-1){practice(i)}else show(cur+1)};
  document.getElementById('pv').onclick=function(){show(cur-1)};
  document.getElementById('pp').onclick=function(){setPlay(!playing)};
  show(0);
}
function show(n){
  cur=Math.max(0,Math.min(SC.length-1,n));
  var secs=document.querySelectorAll('.sc');
  [].forEach.call(secs,function(s){s.classList.remove('on')});void app.offsetWidth;secs[cur].classList.add('on');secs[cur].scrollTop=0;
  var bars=document.getElementById('prog').children;
  for(var k=0;k<bars.length;k++)bars[k].className='';void app.offsetWidth;
  for(var k=0;k<bars.length;k++){bars[k].className=k<cur?'done':(k==cur?'cur':'');bars[k].style.setProperty('--d',SC[cur].dur+'s')}
  document.getElementById('cnt').textContent=(cur+1)+' / '+SC.length;
  document.getElementById('cap').innerHTML='<div>'+F(ST[CI].sc[cur].cap)+'</div>';
  var last=cur==SC.length-1;
  var nx=document.getElementById('nx');nx.textContent=last?'ابدأ التدريب':'التالي';nx.className=last?'go':'';
  clearTimeout(timer);left=SC[cur].dur*1000;t0=Date.now();
  if(playing&&!last)timer=setTimeout(function(){show(cur+1)},left);
}
function setPlay(p){playing=p;app.classList.toggle('paused',!p);document.getElementById('pp').textContent=p?'إيقاف':'تشغيل';
  if(!p){clearTimeout(timer);left-=Date.now()-t0}else if(cur<SC.length-1){t0=Date.now();timer=setTimeout(function(){show(cur+1)},left)}}

/* ================= الأسئلة ================= */
function mk(q,idx){return {i:idx,s:q[0],y:q[1],c:q[2],o:shuffle(q.slice(2))}}
function runQuiz(i,items,mode,done){
  var s=ST[i],k=0,ok=0,miss=[];
  function render(){
    var it=items[k];
    app.innerHTML='<div class="top"><button class="bk" id="b">‹ المرحلة</button><h1 style="font-size:16px">'+(mode=='p'?'تدريب':'اختبار')+' · '+esc(s.t)+'</h1><span class="cn" dir="ltr">'+(k+1)+' / '+items.length+'</span></div>'+
    '<div class="qz"><div class="qbar"><i style="width:'+(k/items.length*100)+'%"></i></div><div class="qc"><div class="sub">'+(it.s.indexOf('___')>=0?'اختر الكلمة التي تكمل الجملة':'اختر الإجابة الصحيحة')+'</div><div class="qs" id="qs">'+esc(it.s).replace('___','<u>____</u>')+'</div><div class="qo" id="qo">'+it.o.map(function(o,j){return '<button data-j="'+j+'">'+esc(o)+'</button>'}).join('')+'</div><div id="fb"></div></div></div>';
    document.getElementById('b').onclick=function(){stageMenu(i)};
    var locked=false;
    [].forEach.call(document.querySelectorAll('#qo button'),function(b){b.onclick=function(){
      if(locked)return;locked=true;var v=it.o[+b.dataset.j],good=(v==it.c);
      [].forEach.call(document.querySelectorAll('#qo button'),function(x){var xv=it.o[+x.dataset.j];if(xv==it.c)x.classList.add('ok');else if(x===b)x.classList.add('no');else x.classList.add('dim')});
      var qs=document.getElementById('qs');if(it.s.indexOf('___')>=0){qs.innerHTML=esc(it.s).replace('___','<u>'+esc(it.c)+'</u>');qs.classList.add('filled')}
      if(good)ok++;else miss.push(it);
      var fb=document.getElementById('fb'),more=k<items.length-1;
      var html='';
      if(mode=='p'){
        html='<div class="fb '+(good?'ok':'no')+'"><b>'+(good?'أحسنت! ✓':'ليست هذه. الصحيح: <span class="en">'+esc(it.c)+'</span>')+'</b>'+F(it.y)+'</div>';
      }else{
        html='<div class="fb '+(good?'ok':'no')+'"><b>'+(good?'صحيح ✓':'خطأ ✗')+'</b></div>';
      }
      fb.innerHTML=html+'<button class="nx" id="nxq">'+(more?'السؤال التالي':'عرض النتيجة')+'</button>';
      document.getElementById('nxq').onclick=function(){k++;if(k<items.length)render();else done(ok,miss)};
    }});
  }
  render();
}
function practice(i){onHome=false;
  stopPlayer();var s=ST[i];
  var items=s.pr.map(function(q,n){return mk(q,n)});
  runQuiz(i,items,'p',function(ok,miss){
    var pct=Math.round(ok/items.length*100);
    app.innerHTML='<div class="top"><button class="bk" id="b">‹ المرحلة</button><h1 style="font-size:16px">نتيجة التدريب</h1><span></span></div><div class="rs">'+img('boy')+'<div class="pct">'+ok+' / '+items.length+'</div><p class="msg">'+(ok==items.length?'ممتاز! أنت جاهز للاختبار.':(ok>=3?'جيد. راجع الأسئلة التي أخطأت فيها ثم جرب الاختبار.':'الأفضل أن تعيد الشرح مرة أخرى قبل الاختبار.'))+'</p>'+
    (miss.length?'<div class="wk"><h3>ما أخطأت فيه</h3>'+miss.map(function(m){return '<div class="it"><span class="en">'+esc(m.s)+'</span>الصواب: <span class="en">'+esc(m.c)+'</span> — '+F(m.y)+'</div>'}).join('')+'</div>':'')+
    '<div class="btns"><button class="g" id="t">ابدأ اختبار الإتقان</button><button id="e">أعد الشرح</button><button id="pr">أعد التدريب</button></div></div>';
    document.getElementById('b').onclick=function(){stageMenu(i)};
    document.getElementById('t').onclick=function(){test(i)};
    document.getElementById('e').onclick=function(){explain(i)};
    document.getElementById('pr').onclick=function(){practice(i)};
  });
}
function test(i,retry,prev){onHome=false;
  stopPlayer();var s=ST[i];
  var items=retry?retry:shuffle(s.ts.map(function(q,n){return mk(q,n)}));
  var total=s.ts.length;
  runQuiz(i,items,'t',function(ok,miss){
    var good=retry?(prev.ok+ok):ok;
    var pct=Math.round(good/total*100),pass=pct>=PASS*100;
    var r=P[s.id]||{};r.tries=(r.tries||0)+1;r.last=pct;
    if(pct>(r.best||0))r.best=pct;
    var stn=pct==100&&!retry?3:(pct>=90?3:(pass?(retry?1:2):0));
    if(pass){r.pass=true;r.stars=Math.max(r.stars||0,stn||1)}
    P[s.id]=r;save(P);
    beacon({st:s.id,p:pct,t:r.tries,m:miss.map(function(m){return m.i}).join('-'),ps:pass?1:0});
    result(i,good,total,pct,pass,miss,retry,stn);
  });
}
function result(i,ok,total,pct,pass,miss,retry,stn){
  var s=ST[i],next=ST[i+1];
  var lv=pct>=90?['a','متقن']:(pass?['b','جيد جدًا']:['c','يحتاج مراجعة']);
  var h='<div class="top"><button class="bk" id="b">‹ المرحلة</button><h1 style="font-size:16px">نتيجة الاختبار</h1><span></span></div><div class="rs">'+img(pass?'boy':'cat');
  h+='<div class="stars">'+(pass?[1,2,3].map(function(n){return '<span class="'+(n<=stn?'on':'')+'" style="'+(n<=stn?'animation-delay:'+(n*.35)+'s':'opacity:.3')+'">⭐</span>'}).join(''):'')+'</div>';
  h+='<div class="pct">'+pct+'%</div><div class="lvl '+lv[0]+'">'+lv[1]+'</div>';
  h+='<p class="msg">'+(pass?(next?'أحسنت! فُتحت المرحلة التالية: <b>'+esc(next.t)+'</b>':'ما شاء الله! أنهيت كل المراحل.'):'نتيجتك أقل من 80%. لا بأس، ارجع إلى الشرح ثم أعد المحاولة.')+'</p>';
  if(miss.length){
    h+='<div class="wk"><h3>نقطة الضعف: '+miss.length+(miss.length==1?' سؤال':' أسئلة')+'</h3>'+miss.map(function(m){return '<div class="it"><span class="en">'+esc(m.s).replace('___',esc(m.c))+'</span>'+F(m.y)+'</div>'}).join('')+'</div>';
  }
  h+='<div class="btns">';
  if(pass&&next)h+='<button class="p" id="n">المرحلة التالية</button>';
  if(!pass&&miss.length&&!retry)h+='<button class="g" id="r">أعد الأسئلة التي أخطأت فيها فقط</button>';
  if(!pass)h+='<button class="p" id="e">أعد الشرح</button>';
  h+='<button id="a">أعد الاختبار كاملًا</button><button id="h">كل المراحل</button></div></div>';
  app.innerHTML=h;
  document.getElementById('b').onclick=function(){stageMenu(i)};
  var g=function(id,f){var e=document.getElementById(id);if(e)e.onclick=f};
  g('n',function(){stageMenu(i+1)});
  g('e',function(){explain(i)});
  g('a',function(){test(i)});
  g('h',home);
  g('r',function(){test(i,miss.map(function(m){return {i:m.i,s:m.s,y:m.y,c:m.c,o:shuffle(m.o)}}),{ok:ok})});
  if(pass){for(var k=0;k<22;k++){(function(k){setTimeout(function(){var c=document.createElement('div');c.className='conf';c.textContent=['🎉','⭐','✨','🎈'][k%4];c.style.left=Math.random()*90+'%';app.appendChild(c);setTimeout(function(){c.remove()},2300)},k*90)})(k)}}
}
var onHome=true;
var _home=home;home=function(){onHome=true;_home()};
function sync(){
  if(!CODE)return;
  try{fetch(EXEC+'?api=grp&s='+encodeURIComponent(CODE)).then(function(r){return r.json()}).then(function(o){
    if(!o||o.error)return;var ch=false;
    ST.forEach(function(s){var p=o[s.id];if(p===undefined)return;var r=P[s.id]||(P[s.id]={});
      if(p>(r.best||0)){r.best=p;ch=true}
      if(p>=80&&!r.pass){r.pass=true;r.stars=r.stars||(p>=90?3:2);ch=true}});
    if(ch){save(P);if(onHome)home()}
  }).catch(function(){})}catch(e){}
}
home();sync();
})();
