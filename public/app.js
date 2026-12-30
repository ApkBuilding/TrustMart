const products = [
  { id: 'rc-motor', name: 'Brushless RC Motor Kit', category: 'RC & Mechanical', price: 2850, icon: '⚙', details: 'Brand new hobby motor kit. Warranty and package information must be confirmed with the seller.' },
  { id: 'sensor-bundle', name: 'Robotics Sensor Bundle', category: 'Electronics & DIY', price: 1650, icon: '⌘', details: 'Brand new electronics components for DIY and robotics projects.' },
  { id: 'indie-game', name: 'Indie Platform Game', category: 'Games', price: 499, icon: '▣', details: 'Illustrative demo entry for an original developer game.' },
  { id: 'vehicle-assets', name: '3D Vehicle Asset Pack', category: 'Digital Assets', price: 850, icon: '◇', details: 'Illustrative demo entry for a digital 3D asset pack.' }
];

const root = document.querySelector('#products');
const toast = document.querySelector('#toast');
const search = document.querySelector('#search');
const page = document.querySelector('#page');
let activeView = 'Home';
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function makeProductCard(product) {
  const card = document.createElement('article');
  card.className = 'product';
  const visual = document.createElement('div');
  visual.className = 'photo';
  visual.setAttribute('aria-hidden', 'true');
  visual.textContent = product.icon;

  const info = document.createElement('div');
  info.className = 'info';
  const category = document.createElement('small');
  category.textContent = product.category;
  const name = document.createElement('h3');
  name.textContent = product.name;
  const details = document.createElement('p');
  details.textContent = product.details;
  const price = document.createElement('span');
  price.className = 'price';
  price.textContent = '৳' + product.price.toLocaleString('en-BD');
  const view = document.createElement('button');
  view.className = 'view';
  view.type = 'button';
  view.textContent = 'View details →';
  view.addEventListener('click', () => showProduct(product));
  info.append(category, name, details, price, view);
  card.append(visual, info);
  return card;
}

function render() {
  const query = search.value.trim().toLocaleLowerCase();
  const category = ['Games', 'Digital Assets', 'RC & Mechanical'].includes(activeView) ? activeView : null;
  const filtered = products.filter(product => {
    const matchesCategory = !category || product.category === category;
    const matchesSearch = !query || (product.name + ' ' + product.category + ' ' + product.details).toLocaleLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });
  root.replaceChildren();
  if (!filtered.length) {
    const empty = document.createElement('p');
    empty.className = 'empty';
    empty.textContent = 'No demo products match this search.';
    root.append(empty);
    return;
  }
  filtered.forEach(product => root.append(makeProductCard(product)));
}

function showProduct(product) {
  const dialog = document.querySelector('#product-dialog');
  document.querySelector('#dialog-category').textContent = product.category;
  document.querySelector('#dialog-name').textContent = product.name;
  document.querySelector('#dialog-description').textContent = product.details;
  document.querySelector('#dialog-price').textContent = '৳' + product.price.toLocaleString('en-BD');
  dialog.showModal();
}

function go(view) {
  activeView = view;
  page.textContent = view === 'Home' ? 'Overview' : view;
  document.querySelectorAll('nav [data-view]').forEach(button => {
    const selected = button.dataset.view === view;
    button.classList.toggle('active', selected);
    if (selected) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  document.querySelector('#sidebar').classList.remove('open');
  if (view === 'Operator Panel' || view === 'Staff Reports') {
    notify('Preview only: secure role-based management is not implemented yet.');
  } else if (view.includes('AI')) {
    notify('AI services are not connected yet.');
  } else if (view === 'My Store' || view === 'My Orders') {
    notify('Account services are not available in this demo.');
  } else {
    render();
  }
}

search.addEventListener('input', render);
document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => go(button.dataset.view)));
document.querySelectorAll('[data-jump]').forEach(button => button.addEventListener('click', () => go(button.dataset.jump)));
document.querySelector('#menu').addEventListener('click', () => {
  const sidebar = document.querySelector('#sidebar');
  const open = sidebar.classList.toggle('open');
  document.querySelector('#menu').setAttribute('aria-expanded', String(open));
});
document.querySelector('#dialog-close').addEventListener('click', () => document.querySelector('#product-dialog').close());
document.querySelector('#product-dialog').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
render();

window.TrustMartyPolicy = Object.freeze({
  validateListing(data) {
    const condition = String(data?.condition || '').trim().toLowerCase().replace(/\s+/g, ' ');
    if (condition !== 'brand new') return { ok: false, error: 'Listing Not Allowed: only brand-new products are accepted.' };
    if (!Array.isArray(data?.packagePhotos) || data.packagePhotos.length === 0) return { ok: false, error: 'Genuine package photo references are required.' };
    return { ok: true, note: 'Client-side preview only; the server remains authoritative.' };
  }
});
