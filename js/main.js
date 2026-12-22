const setLang=l=>{document.documentElement.dataset.lang=document.documentElement.lang=l;try{localStorage.setItem('lang',l)}catch(e){}};
try{setLang(localStorage.getItem('lang')||'bn')}catch(e){}
document.getElementById('lang').onclick=()=>setLang(document.documentElement.lang==='bn'?'en':'bn');
