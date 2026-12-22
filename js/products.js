// নতুন পণ্য: একটি লাইন যোগ করুন। [ছবি, বাংলা নাম, English name, বাংলা বিবরণ, English description]
const PRODUCTS=[
['main-gate','মেইন গেট','Main Gate','বাড়ি ও দোকানের মজবুত গেট','Strong gates for homes and shops'],
['collapsible','কোলাপসিবল গেট','Collapsible Gate','ভাঁজ করা যায়, জায়গা বাঁচায়','Folds aside to save space'],
['gas-oven','কমার্শিয়াল গ্যাস ওভেন / ভাটি','Commercial Gas Oven','হোটেল ও মিষ্টির দোকানের জন্য','For eateries and sweet shops'],
['window-grill','জানালার গ্রিল','Window Grill','আপনার জানালার মাপে','Made to your window size'],
['safety-grill','সেফটি গ্রিল','Safety Grill','বারান্দা ও খোলা অংশের সুরক্ষা','Protects balconies and openings'],
['shutter','রোলিং শাটার','Rolling Shutter','দোকান ও গুদামের জন্য','For shops and storerooms'],
['tin-shed','টিন শেড','Tin Shed','কাঠামো সহ শেড তৈরি','Sheds with steel frame'],
['railing','সিঁড়ির রেলিং','Staircase Railing','নিরাপদ ও সুন্দর রেলিং','Safe, neat railings'],
['oven-service','ঘরোয়া ওভেন সার্ভিসিং','Domestic Oven Servicing','বাড়ির গ্যাস ওভেন মেরামত','Repair for home gas ovens'],
['custom','অর্ডারি কাজ','Custom Fabrication','আপনার নকশা অনুযায়ী','Built from your design']];
const box=document.getElementById('products');
box.innerHTML=PRODUCTS.slice(0,+box.dataset.limit||99).map(([i,b,e,db,de])=>`<article class="card"><img src="assets/images/${i}.svg" alt="${e} placeholder" loading="lazy"><div><h3><span class="bn">${b}</span><span class="en">${e}</span></h3><p><span class="bn">${db}</span><span class="en">${de}</span></p><a class="btn" href="https://wa.me/918016567967?text=${encodeURIComponent('নমস্কার, আমি '+b+' ('+e+') সম্পর্কে জানতে চাই।')}"><span class="bn">দাম জানুন</span><span class="en">Enquire</span></a></div></article>`).join('');
