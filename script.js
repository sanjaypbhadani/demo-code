/* =========================================================
   Help Center – script.js
   Natural-language search + accordion + category filter
   ========================================================= */

// ── Data (loaded from data.js for offline file:// support; fallback to data.json) ──
let helpArticles = [];
let categories = [];

// ── Article icon (generic) ──────────────────────────────────
const ARTICLE_ICON = `<svg viewBox="0 0 24 24"><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/><line x1="9" y1="12" x2="15" y2="12"/><line x1="9" y1="16" x2="13" y2="16"/></svg>`;

// ── DOM references ──────────────────────────────────────────
let currentCategory = "All Topics";
let currentQuery    = "";
let articleNodes    = {};   // id -> { card, titleEl, bodyEl }
let searchTimeout   = null;

function showDataLoadError(message) {
  const host = document.getElementById("mainContent") || document.body;
  if (!host) return;

  let box = document.getElementById("dataLoadError");
  if (!box) {
    box = document.createElement("div");
    box.id = "dataLoadError";
    box.style.margin = "12px 0 16px";
    box.style.padding = "12px 14px";
    box.style.border = "1px solid #eab308";
    box.style.background = "#fffbeb";
    box.style.borderRadius = "8px";
    box.style.color = "#92400e";
    box.style.fontSize = "13.5px";
    box.style.lineHeight = "1.5";
    host.prepend(box);
  }

  box.innerHTML = `
    <strong>Help Center data could not be loaded.</strong><br/>
    ${message}
  `;
}

async function loadHelpCenterData() {
  if (window.helpCenterData && typeof window.helpCenterData === "object") {
    const data = window.helpCenterData;
    helpArticles = Array.isArray(data.helpArticles) ? data.helpArticles : [];
    categories = Array.isArray(data.categories) ? data.categories : [];
    return;
  }

  const res = await fetch("./data.json", { cache: "no-store" });
  if (!res.ok) throw new Error(`Failed to load data.json (${res.status})`);
  const data = await res.json();
  helpArticles = Array.isArray(data.helpArticles) ? data.helpArticles : [];
  categories = Array.isArray(data.categories) ? data.categories : [];
}

// ── Build the page ──────────────────────────────────────────
function buildPage() {
  buildCategoryDropdown();
  buildSidebar();
  buildPills();
  buildArticles();
}

function getCatMeta(catId) {
  return categories.find(c => c.id === catId) || {};
}

function buildCategoryDropdown() {
  const dropdown = document.getElementById("categoryFilter");
  if (!dropdown) return;

  dropdown.innerHTML = "";

  const allOpt = document.createElement("option");
  allOpt.value = "All Topics";
  allOpt.textContent = "All Topics";
  dropdown.appendChild(allOpt);

  categories.forEach(cat => {
    const opt = document.createElement("option");
    opt.value = cat.id;
    opt.textContent = cat.id;
    dropdown.appendChild(opt);
  });
  dropdown.value = currentCategory;
}

// ── Sidebar ─────────────────────────────────────────────────
function buildSidebar() {
  const sidebar     = document.getElementById("sidebarNav");
  const mobileSidebar = document.getElementById("mobileSidebarNav");
  if (!sidebar) return;

  sidebar.innerHTML = "";
  mobileSidebar.innerHTML = "";

  const label = document.createElement("div");
  label.className = "sidebar-section-title";
  label.textContent = "Categories";
  sidebar.appendChild(label);

  const ml = document.createElement("div");
  ml.className = "sidebar-section-title";
  ml.textContent = "Categories";
  mobileSidebar.appendChild(ml);

  const allItem = makeSidebarItem("All Topics", `<svg class="sidebar-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>`, true);
  sidebar.appendChild(allItem.el);
  mobileSidebar.appendChild(allItem.elM);

  const artCount = {};
  helpArticles.forEach(a => { artCount[a.category] = (artCount[a.category] || 0) + 1; });

  categories.forEach(cat => {
    const item = makeSidebarItem(cat.id, cat.sidebarIcon, false, artCount[cat.id] || 0);
    sidebar.appendChild(item.el);
    mobileSidebar.appendChild(item.elM);
  });
}

function makeSidebarItem(label, iconHtml, isActive, count) {
  function makeEl(forMobile) {
    const li  = document.createElement("li");
    li.className = "sidebar-nav-item";
    const a = document.createElement("a");
    a.href = "#";
    if (isActive) a.classList.add("active");
    a.innerHTML = iconHtml + `<span>${label}</span>` + (count ? `<span class="category-count" style="margin-left:auto">${count}</span>` : "");
    a.addEventListener("click", e => {
      e.preventDefault();
      filterByCategory(label);
      if (forMobile) closeMobileNav();
    });
    li.appendChild(a);
    return li;
  }
  return { el: makeEl(false), elM: makeEl(true) };
}

// ── Category pills ───────────────────────────────────────────
function buildPills() {
  const list = document.getElementById("categoryPills");
  if (!list) return;

  const allPill = document.createElement("li");
  allPill.className = "category-pill active";
  allPill.dataset.cat = "All Topics";
  allPill.textContent = "All Topics";
  allPill.addEventListener("click", () => filterByCategory("All Topics"));
  list.appendChild(allPill);

  categories.forEach(cat => {
    const pill = document.createElement("li");
    pill.className = "category-pill";
    pill.dataset.cat = cat.id;
    pill.textContent = cat.id;
    pill.addEventListener("click", () => filterByCategory(cat.id));
    list.appendChild(pill);
  });
}

// ── Articles ──────────────────────────────────────────────────
function buildArticles() {
  const container = document.getElementById("articlesContainer");
  if (!container) return;

  const grouped = {};
  helpArticles.forEach(art => {
    if (!grouped[art.category]) grouped[art.category] = [];
    grouped[art.category].push(art);
  });

  categories.forEach(cat => {
    if (!grouped[cat.id]) return;
    const section = document.createElement("section");
    section.className = `category-section ${cat.class}`;
    section.id = `cat-${slugify(cat.id)}`;
    section.dataset.category = cat.id;

    const artCount = grouped[cat.id].length;
    section.innerHTML = `
      <div class="category-header">
        <div class="category-icon-wrap">${cat.icon}</div>
        <h2 class="category-title">${cat.id}</h2>
        <span class="category-count">${artCount} article${artCount !== 1 ? "s" : ""}</span>
      </div>
    `;

    grouped[cat.id].forEach(art => {
      const card = buildArticleCard(art);
      section.appendChild(card);
    });

    container.appendChild(section);
  });
}

function buildArticleCard(art) {
  const card = document.createElement("div");
  card.className = "article-card";
  card.id = `article-${art.id}`;

  const STEP_SHOT_PLACEHOLDER = `
    <div class="step-shot step-shot--placeholder" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false">
        <rect x="3" y="3" width="18" height="18" rx="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
      </svg>
      <div class="step-shot-caption">Screenshot placeholder</div>
    </div>
  `;

  // Steps HTML
  let stepsHtml = "";
  if (art.steps && art.steps.length) {
    stepsHtml += `<ol class="steps-list">`;
    art.steps.forEach((s, i) => {
      const stepText = (s && typeof s === "object") ? (s.text || "") : String(s || "");
      const stepDesc = (s && typeof s === "object")
        ? (s.description || "Additional description for this step goes here.")
        : "Additional description for this step goes here.";
      const stepImage = (s && typeof s === "object") ? (s.image || "") : "";
      const mediaHtml = stepImage
        ? `<figure class="step-shot"><img src="${stepImage}" alt="Step ${i + 1} screenshot" loading="lazy" /></figure>`
        : STEP_SHOT_PLACEHOLDER;
      stepsHtml += `
        <li>
          <span class="step-num">${i + 1}</span>
          <div class="step-content">
            <div class="step-text">${stepText}</div>
            ${stepDesc ? `<div class="step-description">${stepDesc}</div>` : ""}
            ${mediaHtml}
          </div>
        </li>`;
    });
    stepsHtml += `</ol>`;
  }

  // Bullets HTML
  let bulletsHtml = "";
  if (art.bullets && art.bullets.length) {
    bulletsHtml += `<ul>`;
    art.bullets.forEach(b => { bulletsHtml += `<li>${b}</li>`; });
    bulletsHtml += `</ul>`;
  }

  // Note HTML
  const noteHtml = art.note ? `<div class="note-box"><strong>Note:</strong> ${art.note}</div>` : "";

  // Screenshot placeholder
  const screenshotHtml = `
    <div class="screenshot-placeholder">
      <div><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg></div>
      Screenshot placeholder – add your image here
    </div>`;

  card.innerHTML = `
    <div class="article-header" role="button" aria-expanded="false" tabindex="0">
      <div class="article-icon">${ARTICLE_ICON}</div>
      <div class="article-title-wrap">
        <div class="article-title">${art.title}</div>
        <div class="article-desc">${art.description}</div>
      </div>
      <span class="article-chevron">
        <svg viewBox="0 0 24 24"><polyline points="6 9 12 15 18 9"/></svg>
      </span>
    </div>
    <div class="article-body">
      ${stepsHtml}
      ${bulletsHtml}
      ${noteHtml}
    </div>
  `;

  const header = card.querySelector(".article-header");
  header.addEventListener("click", () => toggleCard(card));
  header.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleCard(card); }
  });

  articleNodes[art.id] = { card, art };
  return card;
}

function toggleCard(card) {
  const isOpen = card.classList.contains("open");
  card.classList.toggle("open", !isOpen);
  card.querySelector(".article-header").setAttribute("aria-expanded", String(!isOpen));
}

// ── Category filter ───────────────────────────────────────────
function filterByCategory(cat) {
  currentCategory = cat;
  currentQuery    = "";

  document.getElementById("searchInput").value = "";
  document.getElementById("searchResultsBar").classList.remove("visible");
  document.querySelector(".search-clear-btn").classList.remove("visible");

  // Pills
  document.querySelectorAll(".category-pill").forEach(p => {
    p.classList.toggle("active", p.dataset.cat === cat);
  });

  // Dropdown (nav)
  const dropdown = document.getElementById("categoryFilter");
  if (dropdown) dropdown.value = cat;

  // Sidebar links
  syncSidebarActive(cat);

  // Show/hide sections
  document.querySelectorAll(".category-section").forEach(sec => {
    if (cat === "All Topics" || sec.dataset.category === cat) {
      sec.classList.remove("hidden");
    } else {
      sec.classList.add("hidden");
    }
  });

  // Show all cards
  document.querySelectorAll(".article-card").forEach(c => c.classList.remove("hidden"));

  // No results
  document.getElementById("noResults").classList.remove("visible");

  // Scroll to top of content
  document.getElementById("mainContent").scrollIntoView({ behavior: "smooth", block: "start" });
}

function syncSidebarActive(cat) {
  document.querySelectorAll(".sidebar-nav-item a, #mobileSidebarNav .sidebar-nav-item a").forEach(a => {
    const text = a.querySelector("span") ? a.querySelector("span").textContent : a.textContent;
    a.classList.toggle("active", text.trim() === cat);
  });
}

// ── Search ────────────────────────────────────────────────────
function normalizeQuery(q) {
  return q.toLowerCase()
    .replace(/how (do i|to|can i)/g, "")
    .replace(/[?!.,]/g, "")
    .trim();
}

function scoreArticle(art, query) {
  const q = normalizeQuery(query);
  const words = q.split(/\s+/).filter(Boolean);
  if (!words.length) return 0;

  let score = 0;
  const titleLow = art.title.toLowerCase();
  const descLow  = art.description.toLowerCase();
  const catLow   = art.category.toLowerCase();
  const bodyText = (art.steps || []).map(s => s.text.toLowerCase()).join(" ")
    + " " + (art.bullets || []).join(" ").toLowerCase()
    + " " + (art.note || "").toLowerCase();
  const kwText   = (art.keywords || []).join(" ").toLowerCase();

  words.forEach(w => {
    if (titleLow.includes(w)) score += 10;
    if (kwText.includes(w))   score += 8;
    if (descLow.includes(w))  score += 5;
    if (catLow.includes(w))   score += 4;
    if (bodyText.includes(w)) score += 2;
  });

  // Exact phrase bonus
  if (titleLow.includes(q)) score += 20;
  if (kwText.includes(q))   score += 15;

  return score;
}

function performSearch(query) {
  currentQuery = query.trim();
  const resultsBar = document.getElementById("searchResultsBar");
  const noResults  = document.getElementById("noResults");
  const clearBtn   = document.querySelector(".search-clear-btn");

  clearBtn.classList.toggle("visible", currentQuery.length > 0);

  if (!currentQuery) {
    filterByCategory(currentCategory === "" ? "All Topics" : currentCategory);
    resultsBar.classList.remove("visible");
    noResults.classList.remove("visible");
    removeHighlights();
    return;
  }

  // Reset category to all when searching
  currentCategory = "All Topics";
  document.querySelectorAll(".category-pill").forEach(p => {
    p.classList.toggle("active", p.dataset.cat === "All Topics");
  });
  const dropdown = document.getElementById("categoryFilter");
  if (dropdown) dropdown.value = "All Topics";
  syncSidebarActive("All Topics");

  // Show all sections, then hide cards with no match
  document.querySelectorAll(".category-section").forEach(sec => sec.classList.remove("hidden"));

  const scored = helpArticles.map(art => ({ art, score: scoreArticle(art, currentQuery) }))
    .sort((a, b) => b.score - a.score);

  const matched = scored.filter(s => s.score > 0);
  const matchedIds = new Set(matched.map(s => s.art.id));

  // Show/hide cards
  helpArticles.forEach(art => {
    const node = articleNodes[art.id];
    if (!node) return;
    if (matchedIds.has(art.id)) {
      node.card.classList.remove("hidden");
    } else {
      node.card.classList.add("hidden");
      if (node.card.classList.contains("open")) {
        node.card.classList.remove("open");
      }
    }
  });

  // Hide sections with no visible cards
  document.querySelectorAll(".category-section").forEach(sec => {
    const visibleCards = sec.querySelectorAll(".article-card:not(.hidden)");
    sec.classList.toggle("hidden", visibleCards.length === 0);
  });

  // Highlight & open best match
  removeHighlights();
  if (matched.length > 0) {
    const best = matched[0].art;
    const bestNode = articleNodes[best.id];
    if (bestNode && !bestNode.card.classList.contains("open")) {
      toggleCard(bestNode.card);
    }
    // Scroll to best result
    setTimeout(() => {
      if (bestNode) {
        bestNode.card.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 50);
    applyHighlights(currentQuery);
  }

  // Results bar
  if (matched.length > 0) {
    resultsBar.classList.add("visible");
    document.getElementById("searchResultCount").textContent = matched.length;
    document.getElementById("searchResultQuery").textContent = currentQuery;
    noResults.classList.remove("visible");
  } else {
    resultsBar.classList.remove("visible");
    noResults.classList.add("visible");
    document.getElementById("noResultsQuery").textContent = currentQuery;
  }
}

// ── Highlight matching text ───────────────────────────────────
function applyHighlights(query) {
  const words = normalizeQuery(query).split(/\s+/).filter(w => w.length > 2);
  if (!words.length) return;

  const regex = new RegExp(`(${words.map(escapeRegex).join("|")})`, "gi");

  document.querySelectorAll(".article-title, .article-desc, .article-body .steps-list li span:not(.step-num), .article-body ul li, .note-box").forEach(el => {
    el.innerHTML = el.innerHTML.replace(/<mark[^>]*>(.*?)<\/mark>/gi, "$1");
    if (!el.children.length || el.tagName !== "DIV") {
      el.innerHTML = el.innerHTML.replace(regex, "<mark>$1</mark>");
    }
  });
}

function removeHighlights() {
  document.querySelectorAll("mark").forEach(m => {
    const parent = m.parentNode;
    parent.replaceChild(document.createTextNode(m.textContent), m);
    parent.normalize();
  });
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// ── Expand / Collapse All ──────────────────────────────────────
function expandAll() {
  document.querySelectorAll(".article-card:not(.hidden)").forEach(card => {
    card.classList.add("open");
    card.querySelector(".article-header").setAttribute("aria-expanded", "true");
  });
}

function collapseAll() {
  document.querySelectorAll(".article-card").forEach(card => {
    card.classList.remove("open");
    card.querySelector(".article-header").setAttribute("aria-expanded", "false");
  });
}

// ── Helpers ───────────────────────────────────────────────────
function slugify(s) {
  return s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}

// ── Mobile nav ────────────────────────────────────────────────
function openMobileNav() {
  document.getElementById("mobileNavOverlay").classList.add("open");
  document.getElementById("mobileNavPanel").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeMobileNav() {
  document.getElementById("mobileNavOverlay").classList.remove("open");
  document.getElementById("mobileNavPanel").classList.remove("open");
  document.body.style.overflow = "";
}

// ── Back to top ───────────────────────────────────────────────
function handleScroll() {
  const btn = document.getElementById("backToTop");
  btn.classList.toggle("visible", window.scrollY > 300);
}

// ── Init ───────────────────────────────────────────────────────
document.addEventListener("DOMContentLoaded", async () => {
  try {
    await loadHelpCenterData();
    if (!categories.length || !helpArticles.length) {
      showDataLoadError(
        `No categories/articles found. Please check <code>data.js</code> (offline) or <code>data.json</code> (server mode) content.`
      );
      return;
    }
  } catch (err) {
    console.error(err);
    showDataLoadError(
      `Error: <code>${String(err && err.message ? err.message : err)}</code><br/>
       If you are opening via <code>file://</code>, ensure <code>data.js</code> is present next to <code>index.html</code>.`
    );
    return;
  }
  buildPage();

  // Search input
  const searchInput = document.getElementById("searchInput");
  searchInput.addEventListener("input", e => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => performSearch(e.target.value), 280);
  });
  searchInput.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      searchInput.value = "";
      performSearch("");
    }
  });

  // Clear search button
  document.querySelector(".search-clear-btn").addEventListener("click", () => {
    searchInput.value = "";
    performSearch("");
    searchInput.focus();
  });

  // Clear search from results bar
  document.getElementById("clearSearchBtn").addEventListener("click", () => {
    searchInput.value = "";
    performSearch("");
  });

  // Nav dropdown filter
  const dropdown = document.getElementById("categoryFilter");
  dropdown.addEventListener("change", e => filterByCategory(e.target.value));

  // Expand / Collapse All
  document.getElementById("expandAllBtn").addEventListener("click", expandAll);
  document.getElementById("collapseAllBtn").addEventListener("click", collapseAll);

  // Back to top
  document.getElementById("backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Mobile nav
  document.getElementById("navHamburger").addEventListener("click", openMobileNav);
  document.getElementById("mobileNavClose").addEventListener("click", closeMobileNav);
  document.getElementById("mobileNavOverlay").addEventListener("click", closeMobileNav);
});
