(function(){
var root=document.documentElement,t=document.getElementById('theme');
t.addEventListener('click',function(){var d=root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');var n=d==='dark'?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}});
var s=document.getElementById('sheet'),b=document.getElementById('go'),m=document.getElementById('msg'),k=['a','b','c'];
b.addEventListener('click',function(){var n=(+s.dataset.step+1)%3;s.dataset.step=n;b.textContent=b.dataset[k[n]];m.textContent=m.dataset[k[n]];
s.querySelectorAll('.d').forEach(function(c){c.textContent=n===2?c.dataset.ok:c.dataset.raw})});
var l=document.getElementById('live');
l.addEventListener('click',function(){var z=document.getElementById('screen'),w=z.querySelector('.wait'),f=document.createElement('iframe');f.src=l.dataset.src;f.title=l.dataset.title;f.allowFullscreen=true;w.hidden=false;f.addEventListener('load',function(){w.hidden=true});z.querySelector('figure').replaceWith(f);l.hidden=true;f.focus()});
})();