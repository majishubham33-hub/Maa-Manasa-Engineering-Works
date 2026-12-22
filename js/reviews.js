// নতুন, আলাদা Supabase প্রজেক্টের URL ও anon (public) key দিন। service_role key কখনও নয়।
const SB_URL='', SB_KEY='';
const api=(q,o={})=>fetch(SB_URL+'/rest/v1/mmew_reviews'+q,{...o,headers:{apikey:SB_KEY,Authorization:'Bearer '+SB_KEY,'Content-Type':'application/json'}}).then(r=>{if(!r.ok)throw 0;return r});
const list=document.getElementById('reviews');
if(list){const none=()=>list.textContent='এখনও কোনো প্রকাশিত মতামত নেই। No published reviews yet.';
 if(!SB_URL)none();else api('?select=name,rating,body&status=eq.approved&order=created_at.desc&limit='+(list.dataset.limit||30)).then(r=>r.json()).then(a=>{if(!a.length)return none();list.replaceChildren(...a.map(x=>{const p=document.createElement('p');p.textContent='★'.repeat(x.rating)+' '+x.body+' ('+x.name+')';return p}))}).catch(none)}
const form=document.getElementById('rf'),opened=Date.now();
if(form)form.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(form)),msg=document.getElementById('msg');
 if(v.website||Date.now()-opened<3000){msg.textContent='একটু পরে আবার চেষ্টা করুন।';return}
 if(v.name.trim().length<2||v.body.trim().length<10){msg.textContent='নাম ও অন্তত ১০ অক্ষরের মতামত লিখুন।';return}
 if(!SB_URL){location.href='https://wa.me/918016567967?text='+encodeURIComponent(`মতামত (${v.rating}★) — ${v.name}: ${v.body}`);return}
 try{await api('',{method:'POST',body:JSON.stringify({name:v.name.trim(),rating:+v.rating,body:v.body.trim()})});form.reset();msg.textContent='ধন্যবাদ! অনুমোদনের পর মতামত দেখা যাবে।'}catch(x){msg.textContent='পাঠানো যায়নি। পরে আবার চেষ্টা করুন বা WhatsApp করুন।'}};
