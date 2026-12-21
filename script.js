const WHATSAPP_NUMBER='97165737355';
const demoProducts=[
['خاتم لمسة ذهب','خواتم','https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=750&q=85'],
['خاتم كلاسيكي','خواتم','https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=750&q=85'],
['خاتم ناعم','خواتم','https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=750&q=85'],
['طقم أناقة','أطقم','https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=750&q=85'],
['طقم سهرة','أطقم','https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=750&q=85'],
['طقم كلاسيكي','أطقم','https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=750&q=85'],
['سلسلة رقيقة','سلاسل','https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=750&q=85'],
['سلسلة بتعليقة','سلاسل','https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=750&q=85'],
['سلسلة كلاسيكية','سلاسل','https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=750&q=85'],
['غويشة ذهبية','أساور','https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=750&q=85'],
['سوار ناعم','أساور','https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=750&q=85'],
['سوار كلاسيكي','أساور','https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=750&q=85']
];
const productGrid=document.getElementById('productGrid');
productGrid.innerHTML=demoProducts.map(([name,category,image])=>`<article class="product-card" data-category="${category}" data-name="${name}"><div class="product-image"><img src="${image}" alt="${name}" loading="lazy"><span class="product-tag">منتج تجريبي</span></div><div class="product-info"><div><small>${category}</small><h3>${name}</h3></div><a class="product-ask" href="https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('مرحبًا، أود الاستفسار عن المنتج التجريبي: '+name)}" target="_blank" rel="noopener" aria-label="استفسر عبر واتساب عن ${name}">↖</a></div><p class="product-placeholder">صورة واسم تجريبيان — السعر والتفاصيل عبر واتساب</p></article>`).join('');
const products=[...document.querySelectorAll('.product-card')];let activeFilter='الكل';const searchInput=document.getElementById('searchInput');const emptyState=document.getElementById('emptyState');
function updateProducts(){const q=searchInput.value.trim().toLowerCase();let shown=0;products.forEach(card=>{const category=card.dataset.category;const name=card.dataset.name;const visible=(activeFilter==='الكل'||category===activeFilter)&&(!q||name.toLowerCase().includes(q)||category.toLowerCase().includes(q));card.hidden=!visible;if(visible)shown++});emptyState.hidden=shown!==0}
document.getElementById('filters').addEventListener('click',e=>{const btn=e.target.closest('[data-filter]');if(!btn)return;activeFilter=btn.dataset.filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===btn));updateProducts()});
searchInput.addEventListener('input',updateProducts);
const menuToggle=document.getElementById('menuToggle');const mainNav=document.getElementById('mainNav');menuToggle.addEventListener('click',()=>{const open=mainNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة')});
mainNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mainNav.classList.remove('open');menuToggle.setAttribute('aria-expanded','false')}));
document.querySelectorAll('.collection-card').forEach(card=>card.addEventListener('click',()=>{const filter=card.dataset.category;if(!filter)return;activeFilter=filter;document.querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x.dataset.filter===filter));updateProducts()}));
document.getElementById('year').textContent=new Date().getFullYear();