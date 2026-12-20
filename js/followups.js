// 普天間と当時の話題の場面で選んだことを、そのあとの展開に響かせる（2009年〜2010年）
const FA = "akatsuki", FM = "minpo", FY = "yamato", FT = "tohto", FB = "bunsho", FK = "yukan";

Object.assign(STORY, {

// ─── 2009年12月　年内に辺野古で決めた（小沢総理）→ 社民党はこの時点で連立を離れる ───
fu_sdp09: [
  { t: "12月17日。\n社民党は、常任幹事会で、連立政権からの離脱を決めた。\n福島瑞穂は、消費者・少子化担当大臣の辞表を出した。" },
  { run: G => { G.flags.sdpLeft09 = true; G.flags.sdpStay = false; setRole(G, "fukushima", "社民党党首"); } },
  { news: [ { o: FT, h: "社民党が連立離脱　普天間の辺野古決着に反発", s: "社民党は17日、小沢首相が普天間飛行場の移設先を辺野古に決めたことに反発し、連立政権から離脱することを決めた。参院では与党が過半数を割り込む。", p: "ph_meeting" }, { o: FY, h: "社民離脱は日米同盟を守った代償だ", s: "安全保障で相いれない党と組んでいたこと自体が無理だった。首相の決断を評価する。", ed: true }, { o: FM, h: "沖縄の声を切り捨てた決断", s: "連立の相手を失ってまで急いだ決着は、沖縄の人々の目にどう映ったか。", ed: true } ] },
  { ch6: { board: "news", title: "【政治】社民党、連立離脱を決定　小沢首相の辺野古決着に反発　★600", date: "2009/12/17(木)", time: "19:00", posts: pad([
    "みずぽ、ついに離脱", "剛腕、社民を切り捨て", "これは小沢を見直した", ">>3\n辺野古に決めたのは評価できる", "参院どうすんの",
    "テレビは福島さんの涙を流しまくり", "東都テレビ、社民の味方", "麻生さんの頃と同じ結論になっただけ", "でも決めたのは偉い", "閣下カムバック",
    "ねじれ国会の予感", "来年の参院選、社民どうなる", "メシウマ", "（ ´_ゝ`）ﾌｰﾝ",
  ], true) } },
],

// ─── 2010年3月8日　すでに辺野古で決めていた場合の普天間の判断 ───
fu_t8_decided: [
  { t: "辺野古は、去年の暮れに決めていた。\n残っているのは、沖縄に、どう向き合うかだけだ。" },
  { choice: [
    { t: "辺野古のまま、沖縄に大型の振興策を約束する", fx: { exe: 1 }, set: { futenma: "package" } },
    { t: "辺野古のまま、粛々と進める", fx: { exe: 2, coal: -1 }, set: { futenma: "henoko" } },
  ]},
],

// ─── 鳩山首相の退陣（2010年6月1日）で、これまでの言葉を振り返る ───
fu_hato_last: [
  { who: "hatoyama", t: G => {
      const f = G.flags, a = [];
      if (f.hf0719 === "warn") a.push("「選挙の言葉と政権の約束は違う」と、あの夏に小沢さんに言われたのに");
      else if (f.hf0719 === "back") a.push("「最低でも県外」と言ったとき、小沢さんは背中を押してくれたのに");
      if (f.hfFukuan === "stop") a.push("腹案のことも、小沢さんは止めてくれた");
      else if (f.hfFukuan === "go") a.push("腹案なんて、言わなければよかった");
      if (f.hfFire === "keep") a.push("福島さんを罷免しなかったことだけは、間違っていなかったと思いたい");
      return a.length ? a.join("。\n") + "。……すべて、私の言葉の重さが足りなかった。" : "……すべて、私の言葉の重さが足りなかった。";
  } },
],

// ─── 参院選の東京で蓮舫が最多の票（2010年7月11日、全員）───
fu_renho_vote: [
  { news: G => [ { o: FA, h: "蓮舫氏、東京選挙区で171万票　史上最多", s: "参院選の東京選挙区で、民主党の蓮舫氏が171万票あまりを獲得してトップ当選した。個人の得票としては史上最多となった。" + (G.flags.rnRenho === "praise" ? "事業仕分けを支持してきた小沢氏の評価も、党内で改めて語られている。" : "") } ] },
  { ch6: { board: "news", title: "【参院選】蓮舫、東京で171万票の史上最多　★400", date: "2010/07/11(日)", time: "23:50", posts: pad([
    "2位じゃダメなんですか→1位", "仕分けの女王、圧勝", "東京の有権者はテレビしか見てない", ">>3\nそれな", "171万票ってマジかよ",
    "テレビの露出が全て", "でも民主全体は大敗", "1位じゃなきゃダメだったんですね", "東京だけ別の国", "閣下カムバック",
  ], true) } },
],

});

(function hookFollowups() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };
  const ozPM = G => route(G) === "pm" && !G.flags.pm2010;

  // ① 年内に辺野古で決めた → 社民党は12月に離脱
  const d = STORY.oz_dec; d.splice(d.findIndex(st => st.ch6) + 1, 0, { when: G => G.flags.ozDecResult === "henoko09" && G.flags.coalition3 !== false, call: "fu_sdp09" });
  const oldRP = rulingParties;
  rulingParties = G => { const r = oldRP(G); return G.flags.sdpLeft09 ? r.filter(p => p !== "sdp") : r; };
  // 5月の社民党の場面は、もう離脱しているので出さない
  STORY.t8_may.forEach(st => { if (st.when && /coalition3 !== false/.test(st.when.toString())) { const w = st.when; st.when = G => w(G) && !G.flags.sdpLeft09; } });

  // ② 3月の普天間の判断：12月に辺野古で決めていれば、選択肢を絞る
  const t8 = STORY.t8_start, ci = t8.findIndex(st => st.choice && st.choice.some(o => o.set && o.set.futenma));
  if (ci >= 0) {
    { const w0 = t8[ci].when; t8[ci].when = G => (w0 ? w0(G) : true) && !(ozPM(G) && G.flags.ozDecResult === "henoko09"); }
    t8[ci].choice.forEach(o => { const w = o.if; o.if = G => (w ? w(G) : true) && !(ozPM(G) && G.flags.ozDecResult === "henoko09"); });
    t8.splice(ci, 0, { when: G => ozPM(G) && G.flags.ozDecResult === "henoko09", call: "fu_t8_decided" });
    // 選んだ方針と、夏の沖縄での言葉の食い違い
    t8.splice(ci + 2, 0,
      { when: G => ozPM(G) && G.flags.ozOki === "kengai" && ["henoko", "package"].includes(G.flags.futenma), fx: { sup: -2 }, news: [ { o: FY, h: "「最低でも県外」はどこへ行ったのか", s: "首相は、去年の夏に沖縄で「最低でも県外」と約束した。その言葉を、首相はどう説明するのか。", ed: true }, { o: FK, h: "小沢「最低でも県外」の大ウソ", s: "沖縄の集会の拍手は、何だったのか。県民の怒りが噴き出している。" } ] },
      { when: G => ozPM(G) && G.flags.ozOki === "kengai" && G.flags.futenma === "out", fx: { sup: 1, coal: 1 }, news: [ { o: FM, h: "首相は沖縄との約束を守れるか", s: "首相は、去年の夏の「最低でも県外」を貫こうとしている。結果が問われる。", ed: true } ] },
      { when: G => ozPM(G) && G.flags.ozOki === "gooi" && ["henoko", "package"].includes(G.flags.futenma), fx: { exe: 1 }, news: [ { o: FA, h: "首相、日米合意を軸に決着へ　選挙前の発言どおり", s: "首相は、総選挙前に沖縄で「日米の合意を尊重する」と述べており、その方針に沿った判断となる。" } ] },
    );
  }
  // 夏の沖縄で「国外も視野に」と言っていれば、国外移設の交渉に少し追い風
  const ab = STORY.bf_abroad && STORY.bf_abroad.find(st => st.run && /abroadOK = Math.random/.test(st.run.toString()));
  if (ab) { const old = ab.run; ab.run = G => { old(G); if (!G.flags.abroadOK && (G.flags.ozOki === "kokugai" || G.flags.ozOki === "kengai") && Math.random() < 0.08) G.flags.abroadOK = true; }; }

  // ③ 党首討論で「頭の中にある」と言った → 決めた先が見出しに
  ins("t8_may", st => st.call === "oz_okinawa", { when: G => ozPM(G) && G.flags.ozDebate === "head" && !["delay"].includes(G.flags.futenma) && !G.flags.abroadOK, news: [ { o: FK, h: "小沢首相の「頭の中」は辺野古だった", s: "3月の党首討論で「移設先は私の頭の中にある」と語った首相。その中身は、結局、自民党政権の案と同じだった。" } ] }, true);

  // ④ 沖縄で「任期中に負担を減らす」と約束した → 参院選の沖縄で効く
  const oldCalc = sangiinCalc;
  sangiinCalc = (G, base, ...rest) => oldCalc(G, base + (G.flags.ozOkinawa === "promise" ? 1 : G.flags.ozOkinawa === "firm" ? -1 : 0) + (G.flags.rnBeijing === "army" ? -1 : 0) + (G.flags.kunaicho === "resign" ? -1 : 0), ...rest);

  // ⑤ 鳩山首相の道：あの夏の進言、トラスト・ミーの夜の進言が、後の場面に返ってくる
  const hm = STORY.hf_manabu, hc = hm.findIndex(st => st.choice);
  hm.splice(hc, 0,
    { when: fl("hf0719", "warn"), who: "hatoyama", t: "あの夏、小沢さんに言われましたね。「選挙の言葉と、政権の約束は違う」と。……その意味が、今になってわかりました。" },
    { when: fl("hfTrust", "hurry"), who: "hatoyama", t: "年内に決めろ、と言ってくださったのに。私は、決められなかった。" },
  );
  // 腹案を口にした → ルーピーの報道がさらに広がる
  const lp = STORY.hf_loopy; lp.splice(1, 0, { when: fl("hfFukuan", "go"), fx: { sup: -1 }, news: [ { o: FB, h: "「腹案」から2週間　ワシントンが見放した首相", s: "党首討論で「腹案がある」と胸を張った首相。米政府の高官は「腹案の中身を、我々は一度も聞いていない」と漏らしたという。" } ] });
  // 罷免しなかった → 社民党が残る分、5月の新聞の論調が変わる
  // （社民党の連立残留は、t8_may の sdpCan / sdpStay の流れで決まる）

  // 鳩山首相の退陣の場面で、これまでの言葉を振り返る
  ins("t9_meet", st => typeof st.t === "function" && /すべて私の力不足でした/.test(st.t.toString()), { when: G => route(G) !== "pm" && pmKey(G) === "hatoyama", call: "fu_hato_last" }, true);

  // ⑥ 故人献金の夜の対応 → 12月の秘書の起訴の夜に返ってくる
  const xm = STORY.x6_hatomoney, xc = xm.findIndex(st => st.choice);
  xm.splice(xc, 0,
    { when: fl("rnKojin", "protect"), who: "hatoyama", t: "去年の夏、故人献金のときも、小沢さんは私を守ってくれました。……また、甘えてしまっていいんでしょうか。" },
    { when: fl("rnKojin", "explain"), who: "hatoyama", t: "去年の夏、小沢さんに「説明を尽くせ」と言われました。……あのとき、もっと話しておけばよかった。" },
  );

  // ⑦ 人民大会堂で「野戦軍の司令官」 → 国会と米国が持ち出す
  ins("t7_start", st => st.date && /1月13日/.test(String(st.date)), { when: G => G.flags.rnBeijing === "army", news: [ { o: FY, h: "「野戦軍の司令官」発言、国会で追及へ", s: "自民党は、小沢氏が訪中の際に自らを「人民解放軍の野戦軍司令官」にたとえた発言を、通常国会で追及する方針だ。" }, { o: FB, h: "米国務省が注視する小沢の「親中」", s: "人民大会堂での発言は、ワシントンでも話題になったという。" } ] }, false);
  ins("hf_loopy", st => st.who === "mamiya", { when: fl("rnBeijing", "army"), t: "米紙の記事の最後には、こう書かれていた。\n「政権党の実力者は、北京で、自らを人民解放軍の司令官にたとえた」" }, false);

  // ⑧ 特例会見の会見で選んだ言葉 → 年明けの国会で返ってくる
  const xk = STORY.x6_kunaicho.find(st => st.choice);
  if (xk) { xk.choice[0].set = { kunaicho: "resign" }; xk.choice[1].set = { kunaicho: "gov" }; xk.choice[2].set = { kunaicho: "heart" }; }
  ins("t7_start", st => st.date && /1月13日/.test(String(st.date)), { when: fl("kunaicho", "resign"), news: [ { o: FT, h: "通常国会　野党、小沢氏の「辞表発言」を追及へ", s: "自民党は、小沢幹事長が宮内庁長官に「辞表を出してから言うべきだ」と述べた問題を、通常国会で取り上げる方針だ。番組では「皇室の政治利用」をめぐる議論を伝えた。", p: "ph_meeting" } ] }, false);
  ins("t7_start", st => st.date && /1月13日/.test(String(st.date)), { when: fl("kunaicho", "heart"), news: [ { o: FM, h: "皇室をめぐる発言、小沢氏の配慮に一定の評価", s: "習副主席と天皇陛下の会見をめぐり、小沢氏が「陛下のお気持ちを大切に」と述べたことに、党内外から一定の評価が出ている。", ed: true } ] }, false);

  // ⑨ 仕分けをどう見たか → 参院選の東京
  ["t9_support", "t9_sangiin_pm", "t9_kanpm", "n9_sangiin", "o9_start", "bf_double"].forEach(sc => { const a = STORY[sc]; if (!a) return; const ri = a.findIndex(st => st.results); if (ri < 0) return; a.splice(ri + 1, 0, { when: G => G.flags.shiwake !== "no", call: "fu_renho_vote" }); });
  if (STORY.rn_renho) { const rc = STORY.rn_renho.find(st => st.choice); if (rc) { rc.choice[0].fx = { sup: 1, ideal: 1, grp: -1 }; rc.choice[1].fx = { exe: 1, sup: -1, grp: 1 }; } }

  // 故人献金の選択に、旗を立てる
  const kj = STORY.rn_kojin && STORY.rn_kojin.find(st => st.choice);
  if (kj) { kj.choice[0].set = { rnKojin: "protect" }; kj.choice[1].set = { rnKojin: "explain" }; }

  // ⑩ エンディングの「その後」に、沖縄と蓮舫
  const oldEp = epMore;
  epMore = (G, id) => {
    const out = oldEp(G, id), f = G.flags;
    if (f.t8Done) {
      const oki = f.abroadOK ? "海兵隊の主力のグアム移転が進み、普天間の返還への道筋がついた。" : f.futenma === "delay" ? "普天間の結論は先に延びたまま、日米の協議は長く止まった。" : f.ozOkinawa === "promise" ? "首相が沖縄で約束した負担の軽減は、" + (["pm2009", "pm2010", "long_reign"].includes(id) ? "訓練の県外への移転として、少しずつ形になった。" : "首相が代わり、うやむやになった。") : (f.hf0719 || f.ozOki === "kengai") ? "「最低でも県外」の言葉は、その後も長く、沖縄の人々の記憶に残った。" : "辺野古への移設をめぐる国と沖縄の対立は、その後も長く続いた。";
      out.push({ title: "沖縄", text: oki });
    }
    if (f.rnRenho) out.push({ title: "蓮舫", text: "2010年の参院選の東京で、史上最多の171万票を集めた。その後、行政刷新担当大臣になった。" });
    return out;
  };
})();
