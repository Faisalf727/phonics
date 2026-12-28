/* التحكيم الآلي: يقارن ما سمعه التعرف على الكلام بالكلمة أو الجملة المطلوبة */
(function(){
var NUM={'0':'zero','1':'one','2':'two','3':'three','4':'four','5':'five','6':'six','7':'seven','8':'eight','9':'nine','10':'ten'};
var HOM={ten:['10'],six:['6'],red:['read'],no:['know'],see:['sea'],sea:['see'],be:['bee'],bee:['be'],tail:['tale'],meet:['meat'],pain:['pane'],sail:['sale'],mail:['male'],rain:['reign','rein'],one:['won','1'],two:['to','too','2'],four:['for','4'],eight:['ate','8'],sun:['son'],wait:['weight'],bare:['bear'],blue:['blew'],flower:['flour']};
function norm(s){s=String(s||'').toLowerCase().replace(/[^a-z0-9' ]/g,' ').replace(/'/g,'');return s.replace(/\b(10|[0-9])\b/g,function(m){return NUM[m]||m}).replace(/ +/g,' ').trim()}
function lev(a,b){var m=[],i,j;for(i=0;i<=a.length;i++)m[i]=[i];for(j=1;j<=b.length;j++)m[0][j]=j;for(i=1;i<=a.length;i++)for(j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
/* كلمة واحدة: الصرامة أعلى للكلمات القصيرة لأن الفرق بين pin وpen هو المطلوب قياسه */
function word(target,alts){var t=norm(target),tol=t.length>=7?1:0,ok=false;
 var hom=(HOM[t]||[]).concat([]);
 (alts||[]).slice(0,2).forEach(function(a){var x=norm(a);if(!x)return;var toks=x.split(' ');
  if(toks.indexOf(t)>=0)ok=true;else if(hom.some(function(h){return toks.indexOf(norm(h))>=0}))ok=true;
  else if(tol&&toks.some(function(k){return lev(k,t)<=tol}))ok=true;});
 return ok}
/* جملة: نقيس الكلمات المحورية فقط لأن التعرف يُسقط أدوات مثل a وthe كثيرًا */
var SKIP={a:1,the:1,is:1,to:1,of:1,i:1,and:1,an:1,in:1,on:1,at:1,it:1};
function sentence(target,alts){var t=norm(target).split(' ').filter(Boolean),core=t.filter(function(w){return!SKIP[w]});if(!core.length)core=t;var best=0,heard='';
 (alts||[]).forEach(function(a){var toks=norm(a).split(' ').filter(Boolean),used={},hit=0;
  core.forEach(function(w){var h=(HOM[w]||[]).map(norm),idx=-1;for(var i=0;i<toks.length;i++){if(!used[i]&&(toks[i]===w||h.indexOf(toks[i])>=0||(w.length>=7&&lev(toks[i],w)<=1))){idx=i;break}}if(idx>=0){used[idx]=1;hit++}});
  var sc=hit/core.length;if(sc>best){best=sc;heard=a}});
 return{score:best,ok:best>=0.75,heard:heard}}
window.JUDGE={norm:norm,word:word,sentence:sentence,lev:lev};
})();
