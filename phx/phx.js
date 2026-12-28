(function(){
var D=window.PHX,ST=D.st,J=window.JUDGE;
var EXEC='https://script.google.com/macros/s/AKfycbzsTKwDljk0yxB9c6nk8ezzdghoimdILVkFj6b9FGhJxJtU_cYgAag2nWD5fQt0IvGkew/exec';
var Q=new URLSearchParams(location.search),CODE=(Q.get('s')||'').replace(/[^a-zA-Z0-9]/g,''),OPEN=Q.get('open')==='1';
var KEY='phx_'+(CODE||'guest'),APP=document.getElementById('app');
var RV=[1,3,7,14];
var STAGE={1:'أصوات الحروف',2:'حرف a القصير',3:'حروف e i o u القصيرة',4:'الحروف المزدوجة',5:'الحروف المتجاورة',6:'الـ e السحرية',7:'أزواج الحروف المتحركة',8:'قراءة الجمل'};
var P=load();
function load(){try{var o=JSON.parse(localStorage.getItem(KEY));if(o&&o.st)return o}catch(e){}return{st:{},diag:null}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}
function $(s,r){return(r||document).querySelector(s)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function en(t,c){var s=el('span','en '+(c||''),t);return s}
function rnd(a){return a.slice().sort(function(){return Math.random()-.5})}
function view(){APP.innerHTML='';return APP}
function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
/* ---------- صوت ---------- */
var AC;function beep(ok){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.connect(g);g.connect(AC.destination);o.frequency.value=ok?880:220;g.gain.value=.08;o.start();o.stop(AC.currentTime+(ok?.15:.25))}catch(e){}}
var CUR=null;
function play(w){return new Promise(function(res){
 var raw=String(w).toLowerCase();w=raw.replace(/[^a-z0-9 ]/g,'').trim().replace(/\s+/g,'_')||raw;var urls=['audio/'+w+'.mp3','../speak/audio/'+w+'.mp3'],i=0;
 function tts(){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(raw);u.lang='en-US';u.rate=.8;var vs=speechSynthesis.getVoices().filter(function(v){return/^en[-_]US/i.test(v.lang)});if(vs[0])u.voice=vs[0];u.onend=res;u.onerror=res;speechSynthesis.speak(u)}catch(e){res()}}
 function next(){if(i>=urls.length){tts();return}try{if(CUR)CUR.pause()}catch(e){}var a=new Audio(urls[i++]);CUR=a;a.onended=res;a.onerror=next;var p=a.play();if(p&&p.catch)p.catch(next)}
 next()})}
/* ---------- تسجيل وتحكيم ---------- */
function listen(){return new Promise(function(res){
 if(window.__SRMOCK){setTimeout(function(){var a=window.__SRMOCK();res(a?{alts:a}:{err:'no-speech'})},40);return}
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){res({err:'unsupported'});return}
 try{speechSynthesis.cancel();if(CUR)CUR.pause()}catch(e){}
 var r;try{r=new SR()}catch(e){res({err:'unsupported'});return}
 r.lang='en-US';r.interimResults=false;r.maxAlternatives=5;r.continuous=false;var got=false;
 r.onresult=function(ev){got=true;var al=[];for(var n=0;n<ev.results.length;n++)for(var k=0;k<ev.results[n].length;k++)al.push(ev.results[n][k].transcript);res({alts:al})};
 r.onerror=function(ev){got=true;var e=ev&&ev.error;res({err:(e==='no-speech'||e==='aborted')?'no-speech':(e==='not-allowed'||e==='service-not-allowed')?'denied':'error'})};
 r.onend=function(){if(!got)res({err:'no-speech'})};
 try{r.start()}catch(e){res({err:'error'})}})}
/* بطاقة تسجيل: target كلمة أو جملة. o.max عدد المحاولات، o.model يُسمع النموذج بعد الخطأ، o.skip يسمح بالتخطي */
function askSpeak(box,target,kind,o,done){
 var tries=0,heard=[],self=false,busy=false;
 var mic=el('div','mic'),b=el('button','micb','🎤'),st=el('div','st');b.setAttribute('aria-label','سجّل صوتك');
 mic.append(b);box.append(mic,st);
 var lbl=el('div','small','اضغط وانطق');lbl.style.textAlign='center';mic.append(lbl);
 var sk;if(o.skip){sk=el('button','bk','تخطّي');sk.style.cssText='display:block;margin:6px auto';sk.onclick=function(){fin(false,true)};box.append(sk)}
 function fin(ok,skipped){if(self&&!skipped)window.__SC=(window.__SC||0)+1;b.disabled=true;if(sk)sk.remove();done({ok:ok,tries:tries,heard:heard.join(' | '),self:self,skipped:!!skipped})}
 function noMic(why){self=true;b.textContent='✅';lbl.textContent='اضغط بعد أن تنطق';st.innerHTML='';st.append(el('div','no',why==='denied'?'لم يُسمح للتطبيق بالميكروفون. انطق بصوتك ثم اضغط ✅':'التسجيل غير متاح على هذا الجهاز. انطق بصوتك ثم اضغط ✅'));b.onclick=function(){tries++;beep(true);fin(true)}}
 b.onclick=function(){
  if(busy)return;busy=true;b.classList.add('on');lbl.textContent='أسمعك...';st.textContent='';
  listen().then(function(r){busy=false;b.classList.remove('on');lbl.textContent='اضغط وانطق';
   if(r.err==='unsupported'||r.err==='denied'){noMic(r.err);return}
   if(r.err){st.innerHTML='';st.append(el('div','no','لم أسمعك. اقترب من الجوال وانطق بصوت أوضح، ثم اضغط من جديد'));return}
   tries++;var ok,h=r.alts[0]||'';
   if(kind==='sent'){var s=J.sentence(target,r.alts);ok=s.ok;h=s.heard||h}else ok=J.word(target,r.alts);
   heard.push(h);
   if(ok){beep(true);st.innerHTML='';st.append(el('div','ok pop','🌟 ممتاز! سمعتك تنطق جيدًا'));b.disabled=true;
    (kind==='word'&&o.reward!==false?play(target):wait(500)).then(function(){return wait(500)}).then(function(){fin(true)});return}
   beep(false);
   if(tries>=o.max){st.innerHTML='';st.append(el('div','no','سمعتك تقول: '),en(h||'؟'),el('div','small','لا بأس، سنراجعها لاحقًا'));b.disabled=true;
    (o.model?play(target):wait(300)).then(function(){return wait(900)}).then(function(){fin(false)});return}
   st.innerHTML='';st.append(el('div','no','قريب! سمعتك: '),en(h||'؟'),el('div','small','حاول مرة أخرى ('+tries+'/'+o.max+')'));
   if(o.model)play(target)})};
}
/* ---------- إملاء ببطاقات الحروف ---------- */
function dictate(box,word,done){
 var L=word.split(''),slots=[],pool=L.slice(),abc='abcdefghijklmnopqrstuvwxyz'.split('').filter(function(x){return L.indexOf(x)<0});
 rnd(abc).slice(0,2).forEach(function(x){pool.push(x)});pool=rnd(pool);
 var info=el('div','small','استمع للكلمة ثم رتّب حروفها');info.style.textAlign='center';
 var pb=el('button','btn o','🔊 استمع');pb.onclick=function(){play(word)};
 var sw=el('div','slots'),tw=el('div','tiles'),st=el('div','st'),fill=[],tiles=[];
 L.forEach(function(){var s=el('div','slot','');sw.append(s);slots.push(s)});
 pool.forEach(function(ch){var t=el('button','tile',ch);t.onclick=function(){if(fill.length>=L.length)return;fill.push({ch:ch,t:t});t.disabled=true;draw();if(fill.length===L.length)check()};tw.append(t);tiles.push(t)});
 function draw(){slots.forEach(function(s,i){s.textContent=fill[i]?fill[i].ch:''})}
 sw.onclick=function(){if(!fill.length||fill.length===L.length&&locked)return;var f=fill.pop();f.t.disabled=false;draw()};
 var locked=false;
 function check(){locked=true;var got=fill.map(function(f){return f.ch}).join(''),ok=got===word;beep(ok);
  st.innerHTML='';st.append(el('div',ok?'ok pop':'no',ok?'🌟 أحسنت!':'الكلمة الصحيحة: '));if(!ok)st.append(en(word));
  tiles.forEach(function(t){t.disabled=true});
  wait(ok?900:1800).then(function(){done({ok:ok,heard:got})})}
 box.append(info,pb,sw,tw,st);setTimeout(function(){play(word)},300)}
/* ---------- الشاشة الرئيسية ---------- */
function stState(i){var x=ST[i],r=P.st[x.id];if(r&&r.pass)return r.placed?'placed':'pass';if(OPEN||i===0)return'open';var p=P.st[ST[i-1].id];return p&&p.pass?'open':'lock'}
function dueList(){var now=Date.now(),a=[];ST.forEach(function(x){var r=P.st[x.id];if(!r||!r.pass||r.placed)return;var k=r.rv||0;if(k>=RV.length)return;if(now>=(r.rvAt||r.pass)+RV[k]*864e5)a.push(x.id)});return a}
function home(){
 var A=view(),t=el('div','top');t.append(el('div','t','مسار الفونكس'));A.append(t);
 var n=ST.filter(function(x){return P.st[x.id]&&P.st[x.id].pass}).length;
 var hc=el('div','card');hc.append(el('div','',''),el('div','small','تقدّمك: '+n+' من '+ST.length+' محطة'));var br=el('div','bar');var b=el('b');b.style.width=Math.round(n/ST.length*100)+'%';br.append(b);hc.append(br);A.append(hc);
 if(!P.diag){var dc=el('div','card');dc.append(el('h2','','ابدأ باختبار تحديد المستوى'),el('p','small','يستغرق نحو خمس دقائق. اقرأ الكلمات بصوت عالٍ ليعرف التطبيق من أين تبدأ.'));var db=el('button','btn g','ابدأ الاختبار 🎤');db.onclick=diag;dc.append(db);var sk=el('button','bk','سأبدأ من أول المسار');sk.onclick=function(){P.diag={done:1,start:0,at:Date.now(),skipped:1};save();home()};dc.append(sk);A.append(dc)}
 var due=dueList();if(due.length){var rc=el('div','card');rc.append(el('h2','','⏰ مراجعة اليوم'),el('p','small','محطات تحتاج مراجعة قصيرة كي لا تُنسى: '+due.length));var rb=el('button','btn',' ابدأ المراجعة');rb.onclick=function(){review(due.slice())};rc.append(rb);A.append(rc)}
 var cur=0;ST.forEach(function(x,i){
  if(x.stage!==cur){cur=x.stage;A.append(el('div','stage','المرحلة '+cur+': '+STAGE[cur]))}
  var s=stState(i),r=P.st[x.id],b=el('button','stn '+(s==='lock'?'lock':s==='open'?'open':'pass'));
  b.append(el('div','ic',s==='lock'?'🔒':(s==='pass'||s==='placed')?'✓':String(i+1)));
  var tx=el('div','');var g=en(x.title,'g');tx.append(g);b.append(tx);
  if(r&&r.pass)b.append(el('div','s','⭐'.repeat(r.stars||1)));
  if(s!=='lock')b.onclick=function(){runStation(i)};else b.disabled=true;
  A.append(b)});
}
/* ---------- تشغيل محطة ---------- */
function bar(A,title,back){var t=el('div','top'),bk=el('button','bk','← رجوع');bk.onclick=back;t.append(bk,el('div','t',title));A.append(t)}
function dots(n,res,cur){var d=el('div','dots');for(var i=0;i<n;i++){var x=el('i',res[i]===true?'d':res[i]===false?'x':i===cur?'c':'');d.append(x)}return d}
function runStation(i){
 var x=ST[i],S={x:x,i:i,miss:[],tries:(P.st[x.id]&&P.st[x.id].tries)||0,used:{}};
 if(x.sounds.length)learn(S,0);else practice(S,rnd(x.w).slice(0,8),0,function(){test(S)});
}
function learn(S,k){
 var x=S.x;if(k>=x.sounds.length){practice(S,rnd(x.w).slice(0,8),0,function(){test(S)});return}
 var sd=x.sounds[k],A=view();bar(A,'محطة: '+x.title,home);
 var c=el('div','card'),g=el('div','bigg',sd[0].replace(/_/g,'…').replace(/^-/,'-'));c.append(g,el('p','small',sd[2]));
 var ch=el('div','chips');[sd[1]].concat(sd[3].filter(function(w){return w!==sd[1]})).forEach(function(w){var b=el('button','chip',w);b.onclick=function(){play(w)};ch.append(b)});c.append(ch);
 c.append(el('p','small','اضغط على أي كلمة لتسمعها، ثم انطق الكلمة الأولى بنفسك'));A.append(c);
 var cc=el('div','card');cc.append(el('div','sent',sd[1]));A.append(cc);
 play(sd[1]);
 askSpeak(cc,sd[1],'word',{max:3,model:true,skip:true},function(r){if(!r.ok)S.miss.push({w:sd[1],h:r.heard,p:1});learn(S,k+1)});
}
function practice(S,words,k,next){
 var A=view();bar(A,'اقرأ الكلمات',home);
 if(k>=words.length){next();return}
 if(k===0)S.res=[];var c=el('div','card');c.append(dots(words.length,S.res,k));c.append(el('div','bigw',words[k]));c.append(el('p','small','اقرأ الكلمة بصوتك، لن تُسمَع إلا بعد محاولتك'));A.append(c);
 askSpeak(c,words[k],'word',{max:3,model:true,skip:true},function(r){S.res[k]=r.ok;if(!r.ok)S.miss.push({w:words[k],h:r.heard,p:1});practice(S,words,k+1,next)});
}
function pick(S,pool,n){var u=S.used,f=pool.filter(function(w){return!u[w]});if(f.length<n){f=pool.slice();S.used={}}f=rnd(f).slice(0,n);f.forEach(function(w){S.used[w]=1});return f}
function test(S){
 S.tries++;var x=S.x,T={dec:[],dic:[],sen:[],miss:[]};
 var words=pick(S,x.t.concat(S.tries>1?x.w:[]),8);
 S.tdec=words;
 var A=view();bar(A,'اختبار المحطة',home);
 var c=el('div','card');c.append(el('h2','','اختبار قصير'),el('p','','ثلاثة أجزاء: قراءة كلمات، ثم إملاء، ثم قراءة جمل. لكل سؤال محاولة واحدة.'));var b=el('button','btn','هيّا نبدأ');b.onclick=function(){tDec(S,T,words,0)};c.append(b);A.append(c);
}
function tDec(S,T,words,k){
 var A=view();bar(A,'اختبار: قراءة الكلمات',home);
 if(k>=words.length){tDic(S,T,0);return}
 var c=el('div','card');c.append(dots(words.length,T.dec,k),el('div','bigw',words[k]));A.append(c);
 askSpeak(c,words[k],'word',{max:1,model:false,reward:true},function(r){T.dec[k]=r.ok;if(!r.ok)T.miss.push({w:words[k],h:r.heard});tDec(S,T,words,k+1)});
}
function tDic(S,T,k){
 var x=S.x,list=S.dl||(S.dl=rnd(x.d).slice(0,5)),A=view();bar(A,'اختبار: الإملاء',home);
 if(k>=list.length){tSen(S,T,0);return}
 var c=el('div','card');c.append(dots(list.length,T.dic,k));A.append(c);
 dictate(c,list[k],function(r){T.dic[k]=r.ok;if(!r.ok)T.miss.push({w:list[k],h:r.heard,dic:1});tDic(S,T,k+1)});
}
function tSen(S,T,k){
 var x=S.x,list=S.sl||(S.sl=rnd(x.ts).slice(0,3)),A=view();bar(A,'اختبار: قراءة الجمل',home);
 if(k>=list.length){result(S,T);return}
 var c=el('div','card');c.append(dots(list.length,T.sen,k),el('div','sent',list[k]));A.append(c);
 askSpeak(c,list[k],'sent',{max:1,model:false},function(r){T.sen[k]=r.ok;if(!r.ok)T.miss.push({w:list[k],h:r.heard});tSen(S,T,k+1)});
}
function cnt(a){return a.filter(function(v){return v===true}).length}
function beacon(o){if(!CODE)return;o.sc=window.__SC||0;window.__SC=0;var q=['api=phs','s='+encodeURIComponent(CODE)];for(var k in o)q.push(k+'='+encodeURIComponent(String(o[k]).slice(0,240)));try{fetch(EXEC+'?'+q.join('&'),{mode:'no-cors'}).catch(function(){})}catch(e){}}
function result(S,T){
 var x=S.x,a=cnt(T.dec),an=T.dec.length,b=cnt(T.dic),bn=T.dic.length,c=cnt(T.sen),cn=T.sen.length;
 var pa=a/an,pb=b/bn,pc=c/cn,pass=pa>=.8&&pb>=.8&&c>=2;
 var tot=Math.round((a+b+c)/(an+bn+cn)*100),stars=tot>=95?3:tot>=85?2:1;
 var r=P.st[x.id]||(P.st[x.id]={});r.tries=S.tries;r.best=Math.max(r.best||0,tot);
 if(pass){r.pass=Date.now();r.stars=Math.max(r.stars||0,stars);r.rv=0;r.rvAt=r.pass;r.placed=false}
 save();
 beacon({stn:x.id,a:a,an:an,b:b,bn:bn,c:c,cn:cn,ps:pass?1:0,t:S.tries,m:T.miss.map(function(m){return m.w+'~'+(m.h||'')}).join('|')});
 var A=view();bar(A,'نتيجة المحطة',home);var cd=el('div','card');
 cd.append(el('div','stars pop',pass?'⭐'.repeat(stars):'💪'),el('h2','',pass?'أتقنتَ هذه المحطة!':'اقتربتَ، نحتاج تدريبًا قصيرًا'));
 [['قراءة الكلمات',a,an],['الإملاء',b,bn],['قراءة الجمل',c,cn]].forEach(function(z){var rw=el('div','row');rw.append(el('div','l',z[0]));var br=el('div','bar'),bb=el('b');bb.style.width=Math.round(z[1]/z[2]*100)+'%';br.append(bb);rw.append(br,el('div','n',z[1]+'/'+z[2]));cd.append(rw)});
 A.append(cd);
 if(T.miss.length){var m=el('div','card');m.append(el('h2','','ما احتاج إلى تدريب'));T.miss.forEach(function(q){var row=el('div','miss');row.append(en(q.w));if(q.h)row.append(el('span','h',(q.dic?'كتبتَ: ':'سمعتك: ')+q.h));m.append(row)});A.append(m)}
 if(pass){var nx=ST[S.i+1];if(nx){var nb=el('button','btn g','المحطة التالية ←');nb.onclick=function(){runStation(S.i+1)};A.append(nb)}}
 else{var rb=el('button','btn','تدريب على الكلمات الصعبة');rb.onclick=function(){var ws=T.miss.map(function(q){return q.w}).filter(function(w){return/^[a-z]+$/.test(w)});ws=ws.concat(rnd(S.x.w).slice(0,4));S.res=[];S.dl=null;S.sl=null;practice(S,ws.slice(0,8),0,function(){test(S)})};A.append(rb)}
 var hb=el('button','btn o','القائمة');hb.onclick=home;A.append(hb);
}
/* ---------- اختبار تحديد المستوى ---------- */
var DG=[['sat','pin','tap','nap'],['dog','red','big','cup'],['ship','chin','that','ring'],['frog','stop','hand','black'],['cake','bike','home','cube'],['rain','tree','boat','moon']];
var DSTART=[0,1,'s4a','s5a','s6a','s7a'];
function startIdx(l){var v=DSTART[l];return typeof v==='number'?v:ST.findIndex(function(x){return x.id===v})}
function diag(){var D0={log:[]};dLevel(D0,1)}
function dLevel(D0,l){
 var words=DG[l],A=view();bar(A,'اختبار تحديد المستوى',home);
 var c=el('div','card');c.append(el('p','small','اقرأ كل كلمة بصوتك. لا تقلق من الخطأ، هذا ليعرف التطبيق مكانك.'));A.append(c);
 var res=[],k=0;
 function one(){
  A.innerHTML='';bar(A,'اختبار تحديد المستوى',home);
  if(k>=words.length){var ok=cnt(res)>=3;D0.log.push({l:l,ok:ok,n:cnt(res)});
   if(ok){if(l===0)fin(1);else if(l+1>=DG.length)fin(DG.length);else dLevel(D0,l+1)}
   else{if(l===1&&D0.lowTried!==1){D0.lowTried=1;dLevel(D0,0)}else fin(l===0?0:l)}return}
  var cd=el('div','card');cd.append(dots(words.length,res,k),el('div','bigw',words[k]));A.append(cd);
  askSpeak(cd,words[k],'word',{max:1,model:false},function(r){res[k]=r.ok;k++;one()});
 }
 one();
}
function fin(l){
 var s=startIdx(Math.min(l,DG.length-1)),pastAll=l>=DG.length;if(pastAll)s=ST.findIndex(function(x){return x.id==='s8a'});
 if(l===0)s=0;
 P.diag={done:1,start:s,at:Date.now()};
 for(var i=0;i<s;i++){var r=P.st[ST[i].id]||(P.st[ST[i].id]={});if(!r.pass){r.pass=Date.now();r.placed=true;r.stars=1}}
 save();beacon({stn:'diag',ps:1,a:s,an:ST.length,m:'start='+ST[s].id});
 var A=view();bar(A,'نتيجة التحديد',home);var c=el('div','card');
 c.append(el('div','stars pop','🎯'),el('h2','','حددنا مكان البداية'),el('p','','ستبدأ من المحطة: '),en(ST[s].title,'g'));
 if(s>0)c.append(el('p','small','المحطات التي قبلها تم تقديرها من إجاباتك، ويمكنك الرجوع إليها وقتما شئت.'));
 var b=el('button','btn g','ابدأ الآن');b.onclick=function(){runStation(s)};c.append(b);A.append(c);
}
/* ---------- المراجعة المتباعدة ---------- */
function review(ids){
 if(!ids.length){home();return}
 var id=ids.shift(),x=ST.find(function(q){return q.id===id}),words=rnd(x.w.concat(x.t)).slice(0,5),res=[],k=0;
 function one(){
  var A=view();bar(A,'مراجعة: '+x.title,home);
  if(k>=words.length){var ok=cnt(res)>=4,r=P.st[x.id];if(ok){r.rv=(r.rv||0)+1}else{r.rv=0}r.rvAt=Date.now();save();
   beacon({stn:x.id,rv:1,a:cnt(res),an:5,ps:ok?1:0});
   var c=el('div','card');c.append(el('h2','',ok?'ذاكرتك ممتازة ✅':'سنعيد المراجعة غدًا'),el('p','small',cnt(res)+' من 5'));A.append(c);var b=el('button','btn',ids.length?'التالي':'القائمة');b.onclick=function(){review(ids)};A.append(b);return}
  var cd=el('div','card');cd.append(dots(5,res,k),el('div','bigw',words[k]));A.append(cd);
  askSpeak(cd,words[k],'word',{max:2,model:true},function(r){res[k]=r.ok;k++;one()});
 }
 one();
}
window.PHXAPI={home:home,run:runStation,P:function(){return P},state:function(){return P},reset:function(){P={st:{},diag:null};save()},ST:ST};
home();
if(CODE){try{fetch(EXEC+'?api=php&s='+encodeURIComponent(CODE)).then(function(r){return r.json()}).then(function(o){
 if(!o||o.error)return;var ch=false;ST.forEach(function(x){if(o[x.id]){var r=P.st[x.id]||(P.st[x.id]={});if(!r.pass){r.pass=Date.now();r.stars=r.stars||1;r.rv=0;r.rvAt=r.pass;ch=true}}});
 if(ch){save();if(document.querySelector('.stage'))home()}}).catch(function(){})}catch(e){}}
})();
