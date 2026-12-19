(function(){
  var EXEC="https://script.google.com/macros/s/AKfycbzsTKwDljk0yxB9c6nk8ezzdghoimdILVkFj6b9FGhJxJtU_cYgAag2nWD5fQt0IvGkew/exec";
  var nav=document.querySelector(".nav");
  function sc(){if(nav)nav.classList.toggle("sc",window.scrollY>30)}
  addEventListener("scroll",sc,{passive:true});sc();
  var rv=[].slice.call(document.querySelectorAll(".rv"));
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
    rv.forEach(function(el,i){el.style.transitionDelay=(i%4)*70+"ms";io.observe(el)});
  }
  setTimeout(function(){rv.forEach(function(el){el.classList.add("in")})},4000);
  var inp=document.getElementById("code"),go=document.getElementById("go"),hint=document.getElementById("hint"),f=document.getElementById("f");
  if(!inp||!go)return;
  var base=hint.textContent;
  function clean(){return inp.value.trim().toLowerCase().replace(/[^a-z0-9]/g,"")}
  function warn(){hint.className="hint err";hint.textContent="اكتب رمز الطالب أولًا";inp.focus()}
  inp.addEventListener("input",function(){var c=clean();go.setAttribute("href",c?EXEC+"?s="+encodeURIComponent(c):"#start");if(c){hint.className="hint";hint.textContent=base}});
  go.addEventListener("click",function(e){if(!clean()){e.preventDefault();warn()}});
  f.addEventListener("submit",function(e){e.preventDefault();if(!clean()){warn();return}go.click()});
})();
