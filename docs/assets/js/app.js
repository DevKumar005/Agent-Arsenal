const AGENT_PROMPT =
  "Use https://github.com/DevKumar005/Agent-Arsenal — do NOT clone the repo. Ask me a few questions about my project, match only the 1–3 skills I need from its Skill Selection Matrix, and install only those. If what I need isn't listed, give me a link to open a GitHub Issue to request it.";

const DATA_URL = "./assets/data/skills.json";
const ISSUE_REQUEST_URL =
  "https://github.com/DevKumar005/Agent-Arsenal/issues/new?template=skill-request.yml";

const state = {
  skills: [],
  activeCat: "all",
  query: "",
  platform: "all",
};

const els = {
  tabs: document.getElementById("tabs"),
  platform: document.getElementById("platform"),
  search: document.getElementById("search"),
  clearSearch: document.getElementById("clearSearchBtn"),
  searchKbd: document.getElementById("searchKbd"),
  resetFilters: document.getElementById("resetFiltersBtn"),
  list: document.getElementById("list"),
  count: document.getElementById("count"),
  liveStatus: document.getElementById("liveStatus"),
  copyPromptBtn: document.getElementById("copyPromptBtn"),
  themeBtn: document.getElementById("themeToggleBtn"),
  themeLabel: document.getElementById("themeLabel"),
};

/* --- Theme management --- */
const THEME_MODES = ["system", "light", "dark"];

function applyTheme(mode) {
  const root = document.documentElement;
  if (mode === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", mode);
  }
  const labels = { system: "Theme: Auto", light: "Theme: Light", dark: "Theme: Dark" };
  els.themeLabel.textContent = labels[mode] || "Theme: Auto";
}

function initTheme() {
  const saved = localStorage.getItem("aa-theme") || "system";
  applyTheme(THEME_MODES.includes(saved) ? saved : "system");

  els.themeBtn.addEventListener("click", () => {
    const current = localStorage.getItem("aa-theme") || "system";
    const next = THEME_MODES[(THEME_MODES.indexOf(current) + 1) % THEME_MODES.length];
    localStorage.setItem("aa-theme", next);
    applyTheme(next);
  });
}

/* --- Clipboard helper with fallback --- */
function announce(message) {
  els.liveStatus.textContent = message;
}

async function copyText(text, btn, defaultLabel) {
  let ok = false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch {
    ok = false;
  }

  if (!ok) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    ta.remove();
  }

  if (ok) {
    btn.textContent = "Copied";
    btn.classList.add("copied");
    announce("Copied to clipboard.");
    setTimeout(() => {
      btn.textContent = defaultLabel;
      btn.classList.remove("copied");
    }, 1400);
  } else {
    announce("Copy failed. Please copy the command manually.");
  }
}

/* --- URL state sync --- */
function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  state.query = params.get("q") || "";
  state.activeCat = params.get("cat") || "all";
  state.platform = params.get("platform") || "all";

  els.search.value = state.query;
  if ([...els.platform.options].some((o) => o.value === state.platform)) {
    els.platform.value = state.platform;
  } else {
    state.platform = "all";
  }
}

function writeUrlState() {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set("q", state.query.trim());
  if (state.activeCat !== "all") params.set("cat", state.activeCat);
  if (state.platform !== "all") params.set("platform", state.platform);

  const qs = params.toString();
  const nextUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
  window.history.replaceState(null, "", nextUrl);
}

/* --- Rendering --- */
function updateSearchUi() {
  const hasQuery = state.query.length > 0;
  els.clearSearch.hidden = !hasQuery;
  els.searchKbd.hidden = hasQuery;

  const hasAnyFilter =
    state.query.trim() !== "" || state.activeCat !== "all" || state.platform !== "all";
  els.resetFilters.hidden = !hasAnyFilter;
}

function buildTabs() {
  const counts = new Map();
  for (const s of state.skills) {
    counts.set(s.cat, (counts.get(s.cat) || 0) + 1);
  }
  const categories = ["all", ...counts.keys()];
  if (!categories.includes(state.activeCat)) {
    state.activeCat = "all";
  }

  els.tabs.replaceChildren();
  for (const cat of categories) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tab";
    btn.setAttribute("aria-pressed", String(cat === state.activeCat));

    const label = document.createElement("span");
    label.textContent = cat === "all" ? "All" : cat;

    const count = document.createElement("span");
    count.className = "tab-count";
    count.textContent = String(cat === "all" ? state.skills.length : counts.get(cat));

    btn.append(label, count);
    btn.addEventListener("click", () => {
      state.activeCat = cat;
      writeUrlState();
      buildTabs();
      render();
    });
    els.tabs.appendChild(btn);
  }
}

function createSkillCard(skill) {
  const card = document.createElement("article");
  card.className = "skill-card";

  const info = document.createElement("div");

  const head = document.createElement("div");
  head.className = "skill-head";

  const name = document.createElement("h3");
  name.className = "skill-name";
  name.textContent = skill.name;

  const cat = document.createElement("span");
  cat.className = "skill-cat";
  cat.textContent = skill.cat;

  head.append(name, cat);

  const desc = document.createElement("p");
  desc.className = "skill-desc";
  desc.textContent = skill.desc;

  const plats = document.createElement("div");
  plats.className = "skill-plats";
  plats.setAttribute("aria-label", "Supported platforms");
  for (const p of skill.plats) {
    const pill = document.createElement("span");
    pill.className = "plat-pill";
    pill.textContent = p;
    plats.appendChild(pill);
  }

  info.append(head, desc, plats);

  if (skill.warn) {
    const warn = document.createElement("div");
    warn.className = "skill-warn";
    warn.textContent = skill.warn;
    info.appendChild(warn);
  }

  const cmdBox = document.createElement("div");
  cmdBox.className = "cmd-box";

  const code = document.createElement("code");
  code.textContent = skill.cmd;

  const copyBtn = document.createElement("button");
  copyBtn.type = "button";
  copyBtn.className = "btn";
  copyBtn.textContent = "Copy";
  copyBtn.setAttribute("aria-label", `Copy install command for ${skill.name}`);
  copyBtn.addEventListener("click", () => copyText(skill.cmd, copyBtn, "Copy"));

  cmdBox.append(code, copyBtn);
  card.append(info, cmdBox);
  return card;
}

function render() {
  updateSearchUi();

  const q = state.query.trim().toLowerCase();
  const plat = state.platform;

  const filtered = state.skills.filter((s) => {
    const matchCat = state.activeCat === "all" || s.cat === state.activeCat;
    const matchPlat = plat === "all" || s.plats.includes(plat);
    const matchQ =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.desc.toLowerCase().includes(q) ||
      s.cat.toLowerCase().includes(q) ||
      s.cmd.toLowerCase().includes(q);
    return matchCat && matchPlat && matchQ;
  });

  els.count.textContent = `Showing ${filtered.length} of ${state.skills.length} skills`;
  els.list.replaceChildren();

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-state";

    const msg = document.createElement("p");
    msg.textContent = "No matching skills found for your current filters.";

    const link = document.createElement("a");
    link.href = ISSUE_REQUEST_URL;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Request this skill via GitHub Issue →";

    empty.append(msg, link);
    els.list.appendChild(empty);
    return;
  }

  const frag = document.createDocumentFragment();
  for (const skill of filtered) {
    frag.appendChild(createSkillCard(skill));
  }
  els.list.appendChild(frag);
}

/* --- Data loading & Events --- */
async function loadSkills() {
  try {
    const res = await fetch(DATA_URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.skills = await res.json();
    readUrlState();
    buildTabs();
    render();
  } catch {
    els.count.textContent = "Failed to load skill catalog";
    const empty = document.createElement("div");
    empty.className = "empty-state";
    const msg = document.createElement("p");
    msg.textContent =
      "Unable to load skills data. Serve this directory over HTTP (e.g., GitHub Pages or python -m http.server).";
    empty.appendChild(msg);
    els.list.replaceChildren(empty);
  }
}

function bindEvents() {
  els.copyPromptBtn.addEventListener("click", (e) => {
    copyText(AGENT_PROMPT, e.currentTarget, "Copy Agent Prompt");
  });

  els.search.addEventListener("input", () => {
    state.query = els.search.value;
    writeUrlState();
    render();
  });

  els.clearSearch.addEventListener("click", () => {
    state.query = "";
    els.search.value = "";
    writeUrlState();
    render();
    els.search.focus();
  });

  els.platform.addEventListener("change", () => {
    state.platform = els.platform.value;
    writeUrlState();
    render();
  });

  els.resetFilters.addEventListener("click", () => {
    state.query = "";
    state.activeCat = "all";
    state.platform = "all";
    els.search.value = "";
    els.platform.value = "all";
    writeUrlState();
    buildTabs();
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "/" &&
      document.activeElement !== els.search &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.altKey
    ) {
      e.preventDefault();
      els.search.focus();
    } else if (e.key === "Escape" && document.activeElement === els.search && state.query) {
      state.query = "";
      els.search.value = "";
      writeUrlState();
      render();
    }
  });
}

initTheme();
bindEvents();
loadSkills();
