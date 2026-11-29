
const headerTarget = document.getElementById("site-header");
const footerTarget = document.getElementById("site-footer");
const currentPage = document.body.dataset.page || "";

const navItems = [
  ["index.html", "Início", "home"],
  ["catalogo.html", "Espécies", "catalogo"],
  ["mapa.html", "Mapa", "mapa"],
  ["observatorio.html", "Observatório", "observatorio"],
  ["contribua.html", "Contribua", "contribua"],
  ["sobre.html", "Sobre", "sobre"]
];

if (headerTarget) {
  headerTarget.innerHTML = `
    <header class="site-header">
      <div class="container nav-wrap">
        <a class="brand" href="index.html" aria-label="Biodiversidade Local - início">
          <span class="brand-mark">✳</span>
          <span>BIODIVERSIDADE<small>LOCAL</small></span>
        </a>
        <button class="menu-toggle" id="menu-toggle" aria-label="Abrir menu" aria-expanded="false">☰</button>
        <nav class="main-nav" id="main-nav">
          ${navItems.map(([url, label, key]) =>
            `<a href="${url}" class="${currentPage === key ? "active" : ""}">${label}</a>`
          ).join("")}
        </nav>
      </div>
    </header>`;

  const toggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");

  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

if (footerTarget) {
  footerTarget.innerHTML = `
    <footer class="site-footer">
      <div class="container footer-top">
        <a class="brand brand-footer" href="index.html">
          <span class="brand-mark">✳</span>
          <span>BIODIVERSIDADE<small>LOCAL</small></span>
        </a>

        <p>
          Conhecer a Caatinga é também reconhecer<br>
          o valor da vida que existe nela.
        </p>

        <div class="footer-links">
          <a href="catalogo.html">Espécies</a>
          <a href="sobre.html">Sobre o projeto</a>
          <a href="contribua.html">Participar</a>
        </div>
      </div>

      <div class="container author-signature">
        <span>IDEALIZADO E DESENVOLVIDO POR</span>
        <strong>Pedro Brizz.</strong>
        <p>Conhecer. Valorizar. Preservar.</p>
      </div>

      <div class="container footer-bottom">
        <span>© 2026 Biodiversidade Local · Protótipo educativo</span>
        <span>Um projeto de Pedro Brizz</span>
      </div>
    </footer>
  `;
}

/* CARTÕES DAS ESPÉCIES */

function speciesCard(item) {
  const number = String(
    speciesData.findIndex(species => species.id === item.id) + 1
  ).padStart(3, "0");

  return `
    <a class="species-card" href="especie.html?id=${encodeURIComponent(item.id)}">
      <div class="species-photo">
        <img
          src="${item.image}"
          alt="${item.alt}"
          loading="lazy"
          onerror="this.style.display='none'; this.parentElement.classList.add('image-error')"
        >
        <span class="dex-number">BL · ${number}</span>
      </div>

      <div class="species-card-body">
        <span class="eyebrow">${item.group}</span>
        <h3>${item.name}</h3>
        <p><em>${item.scientific}</em></p>
        <span class="text-link">VER FICHA →</span>
      </div>
    </a>
  `;
}

/* ESPÉCIES EM DESTAQUE */

const featured = document.getElementById("featured-species");

if (featured) {
  featured.innerHTML = speciesData
    .slice(0, 3)
    .map(speciesCard)
    .join("");
}

/* CATÁLOGO */

const catalogGrid = document.getElementById("catalog-grid");

if (catalogGrid) {
  let activeCategory = "Todas";

  const search = document.getElementById("species-search");
  const filters = document.getElementById("category-filters");
  const resultCount = document.getElementById("result-count");
  const emptyState = document.getElementById("empty-state");

  const render = () => {
    const term = search.value.trim().toLocaleLowerCase("pt-BR");

    const filtered = speciesData.filter(s =>
      (activeCategory === "Todas" || s.group === activeCategory) &&
      (s.name + " " + s.scientific + " " + s.group)
        .toLocaleLowerCase("pt-BR")
        .includes(term)
    );

    catalogGrid.innerHTML = filtered.map(speciesCard).join("");

    resultCount.textContent =
      `${filtered.length} ${filtered.length === 1 ? "espécie" : "espécies"}`;

    emptyState.classList.toggle("hidden", filtered.length > 0);
  };

  search.addEventListener("input", render);

  filters.addEventListener("click", e => {
    const btn = e.target.closest("button[data-category]");

    if (!btn) return;

    activeCategory = btn.dataset.category;

    filters.querySelectorAll("button").forEach(b =>
      b.classList.toggle("active", b === btn)
    );

    render();
  });

  render();
}

/* FICHA INDIVIDUAL DA ESPÉCIE */

const detail = document.getElementById("species-detail");

if (detail) {
  const id = new URLSearchParams(location.search).get("id");
  const item = speciesData.find(s => s.id === id);

  if (!item) {
    detail.innerHTML = `
      <section class="section container">
        <span class="eyebrow">CATÁLOGO</span>
        <h1>Espécie não encontrada</h1>
        <p>Não encontramos essa ficha no catálogo demonstrativo.</p>
        <a class="button button-dark" href="catalogo.html">Voltar ao catálogo</a>
      </section>`;
  } else {
    const number = String(
      speciesData.findIndex(s => s.id === item.id) + 1
    ).padStart(3, "0");

    const photoSources = {
      "tatu-peba": "https://commons.wikimedia.org/wiki/File:Euphractus_sexcinctus.jpg",
      "asa-branca": "https://commons.wikimedia.org/wiki/File:Patagioenas_picazuro.jpg",
      "carcara": "https://commons.wikimedia.org/wiki/File:Ave_Carcar%C3%A1.jpg",
      "iguana-verde": "https://commons.wikimedia.org/wiki/Category:Iguana_iguana_in_Brazil",
      "mandacaru": "https://commons.wikimedia.org/wiki/File:Mandacaru_(%C3%A1rvore).jpg",
      "umbuzeiro": "https://commons.wikimedia.org/wiki/File:%C3%81rvore_Umbzeiro.jpg",
      "coruja-buraqueira": "https://commons.wikimedia.org/wiki/Category:Athene_cunicularia"
    };

    document.title = `${item.name} | Pokédex da Caatinga`;

    detail.innerHTML = `
      <section class="pokedex-shell">
        <div class="pokedex-topline">
          <a href="catalogo.html">← VOLTAR AO CATÁLOGO</a>
          <span>ENCICLOPÉDIA DA BIODIVERSIDADE · CAATINGA</span>
        </div>

        <div class="pokedex-layout">
          <div class="pokedex-visual">
            <div class="pokedex-screen-label">
              <span>REGISTRO Nº ${number}</span>
              <span class="live-dot">● REGISTRO DE ESPÉCIE</span>
            </div>

            <div class="pokedex-image-wrap">
              <img
                src="${item.image}"
                alt="${item.alt}"
                onerror="this.style.display='none'"
              >
              <div class="image-frame"></div>
            </div>

            <div class="pokedex-image-caption">
              <span>IMAGEM DE REFERÊNCIA</span>
              <span>${item.group.toUpperCase()}</span>
            </div>
          </div>

          <div class="pokedex-info">
            <div class="pokedex-kicker">
              CAATINGA DATABASE <span>BL-${number}</span>
            </div>

            <div class="pokedex-type">${item.group.toUpperCase()}</div>

            <h1>${item.name}</h1>

            <p class="pokedex-scientific">${item.scientific}</p>

            <div class="pokedex-divider"></div>

            <p class="pokedex-description">${item.description}</p>

            <div class="pokedex-data-grid">
              <div>
                <span>HABITAT</span>
                <p>${item.habitat}</p>
              </div>

              <div>
                <span>ALIMENTAÇÃO</span>
                <p>${item.diet}</p>
              </div>

              <div class="wide">
                <span>VOCÊ SABIA?</span>
                <p>${item.curiosity}</p>
              </div>
            </div>

            <div class="pokedex-bottom">
              <span>FICHA EDUCATIVA · DADOS EM EXPANSÃO</span>
              <a href="${photoSources[item.id] || "sobre.html"}" target="_blank" rel="noopener">
                FONTE DA FOTOGRAFIA ↗
              </a>
            </div>
          </div>
        </div>

        <div class="pokedex-footer">
          <span>BIODIVERSIDADE LOCAL</span>
          <span>CONHECER · REGISTRAR · PRESERVAR</span>
          <a href="catalogo.html">VER OUTRAS ESPÉCIES →</a>
        </div>
      </section>`;
  }
}

/* MAPA */

const mapEl = document.getElementById("biodiversity-map");

if (mapEl) {
  const list = document.getElementById("map-points");

  list.innerHTML = mapPoints.map((p, i) => `
    <button class="map-point" data-index="${i}">
      <span class="point-number">0${i + 1}</span>
      <span>
        <strong>${p.name}</strong>
        <small>${p.place}</small>
      </span>
      <span>↗</span>
    </button>
  `).join("");

  if (window.L) {
    const map = L.map("biodiversity-map", {
      scrollWheelZoom: false
    }).setView([-8.5, -40.5], 5);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);

    const markers = mapPoints.map(p =>
      L.marker(p.coords)
        .addTo(map)
        .bindPopup(`<strong>${p.name}</strong><br>${p.note}`)
    );

    list.addEventListener("click", e => {
      const b = e.target.closest("[data-index]");

      if (!b) return;

      const i = Number(b.dataset.index);

      map.setView(mapPoints[i].coords, 7);
      markers[i].openPopup();
    });
  } else {
    mapEl.innerHTML = `
      <div class="map-fallback">
        O mapa precisa de conexão com a internet para carregar.
        Os pontos ao lado continuam disponíveis como demonstração.
      </div>`;
  }
}

/* INDICADORES DO OBSERVATÓRIO */

const metricSpecies = document.getElementById("metric-species");

if (metricSpecies) {
  metricSpecies.textContent = speciesData.length;

  document.getElementById("metric-groups").textContent =
    new Set(speciesData.map(s => s.group)).size;

  const counts = {};

  speciesData.forEach(s => {
    counts[s.group] = (counts[s.group] || 0) + 1;
  });

  document.getElementById("group-chart").innerHTML =
    Object.entries(counts).map(([name, count]) => `
      <div class="bar-row">
        <div class="bar-label">
          <span>${name}</span>
          <strong>${count}</strong>
        </div>
        <div class="bar-track">
          <span style="width:${count / speciesData.length * 100}%"></span>
        </div>
      </div>
    `).join("");
}

/* FORMULÁRIO DE OBSERVAÇÃO */

const observationForm = document.getElementById("observation-form");

if (observationForm) {
  const dateInput = observationForm.querySelector('input[type="date"]');

  dateInput.max = new Date().toISOString().split("T")[0];

  observationForm.addEventListener("submit", e => {
    e.preventDefault();

    const data = Object.fromEntries(
      new FormData(observationForm).entries()
    );

    document.getElementById("form-feedback").textContent =
      `Obrigado! A observação de "${data.organism}" foi simulada com sucesso. Nenhum dado foi enviado ou armazenado.`;

    observationForm.reset();
  });
}
