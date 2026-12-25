// Local-only UI demo. No network, storage, or real authentication.
function toast(el,msg){const box=el.closest('.screen').querySelector('.toast');box.textContent=msg;box.classList.add('visible');clearTimeout(box.timer);box.timer=setTimeout(()=>box.classList.remove('visible'),2400)}
document.querySelectorAll('[data-toast]').forEach(el=>el.addEventListener('click',()=>toast(el,el.dataset.toast)));
document.querySelectorAll('[data-play]').forEach(el=>el.addEventListener('click',()=>toast(el,'Preview: '+el.dataset.play)));
document.querySelectorAll('.tabs button,.bottom-nav button').forEach(el=>el.addEventListener('click',()=>{let c=el.parentElement.classList.contains('tabs')?'selected':'active';el.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle(c,b===el))}));
document.querySelectorAll('input').forEach(el=>el.addEventListener('input',()=>el.parentElement.classList.toggle('has-value',!!el.value)));
document.getElementById('eye').addEventListener('click',()=>{const p=document.getElementById('pw');p.type=p.type==='password'?'text':'password'});
document.getElementById('demo-form').addEventListener('submit',e=>{e.preventDefault();toast(e.currentTarget,'Demo UI — tidak ada data yang dikirim.');e.currentTarget.reset();e.currentTarget.querySelectorAll('label').forEach(l=>l.classList.remove('has-value'))});

// Masuk dengan akun CBN (simulasi) membuka Beranda dengan VIP aktif.
document.querySelectorAll('[data-enter]').forEach(el=>el.addEventListener('click',()=>{location.href='index.html?view=home&masuk=1'}));
document.querySelector('[data-back]').addEventListener('click',()=>{location.href='../../cbn-ecosystem/index.html?screen=dramahits'});
if(new URLSearchParams(location.search).has('masuk'))toast(document.querySelector('.home-header'),'Masuk dengan akun CBN. VIP aktif.');
