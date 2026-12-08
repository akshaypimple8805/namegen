(() => {
  "use strict";

  const POOLS = window.NAMEGEN_POOLS || { regions: {}, unisexCatalog: [] };
  const CFG = Object.assign({
    defaultMode: "persona",
    defaultGender: "any",
    defaultRegion: "in",
    defaultSubRegion: "all",
    defaultUnisexVibe: "all"
  }, window.NAMEGEN_CONFIG || {});

  const FAVORITES_KEY = "namegen_favorites_v1";

  // Seeded PRNG (Mulberry32)
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function makeRng(seedStr) {
    if (!seedStr) return Math.random;
    let a = hashSeed(String(seedStr));
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const pick = (arr, rng) => arr[Math.floor(rng() * arr.length)];
  const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : "");
  const slugifyAscii = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");

  function countSyllables(word) {
    const clean = word.toLowerCase().replace(/[^a-z]/g, "");
    if (clean.length <= 3) return 1;
    const w = clean.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
    const m = w.match(/[aeiouy]{1,2}/g);
    return m ? m.length : 1;
  }

  function formatPhone(fmt, rng) {
    return fmt.replace(/#/g, () => String(Math.floor(rng() * 10)));
  }

  function fakeUuid(rng) {
    const hex = () => Math.floor(rng() * 16).toString(16);
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.floor(rng() * 16);
      const v = c === "x" ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function getIndiaPool(subKey) {
    const subs = POOLS.regions.in.subRegions;
    if (subKey && subs[subKey] && subKey !== "all") {
      return subs[subKey];
    }
    const merged = { male: [], female: [], unisex: [], last: [], cities: [] };
    ["north", "west", "south", "east"].forEach((k) => {
      merged.male.push(...subs[k].male);
      merged.female.push(...subs[k].female);
      merged.unisex.push(...subs[k].unisex);
      merged.last.push(...subs[k].last);
      merged.cities.push(...subs[k].cities);
    });
    return merged;
  }

  function generateOneRecord(opts, rng, idx) {
    const regionKey = opts.region === "all"
      ? pick(Object.keys(POOLS.regions), rng)
      : (POOLS.regions[opts.region] ? opts.region : "us");
    const reg = POOLS.regions[regionKey];
    const pool = regionKey === "in" ? getIndiaPool(opts.subRegion) : reg;

    const gChoices = ["male", "female", "unisex"];
    const resolvedGender = opts.gender === "any" ? pick(gChoices, rng) : opts.gender;

    let first = "";
    let metaExtra = null;
    if (resolvedGender === "unisex" && opts.useCuratedUnisex && POOLS.unisexCatalog.length) {
      let cands = POOLS.unisexCatalog;
      if (opts.unisexVibe && opts.unisexVibe !== "all") {
        const filtered = cands.filter((c) => c.vibe.toLowerCase() === opts.unisexVibe.toLowerCase());
        if (filtered.length) cands = filtered;
      }
      metaExtra = pick(cands, rng);
      first = metaExtra.name;
    } else {
      const arr = pool[resolvedGender] || pool.male;
      first = cap(pick(arr, rng));
    }

    const last = opts.fixedLast && opts.fixedLast.trim()
      ? opts.fixedLast.trim()
      : cap(pick(pool.last, rng));
    const fullName = `${first} ${last}`;
    const cityTuple = pick(pool.cities, rng);
    const streetNum = 12 + Math.floor(rng() * 880);
    const street = `${streetNum} ${pick(reg.streets, rng)}`;
    const fSlug = slugifyAscii(first) || "user";
    const lSlug = slugifyAscii(last) || "demo";
    const domain = pick(["example.com", "example.org", "example.net"], rng);
    const mailNum = 10 + Math.floor(rng() * 89);
    const emailStyle = opts.emailStyle || "dot";
    let email = `${fSlug}.${lSlug}${mailNum}@${domain}`;
    if (emailStyle === "under") email = `${fSlug}_${lSlug}${mailNum}@${domain}`;
    if (emailStyle === "first") email = `${fSlug}${mailNum}@${domain}`;

    const year = 1974 + Math.floor(rng() * 32);
    const month = String(1 + Math.floor(rng() * 12)).padStart(2, "0");
    const day = String(1 + Math.floor(rng() * 28)).padStart(2, "0");
    const age = 2026 - year;
    const username = `${fSlug}_${lSlug.slice(0, 4)}${mailNum}`;

    return {
      id: idx,
      full_name: fullName,
      first_name: first,
      last_name: last,
      gender: resolvedGender === "unisex" ? "Gender-Neutral" : cap(resolvedGender),
      country: reg.country,
      city: cityTuple[0],
      state: cityTuple[1],
      postal: cityTuple[2],
      street,
      email,
      phone: formatPhone(reg.phoneFmt, rng),
      dob: `${year}-${month}-${day} (${age} yrs)`,
      username,
      uuid: fakeUuid(rng),
      vibe: metaExtra ? metaExtra.vibe : "",
      meaning: metaExtra ? metaExtra.meaning : "",
      origin: metaExtra ? metaExtra.origin : reg.country
    };
  }

  // DOM Hooks
  const studio = document.getElementById("namegenStudio");
  if (!studio) return;

  const modeTabs = studio.querySelectorAll("[data-mode]");
  const genderBtns = studio.querySelectorAll("[data-gender]");
  const regionSel = document.getElementById("regionSelect");
  const subRegionWrap = document.getElementById("subRegionWrap");
  const subRegionSel = document.getElementById("subRegionSelect");
  const unisexVibeWrap = document.getElementById("unisexVibeWrap");
  const unisexVibeSel = document.getElementById("unisexVibeSelect");
  const seedInput = document.getElementById("seedInput");
  const fixedLastInput = document.getElementById("fixedLastInput");
  const emailStyleSel = document.getElementById("emailStyleSelect");

  // Matcher inputs
  const matcherPanel = document.getElementById("matcherPanel");
  const matcherDirSel = document.getElementById("matcherDirSelect");
  const matcherBaseInput = document.getElementById("matcherBaseInput");
  const matcherRunBtn = document.getElementById("matcherRunBtn");
  const matcherResults = document.getElementById("matcherResults");

  // Bulk inputs
  const bulkPanel = document.getElementById("bulkPanel");
  const bulkCountInp = document.getElementById("bulkCountInput");
  const bulkFormatSel = document.getElementById("bulkFormatSelect");
  const bulkRunBtn = document.getElementById("bulkRunBtn");
  const bulkCopyBtn = document.getElementById("bulkCopyBtn");
  const bulkDownloadBtn = document.getElementById("bulkDownloadBtn");
  const bulkFormulaBtn = document.getElementById("bulkFormulaBtn");
  const bulkPreview = document.getElementById("bulkPreview");

  // Username inputs
  const usernamePanel = document.getElementById("usernamePanel");
  const userStyleSel = document.getElementById("userStyleSelect");
  const userSepSel = document.getElementById("userSepSelect");
  const userRunBtn = document.getElementById("userRunBtn");
  const userResults = document.getElementById("userResults");

  // Persona output
  const personaPanel = document.getElementById("personaPanel");
  const generateBtn = document.getElementById("generateBtn");
  const copyCardBtn = document.getElementById("copyCardBtn");
  const saveFavBtn = document.getElementById("saveFavBtn");
  const personaNameEl = document.getElementById("personaFullName");
  const personaBadgesEl = document.getElementById("personaBadges");
  const personaFieldsEl = document.getElementById("personaFields");
  const quickBatchEl = document.getElementById("quickBatchList");
  const toastEl = document.getElementById("actionToast");

  // Saved Favorites History
  const favListEl = document.getElementById("savedFavList");
  const clearFavBtn = document.getElementById("clearFavBtn");

  let activeMode = CFG.defaultMode;
  let activeGender = CFG.defaultGender;
  let latestPersona = null;
  let latestBulkText = "";

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { toastEl.hidden = true; }, 2200);
  }

  function copyText(txt, label) {
    if (!txt) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => showToast(`Copied ${label || "to clipboard"}`)).catch(() => {});
    }
  }

  function syncVisibility() {
    modeTabs.forEach((b) => b.classList.toggle("active", b.dataset.mode === activeMode));
    if (personaPanel) personaPanel.hidden = activeMode !== "persona";
    if (matcherPanel) matcherPanel.hidden = activeMode !== "matcher";
    if (bulkPanel) bulkPanel.hidden = activeMode !== "bulk";
    if (usernamePanel) usernamePanel.hidden = activeMode !== "username";

    const regVal = regionSel ? regionSel.value : CFG.defaultRegion;
    if (subRegionWrap) subRegionWrap.hidden = regVal !== "in";
    if (unisexVibeWrap) unisexVibeWrap.hidden = activeGender !== "unisex";
  }

  function currentOpts() {
    return {
      gender: activeGender,
      region: regionSel ? regionSel.value : CFG.defaultRegion,
      subRegion: subRegionSel ? subRegionSel.value : CFG.defaultSubRegion,
      unisexVibe: unisexVibeSel ? unisexVibeSel.value : CFG.defaultUnisexVibe,
      fixedLast: fixedLastInput ? fixedLastInput.value : "",
      emailStyle: emailStyleSel ? emailStyleSel.value : "dot",
      useCuratedUnisex: true
    };
  }

  function renderPersonaMode() {
    const seed = seedInput ? seedInput.value.trim() : "";
    const rng = makeRng(seed);
    const opts = currentOpts();
    const rec = generateOneRecord(opts, rng, 1);
    latestPersona = rec;

    if (personaNameEl) personaNameEl.textContent = rec.full_name;
    if (personaBadgesEl) {
      const badges = [rec.gender, rec.country, `${rec.city}, ${rec.state}`];
      if (rec.meaning) badges.push(`Meaning: ${rec.meaning}`);
      if (seed) badges.push(`Seed: ${seed}`);
      personaBadgesEl.innerHTML = badges.map((b) => `<span class="tag-chip">${b}</span>`).join("");
    }

    if (personaFieldsEl) {
      const fields = [
        ["First Name", rec.first_name],
        ["Last Name", rec.last_name],
        ["Safe Test Email", rec.email],
        ["Test Phone", rec.phone],
        ["Street Address", rec.street],
        ["City & Postal / PIN", `${rec.city}, ${rec.state} ${rec.postal}`],
        ["Birthdate & Age", rec.dob],
        ["Username", rec.username],
        ["Test UUID", rec.uuid]
      ];
      personaFieldsEl.innerHTML = "";
      fields.forEach(([lbl, val]) => {
        const div = document.createElement("div");
        div.className = "field-item";
        div.innerHTML = `<div class="field-meta"><small>${lbl}</small><strong></strong></div><button type="button" class="btn-xs">Copy</button>`;
        div.querySelector("strong").textContent = val;
        div.querySelector("button").addEventListener("click", () => copyText(val, lbl));
        personaFieldsEl.appendChild(div);
      });
    }

    if (quickBatchEl) {
      quickBatchEl.innerHTML = "";
      for (let i = 2; i <= 10; i++) {
        const b = generateOneRecord(opts, rng, i);
        const row = document.createElement("div");
        row.className = "name-chip-row";
        row.innerHTML = `<div><span></span><small class="name-chip-sub"></small></div><button type="button" class="btn-xs">Copy</button>`;
        row.querySelector("span").textContent = b.full_name;
        row.querySelector("small").textContent = b.meaning ? `${b.gender} • ${b.vibe}` : `${b.gender} • ${b.city}`;
        row.querySelector("button").addEventListener("click", () => copyText(b.full_name, b.full_name));
        quickBatchEl.appendChild(row);
      }
    }
  }

  function runMatcherMode() {
    if (!matcherResults) return;
    const base = (matcherBaseInput ? matcherBaseInput.value.trim() : "") || "Sharma";
    const dir = matcherDirSel ? matcherDirSel.value : "first_from_last";
    const baseSyl = countSyllables(base);
    const seed = (seedInput ? seedInput.value.trim() : "") || base;
    const rng = makeRng(seed + "|" + activeGender + "|" + (regionSel ? regionSel.value : "in"));
    const opts = currentOpts();
    const regKey = opts.region === "all" ? "us" : opts.region;
    const reg = POOLS.regions[regKey] || POOLS.regions.us;
    const pool = regKey === "in" ? getIndiaPool(opts.subRegion) : reg;

    let candidates = [];
    if (dir === "first_from_last") {
      const gKey = activeGender === "any" ? "unisex" : activeGender;
      const raw = gKey === "unisex"
        ? [...pool.unisex, ...POOLS.unisexCatalog.map((x) => x.name)]
        : [...pool[gKey]];
      const baseStart = base.charAt(0).toLowerCase();
      // Rank candidates by balanced syllable rhythm and clean phonetic transition
      candidates = Array.from(new Set(raw.map(cap))).map((fn) => {
        const fnSyl = countSyllables(fn);
        const clash = fn.slice(-1).toLowerCase() === baseStart ? 2 : 0;
        const idealDelta = Math.abs((baseSyl === 1 ? 2.5 : 1.5) - fnSyl) + clash;
        return { full: `${fn} ${cap(base)}`, syl: `${fnSyl}+${baseSyl} syllables`, score: idealDelta + rng() * 0.4 };
      }).sort((a, b) => a.score - b.score).slice(0, 12);
    } else {
      const rawLast = [...pool.last];
      const baseEnd = base.slice(-1).toLowerCase();
      candidates = Array.from(new Set(rawLast.map(cap))).map((ln) => {
        const lnSyl = countSyllables(ln);
        const clash = ln.charAt(0).toLowerCase() === baseEnd ? 2 : 0;
        const idealDelta = Math.abs((baseSyl >= 3 ? 1.5 : 2.0) - lnSyl) + clash;
        return { full: `${cap(base)} ${ln}`, syl: `${baseSyl}+${lnSyl} syllables`, score: idealDelta + rng() * 0.4 };
      }).sort((a, b) => a.score - b.score).slice(0, 12);
    }

    matcherResults.innerHTML = "";
    candidates.forEach((c) => {
      const row = document.createElement("div");
      row.className = "name-chip-row";
      row.innerHTML = `<div><span></span><small class="name-chip-sub"></small></div><button type="button" class="btn-xs">Copy</button>`;
      row.querySelector("span").textContent = c.full;
      row.querySelector("small").textContent = `${c.syl} • ${reg.country}`;
      row.querySelector("button").addEventListener("click", () => copyText(c.full, c.full));
      matcherResults.appendChild(row);
    });
  }

  function runBulkMode() {
    if (!bulkPreview) return;
    const count = Math.max(1, Math.min(500, parseInt(bulkCountInp ? bulkCountInp.value : "25", 10) || 25));
    const fmt = bulkFormatSel ? bulkFormatSel.value : "csv";
    const cols = Array.from(studio.querySelectorAll('input[name="bulkCol"]:checked')).map((el) => el.value);
    const activeCols = cols.length ? cols : ["id", "full_name", "gender", "country", "email"];
    const seed = seedInput ? seedInput.value.trim() : "";
    const rng = makeRng(seed);
    const opts = currentOpts();

    const rows = [];
    for (let i = 1; i <= count; i++) {
      const r = generateOneRecord(opts, rng, i);
      const filtered = {};
      activeCols.forEach((c) => { filtered[c] = r[c]; });
      rows.push(filtered);
    }

    if (fmt === "json") {
      latestBulkText = JSON.stringify(rows, null, 2);
    } else if (fmt === "txt") {
      latestBulkText = rows.map((r) => activeCols.map((c) => r[c]).join(" | ")).join("\n");
    } else if (fmt === "sql") {
      const colList = activeCols.join(", ");
      const stmts = rows.map((r) => {
        const vals = activeCols.map((c) => typeof r[c] === "number" ? r[c] : `'${String(r[c]).replace(/'/g, "''")}'`).join(", ");
        return `(${vals})`;
      });
      latestBulkText = `INSERT INTO mock_users (${colList}) VALUES\n${stmts.join(",\n")};`;
    } else {
      const esc = (v) => `"${String(v).replace(/"/g, '""')}"`;
      const header = activeCols.join(",");
      const body = rows.map((r) => activeCols.map((c) => esc(r[c])).join(",")).join("\n");
      latestBulkText = `${header}\n${body}`;
    }
    bulkPreview.textContent = latestBulkText;
  }

  function runUsernameMode() {
    if (!userResults) return;
    const style = userStyleSel ? userStyleSel.value : "clean";
    const sep = userSepSel ? userSepSel.value : "_";
    const seed = seedInput ? seedInput.value.trim() : "";
    const rng = makeRng(seed);
    const opts = currentOpts();
    const adj = {
      clean: ["swift", "clear", "bright", "nordic", "pixel", "solid", "crisp", "delta", "terra", "nova"],
      anon: ["quiet", "veil", "shadow", "cipher", "echo", "zero", "hidden", "frost", "drift", "amber"],
      fiction: ["silver", "crimson", "iron", "storm", "autumn", "golden", "wild", "night", "velvet", "star"]
    }[style] || ["swift", "nova", "echo"];

    userResults.innerHTML = "";
    for (let i = 0; i < 12; i++) {
      const rec = generateOneRecord(opts, rng, i + 1);
      const a = pick(adj, rng);
      const f = slugifyAscii(rec.first_name) || "user";
      const num = 10 + Math.floor(rng() * 89);
      const handle = `${a}${sep}${f}${sep}${num}`;
      const row = document.createElement("div");
      row.className = "name-chip-row";
      row.innerHTML = `<div><span></span><small class="name-chip-sub"></small></div><button type="button" class="btn-xs">Copy</button>`;
      row.querySelector("span").textContent = handle;
      row.querySelector("small").textContent = `${style} alias • ${rec.country}`;
      row.querySelector("button").addEventListener("click", () => copyText(handle, handle));
      userResults.appendChild(row);
    }
  }

  function renderFavorites() {
    if (!favListEl) return;
    let items = [];
    try { items = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]"); } catch { items = []; }
    if (clearFavBtn) clearFavBtn.hidden = items.length === 0;
    if (!items.length) {
      favListEl.innerHTML = `<p class="empty-note">No saved personas yet. Click <strong>Save to Device</strong> to pin test identities locally.</p>`;
      return;
    }
    favListEl.innerHTML = "";
    items.forEach((it) => {
      const div = document.createElement("div");
      div.className = "history-item";
      div.innerHTML = `<div><strong></strong> <span class="tag-chip"></span><div class="name-chip-sub"></div></div><button type="button" class="btn-xs">Copy</button>`;
      div.querySelector("strong").textContent = it.full_name;
      div.querySelector(".tag-chip").textContent = `${it.gender} • ${it.country}`;
      div.querySelector(".name-chip-sub").textContent = `${it.email} • ${it.phone}`;
      div.querySelector("button").addEventListener("click", () => copyText(`${it.full_name} | ${it.email} | ${it.phone}`, it.full_name));
      favListEl.appendChild(div);
    });
  }

  // Event Wiring
  modeTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeMode = tab.dataset.mode;
      syncVisibility();
      if (activeMode === "persona") renderPersonaMode();
      if (activeMode === "matcher") runMatcherMode();
      if (activeMode === "bulk") runBulkMode();
      if (activeMode === "username") runUsernameMode();
    });
  });

  genderBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGender = btn.dataset.gender;
      genderBtns.forEach((b) => b.classList.toggle("active", b === btn));
      syncVisibility();
      renderPersonaMode();
    });
  });

  [regionSel, subRegionSel, unisexVibeSel, emailStyleSel].forEach((el) => {
    if (el) el.addEventListener("change", () => { syncVisibility(); renderPersonaMode(); });
  });

  if (generateBtn) generateBtn.addEventListener("click", renderPersonaMode);
  if (copyCardBtn) copyCardBtn.addEventListener("click", () => {
    if (!latestPersona) return;
    const txt = `${latestPersona.full_name} (${latestPersona.gender})\nCountry: ${latestPersona.country}\nAddress: ${latestPersona.street}, ${latestPersona.city}, ${latestPersona.state} ${latestPersona.postal}\nEmail: ${latestPersona.email}\nPhone: ${latestPersona.phone}\nDOB: ${latestPersona.dob}\nUsername: ${latestPersona.username}`;
    copyText(txt, "Full Persona Card");
  });

  if (saveFavBtn) saveFavBtn.addEventListener("click", () => {
    if (!latestPersona) return;
    let items = [];
    try { items = JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]"); } catch { items = []; }
    items.unshift(latestPersona);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(items.slice(0, 15)));
    renderFavorites();
    showToast("Saved locally");
  });

  if (clearFavBtn) clearFavBtn.addEventListener("click", () => {
    localStorage.removeItem(FAVORITES_KEY);
    renderFavorites();
  });

  if (matcherRunBtn) matcherRunBtn.addEventListener("click", runMatcherMode);
  if (matcherDirSel) matcherDirSel.addEventListener("change", runMatcherMode);
  if (bulkRunBtn) bulkRunBtn.addEventListener("click", runBulkMode);
  if (bulkFormatSel) bulkFormatSel.addEventListener("change", runBulkMode);
  if (bulkCopyBtn) bulkCopyBtn.addEventListener("click", () => copyText(latestBulkText, "Bulk Dataset"));
  if (bulkDownloadBtn) bulkDownloadBtn.addEventListener("click", () => {
    if (!latestBulkText) runBulkMode();
    const ext = bulkFormatSel ? bulkFormatSel.value : "csv";
    const blob = new Blob([latestBulkText], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `namegen-mock-data.${ext}`;
    a.click();
    URL.revokeObjectURL(a.href);
    showToast(`Downloaded .${ext}`);
  });
  if (bulkFormulaBtn) bulkFormulaBtn.addEventListener("click", () => {
    const formula = '=INDEX(A2:A50, RANDBETWEEN(1, COUNTA(A2:A50)))';
    copyText(formula, "Excel Random Name Formula");
  });

  if (userRunBtn) userRunBtn.addEventListener("click", runUsernameMode);
  if (userStyleSel) userStyleSel.addEventListener("change", runUsernameMode);
  if (userSepSel) userSepSel.addEventListener("change", runUsernameMode);

  // Apply defaults & initial render
  if (regionSel && CFG.defaultRegion) regionSel.value = CFG.defaultRegion;
  if (subRegionSel && CFG.defaultSubRegion) subRegionSel.value = CFG.defaultSubRegion;
  if (unisexVibeSel && CFG.defaultUnisexVibe) unisexVibeSel.value = CFG.defaultUnisexVibe;
  genderBtns.forEach((b) => b.classList.toggle("active", b.dataset.gender === activeGender));
  syncVisibility();
  renderPersonaMode();
  if (activeMode === "matcher") runMatcherMode();
  if (activeMode === "bulk") runBulkMode();
  renderFavorites();
})();
