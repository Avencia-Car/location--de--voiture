const root = document.documentElement;
const moreButton = document.querySelector('.more-toggle');
const socialMenu = document.querySelector('.social-menu');
const socialLinks = document.querySelectorAll('.social-menu .social-link');
const itemsGrid = document.getElementById('itemsGrid');
const detailSection = document.getElementById('detailSection');
let currentCategory = null;

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in-view');
  });
}, { threshold: 0.15 });

function toggleSocialMenu() {
  if (!moreButton || !socialMenu) return;
  const expanded = moreButton.getAttribute('aria-expanded') === 'true';
  moreButton.setAttribute('aria-expanded', String(!expanded));
  moreButton.querySelector('.icon').textContent = expanded ? '+' : '×';
  socialMenu.classList.toggle('active', !expanded);
  socialMenu.setAttribute('aria-hidden', String(expanded));
  socialLinks.forEach((link, index) => {
    link.style.transitionDelay = !expanded ? `${index * 80}ms` : '0ms';
  });
}

function renderItems(categoryKey = null, selectedSub = null, searchTerm = '') {
  if (!itemsGrid) return;
  let items = appData.items;
  if (categoryKey && categoryKey !== 'all') {
    items = items.filter(item => item.category === categoryKey);
  }
  if (selectedSub) {
    items = items.filter(item => item.subCategory === selectedSub);
  }
  if (searchTerm) {
    items = items.filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.description.toLowerCase().includes(searchTerm.toLowerCase()));
  }
  itemsGrid.innerHTML = items
    .map(item => `
      <article class="card fade-in-up">
        ${item.mediaType === 'video' ? `<video src="${item.image}" controls style="width:100%; height:auto;"></video>` : `<img src="${item.image}" alt="${item.title}" />`}
        <div class="card-body">
          <span class="label-pill">${item.available}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="card-meta">
            <span>${item.price}</span>
            <a class="btn btn-primary btn-sm" href="detail.html?id=${item.id}">Voir le détail</a>
          </div>
        </div>
      </article>
    `)
    .join('');
  document.querySelectorAll('#itemsGrid .fade-in-up').forEach(el => observer.observe(el));
}

function setupDetailPage() {
  if (!detailSection) return;
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const item = appData.items.find(entry => entry.id === id) || appData.items[0];
  document.getElementById('detailTitle').textContent = item.title;
  document.getElementById('detailImage').src = item.image;
  document.getElementById('detailImage').alt = item.title;
  document.getElementById('detailDesc').textContent = item.description;
  document.getElementById('detailPrice').textContent = item.price;
  document.getElementById('detailStatus').textContent = item.available;
  const form = document.getElementById('bookingForm');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name');
    const city = data.get('city');
    const start = data.get('start');
    const end = data.get('end');
    const text = encodeURIComponent(`Bonjour, je souhaite réserver ${item.title} de ${start} à ${end} à partir de ${city}. Mon nom est ${name}.`);
    window.location.href = `https://wa.me/212680849898?text=${text}`;
  });
}

function setupAddVehicleForm() {
  const form = document.getElementById('addVehicleForm');
  if (!form) return;
  form.addEventListener('submit', event => {
    event.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const price = document.getElementById('price').value;
    const category = document.getElementById('category').value;
    const subCategory = document.getElementById('subCategory').value;
    const mediaFile = document.getElementById('media').files[0];
    if (!mediaFile) return;
    const reader = new FileReader();
    reader.onload = function(e) {
      const mediaSrc = e.target.result;
      const mediaType = mediaFile.type.startsWith('video/') ? 'video' : 'image';
      const id = `${category}-${subCategory}-${Date.now()}`;
      const newItem = {
        id,
        category,
        subCategory,
        title,
        price: `${price} MAD / jour`,
        available: 'Disponible',
        description,
        image: mediaSrc,
        mediaType
      };
      appData.items.push(newItem);
      renderItems(currentCategory, null, document.getElementById('searchInput').value);
      form.reset();
    };
    reader.readAsDataURL(mediaFile);
  });
}

function initScrollAnimations() {
  document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
}

function initEvents() {
  if (moreButton) moreButton.addEventListener('click', toggleSocialMenu);
  document.querySelectorAll('.main-nav a').forEach(link => {
    link.addEventListener('mouseenter', () => link.classList.add('hovered'));
    link.addEventListener('mouseleave', () => link.classList.remove('hovered'));
  });
  document.querySelectorAll('.category-card').forEach(button => {
    button.addEventListener('click', () => {
      currentCategory = button.dataset.category;
      renderItems(currentCategory, null, document.getElementById('searchInput').value);
    });
  });
  document.getElementById('searchInput').addEventListener('input', () => {
    renderItems(currentCategory, null, document.getElementById('searchInput').value);
  });
}

function initPage() {
  renderItems();
  initScrollAnimations();
  initEvents();
  setupDetailPage();
  setupAddVehicleForm();
}

window.addEventListener('DOMContentLoaded', initPage);
