// আসল ছবি: assets/images-এ রাখুন, তারপর [ফাইলের নাম, বিভাগ] যোগ করুন।
const WORK=[['main-gate.svg','গেট · Gate'],['collapsible.svg','গেট · Gate'],['window-grill.svg','গ্রিল · Grill'],['safety-grill.svg','গ্রিল · Grill'],['shutter.svg','শাটার · Shutter'],['gas-oven.svg','ওভেন · Oven']];
const g=document.getElementById('gallery'),f=document.getElementById('filters'),d=document.getElementById('box');
const show=c=>{g.innerHTML=WORK.filter(w=>!c||w[1]===c).map(w=>`<button class="card" data-src="assets/images/${w[0]}"><img src="assets/images/${w[0]}" alt="${w[1]}" loading="lazy"><div>${w[1]}</div></button>`).join('')};
['',...new Set(WORK.map(w=>w[1]))].forEach(c=>{const b=document.createElement('button');b.className='btn alt';b.textContent=c||'সব · All';b.onclick=()=>show(c);f.append(b)});
g.onclick=e=>{const c=e.target.closest('[data-src]');if(c){d.querySelector('img').src=c.dataset.src;d.showModal()}};
show('');
