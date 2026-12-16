(function(){
  var b=document.querySelector('.cdkn .menu'),l=document.getElementById('links');
  if(!b||!l)return;
  function set(o){l.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Close':'Menu';}
  b.addEventListener('click',function(){set(!l.classList.contains('open'));});
  l.addEventListener('click',function(e){if(e.target.tagName==='A')set(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&l.classList.contains('open')){set(false);b.focus();}});
})();
