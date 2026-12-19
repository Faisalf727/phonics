(function(){
  var EXEC="https://script.google.com/macros/s/AKfycbzsTKwDljk0yxB9c6nk8ezzdghoimdILVkFj6b9FGhJxJtU_cYgAag2nWD5fQt0IvGkew/exec";
  var inp=document.getElementById("code"),go=document.getElementById("go"),hint=document.getElementById("hint"),f=document.getElementById("f");
  if(!inp||!go)return;
  var base=hint?hint.textContent:"";
  function clean(){return inp.value.trim().toLowerCase().replace(/[^a-z0-9]/g,"")}
  function warn(){hint.className="hint err";hint.textContent="اكتب رمز الطالب أولًا";inp.focus()}
  inp.addEventListener("input",function(){var c=clean();go.setAttribute("href",c?EXEC+"?s="+encodeURIComponent(c):"#start");if(c){hint.className="hint";hint.textContent=base}});
  go.addEventListener("click",function(e){if(!clean()){e.preventDefault();warn()}});
  f.addEventListener("submit",function(e){e.preventDefault();if(!clean()){warn();return}go.click()});
})();
