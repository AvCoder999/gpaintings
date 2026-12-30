const portfolioItems = [
  { id: 1, image: '698bd2_8da5c31836a44b78bfaf9f7f6e609404~mv2.png', title: 'Midnight Navy Paneled Lounge', category: 'interior', location: 'Shifnal, Shropshire', desc: 'Deep navy panelling and carefully finished architectural details.', colors: ['#0F2B46', '#0B1E36', '#B89A5B'] },
  { id: 2, image: '698bd2_5e444b23759d41bcbaad6dbe205cacb1~mv2.png', title: 'Botanical Emerald Living Space', category: 'interior', location: 'Telford, Shropshire', desc: 'Rich green walls paired with natural timber and warm flooring.', colors: ['#183A32', '#0F2923', '#C29B6C'] },
  { id: 3, image: '698bd2_00c7739884b24a409c8edf29cfffeff5~mv2.png', title: 'Cobalt Blue Shelving Wall', category: 'consultation', location: 'Shrewsbury, Shropshire', desc: 'A considered cobalt colour study finished in a durable matte.', colors: ['#1B3A9E', '#F4F1EA', '#C49A3A'] },
  { id: 4, image: '698bd2_5f92acd299964600ae4d174c23d88e85~mv2.png', title: 'Warm Taupe Minimalist Nook', category: 'interior', location: 'Bridgnorth, Shropshire', desc: 'Soft, warm taupe tones chosen to complement natural light.', colors: ['#B39882', '#D8CFC4', '#9A876F'] },
  { id: 5, image: '698bd2_6c0d04efc89d4c4c93f7e1dba2d91848~mv2.png', title: 'Heritage Green Reading Wall', category: 'interior', location: 'Newport, Shropshire', desc: 'A deep botanical green backdrop with crisp architectural edges.', colors: ['#13372C', '#C18B5C', '#E6DAC6'] },
  { id: 6, image: '698bd2_6cf9b59236f3415f9a227005e2dab562~mv2.png', title: 'Warm Ochre Salon Study', category: 'consultation', location: 'Albrighton, Shropshire', desc: 'A sunlit ochre palette selected to balance the room furnishings.', colors: ['#C89260', '#1A4E66', '#D4B038'] },
  { id: 7, image: '698bd2_8c7e956f98b046b9a30bac5bbee576b8~mv2.png', title: 'Two-Tone Mocha & Sand Wall', category: 'interior', location: 'Shifnal, Shropshire', desc: 'A clean two-tone finish pairing rich umber with warm sand.', colors: ['#634E40', '#C49F7C', '#E8E4DF'] },
  { id: 8, image: '698bd2_9ef97b362ad541478f428fa735eceb41~mv2.png', title: 'Moody Slate Blue Reading Corner', category: 'exterior', location: 'Stafford, Staffordshire', desc: 'A slate-blue colour treatment with warm timber accents.', colors: ['#3F4B6B', '#A96637', '#4B3A30'] },
  { id: 9, image: '698bd2_10b270f87b6f4e0aaa6493a885c599fd~mv2.png', title: 'Geometric Terracotta & Slate Bedroom', category: 'consultation', location: 'Telford, Shropshire', desc: 'Hand-finished terracotta and slate-blue painted forms.', colors: ['#B8845B', '#435561', '#F3EFEA'] },
  { id: 10, image: '698bd2_13dae5c3abc94beab17122731c576e26~mv2.png', title: 'Colour Deck & Trade Pigment Studio', category: 'exterior', location: 'Shifnal Studio', desc: 'A selection of colour tools and materials used for consultations.', colors: ['#1C55B5', '#B5402B', '#D9A63B'] },
];

const reviews = [
  { name: 'Hannah & David Whitaker', town: 'Shifnal', type: 'interior', text: 'Georgi transformed our hallway and drawing room. The preparation was careful, the lines are sharp, and the navy panelling looks beautiful.' },
  { name: 'Marcus Pemberton', town: 'Telford', type: 'exterior', text: 'Our render was repaired and finished beautifully. The house looks refreshed and the site was left spotless.' },
  { name: 'Claire Aldridge', town: 'Shrewsbury', type: 'consultation', text: 'Georgi helped us choose the right green for our north-facing lounge by testing swatches in daylight and evening light.' },
  { name: 'Oliver & Priya Patel', town: 'Bridgnorth', type: 'interior', text: 'Immaculate work on our kitchen and living area. Punctual, considerate, and careful to protect our floors.' },
  { name: 'Graham Holloway', town: 'Newport', type: 'exterior', text: 'Our sash windows and front door were carefully prepared and painted. Excellent communication throughout.' },
  { name: 'Sophie Thornton', town: 'Stafford', type: 'consultation', text: 'The colour pairing for our bedroom is now my favourite part of the house. Thoughtful advice and clean execution.' },
];

const cities = [
  { name: 'Shifnal', tag: 'Headquarters', distance: '0 miles', projects: '64', response: 'Within 24 hrs', lat: 52.666, lon: -2.371, desc: 'Our home base, offering colour consultations, interior commissions, and site visits for period and modern homes.' },
  { name: 'Telford', tag: 'Core Coverage', distance: '4 miles', projects: '38', response: '24–48 hrs', lat: 52.678, lon: -2.445, desc: 'Interior and exterior decorating across Telford, Wellington, Ironbridge, and nearby neighbourhoods.' },
  { name: 'Bridgnorth', tag: 'Shropshire', distance: '11 miles', projects: '21', response: '24–48 hrs', lat: 52.535, lon: -2.418, desc: 'Careful decorating and paint finishes for historic cottages and contemporary homes.' },
  { name: 'Newport', tag: 'Shropshire', distance: '8 miles', projects: '14', response: '24–48 hrs', lat: 52.768, lon: -2.378, desc: 'Feature walls, hallways, stairs, landings, and exterior refreshes for local homes.' },
  { name: 'Shrewsbury', tag: 'Shropshire', distance: '18 miles', projects: '16', response: '48 hrs', lat: 52.707, lon: -2.754, desc: 'Residential redecorations and colour consultations across Shrewsbury and surrounding villages.' },
  { name: 'Stafford', tag: 'Staffordshire', distance: '16 miles', projects: '12', response: '48 hrs', lat: 52.806, lon: -2.116, desc: 'Interior decorating, colour advice, and durable finishes for rural and suburban properties.' },
];

const portfolioGrid = document.getElementById('portfolioGrid');
const lightbox = document.getElementById('lightboxModal');
let currentPortfolio = portfolioItems;
let activeCity = 0;

function renderPortfolio(filter = 'all') {
  currentPortfolio = filter === 'all' ? portfolioItems : portfolioItems.filter(item => item.category === filter);
  portfolioGrid.innerHTML = currentPortfolio.map(item => `
    <article class="portfolio-card" data-id="${item.id}" tabindex="0" role="button" aria-label="View ${item.title}">
      <img src="assets/${item.image}" alt="${item.title}" loading="lazy" />
      <div class="portfolio-card-copy"><div><h3>${item.title}</h3><p>${item.location}</p></div><div class="flex -space-x-1 pt-1">${item.colors.map(color => `<span class="h-4 w-4 rounded-full border border-white" style="background:${color}" aria-label="${color}"></span>`).join('')}</div></div>
    </article>`).join('');
  portfolioGrid.querySelectorAll('.portfolio-card').forEach(card => {
    const open = () => openLightbox(Number(card.dataset.id));
    card.addEventListener('click', open);
    card.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); } });
  });
}

document.querySelectorAll('#portfolioFilters [data-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('#portfolioFilters [data-filter]').forEach(item => item.classList.toggle('active', item === button));
  renderPortfolio(button.dataset.filter);
}));

function openLightbox(id) {
  const item = portfolioItems.find(project => project.id === id);
  if (!item) return;
  document.getElementById('lightboxImg').src = `assets/${item.image}`;
  document.getElementById('lightboxImg').alt = item.title;
  document.getElementById('lightboxTitle').textContent = item.title;
  document.getElementById('lightboxCategory').textContent = item.category.replace(/^./, char => char.toUpperCase());
  document.getElementById('lightboxLocation').textContent = item.location;
  document.getElementById('lightboxDesc').textContent = item.desc;
  document.getElementById('lightboxSwatches').innerHTML = item.colors.map(color => `<button class="swatch" type="button" title="Copy ${color}" aria-label="Copy ${color}" data-color="${color}" style="background:${color}"></button>`).join('');
  document.querySelectorAll('.swatch').forEach(swatch => swatch.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(swatch.dataset.color); showToast(`Copied ${swatch.dataset.color}`); }
    catch { showToast(`Colour: ${swatch.dataset.color}`); }
  }));
  lightbox.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() { lightbox.classList.add('hidden'); document.body.style.overflow = ''; }
document.getElementById('closeLightbox').addEventListener('click', closeLightbox);
document.getElementById('lightboxQuoteCta').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !lightbox.classList.contains('hidden')) closeLightbox(); });

function renderReviews(filter = 'all') {
  const visible = filter === 'all' ? reviews : reviews.filter(review => review.type === filter);
  document.getElementById('reviewsGrid').innerHTML = visible.map(review => `
    <article class="review-card"><div><p class="mb-4 text-terracotta" aria-label="5 out of 5 stars">★★★★★ <span class="ml-2 text-[10px] uppercase tracking-widest text-muted">${review.type === 'consultation' ? 'Colour consultation' : review.type}</span></p><blockquote>“${review.text}”</blockquote></div><footer class="border-t border-hairline pt-4"><p class="font-serif text-xl">${review.name}</p><p class="text-[11px] uppercase tracking-widest text-muted">${review.town}, UK</p></footer></article>`).join('');
}
document.querySelectorAll('#reviewFilters [data-review-filter]').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('#reviewFilters [data-review-filter]').forEach(item => item.classList.toggle('active', item === button));
  renderReviews(button.dataset.reviewFilter);
}));

const cityButtons = document.getElementById('cityButtons');
cityButtons.innerHTML = cities.map((city, index) => `<button class="city-btn ${index === 0 ? 'active' : ''}" type="button" data-city="${index}">${city.name}</button>`).join('');
function selectCity(index) {
  activeCity = index;
  const city = cities[index];
  document.getElementById('cityTag').textContent = city.tag;
  document.getElementById('cityName').textContent = city.name;
  document.getElementById('cityDistance').textContent = city.distance;
  document.getElementById('cityProjects').textContent = city.projects;
  document.getElementById('cityResponse').textContent = city.response;
  document.getElementById('cityDesc').textContent = city.desc;
  cityButtons.querySelectorAll('.city-btn').forEach((button, i) => button.classList.toggle('active', i === index));
  drawGlobe();
}
cityButtons.querySelectorAll('.city-btn').forEach(button => button.addEventListener('click', () => selectCity(Number(button.dataset.city))));

const canvas = document.getElementById('globeCanvas');
const context = canvas.getContext('2d');
function drawGlobe() {
  const bounds = canvas.getBoundingClientRect();
  if (!bounds.width) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = bounds.width * ratio;
  canvas.height = bounds.height * ratio;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const width = bounds.width, height = bounds.height, cx = width / 2, cy = height / 2, radius = Math.min(width, height) * .38;
  context.clearRect(0, 0, width, height);
  context.strokeStyle = 'rgba(249,247,244,.14)';
  context.lineWidth = 1;
  for (const scale of [.35, .68, 1]) {
    context.beginPath(); context.ellipse(cx, cy, radius * scale, radius * scale, 0, 0, Math.PI * 2); context.stroke();
  }
  context.beginPath(); context.ellipse(cx, cy, radius, radius * .4, 0, 0, Math.PI * 2); context.stroke();
  cities.forEach((city, index) => {
    const x = cx + ((city.lon + 2.45) * 210);
    const y = cy - ((city.lat - 52.67) * 210);
    context.beginPath(); context.arc(x, y, index === activeCity ? 6 : 4, 0, Math.PI * 2);
    context.fillStyle = index === activeCity ? '#B8845B' : '#F9F7F4'; context.fill();
    context.font = `${index === activeCity ? '600' : '400'} 11px "Plus Jakarta Sans", sans-serif`;
    context.fillStyle = 'rgba(249,247,244,.9)'; context.fillText(city.name, x + 9, y + 4);
  });
}
window.addEventListener('resize', drawGlobe);

const mobileMenuButton = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
mobileMenuButton.addEventListener('click', () => {
  const expanded = mobileMenuButton.getAttribute('aria-expanded') === 'true';
  mobileMenuButton.setAttribute('aria-expanded', String(!expanded));
  mobileMenu.classList.toggle('hidden', expanded);
});
document.querySelectorAll('.mobile-link').forEach(link => link.addEventListener('click', () => {
  mobileMenu.classList.add('hidden'); mobileMenuButton.setAttribute('aria-expanded', 'false');
}));

const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3000);
}

const quoteForm = document.getElementById('quoteForm');
quoteForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!quoteForm.reportValidity()) return;
  const values = new FormData(quoteForm);
  const subject = encodeURIComponent(`Painting quote enquiry — ${values.get('name')}`);
  const body = encodeURIComponent(`Name: ${values.get('name')}\nEmail: ${values.get('email')}\nPhone: ${values.get('phone')}\nPostcode: ${values.get('postcode')}\nService: ${values.get('service')}\nProject size: ${values.get('size')}\n\n${values.get('message')}`);
  document.getElementById('emailQuoteLink').href = `mailto:hello@gpaintings.co.uk?subject=${subject}&body=${body}`;
  quoteForm.classList.add('hidden');
  document.getElementById('quoteSuccess').classList.remove('hidden');
  showToast('Your enquiry is ready to send by email');
});

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
}), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));

renderPortfolio();
renderReviews();
selectCity(0);
