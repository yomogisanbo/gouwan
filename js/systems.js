// ─── ゲーム全体にまたがる仕組み：約束と、密約の漏れ ───
// エンジンとシミュレーターの両方から使う。画面には触らない。

// ── 約束 ──
// PROMISES[id] = { to: "相手のキー"（なければ国民）, text: "約束の中身", made: G => 約束したか, state: G => "kept" | "broken" | "open", due: 判定するターン }
// 判定は、各ターンの終わりに行う。due のターンを過ぎても "open" のままなら、破ったことになる。
// due のない約束は、最後まで "open" のままなら「果たせなかった」として残る。
const PROMISES = {
  chiba_autumn: { to: "chiba", text: "「秋には、いい知らせを持って帰る」",
    made: G => !!G.flags.chibaPromise, state: G => !G.flags.seats ? "open" : G.flags.seats.dpj >= 241 || G.flags.route === "pm" ? "kept" : "broken", due: 4 },
  sdp_yield: { to: "fukushima", text: G => G.flags.sdpYield === "all" ? "社民党が求める選挙区を、すべて譲る" : "沖縄の選挙区を、社民党に譲る",
    made: G => ["all", "some"].includes(G.flags.sdpYield), state: G => "kept", due: 2 },
  pnp_postal: { to: "kamei", text: "郵政の見直しを、政権の約束にする",
    made: G => !!G.flags.pnpPostal, state: G => G.flags.postalClause || (G.flags.route === "pm" && G.flags.coalition3) ? "kept" : G.flags.t4Done ? "broken" : "open", due: 4 },
  rengo_haken: { to: null, toName: "連合", text: "政権をとったら、労働者派遣の見直しを必ずやる",
    made: G => !!G.flags.rengoPromise, state: G => G.flags.t4Done ? "kept" : "open", due: 5 },
  ldp_defector: { to: null, toName: "自民党を出た議員たち", text: "次の総選挙でも、その選挙区には民主党の候補を立てない",
    made: G => !!G.flags.ldpDefectorPromise, state: G => G.flags.defectorBetrayed ? "broken" : "open" },
  kmt_secret: { to: "yamaguchi", text: G => G.flags.kmtDeal === "election" ? "（密約）来年の参院選で、公明党の候補がいる選挙区に、民主党は候補を立てない" : "（密約）衆院の比例代表の定数削減を、見送る",
    made: G => !!G.flags.kmtSecret, state: G => G.flags.kmtBroken ? "broken" : G.flags.kmtCoop ? "kept" : "open" },
  manifesto_gas: { to: null, toName: "国民（マニフェスト）", text: "ガソリン税の暫定税率を廃止する",
    made: G => !!G.flags.seats && G.flags.seats.dpj > G.flags.seats.ldp, state: G => G.flags.gasTax === "abolish" ? "kept" : G.flags.gasTax === "keep" ? "broken" : "open", due: 6 },
  manifesto_child: { to: null, toName: "国民（マニフェスト）", text: "子ども手当を、所得制限なしで支給する",
    made: G => !!G.flags.seats && G.flags.seats.dpj > G.flags.seats.ldp, state: G => G.flags.childCap === false ? "kept" : G.flags.childCap === true ? "broken" : "open", due: 6 },
  explain: { to: null, toName: "国民", text: "「捜査には協力し、国民の皆さんに一つずつ説明する」",
    made: G => G.flags.t7Stance === "explain", state: G => G.flags.t7Press ? "kept" : "broken", due: 7 },
  sdp_okinawa: { to: "fukushima", text: "沖縄との協議の場を、政府につくらせる",
    made: G => !!G.flags.sdpStay, state: G => "kept", due: 8 },
};
const pval = (x, G) => typeof x === "function" ? x(G) : x;
function promiseStatus(G, id) {
  const p = PROMISES[id];
  if (!p || !p.made(G)) return null;
  return (G.promiseDone || {})[id] || "open";
}
function promiseList(G) {
  return Object.keys(PROMISES).map(id => ({ id, p: PROMISES[id], status: promiseStatus(G, id) })).filter(x => x.status);
}
function promiseCount(G, status) { return promiseList(G).filter(x => x.status === status).length; }
function settlePromises(G, turn) {
  const done = G.promiseDone || (G.promiseDone = {}), out = [];
  for (const [id, p] of Object.entries(PROMISES)) {
    if (done[id] || !p.made(G)) continue;
    let st = p.state(G);
    if (st === "open") { if (!p.due || p.due > turn) continue; st = "broken"; }
    done[id] = st;
    const d = st === "kept" ? 1 : -3;
    if (p.to) G.rel[p.to] = Math.max(-10, Math.min(10, (G.rel[p.to] || 0) + d));
    if (!p.to && st === "broken") G.stats.sup = Math.max(0, G.stats.sup - (id.startsWith("manifesto") ? 1 : 2));
    out.push({ id, p, status: st });
  }
  return out;
}

// ── 密約の漏れ ──
// 表に出ていない取引は、ターンの終わりに週刊誌に漏れることがある。世論が低いほど漏れやすい。
const SECRETS = {
  kmt: { made: G => !!G.flags.kmtSecret, rate: G => 0.12 + (G.stats.sup < 30 ? 0.06 : 0) + (G.flags.kmtBroken ? 0.2 : 0),
    fx: { sup: -3, rel_yamaguchi: -2, coal: -2, prs: 2 },
    news: G => [ { o: "bunsho", h: "首相と公明党代表、ホテルの一室の「密約」", s: "昨年9月の首班指名の直前、小沢氏と公明党の山口代表が都内のホテルで会っていた。公明党が白票を投じた裏に、" + (G.flags.kmtDeal === "election" ? "参院選の選挙区をめぐる約束があった" : "比例定数をめぐる約束があった") + "と、複数の関係者が証言する。", p: "ph_kantei" },
      { o: "yamato", h: "密室の取引で政権をつくったのか", s: "事実なら、首班指名は国民の知らないところで決まったことになる。首相は国会で説明すべきだ。", ed: true } ] },
  defector: { made: G => !!G.flags.ldpDefectorPromise, rate: G => 0.08,
    fx: { sup: -1, grp: -2 },
    news: G => [ { o: "bunsho", h: "離党組に約束された「選挙区の空白」", s: "自民党を離れて政権に加わった議員の選挙区に、民主党は候補を立てない。地元の民主党の県連からは、「頭越しの約束だ」と怒りの声が上がる。", p: "ph_hq" } ] },
};
function leakStep(G, turn) {
  const leaked = G.flags.leaked || (G.flags.leaked = []), out = [];
  if (turn < 5) return out;
  for (const [id, s] of Object.entries(SECRETS)) {
    if (leaked.includes(id) || !s.made(G)) continue;
    if (Math.random() < s.rate(G)) { leaked.push(id); out.push({ id, s }); }
  }
  return out;
}

// ── ターンの終わりにまとめて回す ──
function turnEnd(G, turn) {
  const leaks = leakStep(G, turn);
  const promises = settlePromises(G, turn);
  const econ = econStep(G, turn);
  return { leaks, promises, econ };
}

// ── 議席（勢力図）──
// 衆院は2009年の公示前、参院は2009年夏の目安から始め、選挙や離党で動く
const PARTY = {
  dpj: { name: "民主党", color: "#c0392b" }, ldp: { name: "自民党", color: "#2c5aa0" }, kmt: { name: "公明党", color: "#d4a017" },
  jcp: { name: "共産党", color: "#7a3b8f" }, sdp: { name: "社民党", color: "#1f8a70" }, pnp: { name: "国民新党", color: "#8a5a2b" },
  minna: { name: "みんなの党", color: "#e67e22" }, newp: { name: "小沢新党", color: "#6d1f1f" }, defect: { name: "自民離党組", color: "#5d7fa6" },
  other: { name: "その他・無所属", color: "#777" },
};
function initSeats(G) {
  if (G.seatsState) return G.seatsState;
  G.seatsState = {
    shu: { ldp: 300, dpj: 115, kmt: 31, jcp: 9, sdp: 7, pnp: 4, minna: 4, other: 10 },          // 2009年の公示前（定数480、欠員を含む）
    san: { dpj: 118, ldp: 82, kmt: 21, jcp: 7, sdp: 5, pnp: 5, other: 4 },                    // 2009年夏の目安（定数242）
    note: "2009年5月　衆院は解散前、参院は2007年の参院選のあと",
  };
  return G.seatsState;
}
function seatsAfterElection(G) {   // 2009年8月30日
  const s = initSeats(G), e = G.flags.seats;
  s.shu = { dpj: e.dpj, ldp: e.ldp, kmt: e.kmt, jcp: e.jcp, sdp: e.sdp, pnp: e.pnp, minna: e.minna, other: e.other };
  s.note = "2009年8月30日の総選挙のあと";
}
function seatsDefect(G, n) {        // 自民党からの離党者
  const s = initSeats(G); n = Math.min(n, s.shu.ldp);
  s.shu.ldp -= n; s.shu.defect = (s.shu.defect || 0) + n;
  s.note = "2009年9月　自民党から離党者";
}
function seatsSplit(G, n) {         // 小沢新党
  const s = initSeats(G), sh = Math.round(n * 0.8), sa = n - sh;
  s.shu.dpj -= sh; s.san.dpj -= sa; s.shu.newp = sh; s.san.newp = sa;
  s.note = "2010年6月　小沢氏が民主党を離党";
}
function seatsSangiin(G) {          // 2010年7月11日
  const s = initSeats(G), r = G.flags.sangiin;
  s.san = { dpj: 62 + r.dpj - (s.san.newp || 0), ldp: 33 + r.ldp, kmt: 19, minna: 11, jcp: 6, sdp: 4, pnp: 3, other: 0 };
  if (s.san.newp) s.san.newp = s.san.newp;
  s.san.other = 242 - Object.entries(s.san).filter(([k]) => k !== "other").reduce((a, [, v]) => a + v, 0);
  s.note = "2010年7月11日の参院選のあと";
}
// 与党の組み合わせ
function rulingParties(G) {
  const f = G.flags;
  if (!f.t4Done) return ["ldp", "kmt"];
  const r = ["dpj"];
  if (f.coalition3 !== false && !(f.sdpStay === false && f.t8Done)) r.push("sdp");
  if (f.coalition3 !== false) r.push("pnp");
  if (f.coalTotal && f.coalGain) r.push("defect");
  return r;
}
function seatBar(house, seats, total, ruling) {
  const order = Object.keys(PARTY).filter(k => seats[k] > 0);
  const rs = order.filter(k => ruling.includes(k)).reduce((a, k) => a + seats[k], 0);
  const need = Math.floor(total / 2) + 1;
  return `<div class="seatbox"><div class="seathead"><b>${house}</b><span>定数${total}　過半数${need}</span></div>
    <div class="seatbar">${order.map(k => `<i style="width:${seats[k] / total * 100}%;background:${PARTY[k].color}" title="${PARTY[k].name} ${seats[k]}"></i>`).join("")}<em style="left:${need / total * 100}%"></em></div>
    <table class="seattbl">${order.map(k => `<tr class="${ruling.includes(k) ? "rul" : ""}"><td><i style="background:${PARTY[k].color}"></i>${PARTY[k].name}</td><td>${seats[k]}</td></tr>`).join("")}
    <tr class="sum"><td>与党の合計</td><td>${rs}${rs >= need ? "（過半数）" : "（過半数に届かない）"}</td></tr></table></div>`;
}
function powerBody(G) {
  if (!G) return `<p class="dnote">ゲームを始めると、ここに勢力図が出ます。</p>`;
  const f = G.flags, s = initSeats(G), ruling = rulingParties(G);
  const pm = !f.t4Done ? "麻生太郎（自民党）" : f.route === "pm" ? "小沢一郎（民主党）" : (PM_FULL[pmKey(G)] || "鳩山由紀夫") + "（民主党）";
  const dpjLead = f.route === "pm" || f.route === "leader" ? "小沢一郎" : (f.pmKey === "kan" ? "菅直人" : f.leaderName === "okada" ? "岡田克也" : "鳩山由紀夫");
  const rows = [
    ["内閣総理大臣", pm],
    ["民主党代表", f.route === "newparty" ? "（小沢氏は離党）" : dpjLead],
    ["民主党幹事長", f.route === "sg" ? "小沢一郎" : f.sgKey ? CHARS[f.sgKey].name : f.t4Done ? "―" : f.leaderName === "okada" ? "鳩山由紀夫" : f.leaderName ? "岡田克也" : "鳩山由紀夫"],
    ["小沢一郎", val(CHARS.ozawa.role)],
    ["自民党総裁", f.t4Done ? "谷垣禎一" : "麻生太郎"],
    ["公明党代表", f.t4Done ? "山口那津男" : "太田昭宏"],
    ["与党", ruling.map(k => PARTY[k].name).join("・")],
  ];
  return `<h4 class="dgrp">主な顔ぶれ</h4><table class="roster">${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>
    <h4 class="dgrp">議席</h4><p class="dnote">${s.note}。数字はゲームの展開で変わる。</p>
    ${seatBar("衆議院", s.shu, 480, ruling)}${seatBar("参議院", s.san, 242, ruling)}
    <h4 class="dgrp">小沢グループ</h4><p class="dnote">いまの人数：${G.stats.grp}人。衆院の一新会を中心に、参院議員を含む。</p>`;
}

// ── 経済指標（2009〜2010年の実際の動きを基準に、政権の選択で少し動く）──
const ECON_BASE = [ // ターンの終わりの時点の目安
  { t: 1, nikkei: 9350, yen: 96.5, job: 5.0 }, { t: 2, nikkei: 9600, yen: 94.5, job: 5.6 }, { t: 3, nikkei: 10490, yen: 93.0, job: 5.5 },
  { t: 4, nikkei: 10130, yen: 90.5, job: 5.3 }, { t: 5, nikkei: 9350, yen: 88.5, job: 5.2 }, { t: 6, nikkei: 10550, yen: 92.0, job: 5.2 },
  { t: 7, nikkei: 10200, yen: 89.5, job: 4.9 }, { t: 8, nikkei: 9770, yen: 91.5, job: 5.2 }, { t: 9, nikkei: 9550, yen: 87.5, job: 5.2 }, { t: 10, nikkei: 9300, yen: 84.0, job: 5.1 },
];
function econStep(G, turn) {
  const b = ECON_BASE.find(x => x.t === turn); if (!b) return null;
  const f = G.flags, e = G.econ || (G.econ = { hist: [] });
  let dn = 0, dy = 0, dj = 0;
  if (f.gasTax === "abolish") { dn -= 120; dy += 0.6; }
  if (f.gasTax === "keep" && turn >= 6) dn += 60;
  if (f.shiwake === "no" && turn >= 5) dn += 40;
  if (f.sangiin && f.sangiin.nejire) dn -= 150;
  if (f.route === "pm" && turn >= 4) dn -= 80 + G.stats.prs * 5;
  if (f.route === "newparty") dn -= 200;
  dn += (G.stats.exe - 10) * 25; dj -= (G.stats.exe - 10) * 0.02;
  const cur = { nikkei: Math.round((b.nikkei + dn) / 10) * 10, yen: Math.round((b.yen + dy) * 10) / 10, job: Math.round((b.job + dj) * 10) / 10 };
  if (e.cur) e.hist.push(e.cur);
  e.cur = cur;
  return cur;
}
function econTable(G) {
  const e = G && G.econ; if (!e || !e.cur) return "";
  const p = e.hist[e.hist.length - 1];
  const d = (k, fx) => p ? `<small class="ediff">${e.cur[k] > p[k] ? "▲" : e.cur[k] < p[k] ? "▼" : "→"}${Math.abs(e.cur[k] - p[k]).toFixed(fx)}</small>` : "";
  return `<table class="econ"><tr><td>日経平均株価</td><td>${e.cur.nikkei.toLocaleString()}円 ${d("nikkei", 0)}</td></tr>
    <tr><td>円相場（1ドル）</td><td>${e.cur.yen.toFixed(1)}円 ${d("yen", 1)}</td></tr><tr><td>完全失業率</td><td>${e.cur.job.toFixed(1)}％ ${d("job", 1)}</td></tr></table>`;
}

// ── 成立した法律 ──
function addLawG(G, name) { G.laws = G.laws || []; if (name && !G.laws.includes(name)) { G.laws.push(name); return true; } return false; }
