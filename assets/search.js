(function(){
var q=document.getElementById('q'),items=[].slice.call(document.querySelectorAll('#r>li')),chips=[].slice.call(document.querySelectorAll('#tags a')),tag='';
var text=items.map(function(li){return li.dataset.text.toLowerCase()});
function read(){var p=new URLSearchParams(location.search);q.value=p.get('q')||'';tag=p.get('tag')||'';run()}
function run(){
  var w=q.value.toLowerCase().split(/\s+/).filter(Boolean),n=0;
  items.forEach(function(li,i){
    var ok=(!tag||li.dataset.tags.indexOf('|'+tag+'|')>=0)&&w.every(function(x){return text[i].indexOf(x)>=0});
    li.hidden=!ok;if(ok)n++;
  });
  chips.forEach(function(c){if(c.dataset.tag===tag)c.setAttribute('aria-current','true');else c.removeAttribute('aria-current')});
  document.getElementById('n').textContent=(tag?'#'+tag+' ':'')+'글 '+n+'건';
  document.getElementById('none').hidden=n>0;
}
function save(push){
  var p=new URLSearchParams();if(q.value.trim())p.set('q',q.value.trim());if(tag)p.set('tag',tag);
  var u=location.pathname+(p.toString()?'?'+p:'');history[push?'pushState':'replaceState'](null,'',u);
}
q.addEventListener('input',function(){run();save(false)});
document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();run();save(false)});
chips.forEach(function(c){c.addEventListener('click',function(e){if(e.ctrlKey||e.metaKey)return;e.preventDefault();tag=tag===c.dataset.tag?'':c.dataset.tag;run();save(true)})});
window.addEventListener('popstate',read);read();
})();
