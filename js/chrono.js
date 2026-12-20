// 日付の並べ直し：あとから差し込んだ場面（call）を、場面の中で日付の順に並べる
// ・動かすのは call の段だけ。もとの場面の段は動かさない
// ・その場面が使う旗（flags）を書き換える段より前には動かさない
(function chronoSort() {
  const MON = s => { const m = /(\d{1,2})月(\d{1,2})日（/.exec(s || ""); return m ? (+m[1] >= 5 ? 0 : 1000) + +m[1] * 40 + +m[2] : null; };
  const strDate = st => {
    if (typeof st.date === "string") return st.date;
    if (typeof st.date === "function") { const m = /"(\d{1,2}月\d{1,2}日（.）)/.exec(st.date.toString()); return m ? m[1] : null; }
    if (st.event && typeof st.event === "object" && /^\d{1,2}月\d{1,2}日（/.test(st.event.cap || "")) return st.event.cap;
    if (st.ch6 && typeof st.ch6 === "object" && /^20\d\d\/\d\d\/\d\d/.test(st.ch6.date || "")) { const [, m, d] = /^20\d\d\/(\d\d)\/(\d\d)/.exec(st.ch6.date); return `${+m}月${+d}日（`; }
    return null;
  };
  const memo = {};
  const firstDate = (n, seen = new Set()) => {
    if (n in memo) return memo[n];
    if (seen.has(n) || !STORY[n]) return null; seen.add(n);
    let r = null;
    for (const st of STORY[n]) {
      const d = MON(strDate(st)); if (d !== null) { r = d; break; }
      if (typeof st.call === "string" && !st.when) { const c = firstDate(st.call, seen); if (c !== null) { r = c; break; } }
    }
    return (memo[n] = r);
  };
  const srcOf = x => { try { return typeof x === "function" ? x.toString() : JSON.stringify(x) || ""; } catch (e) { return ""; } };
  const flagsUsed = (st) => {
    const s = srcOf(st.when) + (typeof st.call === "string" ? (STORY[st.call] || []).map(x => srcOf(x.when) + srcOf(x.t) + srcOf(x.if)).join(" ") : "");
    const out = new Set();
    for (const m of s.matchAll(/flags\.(\w+)|fl\("(\w+)"|f\.(\w+)/g)) out.add(m[1] || m[2] || m[3]);
    for (const m of s.matchAll(/\b(route|pmKey|isLeader|onRoute|okadaPM|ozPM|hatoWorld|gov)\b/g)) out.add("route").add("pmKey").add("leaderName");
    return out;
  };
  const writes = (st) => {
    const out = new Set();
    const addObj = o => { if (o && typeof o === "object") Object.keys(o).forEach(k => out.add(k)); };
    addObj(st.set);
    if (typeof st.set === "function") for (const m of st.set.toString().matchAll(/(\w+):/g)) out.add(m[1]);
    if (st.choice) st.choice.forEach(o => { addObj(o.set); if (typeof o.set === "function") for (const m of o.set.toString().matchAll(/(\w+):/g)) out.add(m[1]); if (o.run) for (const m of o.run.toString().matchAll(/flags\.(\w+)\s*=/g)) out.add(m[1]); });
    if (st.run) for (const m of st.run.toString().matchAll(/flags\.(\w+)\s*=|setRole/g)) out.add(m[1] || "route");
    if (st.timeout) addObj(st.timeout.set);
    if (st.ring || st.vote || st.pick || st.allocate) out.add("*");
    if (st.choice && st.choice.some(o => o.go)) out.add("*");
    if (typeof st.call === "string") { const sub = STORY[st.call] || []; sub.forEach(x => writes(x).forEach(k => out.add(k))); }
    return out;
  };
  const isBarrier = st => st.go || st.if || st.ending || st.summary || st.paper;
  let moved = 0;
  // 後ろへ：場面の日付が、あとに続くもとの段の日付より後なら、その段のまとまりのあとへ
  const own = st => MON(strDate(st));
  for (const [name, a] of Object.entries(STORY)) {
    if (!Array.isArray(a) || a.length < 3) continue;
    for (let i = a.length - 1; i >= 0; i--) {
      const st = a[i]; if (typeof st.call !== "string") continue;
      const dc = firstDate(st.call); if (dc === null) continue;
      let lastOk = -1;
      for (let j = i + 1; j < a.length; j++) {
        if (isBarrier(a[j])) break;
        if (typeof a[j].call === "string") continue;
        const d = own(a[j]); if (d === null) continue;
        if (d < dc) lastOk = j; else break;
      }
      if (lastOk < 0) continue;
      let k = lastOk + 1;
      while (k < a.length && !isBarrier(a[k]) && typeof a[k].call !== "string" && own(a[k]) === null) k++;
      // 間の段が、この場面の書き換える旗を読んでいたら動かさない
      const w = writes(st);
      const mid = a.slice(i + 1, k).map(x => srcOf(x.when) + srcOf(x.t) + srcOf(x.choice) + srcOf(x.news)).join(" ");
      if (w.has("*") && /flags|fl\(/.test(mid)) continue;
      if ([...w].some(f => new RegExp("flags\\." + f + "\\b|fl\\(\"" + f + "\"").test(mid))) continue;
      a.splice(i, 1); a.splice(k - 1, 0, st); moved++;
    }
  }
  for (const [name, a] of Object.entries(STORY)) {
    if (!Array.isArray(a) || a.length < 3) continue;
    for (let pass = 0; pass < 3; pass++) {
      let changed = false;
      for (let i = 0; i < a.length; i++) {
        const st = a[i];
        if (typeof st.call !== "string") continue;
        const dc = firstDate(st.call); if (dc === null) continue;
        // 直前までの最大の日付
        let maxBefore = -1;
        for (let j = 0; j < i; j++) { const d = MON(strDate(a[j])) ?? (typeof a[j].call === "string" ? firstDate(a[j].call) : null); if (d !== null && d > maxBefore) maxBefore = d; }
        if (maxBefore <= dc) continue;
        // 依存の床：この場面が使う旗を書き換える段の直後より前には動かさない
        const need = flagsUsed(st);
        let floor = 0;
        for (let j = i - 1; j >= 0; j--) {
          if (isBarrier(a[j])) { floor = j + 1; break; }
          const w = writes(a[j]);
          if (w.has("*") || [...w].some(k => need.has(k))) { floor = j + 1; break; }
        }
        // 目標：床より後で、日付が dc より後の最初の段の前
        let target = -1;
        for (let j = floor; j < i; j++) { const d = MON(strDate(a[j])) ?? (typeof a[j].call === "string" && j !== i ? firstDate(a[j].call) : null); if (d !== null && d > dc) { target = j; break; } }
        if (target < 0 || target >= i) continue;
        a.splice(i, 1); a.splice(target, 0, st); moved++; changed = true;
      }
      if (!changed) break;
    }
  }
  if (typeof console !== "undefined" && typeof window === "undefined") CHRONO_MOVED = moved;
})();
