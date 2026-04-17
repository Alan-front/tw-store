// search.js — reutilizable en cualquier página

(function () {
  const searchBtn = document.querySelector(".tw-icons a:first-child");
  const searchPanel = document.querySelector(".tw-search-panel");
  const searchClose = document.querySelector(".tw-search-close");
  const searchInput = document.querySelector(".tw-search-input");
  const searchResults = document.querySelector(".tw-search-results");

  if (!searchBtn || !searchPanel) return;

  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    searchPanel.classList.add("open");
    if (searchInput) searchInput.focus();
    if (searchResults) searchResults.innerHTML = '<p class="tw-search-label">Products</p>';
  });

  searchClose.addEventListener("click", () => {
    searchPanel.classList.remove("open");
    if (searchInput) searchInput.value = "";
    if (searchResults) searchResults.innerHTML = "";
  });

  if (!searchInput || !searchResults) return;

  let productos = [];
  const ITEMS_PER_PAGE = 4;
  let currentPage = 1;
  let currentFiltered = [];

  fetch("productos-store.json")
    .then((res) => res.json())
    .then((data) => { productos = data; });

  function renderResults(filtered, page) {
    const start = (page - 1) * ITEMS_PER_PAGE;
    const paginated = filtered.slice(start, start + ITEMS_PER_PAGE);
    const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

    let html = '<p class="tw-search-label">Products</p>';

    if (paginated.length === 0) {
      html += '<p style="color:#888; font-size:0.85rem;">No results found.</p>';
    } else {
      html += paginated.map((p) => `
        <div class="tw-search-item">
          <img src="${p.imagen}" alt="${p.nombre}" />
          <div>
            <p class="tw-search-item-name">${p.nombre}</p>
            <p class="tw-search-item-price">${p.precio}</p>
          </div>
        </div>
      `).join("");
    }

    if (totalPages > 1) {
      html += '<div class="tw-search-pagination">';
      html += `<span class="tw-page-btn" data-page="1">«</span>`;
      html += `<span class="tw-page-btn" data-page="${Math.max(1, page - 1)}">‹</span>`;
      for (let i = 1; i <= totalPages; i++) {
        html += `<span class="tw-page-btn ${i === page ? "active" : ""}" data-page="${i}">${i}</span>`;
      }
      html += `<span class="tw-page-btn" data-page="${Math.min(totalPages, page + 1)}">›</span>`;
      html += `<span class="tw-page-btn" data-page="${totalPages}">»</span>`;
      html += "</div>";
    }

    searchResults.innerHTML = html;

    document.querySelectorAll(".tw-page-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentPage = parseInt(btn.dataset.page);
        renderResults(currentFiltered, currentPage);
      });
    });
  }

  searchInput.addEventListener("input", (e) => {
    const query = e.target.value.toLowerCase();
    currentPage = 1;

    if (query.length < 1) {
      searchResults.innerHTML = '<p class="tw-search-label">Products</p>';
      return;
    }

    currentFiltered = productos.filter((p) =>
      p.nombre.toLowerCase().includes(query)
    );
    renderResults(currentFiltered, currentPage);
  });
})();