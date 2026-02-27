/**
 * Gallery - Main hub visualization and interaction
 */
import { FAMILIES, CLASSIFICATION_INFO } from './config.js';
import { SearchEngine } from './search.js';
import { renderMiniViz } from './mini-viz.js';

const searchEngine = new SearchEngine();
let currentResults = FAMILIES;

export function initGallery() {
  renderHeader();
  renderSearchBar();
  renderGrid(FAMILIES);
  renderFooter();
}

function renderHeader() {
  const header = document.getElementById('header');
  header.innerHTML = `
    <div class="container">
      <div class="hub-title">
        <div class="hub-icon">
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="22" stroke="#64ffda" stroke-width="1.5" opacity="0.6"/>
            <circle cx="24" cy="24" r="14" stroke="#64ffda" stroke-width="1" opacity="0.4"/>
            <circle cx="24" cy="24" r="6" fill="#64ffda" opacity="0.8"/>
            ${[0,60,120,180,240,300].map(a => {
              const r = 22, x = 24 + r * Math.cos(a * Math.PI / 180), y = 24 + r * Math.sin(a * Math.PI / 180);
              return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="#64ffda" opacity="0.5"/>`;
            }).join('')}
          </svg>
        </div>
        <div>
          <h1>Finite Simple Groups Zoo</h1>
          <p class="text-secondary">${CLASSIFICATION_INFO.subtitle}</p>
        </div>
      </div>
      <div class="hub-stats">
        <div class="stat">
          <span class="stat-value text-accent">18</span>
          <span class="stat-label label">Families</span>
        </div>
        <div class="stat">
          <span class="stat-value text-accent">&infin;</span>
          <span class="stat-label label">Simple Groups</span>
        </div>
        <div class="stat">
          <span class="stat-value text-accent">26</span>
          <span class="stat-label label">Sporadic</span>
        </div>
      </div>
    </div>
  `;
}

function renderSearchBar() {
  const searchArea = document.getElementById('search-area');
  searchArea.innerHTML = `
    <div class="container">
      <div class="search-wrapper">
        <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
        </svg>
        <input type="text" id="search-input" placeholder="Search groups... (e.g., 'Monster', 'PSL', 'icosahedron', 'E8')" autocomplete="off"/>
        <span id="result-count" class="label"></span>
      </div>
    </div>
  `;

  const input = document.getElementById('search-input');
  let debounceTimer;
  input.addEventListener('input', () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      currentResults = searchEngine.search(input.value);
      renderGrid(currentResults);
      const count = document.getElementById('result-count');
      if (input.value.trim()) {
        count.textContent = `${currentResults.length} of ${FAMILIES.length} families`;
      } else {
        count.textContent = '';
      }
    }, 200);
  });
}

function renderGrid(families) {
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = '';

  if (families.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <p>No matching group families found.</p>
        <p class="text-secondary">Try searching for: "cyclic", "alternating", "Lie", "sporadic", "E8", "Monster"</p>
      </div>
    `;
    return;
  }

  families.forEach(family => {
    const card = document.createElement('a');
    card.href = family.url;
    card.className = 'gallery-card';
    card.style.setProperty('--family-color', family.color);

    card.innerHTML = `
      <div class="card-viz" id="viz-${family.id}"></div>
      <div class="card-content">
        <div class="card-header">
          <span class="card-symbol" style="color: ${family.color}">${family.symbol}</span>
          <span class="card-arrow">&rarr;</span>
        </div>
        <h3 class="card-title">${family.name}</h3>
        <p class="card-desc">${family.description}</p>
        <div class="card-examples">
          ${family.examples.slice(0, 4).map(e => `<span class="example-tag">${e}</span>`).join('')}
          ${family.examples.length > 4 ? `<span class="example-more">+${family.examples.length - 4}</span>` : ''}
        </div>
      </div>
    `;

    grid.appendChild(card);

    // Render mini D3 visualization
    requestAnimationFrame(() => {
      const vizContainer = document.getElementById(`viz-${family.id}`);
      if (vizContainer) renderMiniViz(vizContainer, family);
    });
  });
}

function renderFooter() {
  const footer = document.getElementById('footer');
  footer.innerHTML = `
    <div class="container">
      <div class="theorem-box">
        <h4>The Classification Theorem</h4>
        <p>${CLASSIFICATION_INFO.theorem}</p>
      </div>
      <p class="footer-note text-secondary">
        An interactive exploration of one of mathematics' greatest achievements.
      </p>
    </div>
  `;
}
