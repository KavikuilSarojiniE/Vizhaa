/* © 2026 Kavikuil Sarojini Elangovan. https://www.linkedin.com/in/kavikuilsarojinie/ */
/* Vizhaa India L10n Program Planner: planning logic (prototype). Days are integers (days since 1970-01-01, UTC). */
(function (root) {
  const DATA = root.IFP_DATA;
  const day = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5; };
  const iso = n => new Date(n * 864e5).toISOString().slice(0, 10);
  const dow = n => new Date(n * 864e5).getUTCDay();
  const isWeekend = n => dow(n) === 0 || dow(n) === 6;
  const LV = { p: 3, o: 2, t: 1, g: 1 };
  const LNAME = { 3: 'Off', 2: 'Offices closed', 1: 'Slower', 0: 'Note only' };
  const RISK = { 3: 'High', 2: 'Medium', 1: 'Low', 0: 'None' };
  const opts = { garba: false };
  const lvOf = k => k === 'n' ? 0 : k === 'g' ? (opts.garba ? 1 : 0) : LV[k];

  // region -> Map(day -> {lv, win, note})
  let index = {};
  function build() {
    index = {};
    for (const r of DATA.REGIONS) index[r.id] = new Map();
    for (const w of DATA.WINDOWS) for (const [rid, layers] of Object.entries(w.regions)) for (const [a, b, k, note] of layers) {
      const lv = lvOf(k); if (!lv) continue;
      for (let n = day(a); n <= day(b); n++) { const cur = index[rid].get(n); if (!cur || cur.lv < lv) index[rid].set(n, { lv, win: w, note }); }
    }
  }
  build();
  const setOpt = (k, v) => { opts[k] = v; build(); };

  const closures = {};
  for (const r of DATA.REGIONS) closures[r.id] = new Set([...DATA.NATIONAL, ...(DATA.EXTRA[r.id] || [])].map(day));
  const usSet = new Set(DATA.US.map(day));
  const at = (rid, n) => index[rid].get(n) || null;

  // Most linguists the planner will assign to one language
  const MAXL = 20;

  // Linguist capacity in a region on a day: 0, 0.5 or 1
  function capacity(rid, n) {
    if (isWeekend(n) || closures[rid].has(n)) return 0;
    const h = at(rid, n);
    return !h ? 1 : h.lv >= 2 ? 0 : 0.5;
  }
  const usCap = n => (isWeekend(n) || usSet.has(n)) ? 0 : 1;
  function why(rid, n) {
    if (closures[rid].has(n)) return 'Public holiday';
    const h = at(rid, n); return h ? `${h.win.name}: ${h.note}` : '';
  }
  function lostBetween(rid, a, b) {
    const out = [];
    for (let n = a; n <= b; n++) { if (isWeekend(n)) continue; const c = capacity(rid, n); if (c < 1) out.push({ n, c, why: why(rid, n) }); }
    return out;
  }
  function workdays(a, b) { let c = 0; for (let n = a + 1; n <= b; n++) if (!isWeekend(n)) c++; return c; }

  // A. Plan a release. Translation splits across linguists; one reviewer keeps it consistent.
  function effort(words, ling = 1) {
    const base = Math.max(1, Math.ceil(words / 2000));
    const t = Math.max(1, Math.ceil(words / (2000 * ling)));
    // One reviewer for every 5 translators, so review time shrinks as the team grows
    const rev = Math.max(1, Math.ceil(ling / 5));
    const r = Math.max(1, Math.ceil(base * 0.3 / rev));
    return { t, r, total: t + r, ling, rev };
  }
  function finish(rid, start, need, aware) {
    let cum = 0, n = start;
    for (let i = 0; i < 500; i++, n++) { cum += aware ? capacity(rid, n) : (isWeekend(n) ? 0 : 1); if (cum >= need - 1e-9) return n; }
    return n;
  }
  function regular(rid, startIso, words, ling = 1) {
    const e = effort(words, ling), s = day(startIso);
    const base = finish(rid, s, e.total, false), end = finish(rid, s, e.total, true);
    return { effort: e, start: s, baseline: base, end, slip: workdays(base, end), lost: lostBetween(rid, s, end) };
  }
  function backward(rid, releaseIso, words, ling = 1) {
    const e = effort(words, ling), deadline = day(releaseIso) - 1;
    const latest = aware => { for (let k = deadline; k > deadline - 500; k--) if (!isWeekend(k) && finish(rid, k, e.total, aware) <= deadline) return k; return null; };
    const start = latest(true), base = latest(false);
    return { effort: e, start, baseStart: base, extra: workdays(start, base), lost: lostBetween(rid, start, deadline), deadline };
  }
  // Fewest linguists (up to MAXL) that let work start on or after the earliest possible start
  function backwardAuto(rid, releaseIso, words, earliestIso) {
    const e = day(earliestIso);
    for (let ling = 1; ling <= MAXL; ling++) { const b = backward(rid, releaseIso, words, ling); if (b.start >= e) return { ...b, ok: true }; }
    return { ...backward(rid, releaseIso, words, MAXL), ok: false };
  }

  // B. Festival campaign, quantity based, scheduled backward from go-live
  function peakOf(wid, rid) {
    const w = DATA.WINDOWS.find(x => x.id === wid); const layers = w && w.regions[rid]; if (!layers) return null;
    let best = null;
    for (const [a, , k] of layers) { const n = day(a), lv = LV[k]; if (!best || lv > best.lv || (lv === best.lv && n < best.n)) best = { n, lv }; }
    return best.n;
  }
  const stepDays = (s, qty, ling) => s.fixed ? s.fixed : Math.max(s.min || 1, Math.ceil(qty / (s.rate * (s.scal ? ling : 1))));
  function stepBack(endExcl, need, cap) { // fill working capacity backward, ending before endExcl
    let n = endExcl, cum = 0, b = null;
    for (let i = 0; i < 400 && cum < need - 1e-9; i++) { n--; const c = cap(n); if (c > 0) { if (b == null) b = n; cum += c; } }
    return { a: n, b };
  }
  function campaignAsset(wid, rid, assetId, qty, ling = 1) {
    const peak = peakOf(wid, rid); if (peak == null) return null;
    const A = DATA.ASSETS.find(x => x.id === assetId);
    const live = peak - A.live; let end = live; const steps = [];
    for (const s of [...A.steps].reverse()) {
      const d = stepDays(s, qty, ling);
      const cap = s.who === 'us' ? usCap : n => capacity(rid, n);
      const r = stepBack(end, d, cap);
      steps.unshift({ name: s.n, who: s.who, days: d, a: r.a, b: r.b }); end = r.a;
    }
    const usBreak = steps.some(s => { for (let n = s.a; n <= s.b; n++) { const d = new Date(n * 864e5), m = d.getUTCMonth(), dd = d.getUTCDate(); if ((m === 11 && dd >= 21) || (m === 0 && dd <= 1)) return true; } return false; });
    return { asset: A, qty, ling, peak, live, handoff: steps[0].a, steps, usBreak };
  }
  function campaignAuto(wid, rid, assetId, qty, earliestIso) {
    const e = day(earliestIso);
    for (let ling = 1; ling <= MAXL; ling++) { const c = campaignAsset(wid, rid, assetId, qty, ling); if (!c || c.handoff >= e) return c && { ...c, ok: true }; }
    return { ...campaignAsset(wid, rid, assetId, qty, MAXL), ok: false };
  }

  // Check a date
  function check(n, rids) {
    const hits = [], soon = [];
    for (const rid of rids) {
      const h = at(rid, n);
      if (h) hits.push({ rid, ...h });
      else for (let k = 1; k <= 7; k++) { const f = at(rid, n + k); if (f && f.lv >= 2) { soon.push({ rid, k, ...f }); break; } }
    }
    const sale = n >= day(DATA.SALE[0]) && n <= day(DATA.SALE[1]);
    const max = hits.reduce((m, h) => Math.max(m, h.lv), 0);
    return { hits, soon, sale, max, us: usSet.has(n), weekend: isWeekend(n) };
  }

  function runs(rid, w) {
    return (w.regions[rid] || []).map(([a, b, k, note]) => ({ a: day(a), b: day(b), lv: lvOf(k), note })).sort((x, y) => x.a - y.a);
  }

  // iCalendar (RFC 5545)
  function ics(rids) {
    const esc = s => String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
    const enc = new TextEncoder();
    const fold = line => { const out = []; let cur = '', bytes = 0;
      for (const ch of line) { const b = enc.encode(ch).length; if (bytes + b > 74) { out.push(cur); cur = ' '; bytes = 1; } cur += ch; bytes += b; }
      out.push(cur); return out.join('\r\n'); };
    const d8 = n => iso(n).replace(/-/g, '');
    const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Vizhaa India L10n Program Planner//Prototype 2027//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'X-WR-CALNAME:Vizhaa India L10n holidays 2027 (prototype)'];
    for (const rid of rids) {
      const r = DATA.REGIONS.find(x => x.id === rid);
      for (const w of DATA.WINDOWS) for (const run of runs(rid, w)) {
        if (!run.lv) continue;
        L.push('BEGIN:VEVENT', `UID:${w.id}-${rid}-${d8(run.a)}@indic-festival-planner`, 'DTSTAMP:20261205T000000Z',
          `DTSTART;VALUE=DATE:${d8(run.a)}`, `DTEND;VALUE=DATE:${d8(run.b + 1)}`,
          fold(`SUMMARY:${esc(`[Prototype] ${w.name} · ${r.name} · ${LNAME[run.lv]}`)}`),
          fold(`DESCRIPTION:${esc(`${run.note}. ${LNAME[run.lv]} (${RISK[run.lv]} risk). Language: ${r.langName} (${r.lang}). Source: ${DATA.SOURCES[r.src].name}. Last verified ${DATA.VERIFIED}. Prototype data: check before relying on it.`)}`),
          'TRANSP:TRANSPARENT', 'END:VEVENT');
      }
    }
    L.push('END:VCALENDAR');
    return L.join('\r\n') + '\r\n';
  }

  root.IFP = { MAXL, day, iso, dow, isWeekend, at, capacity, usCap, regular, backward, backwardAuto, campaignAsset, campaignAuto, check, runs, ics, peakOf, effort, setOpt, opts, LNAME, RISK, closures };
})(typeof window !== 'undefined' ? window : globalThis);
