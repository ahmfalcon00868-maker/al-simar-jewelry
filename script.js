const WHATSAPP_NUMBER = '97165737355';

const demoProducts = [
  ['خاتم لمسة ذهب', 'خواتم', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=750&q=85'],
  ['خاتم كلاسيكي', 'خواتم', 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=750&q=85'],
  ['خاتم ناعم', 'خواتم', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=750&q=85'],
  ['خاتم بفص لامع', 'خواتم', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=750&q=85'],
  ['طقم أناقة', 'أطقم', 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=750&q=85'],
  ['طقم سهرة', 'أطقم', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=750&q=85'],
  ['طقم كلاسيكي', 'أطقم', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=750&q=85'],
  ['طقم ناعم', 'أطقم', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=750&q=85'],
  ['سلسلة رقيقة', 'سلاسل', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=750&q=85'],
  ['سلسلة بتعليقة', 'سلاسل', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=750&q=85'],
  ['سلسلة كلاسيكية', 'سلاسل', 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=750&q=85'],
  ['سلسلة ناعمة يومية', 'سلاسل', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=750&q=85'],
  ['غويشة ذهبية', 'غوايش', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=750&q=85'],
  ['غويشة عريضة', 'غوايش', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=750&q=85'],
  ['سوار ناعم', 'أساور', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=750&q=85'],
  ['سوار كلاسيكي', 'أساور', 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=750&q=85'],
  ['دبلة كلاسيكية', 'دبل', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=750&q=85'],
  ['دبلة بتفاصيل ناعمة', 'دبل', 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=750&q=85'],
  ['حلق دائري', 'حلق', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=750&q=85'],
  ['حلق أنيق', 'حلق', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=750&q=85'],
  ['تعليقة قلب', 'تعليقات', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=750&q=85'],
  ['تعليقة كلاسيكية', 'تعليقات', 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=750&q=85'],
  ['سوار بتصميم رقيق', 'أساور', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=750&q=85'],
  ['خاتم بتصميم مميز', 'خواتم', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=750&q=85']
];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const emptyState = document.getElementById('emptyState');
const filters = document.getElementById('filters');
let activeFilter = 'الكل';

productGrid.innerHTML = demoProducts.map(([name, category, image]) => {
  const message = encodeURIComponent('مرحبًا، أود الاستفسار عن المنتج التجريبي: ' + name);
  return `
    <article class="product-card" data-category="${category}" data-name="${name}">
      <div class="product-image">
        <img src="${image}" alt="${name}" loading="lazy">
        <span class="product-tag">منتج تجريبي</span>
      </div>
      <div class="product-info">
        <div><small>${category}</small><h3>${name}</h3></div>
        <a class="product-ask" href="https://wa.me/${WHATSAPP_NUMBER}?text=${message}" target="_blank" rel="noopener noreferrer" aria-label="استفسر عبر واتساب عن ${name}">↖</a>
      </div>
      <p class="product-placeholder">صورة واسم تجريبيان — السعر والتفاصيل عبر واتساب</p>
    </article>`;
}).join('');

const products = [...productGrid.querySelectorAll('.product-card')];

function updateProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase('ar');
  let visibleCount = 0;

  products.forEach(card => {
    const category = card.dataset.category;
    const name = card.dataset.name;
    const matchesFilter = activeFilter === 'الكل' || category === activeFilter;
    const matchesSearch = !query ||
      name.toLocaleLowerCase('ar').includes(query) ||
      category.toLocaleLowerCase('ar').includes(query);
    const visible = matchesFilter && matchesSearch;

    card.hidden = !visible;
    if (visible) visibleCount++;
  });

  emptyState.hidden = visibleCount > 0;
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  activeFilter = button.dataset.filter;
  filters.querySelectorAll('.filter').forEach(item => {
    item.classList.toggle('active', item === button);
  });
  updateProducts();
});

searchInput.addEventListener('input', updateProducts);

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'إغلاق القائمة' : 'فتح القائمة');
});

mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.collection-card').forEach(card => {
  card.addEventListener('click', () => {
    const category = card.dataset.category;
    const matchingFilter = [...filters.querySelectorAll('.filter')]
      .find(button => button.dataset.filter === category);

    if (!matchingFilter) return;

    activeFilter = category;
    filters.querySelectorAll('.filter').forEach(button => {
      button.classList.toggle('active', button === matchingFilter);
    });
    updateProducts();
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
