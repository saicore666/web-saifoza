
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

var PAGE=location.pathname;
function esc(s){return s.replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function tampilKomentar(list){var box=document.getElementById('daftar-komentar');if(!box)return;
if(!list.length){box.innerHTML='<p class="comment-empty">Belum ada komentar. Jadilah yang pertama.</p>';return}
box.innerHTML=list.map(function(k){return '<div class="comment-item"><b>'+esc(k.name)+'</b><small>'+new Date(k.ts).toLocaleString('id-ID')+'</small><p>'+esc(k.message)+'</p></div>'}).join('')}
function muatKomentar(){fetch('https://comments.saifoza.cv/api/comments?page='+encodeURIComponent(PAGE)).then(function(r){return r.json()}).then(tampilKomentar).catch(function(){})}
function kirimKomentar(ev){ev.preventDefault();var f=ev.target;
var data={name:f.nama.value.trim(),message:f.pesan.value.trim()};
fetch('https://comments.saifoza.cv/api/comments?page='+encodeURIComponent(PAGE),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
.then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.error||'Gagal');return j})})
.then(function(){f.reset();muatKomentar()}).catch(function(e){alert(e.message)})}
document.addEventListener('DOMContentLoaded',muatKomentar);
