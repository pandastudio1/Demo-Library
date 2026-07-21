document.addEventListener("DOMContentLoaded", () => {
  // Raw matrix from matrix document
  const rawMatrixData = {
    "Wood & Timber": [
      "Hardwood", "Softwood", "Teak", "Oak", "Pine", "Cedar", "Walnut", "Birch",
      "Beech", "Ash", "Poplar", "Balsa", "Marine Plywood", "Birch Plywood", "MDF",
      "HDF", "Particle Board", "OSB", "Bamboo Board", "Cork Sheet"
    ],
    "Metals": [
      "Mild Steel", "Stainless Steel", "Aluminium", "Copper", "Brass", "Bronze", "Zinc",
      "Titanium", "Cast Iron", "Galvanized Steel", "Tool Steel", "Spring Steel",
      "Sheet Metal", "Wire Mesh", "Perforated Sheet", "Expanded Metal", "Flat Bar",
      "Round Bar", "Square Tube", "Angle Section"
    ],
    "Plastics": [
      "Acrylic (PMMA)", "Cast Acrylic", "Extruded Acrylic", "Polycarbonate", "ABS", "PVC",
      "HDPE", "LDPE", "Polypropylene (PP)", "PETG", "Nylon (PA)", "Delrin (POM)",
      "PTFE (Teflon)", "HIPS", "PVC Foam Board", "UHMWPE", "Silicone Sheet",
      "Rubber Sheet", "PET Sheet", "Polyethylene Sheet"
    ],
    "Foams": [
      "EPS Thermocol", "XPS Foam", "EVA Foam", "PU Foam", "PE Foam", "PVC Foam",
      "Floral Foam", "Rubber Foam", "Silicone Foam", "Acoustic Foam", "Sponge Foam",
      "Neoprene Foam", "Foam Core", "Phenolic Foam", "Polyurethane Block", "Memory Foam",
      "Cork Foam", "Styrofoam", "High Density Foam", "Polyisocyanurate Foam"
    ],
    "Paper & Boards": [
      "Kraft Paper", "Cardboard", "Corrugated Board", "Honeycomb Board", "Grey Board",
      "Mount Board", "Foam Board", "Chipboard", "MDF Board", "HDF Board", "Bristol Board",
      "Duplex Board", "Illustration Board", "Handmade Paper", "Watercolor Paper",
      "Newsprint", "Tracing Paper", "Vellum Paper", "Art Paper", "Cartridge Paper"
    ],
    "Textiles & Leather": [
      "Cotton", "Linen", "Polyester", "Nylon", "Canvas", "Felt", "Denim", "Leather",
      "Faux Leather", "Suede", "Wool", "Silk", "Jute", "Hemp", "Lycra", "Velvet",
      "Mesh Fabric", "Upholstery Fabric", "Microfiber", "Neoprene Fabric"
    ],
    "Glass & Ceramics": [
      "Float Glass", "Tempered Glass", "Laminated Glass", "Frosted Glass", "Borosilicate Glass",
      "Mirror Glass", "Ceramic Tile", "Porcelain", "Stoneware", "Earthenware", "Clay",
      "Plaster", "Gypsum", "Refractory Brick", "Cement Board", "Concrete Tile", "Slate",
      "Granite", "Marble", "Quartz"
    ],
    "Composites": [
      "Carbon Fiber", "Fiberglass", "GFRP", "CFRP", "Kevlar Composite", "Honeycomb Panel",
      "ACP Panel", "Sandwich Panel", "Carbon Sheet", "Glass Fiber Sheet", "Carbon Tube",
      "Fiberglass Rod", "Composite Tube", "Composite Board", "Carbon Rod", "Basalt Fiber",
      "Natural Fiber Composite", "Wood Plastic Composite (WPC)", "Mineral Composite", "Paper Composite"
    ],
    "3D Printing Materials": [
      "PLA", "ABS", "PETG", "TPU", "Nylon", "ASA", "Polycarbonate", "Carbon Fiber PLA",
      "Wood PLA", "Metal-filled PLA", "Flexible Resin", "Tough Resin", "Standard Resin",
      "Clear Resin", "High Temp Resin", "Dental Resin", "Castable Resin", "Engineering Resin",
      "Ceramic Filled Resin", "ESD Resin"
    ],
    "Bio & Sustainable Materials": [
      "Bamboo", "Cork", "Mycelium", "Hemp Board", "Bagasse Board", "Rice Husk Board",
      "Wheat Straw Board", "Coconut Board", "Coffee Waste Board", "Algae Plastic",
      "Flax Board", "Cellulose Panel", "Paper Composite", "Recycled Plastic", "Recycled Wood",
      "Recycled Paper", "Ocean Plastic", "Bio Plastic", "Natural Rubber", "Sugarcane Fiber"
    ]
  };

  // Generate complete dataset matching image field schema
  let idCounter = 1;
  const materialsDatabase = [];

  Object.entries(rawMatrixData).forEach(([category, items]) => {
    const codePrefix = category.substring(0, 1).toUpperCase();

    items.forEach((item, index) => {
      const code = `${codePrefix}${String(index + 1).padStart(3, '0')}`;
      
      let defaultMachines = ["Hand Tools"];
      let defaultThickness = "3, 6, 12 mm";
      let isRecyclable = "Yes";
      let cost = "₹₹";

      if (category === "Wood & Timber" || category === "Composites") {
        defaultMachines = ["Laser Cutter", "CNC Router"];
        defaultThickness = "3, 6, 9, 12, 18 mm";
      } else if (category === "Metals") {
        defaultMachines = ["CNC Router", "Waterjet"];
        defaultThickness = "1, 2, 5, 10 mm";
        cost = "₹₹₹";
      } else if (category === "3D Printing Materials") {
        defaultMachines = ["3D Printer"];
        defaultThickness = "1.75 mm Filament";
        cost = "₹₹";
      } else if (category === "Glass & Ceramics") {
        defaultMachines = ["Waterjet", "Hand Tools"];
        defaultThickness = "4, 6, 8, 12 mm";
        isRecyclable = "No";
      }

      materialsDatabase.push({
        id: idCounter++,
        materialCode: code,
        category: category,
        materialName: item,
        description: `High-quality ${item.toLowerCase()} standard stock for studio, modeling, and prototyping applications.`,
        density: `${Math.floor(Math.random() * (1200 - 300) + 300)} kg/m³`,
        thicknessAvailable: defaultThickness,
        color: "Standard",
        finish: "Smooth",
        applications: `Prototyping, Fabrication, ${category}`,
        compatibleMachines: defaultMachines,
        sustainability: category.includes("Bio") ? "Eco-Friendly / FSC Certified" : "Standard Industrial",
        recyclable: isRecyclable,
        costRange: cost,
        supplier: "Local Vendor / Material Lab",
        sampleSize: "60 × 90 mm",
        qrCode: "Yes",
        photo: "Yes",
        datasheet: "PDF Available",
        storageRack: `Rack ${codePrefix}-${String((index % 8) + 1).padStart(2, '0')}`,
        imagePlaceholder: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="180" viewBox="0 0 300 180"><rect width="300" height="180" fill="%23f0f3f6"/><text x="50%" y="50%" font-family="Arial" font-size="14" font-weight="bold" fill="%23003366" dominant-baseline="middle" text-anchor="middle">${encodeURIComponent(item)}</text></svg>`,
        // actual photo: use local SVG for Hardwood
        photoActual: item === 'Hardwood' ? 'assets/materials/hardwood.svg' : null
      });
    });
  });

  // DOM Elements
  const gridContainer = document.getElementById("material-grid");
  const materialCount = document.getElementById("material-count");
  const filterForm = document.getElementById("filter-form");
  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-filters-btn");
  const filterToggleBtn = document.getElementById('filter-toggle');
  const filterPanel = document.getElementById('filter-panel');
  const closeFilterBtn = document.getElementById('close-filter-panel');
  const paginationContainer = document.getElementById('pagination');

  const filterOverlay = document.createElement('div');
  filterOverlay.className = 'filter-overlay';
  document.body.appendChild(filterOverlay);

  function openFilterPanel() {
    if (!filterPanel) return;
    filterPanel.classList.add('open');
    filterOverlay.classList.add('open');
    document.body.classList.add('no-scroll');
    filterToggleBtn?.setAttribute('aria-expanded', 'true');
  }

  function closeFilterPanel() {
    if (!filterPanel) return;
    filterPanel.classList.remove('open');
    filterOverlay.classList.remove('open');
    document.body.classList.remove('no-scroll');
    filterToggleBtn?.setAttribute('aria-expanded', 'false');
  }

  filterToggleBtn?.addEventListener('click', openFilterPanel);
  closeFilterBtn?.addEventListener('click', closeFilterPanel);
  filterOverlay.addEventListener('click', closeFilterPanel);

  // Detail modal
  const detailModal = document.createElement('div');
  detailModal.className = 'detail-modal';
  detailModal.innerHTML = `
    <div class="detail-card">
      <button class="detail-close" aria-label="Close details">✕</button>
      <div class="detail-header">
        <div>
          <span class="detail-chip">Material Detail</span>
          <h3 class="detail-title"></h3>
          <p class="detail-subtitle"></p>
        </div>
        <div class="detail-preview"></div>
      </div>
      <div class="detail-body">
        <table class="detail-table"></table>
      </div>
    </div>
  `;
  document.body.appendChild(detailModal);

  const detailTitle = detailModal.querySelector('.detail-title');
  const detailSubtitle = detailModal.querySelector('.detail-subtitle');
  const detailPreview = detailModal.querySelector('.detail-preview');
  const detailTable = detailModal.querySelector('.detail-table');
  const detailClose = detailModal.querySelector('.detail-close');

  // Pagination state
  const itemsPerPage = 12;
  let currentPage = 1;
  let currentItems = materialsDatabase.slice();

  // Render cards function with pagination
  function renderCards(page = currentPage) {
    const items = currentItems;
    const total = items.length;

    if (total === 0) {
      materialCount.textContent = `Showing 0 of 0 items`;
      gridContainer.innerHTML = `<div class="no-results"><h3>No materials found</h3><p>Try adjusting your search query or clear filters.</p></div>`;
      paginationContainer.innerHTML = '';
      return;
    }

    const totalPages = Math.ceil(total / itemsPerPage);
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    currentPage = page;

    const start = (page - 1) * itemsPerPage;
    const end = Math.min(start + itemsPerPage, total);
    materialCount.textContent = `Showing ${start + 1}-${end} of ${total} items`;

    const subset = items.slice(start, end);
    gridContainer.innerHTML = subset.map(mat => `
      <article class="material-card" data-id="${mat.id}">
        <div class="card-image-wrapper">
          <img src="${mat.photoActual || mat.imagePlaceholder}" alt="${mat.materialName}" class="card-img" />
          <span class="card-code-badge">${mat.materialCode}</span>
        </div>

        <div class="card-content">
          <h3 class="card-title" title="${mat.materialName}">${mat.materialName}</h3>
          
          <div class="card-specs">
            <p><span>Category :</span> ${mat.category}</p>
            <p><span>Thickness :</span> ${mat.thicknessAvailable}</p>
            <p><span>Machines :</span> ${mat.compatibleMachines.join(', ')}</p>
            <p><span>Recyclable :</span> ${mat.recyclable}</p>
          </div>

          <div class="card-footer-meta">
            <span class="cost-range">${mat.costRange}</span>
            <span class="rack-location">📦 ${mat.storageRack}</span>
          </div>

          <a href="material-details.html?code=${mat.materialCode}" class="btn-details" data-id="${mat.id}">View Details</a>
        </div>
      </article>
    `).join('');

    renderPagination(totalPages, page);
  }

  function renderPagination(totalPages, page) {
    if (!paginationContainer) return;
    if (totalPages <= 1) { paginationContainer.innerHTML = ''; return; }

    // We will show a maximum of 5 controls: Prev, up to 3 page numbers, Next
    const maxNumberButtons = 3;
    // Determine start page for number buttons so current page is centered where possible
    let start = Math.max(1, Math.min(page - Math.floor(maxNumberButtons / 2), totalPages - maxNumberButtons + 1));
    start = Math.max(1, start);

    const pages = [];
    for (let i = 0; i < maxNumberButtons; i++) {
      const p = start + i;
      if (p <= totalPages) pages.push(p);
    }

    let html = '';
    html += `<button class="page-nav" data-page="${page - 1}" ${page === 1 ? 'disabled' : ''} aria-label="Previous page">‹</button>`;

    pages.forEach(p => {
      html += `<button class="page-btn ${p === page ? 'active' : ''}" data-page="${p}" aria-current="${p === page}">${p}</button>`;
    });

    html += `<button class="page-nav" data-page="${page + 1}" ${page === totalPages ? 'disabled' : ''} aria-label="Next page">›</button>`;

    paginationContainer.innerHTML = html;

    // attach listeners
    paginationContainer.querySelectorAll('button[data-page]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const p = Number(btn.getAttribute('data-page'));
        if (!isNaN(p)) renderCards(p);
      });
    });
  }

  // Filter & Search Handling
  function applyFilters() {
    const query = searchInput.value.toLowerCase().trim();
    
    const selectedCategories = Array.from(filterForm.querySelectorAll('input[name="category"]:checked')).map(cb => cb.value);
    const selectedMachines = Array.from(filterForm.querySelectorAll('input[name="machine"]:checked')).map(cb => cb.value);
    const recyclableOnly = filterForm.querySelector('input[name="recyclable"]:checked');

    const filtered = materialsDatabase.filter(mat => {
      // Free Text Search
      const matchesSearch = !query || 
        mat.materialName.toLowerCase().includes(query) ||
        mat.category.toLowerCase().includes(query) ||
        mat.materialCode.toLowerCase().includes(query) ||
        mat.compatibleMachines.some(m => m.toLowerCase().includes(query));

      // Category Checkbox Filter
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(mat.category);

      // Machines Checkbox Filter
      const matchesMachine = selectedMachines.length === 0 || mat.compatibleMachines.some(m => selectedMachines.includes(m));

      // Recyclable Filter
      const matchesRecyclable = !recyclableOnly || mat.recyclable === "Yes";

      return matchesSearch && matchesCategory && matchesMachine && matchesRecyclable;
    });

    // update current items and reset to page 1
    currentItems = filtered;
    currentPage = 1;
    renderCards(currentPage);
  }

  function showDetailModal(item) {
    detailTitle.textContent = item.materialName;
    detailSubtitle.textContent = item.category;
    detailPreview.innerHTML = `<img src="${item.photoActual || item.imagePlaceholder}" alt="${item.materialName}" />`;

    const rows = [
      ['Material Code', item.materialCode],
      ['Category', item.category],
      ['Material Name', item.materialName],
      ['Description', item.description],
      ['Density', item.density],
      ['Thickness Available', item.thicknessAvailable],
      ['Color', item.color],
      ['Finish', item.finish],
      ['Applications', item.applications],
      ['Compatible Machines', item.compatibleMachines.join(', ')],
      ['Sustainability', item.sustainability],
      ['Recyclable', item.recyclable],
      ['Cost Range', item.costRange],
      ['Supplier', item.supplier],
      ['Sample Size', item.sampleSize],
      ['QR Code', item.qrCode],
      ['Datasheet', item.datasheet],
      ['Storage Rack', item.storageRack]
    ];

    detailTable.innerHTML = rows.map(([label, value]) => `
      <tr>
        <td>${label}</td>
        <td>${value}</td>
      </tr>
    `).join('');

    detailModal.classList.add('open');
  }

  detailClose.addEventListener('click', () => detailModal.classList.remove('open'));
  detailModal.addEventListener('click', (event) => {
    if (event.target === detailModal) {
      detailModal.classList.remove('open');
    }
  });

  // Listeners
  filterForm.addEventListener("change", applyFilters);
  searchInput.addEventListener("input", applyFilters);

  gridContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('.btn-details');
    if (!btn || !btn.dataset.id) return;
    event.preventDefault();
    const item = materialsDatabase.find(mat => String(mat.id) === btn.dataset.id);
    if (item) showDetailModal(item);
  });

  clearBtn.addEventListener("click", () => {
    filterForm.reset();
    searchInput.value = "";
    applyFilters();
  });
  // Initial Load: set current items and render first page
  currentItems = materialsDatabase.slice();
  renderCards(1);
});