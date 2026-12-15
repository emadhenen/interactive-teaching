(function(){var r=document.documentElement,g=function(k){try{return localStorage.getItem(k)}catch(e){return null}};var t=g('ti-theme');if(t==='light'||t==='dark')r.dataset.theme=t;var f=parseFloat(g('ti-fz'));if(f>=.8&&f<=1.6)r.style.setProperty('--fz',f)})();
document.addEventListener('DOMContentLoaded',function(){
 var r=document.documentElement,s=function(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
 var fz=parseFloat(getComputedStyle(r).getPropertyValue('--fz'))||1;
 function setF(v){fz=Math.min(1.6,Math.max(.8,Math.round(v*10)/10));r.style.setProperty('--fz',fz);s('ti-fz',fz)}
 var b=function(id){return document.getElementById(id)};
 if(b('fz-up')){b('fz-up').onclick=function(){setF(fz+.1)};b('fz-dn').onclick=function(){setF(fz-.1)};b('fz-0').onclick=function(){setF(1)}}
 var th=['auto','light','dark'];
 function mark(){var cur=r.dataset.theme||'auto';th.forEach(function(x){var e=b('th-'+x);if(e)e.setAttribute('aria-pressed',x===cur)})}
 th.forEach(function(x){var e=b('th-'+x);if(e)e.onclick=function(){if(x==='auto'){delete r.dataset.theme;s('ti-theme',null)}else{r.dataset.theme=x;s('ti-theme',x)}mark()}});
 mark();
});
