let lastScroll = 0;
const header = document.querySelector(".tw-header");
let hasAnimated = false;
const mainTitle = document.querySelector('.tw-main h1');

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll === 0) {
  header.classList.remove("tw-header--hidden", "tw-header--dark");
  mainTitle.classList.remove("hidden");
  if (hasAnimated) {
    mainTitle.classList.add("instant");
  }
} else if (currentScroll > lastScroll) {
  hasAnimated = true;
  mainTitle.classList.remove("instant");
  mainTitle.classList.add("hidden");
  header.classList.add("tw-header--hidden");
} else {
  hasAnimated = true;
  mainTitle.classList.remove("instant");
  mainTitle.classList.add("hidden");
  header.classList.remove("tw-header--hidden");
  header.classList.add("tw-header--dark");
}

  lastScroll = currentScroll;
});

// TOGGLE MUTE

function toggleMute() {
  const vid = document.getElementById("tw-vid");
  const icon = document.getElementById("tw-mute-icon");
  vid.muted = !vid.muted;
  icon.src = vid.muted ? "volume-mute.svg" : "volume-up.svg";
}

// SEARCH PANEL
const searchBtn = document.querySelector(".tw-icons a:first-child");
const searchPanel = document.querySelector(".tw-search-panel");
const searchClose = document.querySelector(".tw-search-close");
const searchInput = document.querySelector(".tw-search-input");
const searchResults = document.querySelector(".tw-search-results");

searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  searchPanel.classList.add("open");
  searchInput.focus();
  searchResults.innerHTML = '<p class="tw-search-label">Productos</p>';
});

searchClose.addEventListener("click", () => {
  searchPanel.classList.remove("open");
  searchInput.value = "";
  searchResults.innerHTML = "";
});

// MOCK PRODUCTS
const mockProducts = [
  { name: "Anti-Gauguin Blouson", brand: "Twoism", price: "€950", img: "model-1.png" },
  { name: "Oversized Varsity Jacket", brand: "Twoism", price: "€780", img: "model-2.png" },
  { name: "Cargo Trousers", brand: "Twoism", price: "€420", img: "model-3.png" },
  { name: "Logo Hoodie", brand: "Twoism", price: "€310", img: "model-4.png" },
  { name: "Leather Mule", brand: "Twoism", price: "€560", img: "model-5.png" },
  { name: "Silk Slip Dress", brand: "Twoism", price: "€680", img: "model-1.png" },
  { name: "Wool Overcoat", brand: "Twoism", price: "€1200", img: "model-2.png" },
  { name: "Denim Jacket", brand: "Twoism", price: "€390", img: "model-3.png" },
  { name: "Ribbed Turtleneck", brand: "Twoism", price: "€280", img: "model-4.png" },
  { name: "Wide Leg Pants", brand: "Twoism", price: "€460", img: "model-5.png" },
  { name: "Sheer Blouse", brand: "Twoism", price: "€320", img: "model-1.png" },
  { name: "Leather Belt", brand: "Twoism", price: "€180", img: "model-2.png" },
  { name: "Canvas Tote", brand: "Twoism", price: "€150", img: "model-3.png" },
  { name: "Knit Beanie", brand: "Twoism", price: "€120", img: "model-4.png" },
  { name: "Platform Boots", brand: "Twoism", price: "€720", img: "model-5.png" },
  { name: "Cropped Blazer", brand: "Twoism", price: "€890", img: "model-1.png" },
  { name: "Mesh Top", brand: "Twoism", price: "€240", img: "model-2.png" },
  { name: "Satin Skirt", brand: "Twoism", price: "€380", img: "model-3.png" },
  { name: "Puffer Vest", brand: "Twoism", price: "€510", img: "model-4.png" },
  { name: "Chain Necklace", brand: "Twoism", price: "€290", img: "model-5.png" },
];

const ITEMS_PER_PAGE = 5;
let currentPage = 1;
let currentFiltered = [];

function renderResults(filtered, page) {
  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const paginated = filtered.slice(start, end);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  let html = '<p class="tw-search-label">Products</p>';

  if (paginated.length === 0) {
    html += '<p style="color:#888; font-size:0.85rem;">No results found.</p>';
  } else {
    html += paginated.map(p => `
      <div class="tw-search-item">
        <img src="${p.img}" alt="${p.name}" />
        <div>
          <p class="tw-search-item-name">${p.name}</p>
          <p class="tw-search-item-price">${p.price}</p>
        </div>
      </div>
    `).join('');
  }

  if (totalPages > 1) {
    html += '<div class="tw-search-pagination">';
    html += `<span class="tw-page-btn" data-page="1">«</span>`;
    html += `<span class="tw-page-btn" data-page="${Math.max(1, page - 1)}">‹</span>`;
    for (let i = 1; i <= totalPages; i++) {
      html += `<span class="tw-page-btn ${i === page ? 'active' : ''}" data-page="${i}">${i}</span>`;
    }
    html += `<span class="tw-page-btn" data-page="${Math.min(totalPages, page + 1)}">›</span>`;
    html += `<span class="tw-page-btn" data-page="${totalPages}">»</span>`;
    html += '</div>';
  }

  searchResults.innerHTML = html;

  document.querySelectorAll('.tw-page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentPage = parseInt(btn.dataset.page);
      renderResults(currentFiltered, currentPage);
    });
  });
}

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase();
  currentPage = 1;

  if (query.length < 1) {
    searchResults.innerHTML = '<p class="tw-search-label">Products</p>';
    return;
  }

  currentFiltered = mockProducts.filter(p =>
    p.name.toLowerCase().includes(query) ||
    p.brand.toLowerCase().includes(query)
  );

  renderResults(currentFiltered, currentPage);
});

// i want to sleep u_u


// LOGIN PANEL
const loginBtn = document.querySelector('.tw-icons a:last-child');
const loginPanel = document.querySelector('.tw-login-panel');
const loginClose = document.querySelector('.tw-login-close');
const loginBackdrop = document.querySelector('.tw-login-backdrop');

loginBtn.addEventListener('click', (e) => {
  e.preventDefault();
  loginPanel.classList.add('open');
  loginBackdrop.classList.add('open');
});

loginClose.addEventListener('click', () => {
  loginPanel.classList.remove('open');
  loginBackdrop.classList.remove('open');
});

loginBackdrop.addEventListener('click', () => {
  loginPanel.classList.remove('open');
  loginBackdrop.classList.remove('open');
});

// LOGIN / REGISTER SWITCH
const loginBody = document.querySelector('.tw-login-body');
const registerBody = document.querySelector('.tw-register-body');
const showRegister = document.querySelector('.tw-login-register a');
const showLogin = document.querySelector('.tw-show-login');
const registerBack = document.querySelector('.tw-register-back');

showRegister.addEventListener('click', (e) => {
  e.preventDefault();
  loginBody.style.display = 'none';
  registerBody.style.display = 'flex';
  loginPanel.scrollTop = 0;
});

showLogin.addEventListener('click', (e) => {
  e.preventDefault();
  registerBody.style.display = 'none';
  loginBody.style.display = 'flex';
  loginPanel.scrollTop = 0;
});

registerBack.addEventListener('click', () => {
  registerBody.style.display = 'none';
  loginBody.style.display = 'flex';
  loginPanel.scrollTop = 0;
});