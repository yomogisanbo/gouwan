// 日付と流れの食い違いを直す（2009年〜2010年の全体）
(function fixFlow() {
  const W = "日月火水木金土";
  const move = (scene, pred, beforePred, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(pred); if (i < 0) return; const [st] = a.splice(i, 1); const j = a.findIndex(beforePred); if (j < 0) { a.splice(i, 0, st); return; } a.splice(after ? j + 1 : j, 0, st); };
  const dateIs = re => st => typeof st.date === "string" && re.test(st.date);

  // 都議選の翌日（7月13日）の段を、開票のすぐあとへ
  move("t2_togisen", dateIs(/^7月13日/), st => st.call === "xL_coup", false);
  // 鳩山代表の故人献金（6月30日）は、都議選（7月）の前の場面に
  { const a = STORY.t2_kaisan, i = a.findIndex(st => st.call === "rn_kojin"); if (i >= 0) { const [st] = a.splice(i, 1); STORY.t2_togisen.unshift(st); } }
  // 2009年　衆院選の後の人事の夜（9月12日）と岡田代表の幹事長の話（9月14日）は、9月9日の段のあとへ
  for (const c of ["x4_cabinet", "xO_sg"]) move("t4_dep", st => st.call === c, dateIs(/^9月15日/), false);
  // 新党の動き（4月10日）は、3月下旬の場面のあとへ
  { const i = STORY.t8_start.findIndex(st => st.call === "x8_newparties"); if (i >= 0) { const [st] = STORY.t8_start.splice(i, 1); const k = STORY.t8_kensin, j = k.findIndex(st => st.call === "bf_abroad"); k.splice(j >= 0 ? j : 0, 0, st); } }
  // 小沢総理の訪米（4月30日）は5月の最初に、不信任案（5月14日）は国会法の場面のあとへ
  { const a = STORY.t8_may, i = a.findIndex(st => st.call === "xP_dc"); if (i >= 0) { const [st] = a.splice(i, 1); a.unshift(st); } }
  // 陳情の列（11月27日）と、トラスト・ミーの夜（11月13日）は、仕分けの場面の中へ
  { const i = STORY.t5_sg.findIndex(st => st.call === "x5_chinjo"); if (i >= 0) { const [st] = STORY.t5_sg.splice(i, 1); const a = STORY.t5_shiwake, j = a.findIndex(s => s.call === "rn_renho"); a.splice(j >= 0 ? j + 1 : a.length - 3, 0, st); } }
  move("t5_shiwake", st => st.call === "x5_chinjo", st => st.paper !== undefined, false);
  move("t7_taikai", st => st.call === "m7", st => st.call === "xP_shisei", true);
  move("t5_shiwake", st => st.call === "hf_trust", st => st.call === "rn_renho", false);
  // 大連立の世界では、谷垣総裁は野党として追及しない
  STORY.t5_pm.forEach(st => { if (st.ch6 && typeof st.ch6 === "object" && /谷垣総裁が小沢首相を追及/.test(st.ch6.title)) { const w = st.when; st.when = G => (!w || w(G)) && !G.flags.grand09; } });
  { const a = STORY.t8_may, i = a.findIndex(st => st.call === "v_noconf"), e = a.findIndex(st => st.ending !== undefined && /noconf/.test(String(st.when)));
    if (i >= 0 && e > i) { const end = a.splice(e, 1)[0], vc = a.splice(i, 1)[0]; const j = Math.max(a.findIndex(st => st.call === "p2_kokkai"), a.findIndex(st => st.call === "bf_package")); a.splice(j + 1, 0, vc, end); } }
  // 2009年　公明党との会談：自民党の離党組に電話をかけたあとなら9月8日
  { const st = STORY.t4_coal_kmt[0]; const d0 = st.date; st.date = G => G.flags.coalTotal !== undefined ? "9月8日（火）21時00分　都内の料亭" : d0; }
  // 2010年　首相の退陣会見：参院選のあとなら7月12日
  { const st = STORY.t9_pm_resign[0]; const d0 = st.date; st.date = G => G.flags.sangiin ? "7月12日（月）18時00分　首相官邸　記者会見室" : d0; }

  // 2009年12月　菅首相の普天間（12月11日）と、無役の勉強会（12月3日）
  { const a = STORY.t6_start; const j = a.findIndex(st => st.call === "x6_kunaicho" || (typeof st.date === "string" && /^12月1[45]日/.test(st.date))); if (j >= 0) a.splice(j, 0, { when: G => route(G) !== "pm" && pmKey(G) === "kan" && !G.flags.coupDone, call: "kn_futenma" }); }
  move("t6_start", st => st.call === "xF_study", st => st.event && /^12月10日/.test(st.event.cap || ""), false);

  // ─── 2010年5月末：社民党がもういない／もともといない世界、普天間の結論が辺野古でない世界 ───
  const noSdp = G => G.flags.coalition3 === false || G.flags.sdpLeft09;
  const may = STORY.t8_may;
  may.forEach(st => {
    if (typeof st.news === "function") { const old = st.news; st.news = G => { const n = old(G); return noSdp(G) && Array.isArray(n) ? n.filter(a => !/^社民党(が連立離脱|、連立にとどまる)/.test(a.h)) : n; }; }
    if (typeof st.ch6 === "function" && /社民党、連立離脱を正式決定/.test(st.ch6.toString())) { const old = st.ch6; st.ch6 = G => {
      if (!noSdp(G)) return old(G);
      const delay = G.flags.futenma === "delay", guam = G.flags.abroadOK;
      return { board: "news", title: delay ? "【普天間】日米の共同声明、見送り　米側が協議打ち切り　★700" : guam ? "【普天間】海兵隊のグアム移転で日米が共同声明　★900" : "【普天間】辺野古移設で日米が共同声明　★500", date: "2010/05/28(金)", time: "23:00", posts: pad([
        delay ? "アメリカ完全に怒ってる" : guam ? "マジでグアムに移るのかよ" : "結局辺野古かよ", delay ? "1年延ばして何が変わるんだ" : guam ? "剛腕すげえ" : "この半年なんだったんだ", "テレビは沖縄の声ばっかり流す", "東都テレビの手のひら返し", G.flags.sdpLeft09 ? "社民はとっくにいないしな" : "社民と組まなかったのは正解",
        "麻生さんなら最初から揉めてない", "閣下カムバック", "参院選どうなる", "メシウマ", "（ ´_ゝ`）ﾌｰﾝ",
      ], true) };
    }; }
  });
  { const old = PAPERS.t8; PAPERS.t8 = G => {
      const p = old(G), f = G.flags;
      if (f.futenma === "delay") { p.hlSub = "日米の共同声明、見送り"; p.cap = "移設の結論が先に延びた普天間飛行場＝沖縄県宜野湾市"; p.body[0] = "首相が普天間飛行場の移設の結論を1年延ばすと表明したことを受け、米政府は協議を打ち切り、28日に予定されていた日米の共同声明は見送られた。"; }
      else if (f.abroadOK) { p.hlSub = "海兵隊のグアム移転で日米合意"; p.cap = "海兵隊の主力が移ることになった普天間飛行場＝沖縄県宜野湾市"; p.body[0] = "日米両政府は28日、普天間飛行場の海兵隊の主力をグアムに移すことを柱とする共同声明を発表した。"; }
      if (noSdp(f.coalition3 === undefined ? G : G)) {
        p.hl = f.futenma === "delay" ? "普天間、結論持ち越し" : f.abroadOK ? "普天間、グアム移転へ" : "普天間、辺野古で決着";
        p.body[0] = p.body[0].replace(/社民党は30日.*$/, "") + (f.sdpLeft09 ? "社民党は、昨年12月に連立を離れている。" : "");
      }
      return p;
  }; }

  // ─── 日付の記録と、前の場面の翌日に置く場面 ───
  const parse = s => { const m = /^(\d{1,2})月(\d{1,2})日/.exec(s || ""); return m ? [+m[1], +m[2]] : null; };
  var nextDay = (G, time, place) => {
    const p = parse(G && G._lastDate); if (!p) return null;
    const y = (G._year || 2009) + (p[0] < 5 && (G._year || 2009) === 2009 && G.flags.t6Done ? 1 : 0);
    const d = new Date(y, p[0] - 1, p[1] + 1);
    return `${d.getMonth() + 1}月${d.getDate()}日（${W[d.getDay()]}）${time}　${place}`;
  };
  // 幹事長室の朝（m2〜m8）と、選挙中の横浜駅：前の場面の翌日にする
  const floaters = ["m2", "m3", "m4", "m5", "m6", "m7", "m8", "xL_heckle"];
  for (const n of floaters) {
    const a = STORY[n]; if (!a) continue;
    const st = a.find(s => s.date); if (!st) continue;
    const d0 = st.date;
    st.date = G => {
      const orig = typeof d0 === "function" ? d0(G) : d0;
      const m = /^\d{1,2}月\d{1,2}日（.）(\d{1,2}時\d{2}分)　(.+)$/.exec(orig || "");
      const lp = parse(G && G._lastDate), op = parse(orig);
      if (!m || !lp || !op) return orig;
      const lv = (lp[0] >= 5 ? 0 : 1000) + lp[0] * 40 + lp[1], ov = (op[0] >= 5 ? 0 : 1000) + op[0] * 40 + op[1];
      return ov > lv ? orig : (nextDay(G, m[1], m[2]) || orig);
    };
  }
  // すべての日付と章の年を記録する
  for (const a of Object.values(STORY)) for (const st of a) {
    if (st.date !== undefined) { const d0 = st.date; st.date = G => { const d = typeof d0 === "function" ? d0(G) : d0; if (G && typeof d === "string") G._lastDate = d; return d; }; }
    if (st.chapter !== undefined) { const c0 = st.chapter; st.chapter = G => { const c = typeof c0 === "function" ? c0(G) : c0; if (G && c && /^(20\d\d)年/.test(c.date || "")) G._year = +c.date.slice(0, 4); return c; }; }
  }
})();
