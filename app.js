/* BrawlDraft app logic. You normally don't need to edit this file —
   meta/counter data lives in data.js, translations in lang.js. */
(function () {
  "use strict";
  const D = window.BRAWL_DATA;
  if (!D) { document.body.innerHTML = "<p style='padding:20px'>data.js failed to load (probably a typo in it). Press F12 > Console to see the line.</p>"; return; }
  const LG = window.BRAWL_LANG || { names: {}, modes: {}, classes: {}, tags: {}, phrases: {}, ui: {} };

  const MODES = ["Gem Grab", "Brawl Ball", "Hot Zone", "Heist", "Bounty", "Knockout"];
  const TIER_PTS = { S: 3, A: 2, B: 1, C: 0, D: -1 };
  const RANGE_N = { S: 1, M: 2, L: 3 };
  const LIMITS = { enemy: 3, team: 2, bans: 6 };
  const LANGS = ["en", "ru", "uk"];
  // Pictures: local copy in img/ first (works offline and on hosts that block other sites),
  // then Brawlify's CDN, then a placeholder.
  const ICON = id => `img/brawlers/${id}.png`;
  const ICON_CDN = id => `https://cdn.brawlify.com/brawlers/borderless/${id}.png`;
  window.imgFail = function (el) {
    const cdn = el.getAttribute("data-cdn");
    if (cdn) { el.removeAttribute("data-cdn"); el.src = cdn; return; }
    const mode = el.getAttribute("data-fail");
    if (mode === "remove") { el.remove(); return; }
    const d = document.createElement("div");
    d.className = mode === "map" ? "mnoimg" : "ph";
    d.textContent = mode === "map" ? "?" : (el.getAttribute("data-ph") || "?");
    el.replaceWith(d);
  };
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- index the data ---------- */
  const B = {};
  const ALL = [];
  D.brawlers.forEach(([name, id, cls, range, tags]) => {
    const b = { name, id, cls, range: range || "M", tags: new Set(String(tags || "").split(/\s+/).filter(Boolean)) };
    B[name] = b; ALL.push(b);
  });
  const tierOf = {};
  Object.entries(D.tiers || {}).forEach(([t, list]) => list.forEach(n => { tierOf[n] = t; }));

  // Warn (in console + Info tab) about names in data.js that don't match a brawler.
  const dataWarnings = [];
  const checkName = (n, where) => { if (!B[n]) dataWarnings.push(`"${n}" in ${where} isn't in the brawlers list`); };
  Object.entries(D.tiers || {}).forEach(([t, l]) => l.forEach(n => checkName(n, "tiers." + t)));
  Object.entries(D.modes || {}).forEach(([m, o]) => ["top", "good", "bans"].forEach(k => (o[k] || []).forEach(n => checkName(n, `modes["${m}"].${k}`))));
  Object.entries(D.counters || {}).forEach(([e, l]) => { checkName(e, "counters"); l.forEach(([n]) => checkName(n, `counters["${e}"]`)); });
  ALL.forEach(b => { if (!tierOf[b.name]) dataWarnings.push(`${b.name} has no tier (counts as C)`); });
  if (dataWarnings.length) console.warn("BrawlDraft data warnings:\n" + dataWarnings.join("\n"));

  /* ---------- state ---------- */
  const KEY = "brawldraft-v1";
  const navLang = (navigator.language || "en").slice(0, 2).toLowerCase();
  let state = { mode: "Gem Grab", map: "", mapType: "auto", enemy: [], team: [], bans: [], target: "enemy", tab: "draft", metaMode: "Overall",
                lang: navLang === "ru" ? "ru" : navLang === "uk" ? "uk" : "en" };
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* ignore */ }
  ["enemy", "team", "bans"].forEach(g => { state[g] = (state[g] || []).filter(n => B[n]); });
  if (!LANGS.includes(state.lang)) state.lang = "en";
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } };

  /* ---------- language helpers ---------- */
  const li = () => state.lang === "ru" ? 0 : state.lang === "uk" ? 1 : -1;   // index into [ru, uk] tables
  const pick = (arr, fallback) => { const i = li(); return (i >= 0 && arr && arr[i]) || fallback; };
  function t(key, vars) {
    const row = LG.ui[key];
    let s = row ? (row[LANGS.indexOf(state.lang)] || row[0]) : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
    return s;
  }
  const nm = n => pick(LG.names[n], n);                          // brawler display name
  const md = m => pick(LG.modes[m], m);                          // mode display name
  const cl = c => pick(LG.classes[c], c);                        // class display name
  const tg = x => pick(LG.tags[x], (D.tagNames && D.tagNames[x]) || x);
  const ph = s => pick(LG.phrases[s], s);                        // reason / tip text
  const rangeName = r => t("range." + r);
  const mapTypeName = x => x ? t("maptype." + x) : "?";

  /* ---------- search (English + Russian + Ukrainian, any keyboard layout) ---------- */
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/[ёэє]/g, "е").replace(/[йїі]/g, "и").replace(/ґ/g, "г").replace(/[ъь'’]/g, "")
      .replace(/[^a-z0-9а-я]/g, "");
  }
  const EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,.`";
  const RU = "йцукенгшщзхъфывапролджэячсмитьбюё";
  function swapLayout(s) {
    return [...s.toLowerCase()].map(ch => { let i = EN.indexOf(ch); if (i >= 0) return RU[i]; i = RU.indexOf(ch); return i >= 0 ? EN[i] : ch; }).join("");
  }
  ALL.forEach(b => {
    const l = LG.names[b.name] || [];
    b.keys = [b.name, l[0], l[1], ...(l[2] ? l[2].split(/\s+/) : [])].filter(Boolean).map(norm);
  });
  const sortedAll = () => [...ALL].sort((a, b) => nm(a.name).localeCompare(nm(b.name), state.lang));

  /* ---------- maps: translated names, pictures, list per mode ---------- */
  const mapKey = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
  const MAPTR = {}, MAPID = {};
  Object.entries(LG.maps || {}).forEach(([en, v]) => { MAPTR[mapKey(en)] = v; });
  Object.entries(D.mapIds || {}).forEach(([n, id]) => { MAPID[mapKey(n)] = id; });
  const mapNm = m => pick(MAPTR[mapKey(m)], m);
  const mapImgUrl = m => MAPID[mapKey(m)] ? `img/maps/${MAPID[mapKey(m)]}.png` : "";
  const mapImgCdn = m => MAPID[mapKey(m)] ? `https://cdn.brawlify.com/maps/regular/${MAPID[mapKey(m)]}.png` : "";
  function mapStyleOf(mode, name) {
    const o = (D.maps && D.maps[mode]) || {};
    const k = Object.keys(o).find(x => mapKey(x) === mapKey(name));
    return k ? o[k] : null;
  }
  function mapList(mode) {   // live-now maps first, then data.js order (newest maps are listed first there)
    const liveNow = liveNowMaps(mode), liveSet = new Set(liveNow.map(mapKey));
    const seen = new Set(), list = [];
    [...liveNow, ...Object.keys((D.maps && D.maps[mode]) || {})].forEach(m => { const k = mapKey(m); if (!seen.has(k)) { seen.add(k); list.push(m); } });
    return { list, liveSet };
  }
  const mapSearchKeys = m => { const tr = MAPTR[mapKey(m)] || []; return [m, tr[0], tr[1]].filter(Boolean).map(norm); };

  /* ---------- live stats (optional, from tools/update_live_stats.py) ---------- */
  const L = window.LIVE_STATS || null;
  const byId = {}, byNorm = {};
  const normName = s => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
  ALL.forEach(b => { byId[b.id] = b; byNorm[normName(b.name)] = b; });
  function liveRows(obj) {
    const out = {};
    for (const [n, r] of Object.entries(obj || {})) {
      const b = byId[r.id] || byNorm[normName(n)];
      if (!b) continue;
      const o = out[b.name] || (out[b.name] = { g: 0, w: 0 });
      o.g += r.g || 0; o.w += r.w || 0;
    }
    return out;
  }
  const LIVE = { modes: {}, maps: {} };
  if (L) {
    Object.entries(L.modes || {}).forEach(([m, e]) => { LIVE.modes[m] = { battles: e.battles, b: liveRows(e.brawlers) }; });
    Object.entries(L.maps || {}).forEach(([m, e]) => { LIVE.maps[m] = { mode: e.mode, battles: e.battles, b: liveRows(e.brawlers) }; });
  }
  const apiDate = s => Date.parse(String(s || "").replace(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/, "$1-$2-$3T$4:$5:$6"));
  const liveAgeDays = L ? Math.floor((Date.now() - Date.parse(L.generated)) / 86400000) : null;
  const SHRINK = 25; // pulls small samples toward 50% so 3-0 doesn't look like 100%
  const adjWR = r => (r.w + SHRINK * 0.5) / (r.g + SHRINK);
  function liveNowMaps(mode) {
    if (!L) return [];
    const now = Date.now();
    return [...new Set((L.rotation || []).filter(r => r.mode === mode && (!r.end || apiDate(r.end) > now)).map(r => r.map))];
  }

  /* ---------- helpers ---------- */
  const tierPts = n => TIER_PTS[tierOf[n] || "C"];
  const used = () => new Set([...state.enemy, ...state.team, ...state.bans]);
  function mapStyle() {
    if (state.mapType !== "auto") return state.mapType;
    return (state.map && mapStyleOf(state.mode, state.map)) || "mixed";
  }
  const liveMapOf = name => { if (!name) return null; const k = Object.keys(LIVE.maps).find(x => mapKey(x) === mapKey(name)); return k ? LIVE.maps[k] : null; };
  function img(b) {
    const initials = nm(b.name).replace(/[^\p{L}\p{N} ]/gu, "").split(" ").map(w => w[0]).join("").slice(0, 2);
    return `<img loading="lazy" alt="" src="${ICON(b.id)}" data-cdn="${ICON_CDN(b.id)}" data-ph="${esc(initials)}" onerror="imgFail(this)">`;
  }
  const tierBadge = n => { const x = tierOf[n] || "C"; return `<span class="tier t-${x}">${x}</span>`; };
  const R = (p, text, short) => ({ p, t: text, s: short || text });   // a reason: points, full text, short text

  /* ---------- scoring ---------- */
  // How good is pick c against enemy e? Returns points + reasons.
  function vs(c, e, style) {
    let pts = 0; const why = [];
    const E = nm(e.name);
    const hard = (D.counters[e.name] || []).find(([n]) => n === c.name);
    if (hard) { pts += 3; why.push(R(3, t("r.counters", { e: E, why: ph(hard[1]) }), ph(hard[1]))); }

    let rp = 0, best = null;
    for (const r of D.rules) {
      if (r.map && r.map !== style) continue;
      if (c.tags.has(r.has) && e.tags.has(r.vs)) { rp += r.pts; if (!best || r.pts > best.pts) best = r; }
    }
    rp = Math.min(rp, 3);
    if (rp > 0) {
      const v = hard ? Math.min(rp, 1) : rp;
      pts += v;
      if (!hard) why.push(R(v, `${ph(best.why)} (${E})`, ph(best.why)));
    }

    const dr = RANGE_N[c.range] - RANGE_N[e.range];
    const eDives = e.tags.has("assassin") || e.tags.has("mobile");
    if (dr > 0 && !eDives) {
      const v = (style === "open" ? 0.9 : style === "closed" ? 0.4 : 0.6) * dr;
      pts += v; why.push(R(v, t("r.outranges", { e: E }), t("r.outranges.short")));
    }

    // the other direction: does e beat c?
    const rev = (D.counters[c.name] || []).find(([n]) => n === e.name);
    if (rev) { pts -= 3; why.push(R(-3, t("r.countered", { e: E, why: ph(rev[1]) }))); }
    let rr = 0, worst = null;
    for (const r of D.rules) {
      if (r.map && r.map !== style) continue;
      if (e.tags.has(r.has) && c.tags.has(r.vs)) { rr += r.pts; if (!worst || r.pts > worst.pts) worst = r; }
    }
    rr = Math.min(rr, 2.5);
    if (rr > 0) {
      const v = rev ? Math.min(rr, 1) : rr;
      pts -= v;
      if (!rev) why.push(R(-v, t("r.revrule", { e: E, why: ph(worst.why) })));
    }
    const cDives = c.tags.has("assassin") || c.tags.has("mobile");
    if (dr < 0 && !cDives) {
      const v = (style === "open" ? 0.6 : 0.3) * -dr;
      pts -= v; if (style === "open") why.push(R(-v, t("r.outranged", { e: E })));
    }
    return { pts, why };
  }

  function modePts(c) {
    const mode = state.mode; const why = [];
    if (!D.modes[mode]) return { pts: 0, why };
    const m = D.modes[mode]; let pts = 0; const M = md(mode);
    if ((m.top || []).includes(c.name)) { pts += 2.5; why.push(R(2.5, t("r.top", { mode: M }))); }
    else if ((m.good || []).includes(c.name)) { pts += 1.5; why.push(R(1.5, t("r.strong", { mode: M }))); }
    else {
      const fit = (D.modeFit[mode] || []).filter(x => c.tags.has(x)).length;
      if (fit) { const v = Math.min(fit * 0.5, 1); pts += v; why.push(R(v, t("r.fits", { mode: M }))); }
    }
    if ((mode === "Bounty" || mode === "Knockout") && c.range === "S" && !c.tags.has("assassin") && !c.tags.has("mobile")) {
      pts -= 1; why.push(R(-1, t("r.shortmode", { mode: M })));
    }
    return { pts, why };
  }

  function mapPts(c, style) {
    const why = []; let pts = 0;
    const dives = c.tags.has("assassin") || c.tags.has("mobile");
    if (style === "open") {
      if (c.range === "L") { pts += 1; why.push(R(1, t("r.openLong"))); }
      if (c.range === "S") { const v = dives ? 0.25 : 0.75; pts -= v; why.push(R(-v, t("r.openShort"))); }
      if (c.tags.has("assassin")) { pts -= 0.75; why.push(R(-0.75, t("r.openDivers"))); }
    } else if (style === "closed") {
      if (c.tags.has("thrower")) { pts += 1; why.push(R(1, t("r.closedThrower"))); }
      if (c.range === "S") { pts += 0.5; why.push(R(0.5, t("r.closedShort"))); }
      if (c.tags.has("sniper")) { pts -= 0.75; why.push(R(-0.75, t("r.closedSniper"))); }
    }
    return { pts, why };
  }

  function livePts(c) {
    const why = [];
    if (!LIVE.modes[state.mode]) return { pts: 0, why };
    let r = null, where = t("r.live.mode", { mode: md(state.mode) });
    const mp = liveMapOf(state.map);
    if (mp && mp.mode === state.mode && mp.b[c.name] && mp.b[c.name].g >= 10) { r = mp.b[c.name]; where = t("r.live.map", { map: mapNm(state.map) }); }
    else r = LIVE.modes[state.mode].b[c.name];
    if (!r || r.g < 5) return { pts: 0, why };
    const pts = Math.max(-2.5, Math.min(2.5, (adjWR(r) - 0.5) * 25));
    if (Math.abs(pts) >= 0.4) why.push(R(pts, t("r.live", { pct: Math.round(100 * r.w / r.g), where, g: r.g })));
    return { pts, why };
  }

  function teamPts(c) {
    const why = []; let pts = 0;
    const mates = state.team.map(n => B[n]).filter(Boolean);
    if (!mates.length) return { pts, why };
    const P = D.pairing || { a: "control", b: "antiTank", pts: 1.5 };
    const hasA = mates.some(m => m.tags.has(P.a)), hasB = mates.some(m => m.tags.has(P.b));
    if (hasA && !hasB && c.tags.has(P.b)) { pts += P.pts; why.push(R(P.pts, t("r.pairAT"))); }
    if (hasB && !hasA && c.tags.has(P.a)) { pts += P.pts; why.push(R(P.pts, t("r.pairCtrl"))); }
    ["tank", "assassin", "thrower", "heal"].forEach(x => {
      if (c.tags.has(x) && mates.some(m => m.tags.has(x))) { const v = x === "heal" ? 0.5 : 0.75; pts -= v; why.push(R(-v, t("r.teamHas", { role: tg(x).toLowerCase() }))); }
    });
    return { pts, why };
  }

  function scoreAll() {
    const style = mapStyle();
    const taken = used();
    const enemies = state.enemy.map(n => B[n]).filter(Boolean);
    const out = [];
    for (const c of ALL) {
      if (taken.has(c.name)) continue;
      const meta = tierPts(c.name);
      const why = [];
      if (meta >= 2) why.push(R(meta * 0.6, t("r.tier", { t: tierOf[c.name] })));
      if (meta < 0) why.push(R(meta, t("r.tierweak", { t: tierOf[c.name] })));
      let total = meta;
      for (const part of [modePts(c), mapPts(c, style), teamPts(c), livePts(c)]) { total += part.pts; why.push(...part.why); }
      for (const e of enemies) { const r = vs(c, e, style); total += r.pts * 1.15; why.push(...r.why); }
      out.push({ b: c, total, why, meta });
    }
    out.sort((a, b) => b.total - a.total);
    return out;
  }

  /* ---------- rendering: static text ---------- */
  function renderStatic() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $("#langSel").value = state.lang;
    $("#updated").textContent = t("updated", { d: D.updated }) + (L ? t("updatedLive", { d: L.generated.slice(0, 10) }) : "");
  }

  /* ---------- rendering: draft ---------- */
  function renderModeChips() {
    $("#modeChips").innerHTML = MODES.map(m => `<button class="chip ${state.mode === m ? "on" : ""}" data-mode="${esc(m)}">${esc(md(m))}</button>`).join("");
    const { list, liveSet } = mapList(state.mode);
    if (state.map && !list.some(m => mapKey(m) === mapKey(state.map))) state.map = "";
    $("#mapBtn").innerHTML = state.map
      ? `${mapThumb(state.map)}<span class="mtxt">${liveSet.has(mapKey(state.map)) ? "● " : ""}${esc(mapNm(state.map))}</span><span class="caret">▾</span>`
      : `<span class="mtxt">${esc(t("map.any"))}</span><span class="caret">▾</span>`;
    $("#typeSel").value = state.mapType;
    const known = state.map && mapStyleOf(state.mode, state.map);
    const lm = liveMapOf(state.map);
    $("#mapNote").textContent = (state.mapType !== "auto" ? "" :
      state.map ? (known ? `${t("maptype")}: ${mapTypeName(known)}` : t("mapnote.unknown")) : "") +
      (lm ? t("mapnote.live", { n: lm.battles }) : "");
  }

  function mapThumb(m) {
    const u = mapImgUrl(m);
    return u ? `<img class="mthumb" loading="lazy" alt="" src="${u}" data-cdn="${mapImgCdn(m)}" data-fail="remove" onerror="imgFail(this)">` : "";
  }

  /* ---------- map picker (pictures + search in any language) ---------- */
  function openMapPicker() {
    $("#mapTitle").textContent = t("mappick.title", { mode: md(state.mode) });
    $("#mapSearch").value = "";
    $("#mapModal").hidden = false;
    renderMapGrid();
    if (window.matchMedia("(min-width: 900px)").matches) $("#mapSearch").focus();
  }
  function closeMapPicker() { $("#mapModal").hidden = true; }
  function mapMatches() {
    const { list, liveSet } = mapList(state.mode);
    const raw = $("#mapSearch").value;
    const q0 = norm(raw), q1s = norm(swapLayout(raw)), q1 = q1s && q1s !== q0 ? q1s : "";
    if (!q0 && !q1) return { list, liveSet };
    const b = [[], [], [], []];
    for (const m of list) {
      const keys = mapSearchKeys(m);
      if (q0 && keys.some(k => k.startsWith(q0))) b[0].push(m);
      else if (q1 && keys.some(k => k.startsWith(q1))) b[1].push(m);
      else if (q0 && keys.some(k => k.includes(q0))) b[2].push(m);
      else if (q1 && q1.length > 1 && keys.some(k => k.includes(q1))) b[3].push(m);
    }
    return { list: b.flat(), liveSet };
  }
  function renderMapGrid() {
    const { list, liveSet } = mapMatches();
    const searching = !!$("#mapSearch").value;
    const card = m => {
      const u = mapImgUrl(m), st = mapStyleOf(state.mode, m), tr = mapNm(m);
      return `<button class="mapcard ${mapKey(m) === mapKey(state.map) ? "on" : ""}" data-map="${esc(m)}">
        ${u ? `<img loading="lazy" alt="" src="${u}" data-cdn="${mapImgCdn(m)}" data-fail="map" onerror="imgFail(this)">` : `<div class="mnoimg">?</div>`}
        <span class="mn">${liveSet.has(mapKey(m)) ? "● " : ""}${esc(tr)}</span>
        ${tr !== m ? `<span class="men">${esc(m)}</span>` : ""}
        <span class="mtype">${st ? esc(mapTypeName(st)) : ""}${liveSet.has(mapKey(m)) ? (st ? " · " : "") + esc(t("map.live")) : ""}</span>
      </button>`;
    };
    $("#mapGrid").innerHTML =
      (searching ? "" : `<button class="mapcard any ${state.map ? "" : "on"}" data-map=""><div class="mnoimg">✕</div><span class="mn">${esc(t("map.any"))}</span></button>`) +
      list.map(card).join("") +
      (list.length ? "" : `<p class="muted small">${esc(t("mappick.none"))}</p>`);
  }
  function pickMap(m) { state.map = m; save(); closeMapPicker(); renderDraft(); }

  function renderSlots() {
    for (const g of ["enemy", "team", "bans"]) {
      const list = state[g]; let html = "";
      for (let i = 0; i < LIMITS[g]; i++) {
        const n = list[i];
        if (n) html += `<button class="slot filled" data-rm="${g}" data-i="${i}" title="${esc(nm(n))}">${img(B[n])}<span class="x">×</span><span class="nm">${esc(nm(n))}</span></button>`;
        else html += `<div class="slot"></div>`;
      }
      $("#slots-" + g).innerHTML = html;
      document.querySelector(`.group[data-g="${g}"]`).classList.toggle("on", state.target === g);
    }
  }

  function poolMatches() {
    const raw = $("#search").value;
    const q0 = norm(raw), q1s = norm(swapLayout(raw));
    const q1 = q1s && q1s !== q0 ? q1s : "";      // same text typed on the other keyboard layout
    const list = sortedAll();
    if (!q0 && !q1) return list;
    // direct matches always beat wrong-layout matches; name matches beat class/trait matches
    const buckets = [[], [], [], [], []];
    for (const b of list) {
      if (q0 && b.keys.some(k => k.startsWith(q0))) buckets[0].push(b);
      else if (q1 && b.keys.some(k => k.startsWith(q1))) buckets[1].push(b);
      else if (q0 && b.keys.some(k => k.includes(q0))) buckets[2].push(b);
      else if (q1 && q1.length > 1 && b.keys.some(k => k.includes(q1))) buckets[3].push(b);
      else if (q0) {
        const extra = [b.cls, cl(b.cls), ...[...b.tags].flatMap(x => [(D.tagNames && D.tagNames[x]) || x, tg(x)])].map(norm);
        if (extra.some(k => k.startsWith(q0))) buckets[4].push(b);
      }
    }
    return buckets.flat();
  }
  function renderPool() {
    const taken = used(); const list = poolMatches();
    const firstFree = list.find(b => !taken.has(b.name));
    $("#pool").innerHTML = list.map(b => `<button class="tile ${taken.has(b.name) ? "used" : ""} ${b === firstFree && $("#search").value ? "first" : ""}" data-add="${esc(b.name)}" title="${esc(nm(b.name))}${state.lang !== "en" ? " / " + esc(b.name) : ""}">${tierBadge(b.name)}${img(b)}<span class="name">${esc(nm(b.name))}</span></button>`).join("")
      || `<p class="muted">${esc(t("pool.none"))}</p>`;
  }

  function whyHtml(why, max) {
    const pos = why.filter(w => w.p > 0).sort((a, b) => b.p - a.p);
    const seen = new Set(); const picked = [];
    for (const w of pos) { if (!seen.has(w.t)) { seen.add(w.t); picked.push(w); } if (picked.length >= max) break; }
    const neg = why.filter(w => w.p <= -1.5).sort((a, b) => a.p - b.p).slice(0, 1);
    return `<div class="why">${picked.map(w => `<span>${esc(w.t)}</span>`).join("")}${neg.map(w => `<span class="neg">⚠ ${esc(w.t)}</span>`).join("")}</div>`;
  }

  function renderRecs(scored) {
    const n = state.enemy.length;
    $("#recTitle").textContent = n ? t("rec.vs", { n }) : t("rec.mode", { mode: md(state.mode) });
    const top = scored.slice(0, 8);
    const max = Math.max(1, ...top.map(s => s.total)), min = Math.min(0, ...scored.map(s => s.total));
    $("#recs").innerHTML = top.map(s => {
      const pct = Math.max(6, Math.round(((s.total - min) / (max - min || 1)) * 100));
      return `<div class="rec" data-info="${esc(s.b.name)}">${img(s.b)}<div><div class="top"><span class="nm">${esc(nm(s.b.name))}</span>${tierBadge(s.b.name)}<span class="muted small">${esc(cl(s.b.cls))} · ${esc(rangeName(s.b.range))}</span></div><div class="bar"><i style="width:${pct}%"></i></div>${whyHtml(s.why, 3)}</div></div>`;
    }).join("");
  }

  function counterLine(c, txt, isHard) {
    return `<div class="cline" data-info="${esc(c.name)}">${img(c)}<b>${esc(nm(c.name))}</b>${isHard ? `<span class="hc">${esc(t("hard"))}</span>` : ""}<span class="r">${esc(txt)}</span></div>`;
  }

  function renderPerEnemy() {
    const style = mapStyle();
    const enemies = state.enemy.map(n => B[n]).filter(Boolean);
    $("#enemyCard").hidden = !enemies.length;
    if (!enemies.length) return;
    const taken = used();
    $("#perEnemy").innerHTML = enemies.map(e => {
      const hard = new Set((D.counters[e.name] || []).map(([n]) => n));
      const cands = ALL.filter(c => !taken.has(c.name)).map(c => {
        const r = vs(c, e, style);
        return { c, r, s: r.pts + 0.35 * tierPts(c.name) + 0.3 * modePts(c).pts + 0.3 * livePts(c).pts };
      }).filter(x => x.r.pts > 0).sort((a, b) => b.s - a.s).slice(0, 5);
      const lines = cands.map(x => {
        const w = x.r.why.filter(w => w.p > 0).sort((a, b) => b.p - a.p)[0];
        return counterLine(x.c, w ? w.s : "", hard.has(x.c.name));
      }).join("") || `<p class="muted small">${esc(t("enemy.none"))}</p>`;
      return `<div class="ecard"><div class="head">${img(e)}<span>${esc(nm(e.name))}</span><span class="muted small">${esc(cl(e.cls))}</span></div>${lines}</div>`;
    }).join("");
  }

  function renderBans() {
    const m = D.modes[state.mode];
    const taken = used();
    if (!m) { $("#banCard").hidden = true; return; }
    $("#banCard").hidden = false;
    const bans = (m.bans || []).map(n => B[n]).filter(Boolean);
    $("#banBox").innerHTML =
      `<div class="muted small">${esc(t("ban.order", { mode: md(state.mode) }))}</div>
       <div class="inline-tiles" style="margin:6px 0">${bans.map(b => `<span class="mini ${taken.has(b.name) ? "used" : ""}" data-ban="${esc(b.name)}" title="${esc(t("ban.tap"))}">${img(b)}${esc(nm(b.name))}</span>`).join("")}</div>
       <ul class="tips">${(m.tips || []).map(x => `<li>${esc(ph(x))}</li>`).join("")}</ul>`;
  }

  function renderDraft() {
    renderModeChips(); renderSlots(); renderPool();
    const scored = scoreAll();
    renderRecs(scored); renderPerEnemy(); renderBans();
  }

  /* ---------- rendering: meta ---------- */
  function tileRow(names) {
    return `<div class="pool">${names.filter(n => B[n]).map(n => `<button class="tile" data-info="${esc(n)}" title="${esc(nm(n))}">${tierBadge(n)}${img(B[n])}<span class="name">${esc(nm(n))}</span></button>`).join("")}</div>`;
  }
  function renderMeta() {
    const opts = ["Overall", ...MODES];
    $("#metaChips").innerHTML = opts.map(m => `<button class="chip ${state.metaMode === m ? "on" : ""}" data-meta="${esc(m)}">${esc(m === "Overall" ? t("meta.overall") : md(m))}</button>`).join("");
    let html = "";
    const m = D.modes[state.metaMode];
    if (m) {
      html += `<div class="card"><h2>${esc(md(state.metaMode))}</h2>
        <h3>${esc(t("meta.top"))}</h3>${tileRow(m.top || [])}
        <h3>${esc(t("meta.good"))}</h3>${tileRow(m.good || [])}
        <h3>${esc(t("meta.ban"))}</h3>${tileRow(m.bans || [])}
        <ul class="tips">${(m.tips || []).map(x => `<li>${esc(ph(x))}</li>`).join("")}</ul></div>`;
      const lv = LIVE.modes[state.metaMode];
      if (lv) {
        const minG = Math.max(10, Math.round(lv.battles * 6 * 0.003));
        const rows = Object.entries(lv.b).filter(([, r]) => r.g >= minG).sort((a, b) => adjWR(b[1]) - adjWR(a[1]));
        const line = ([n, r]) => counterLine(B[n], t("games", { pct: Math.round(100 * r.w / r.g), g: r.g }), false);
        html += `<div class="card" style="margin-top:10px"><h2>${esc(t("meta.live", { mode: md(state.metaMode) }))}</h2>
          <div class="muted small">${esc(t("meta.livesub", { b: lv.battles, d: L.generated.slice(0, 10), m: minG }))}${liveAgeDays > 7 ? ` <span style="color:var(--bad)">${esc(t("meta.daysold", { n: liveAgeDays }))}</span>` : ""}</div>
          <h3>${esc(t("meta.high"))}</h3><div class="enemies">${rows.slice(0, 12).map(line).join("") || `<p class="muted small">${esc(t("meta.notenough"))}</p>`}</div>
          <h3>${esc(t("meta.low"))}</h3><div class="enemies">${rows.slice(-6).reverse().map(line).join("")}</div></div>`;
      }
      const maps = Object.entries(D.maps[state.metaMode] || {});
      if (maps.length) {
        html += `<div class="card" style="margin-top:10px"><h2>${esc(t("meta.maps"))}</h2><div class="small">${maps.map(([n, x]) => `${esc(mapNm(n))} <span class="muted">${esc(mapTypeName(x))}</span>`).join(" · ")}</div>${state.lang !== "en" ? `<p class="muted small">${esc(t("meta.mapsNote"))}</p>` : ""}</div>`;
      }
    }
    html += `<div class="card" style="margin-top:10px"><h2>${esc(t("meta.tierlist"))} <span class="muted small">${esc(t("meta.tiersub", { d: D.updated }))}</span></h2>`;
    for (const x of Object.keys(D.tiers)) {
      const names = [...D.tiers[x]].sort((a, b) => nm(a).localeCompare(nm(b), state.lang));
      html += `<div class="tierrow"><div class="tl t-${x}">${x}</div>${tileRow(names)}</div>`;
    }
    html += `</div>`;
    $("#metaBody").innerHTML = html;
  }

  /* ---------- rendering: info ---------- */
  function renderInfo() {
    $("#infoBody").innerHTML =
      `<p>${esc(t("info.updated", { d: D.updated }))}</p>
       <p class="small">${esc(t("info.sources"))}</p><ul class="small">${D.sources.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
       <p class="small">${esc(t("info.howto"))}</p>
       <p class="small muted">${esc(t("info.scoring"))}</p>
       <p class="small muted">${esc(t("info.langNote"))}</p>
       <h3>${esc(t("info.live"))}</h3>
       ${L ? `<p class="small">${esc(t("info.live.have", { b: L.battles, p: L.players, d: L.generated.slice(0, 10), n: liveAgeDays }))}<br><span class="muted">${esc(L.source)}</span></p>
             ${liveAgeDays > 7 ? `<p class="small" style="color:var(--bad)">${esc(t("info.live.old"))}</p>` : ""}`
           : `<p class="small muted">${esc(t("info.live.none"))}</p>`}
       ${dataWarnings.length ? `<p class="small" style="color:var(--bad)">${esc(t("info.warn"))}</p><pre>${esc(dataWarnings.join("\n"))}</pre>` : `<p class="small" style="color:var(--good)">${esc(t("info.ok"))}</p>`}`;
  }

  async function checkRoster() {
    const out = $("#checkOut");
    out.innerHTML = `<p class="muted small">${esc(t("check.checking"))}</p>`;
    try {
      const res = await fetch("https://api.brawlapi.com/v1/brawlers");
      if (!res.ok) throw new Error("HTTP " + res.status);
      const j = await res.json();
      const live = (j.list || []).filter(x => x.released !== false);
      const have = new Set(ALL.map(b => normName(b.name)));
      const missing = live.filter(x => !have.has(normName(x.name)));
      const liveSet = new Set(live.map(x => normName(x.name)));
      const extra = ALL.filter(b => !liveSet.has(normName(b.name)));
      let html = `<p class="small">${esc(t("check.count", { a: live.length, b: ALL.length }))}</p>`;
      if (missing.length) {
        html += `<p class="small">${esc(t("check.missing"))}</p><pre>${esc(missing.map(x => `["${x.name}", ${x.id}, "${x.class && x.class.name || "?"}", "M", ""],`).join("\n"))}</pre>`;
      } else html += `<p class="small" style="color:var(--good)">${esc(t("check.none"))}</p>`;
      if (extra.length) html += `<p class="small muted">${esc(t("check.extra", { list: extra.map(b => nm(b.name)).join(", ") }))}</p>`;
      out.innerHTML = html;
    } catch (err) {
      out.innerHTML = `<p class="small" style="color:var(--bad)">${esc(t("check.fail", { e: err.message }))}</p>`;
    }
  }

  /* ---------- modal ---------- */
  function openInfo(name) {
    const b = B[name]; if (!b) return;
    const style = mapStyle();
    const hard = (D.counters[name] || []).filter(([n]) => B[n]);
    const hardSet = new Set(hard.map(([n]) => n));
    const ruleCounters = ALL.filter(c => c !== b && !hardSet.has(c.name)).map(c => ({ c, r: vs(c, b, style) }))
      .filter(x => x.r.pts > 0).sort((a, b2) => (b2.r.pts + 0.4 * tierPts(b2.c.name)) - (a.r.pts + 0.4 * tierPts(a.c.name))).slice(0, 5);
    const goodVs = sortedAll().filter(e => (D.counters[e.name] || []).some(([n]) => n === name));
    $("#modalBox").innerHTML =
      `<div class="mh">${img(b)}<div><h2>${esc(nm(b.name))} <span class="tier t-${tierOf[name] || "C"}" style="position:static">${tierOf[name] || "C"}</span></h2>
        <div class="muted small">${state.lang !== "en" ? esc(b.name) + " · " : ""}${esc(cl(b.cls))} · ${esc(rangeName(b.range))}</div></div>
        <button class="btn" style="margin-left:auto" data-close>✕</button></div>
       <div class="tagl">${[...b.tags].map(x => `<span>${esc(tg(x))}</span>`).join("")}</div>
       <div class="row"><button class="btn" data-quick="enemy" data-n="${esc(name)}" style="border-color:var(--enemy)">${esc(t("btn.enemy"))}</button>
         <button class="btn" data-quick="team" data-n="${esc(name)}" style="border-color:var(--team)">${esc(t("btn.team"))}</button>
         <button class="btn" data-quick="bans" data-n="${esc(name)}">${esc(t("btn.ban"))}</button></div>
       <h3>${esc(t("modal.counteredBy"))}</h3>
       ${hard.map(([n, why]) => counterLine(B[n], ph(why), true)).join("")}
       ${ruleCounters.map(x => counterLine(x.c, (x.r.why.filter(w => w.p > 0).sort((a, b2) => b2.p - a.p)[0] || { s: "" }).s, false)).join("")}
       <h3>${esc(t("modal.goodVs"))}</h3>
       ${goodVs.length ? goodVs.map(e => counterLine(e, ph((D.counters[e.name].find(([n]) => n === name) || [, ""])[1]), true)).join("") : `<p class="muted small">${esc(t("modal.noHard"))}</p>`}`;
    $("#modal").hidden = false;
  }
  function closeModal() { $("#modal").hidden = true; }

  /* ---------- actions ---------- */
  let toastT;
  function toast(msg) { const x = $("#toast"); x.textContent = msg; x.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => x.classList.remove("show"), 1600); }

  function add(name, group) {
    group = group || state.target;
    if (!B[name]) return;
    for (const g of ["enemy", "team", "bans"]) {
      if (state[g].includes(name)) {
        if (g === group) { toast(t("toast.already", { n: nm(name) })); return; }
        state[g] = state[g].filter(n => n !== name); // move it
      }
    }
    if (state[group].length >= LIMITS[group]) { toast(t("toast.full." + group)); return; }
    state[group].push(name);
    save(); renderDraft();
  }
  function remove(group, i) { state[group].splice(i, 1); save(); renderDraft(); }

  function showTab(tab) {
    state.tab = tab; save();
    document.querySelectorAll("nav button").forEach(b => b.classList.toggle("on", b.dataset.tab === tab));
    for (const x of ["draft", "meta", "info"]) $("#tab-" + x).hidden = x !== tab;
    if (tab === "draft") renderDraft(); else if (tab === "meta") renderMeta(); else renderInfo();
  }

  document.addEventListener("click", ev => {
    if (ev.target.id === "mapModal") return closeMapPicker();
    if (ev.target.closest("#mapBtn")) return openMapPicker();
    const mc = ev.target.closest("[data-map]");
    if (mc) return pickMap(mc.dataset.map);
    if (ev.target.closest("[data-mapclose]")) return closeMapPicker();
    const el = ev.target.closest("[data-tab],[data-mode],[data-meta],[data-add],[data-rm],[data-info],[data-ban],[data-quick],[data-close],.group");
    if (!el) { if (ev.target.id === "modal") closeModal(); return; }
    if (el.dataset.tab) return showTab(el.dataset.tab);
    if (el.dataset.mode) { state.mode = el.dataset.mode; state.map = ""; save(); return renderDraft(); }
    if (el.dataset.meta) { state.metaMode = el.dataset.meta; save(); return renderMeta(); }
    if (el.dataset.add) {
      add(el.dataset.add);
      const s = $("#search"); if (s.value) { s.value = ""; renderPool(); }
      if (window.matchMedia("(min-width: 900px)").matches) s.focus();
      return;
    }
    if (el.dataset.rm) { ev.stopPropagation(); return remove(el.dataset.rm, +el.dataset.i); }
    if (el.dataset.ban) return add(el.dataset.ban, "bans");
    if (el.dataset.quick) { add(el.dataset.n, el.dataset.quick); closeModal(); if (state.tab !== "draft") showTab("draft"); return; }
    if (el.hasAttribute("data-close")) return closeModal();
    if (el.dataset.info) return openInfo(el.dataset.info);
    if (el.classList.contains("group")) { state.target = el.dataset.g; save(); renderSlots(); }
  });

  $("#search").addEventListener("input", renderPool);
  $("#search").addEventListener("keydown", ev => {
    if (ev.key === "Enter") {
      ev.preventDefault();
      const taken = used(); const b = poolMatches().find(x => !taken.has(x.name));
      if (b && $("#search").value) { add(b.name); $("#search").value = ""; renderPool(); }
    } else if (ev.key === "Escape") { $("#search").value = ""; renderPool(); }
  });
  $("#mapSearch").addEventListener("input", renderMapGrid);
  $("#mapSearch").addEventListener("keydown", ev => {
    if (ev.key === "Enter") { ev.preventDefault(); const first = mapMatches().list[0]; if (first !== undefined && $("#mapSearch").value) pickMap(first); }
  });
  $("#typeSel").addEventListener("change", ev => { state.mapType = ev.target.value; save(); renderDraft(); });
  $("#langSel").addEventListener("change", ev => { state.lang = ev.target.value; save(); renderStatic(); showTab(state.tab); });
  $("#resetBtn").addEventListener("click", () => { state.enemy = []; state.team = []; state.bans = []; state.target = "enemy"; save(); renderDraft(); toast(t("toast.cleared")); });
  $("#checkBtn").addEventListener("click", checkRoster);
  document.addEventListener("keydown", ev => {
    if (ev.key === "Escape" && !$("#mapModal").hidden) return closeMapPicker();
    if (ev.key === "Escape" && !$("#modal").hidden) return closeModal();
    // On PC: start typing anywhere on the Draft tab (English or Russian letters) to search.
    if (state.tab === "draft" && $("#modal").hidden && $("#mapModal").hidden && document.activeElement !== $("#search") &&
        ev.key.length === 1 && /^[\p{L}\p{N}]$/u.test(ev.key) && !ev.ctrlKey && !ev.metaKey && !ev.altKey &&
        !["SELECT", "INPUT"].includes(document.activeElement && document.activeElement.tagName)) {
      $("#search").focus();
    }
  });

  renderStatic();
  showTab(state.tab || "draft");
})();
