
function salin(btn){var teks=btn.closest('.code-block').querySelector('.code-body').textContent;
if(navigator.clipboard){navigator.clipboard.writeText(teks).then(function(){btn.textContent='Tersalin ✓';setTimeout(function(){btn.textContent='Salin'},1500)})}}
function toggleTheme(){var h=document.documentElement;var t=h.getAttribute('data-theme')==='light'?'dark':'light';
h.setAttribute('data-theme',t);try{localStorage.setItem('tema',t)}catch(e){}
document.querySelectorAll('.theme-btn').forEach(function(b){b.textContent=t==='light'?'🌙':'☀️'})}
(function(){try{var t=localStorage.getItem('tema');if(t){document.documentElement.setAttribute('data-theme',t);
document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('.theme-btn').forEach(function(b){b.textContent=t==='light'?'🌙':'☀️'})})}}catch(e){}})();
function bagikan(judul){var url=location.href;
if(navigator.share){navigator.share({title:judul,url:url}).catch(function(){})}
else if(navigator.clipboard){navigator.clipboard.writeText(url).then(function(){alert('Link tersalin: '+url)})}}

window.addEventListener('scroll',function(){var h=document.documentElement;
var p=h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100;
var bar=document.getElementById('progress');if(bar)bar.style.width=p+'%';
var t=document.getElementById('toTop');if(t)t.style.display=h.scrollTop>600?'block':'none'});
