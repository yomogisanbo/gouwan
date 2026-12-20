// 2009年5月の代表選で菅直人が勝ち、2009年9月に菅首相が誕生した道
// ・鳩山・岡田を前提にしたセリフ、記事、書き込みを、菅首相の世界に合わせる
// ・菅首相ならではの場面（2009年11月〜2010年2月）を足す
const KA = "akatsuki", KM = "minpo", KY = "yamato", KT = "tohto", KB = "bunsho", KK = "yukan";
const kanWorld = G => route(G) !== "pm" && pmKey(G) === "kan" && !G.flags.coupDone;

// 6ちゃんねるでの首相のあだ名（時期と首相で変える。ルーピーは2010年4月から、空き缶は2010年から）
var pmNick6 = (G, date) => {
  const k = pmKey(G), d = date || "";
  if (route(G) === "pm") return "小沢";
  if (k === "hatoyama") return d >= "2010/04/10" ? "ルーピー" : "鳩ポッポ";
  if (k === "kan") return d >= "2010/01/01" ? "空き缶" : "イラ菅";
  if (k === "okada") return "岡田";
  return "首相";
};

Object.assign(STORY, {

// ─── 2009年11月6日　「イラ菅」 ───
kn_ira: [
  { bg: "office", bgm: "office", date: "11月18日（水）9時00分　赤坂・小沢事務所" },
  { news: [ { o: KK, h: "菅首相、官僚を怒鳴りつける　「イラ菅」健在", s: "官邸の会議で、首相が説明に来た官僚を大声で叱りつけたという。官僚の間では「怖くて説明に行けない」との声が出ている。" }, { o: KT, h: "首相の「政治主導」、官僚との溝", s: "番組では、官僚を叱責したと報じられた首相の「政治主導」の進め方に、霞が関から戸惑いの声が出ていると伝えた。", p: "ph_kantei" } ] },
  { who: "mamiya", t: "先生、総理がまた官僚を怒鳴ったと、週刊誌に。……各省の幹部が、幹事長室に愚痴を言いに来ています。" },
  { choice: [
    { t: "首相に電話し、「官僚は使うものだ。怒鳴っても動かない」と伝える", fx: { rel_kan: -1, exe: 1 }, set: { kanIra: "warn" } },
    { t: "「霞が関に遠慮する政権より、ずっといい」", fx: { rel_kan: 1, exe: -1, ideal: 1 }, set: { kanIra: "back" } },
    { t: "放っておく", fx: {}, set: { kanIra: "none" } },
  ]},
  { when: fl("kanIra", "warn"), who: "kan", t: "……わかってますよ。でも、あの人たち、何を聞いても「前例がありません」なんですよ。" },
  { ch6: { board: "news", title: "【政治】菅首相、官僚を怒鳴りつける　「イラ菅」健在　★300", date: "2009/11/18(水)", time: "12:00", posts: pad([
    "イラ菅ｗｗｗ", "首相になっても変わらない", "怒鳴れば政治主導（キリッ", "カイワレ食べて落ち着け", "官僚が萎縮して仕事にならない",
    "テレビは「政治主導の表れ」とか持ち上げてる", "東都テレビの擁護がすごい", "麻生さんは官僚にも丁寧だった", "閣下カムバック", "市民運動家に国の舵取りは無理",
    "薬害エイズのときの菅はかっこよかったのに", ">>11\n昔の話", "これが政権交代", "（ ´_ゝ`）ﾌｰﾝ",
  ], true) } },
],

// ─── 2009年12月11日　菅首相の普天間 ───
kn_futenma: [
  { bg: "cabinet", bgm: "tension", date: "12月11日（金）21時00分　首相公邸" },
  { who: "kan", t: "小沢さん、普天間です。私は、選挙の前に沖縄で「県外」とは言っていません。……だから、辺野古で決めてしまうこともできる。社民党は、怒るでしょうが。" },
  { choice: [
    { t: "「年内に辺野古で決めろ。先送りするほど、傷は深くなる」", fx: { rel_kan: 1, exe: 2, coal: -3, rel_fukushima: -3 }, set: { kanFutenma: "henoko" } },
    { t: "「社民党と沖縄の声を聞け。5月まで時間をかけろ」", fx: { coal: 1, exe: -1 }, set: { kanFutenma: "wait" } },
  ]},
  { when: fl("kanFutenma", "henoko"), run: G => { if (G.flags.coalition3 !== false) { G.flags.sdpLeft09 = true; G.flags.sdpStay = false; setRole(G, "fukushima", "社民党党首"); } } },
  { news: G => [ G.flags.kanFutenma === "henoko" ? { o: KT, h: "菅首相、普天間の辺野古移設を決断　社民党は連立離脱へ", s: "菅首相は、普天間飛行場の移設先を辺野古とする方針を年内に決めた。社民党は強く反発し、連立からの離脱を決めた。番組では、沖縄の怒りの声を伝えた。", p: "ev_okinawa" } : { o: KA, h: "普天間、結論は来年5月までに　菅首相", s: "菅首相は、普天間飛行場の移設先について、来年5月までに結論を出す考えを示した。" },
    { o: KY, h: G.flags.kanFutenma === "henoko" ? "首相の決断を評価する" : "先送りは日米の信頼を損なう", s: G.flags.kanFutenma === "henoko" ? "連立の相手を失ってでも日米の合意を守った判断は、政権を担う者として当然だ。" : "結論を半年先に延ばす間に、米国の不信は深まるばかりだ。", ed: true } ] },
  { ch6: G => ({ board: "news", title: G.flags.kanFutenma === "henoko" ? "【普天間】菅首相、辺野古移設を決断　社民は連立離脱へ　★600" : "【普天間】菅首相、結論は来年5月までに　★200", date: "2009/12/11(金)", time: "22:30", posts: pad([
    G.flags.kanFutenma === "henoko" ? "イラ菅、意外と決断早い" : "先送り（笑）", G.flags.kanFutenma === "henoko" ? "みずぽ離脱ｗｗｗ" : "決められない政権", "テレビは沖縄の声ばっかり流す", "東都テレビ、急に菅に厳しい", "麻生さんの頃と同じ結論",
    "閣下カムバック", "参院どうすんの", "アメリカは喜んでる", "（ ´_ゝ`）ﾌｰﾝ", "メシウマ",
  ], true) }) },
],

// ─── 2010年1月18日　菅首相が小沢氏に距離を置く（元秘書の逮捕のあと）───
kn_datsu: [
  { bg: "cabinet", bgm: "tension", date: "1月18日（月）21時00分　首相公邸" },
  { who: "kan", t: "小沢さん。……党の中から、小沢さんに幹事長を退いてほしいという声が出ています。私も、参院選のことを考えると。……私の口からは、言いにくいんですが。" },
  { choice: [
    { t: "「わかった。幹事長を退く」", fx: { sup: 2, front: -3, rel_kan: 1 }, set: { kanDatsu: "resign" } },
    { t: "「選挙を前に、選挙の責任者を外すのか。それは、総理の判断で決めろ」", fx: { rel_kan: -2, front: 1, grp: 1 }, set: { kanDatsu: "refuse" } },
  ]},
  { when: fl("kanDatsu", "resign"), set: { route: "free", resignedT8: true }, run: G => { setRole(G, "ozawa", "衆院議員"); } },
  { news: G => [ G.flags.kanDatsu === "resign" ? { o: KT, h: "小沢幹事長が辞任　菅首相の要請受け", s: "民主党の小沢一郎幹事長は、元秘書らの逮捕を受け、菅首相の要請に応じて幹事長を辞任した。番組では「菅首相の脱小沢」と伝えた。", p: "ph_scrum" } : { o: KA, h: "菅首相、小沢幹事長の続投を容認", s: "菅首相は、元秘書らが逮捕された小沢一郎幹事長について、当面は続投を認める考えを示した。党内には不満もくすぶる。" } ] },
  { ch6: G => ({ board: "news", title: G.flags.kanDatsu === "resign" ? "【政治】小沢幹事長が辞任　空き缶の「脱小沢」　★800" : "【政治】空き缶、小沢を切れず　★500", date: "2010/01/18(月)", time: "23:00", posts: pad([
    G.flags.kanDatsu === "resign" ? "空き缶が小沢を切ったｗｗｗ" : "空き缶、小沢にビビってる", G.flags.kanDatsu === "resign" ? "担いでもらった恩はどこへ" : "どっちが首相かわからん", "テレビは「脱小沢」でお祭り", "東都テレビ、菅を応援", "参院選どうすんの",
    "麻生さんの頃のほうがまとまってた", "閣下カムバック", "内ゲバ政権", "メシウマ", "（ ´_ゝ`）ﾌｰﾝ",
  ], true) }) },
],

// ─── 2010年2月19日　菅首相の消費税 ───
kn_tax: [
  { bg: "office", bgm: "office", date: "2月19日（金）19時00分　赤坂・小沢事務所" },
  { news: [ { o: KA, h: "菅首相、消費税の議論を夏の参院選の前に始めたい意向", s: "ギリシャの財政危機を受け、菅首相は周辺に、消費税率の引き上げの議論を参院選の前に始めたいと漏らしているという。" } ] },
  { who: "mamiya", t: G => route(G) === "sg" ? "先生、総理が消費税の議論を参院選の前に始めたいと。……選挙の責任者として、どうされますか。" : "先生、総理が消費税の議論を参院選の前に始めたいと言っているそうです。" },
  { choice: [
    { t: "首相に会い、「選挙の前に増税の話をするな」と止める", fx: { rel_kan: -1 }, set: { kanTax: "stop" } },
    { t: "「財政の話は、正直にするべきだ」と後押しする", fx: { rel_kan: 1, ideal: 1, sup: -1 }, set: { kanTax: "go" } },
  ]},
  { when: fl("kanTax", "stop"), who: "kan", t: "……わかりました。でも、いつかは誰かが言わなければならない話ですよ、小沢さん。" },
],

});

(function hookKan09() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };

  // 菅首相の世界の場面
  ins("t5_shiwake", st => !!st.paper, { when: kanWorld, call: "kn_ira" }, false);
  ins("t7_taikai", st => st.date && /1月23日/.test(String(st.date)), { when: G => kanWorld(G) && route(G) === "sg", call: "kn_datsu" }, false);
  ins("t7_taikai", st => !!st.paper, { when: kanWorld, call: "kn_tax" }, false);

  // 3月の普天間：12月に辺野古で決めていれば
  const t8 = STORY.t8_start;
  const pmLine = t8.find(st => st.who && typeof st.t === "function" && /最低でも県外/.test(st.t.toString()));
  if (pmLine) { const old = pmLine.t; pmLine.t = G => pmKey(G) === "kan" ? (G.flags.kanFutenma === "henoko" ? "小沢さん。普天間は、去年の暮れに辺野古と決めました。……あとは、沖縄にどう説明するかです。" : "小沢さん。普天間の移設先です。5月末までに決めると言ってしまった。アメリカとの約束を守るか、沖縄の声に応えるか。") : old(G); }

  // 消費税：止めていれば、6月17日の「10％」発言はない
  const kp = STORY.t9_kanpm;
  kp.forEach(st => {
    if (st.news && typeof st.news !== "function" && JSON.stringify(st.news).includes("消費税10％に言及")) { const w = st.when; st.when = G => (!w || w(G)) && G.flags.kanTax !== "stop"; }
    if (st.ch6 && typeof st.ch6 === "object" && /消費税10％を参考に/.test(st.ch6.title)) { const w = st.when; st.when = G => (!w || w(G)) && G.flags.kanTax !== "stop"; }
    if (st.call === "rn_kantax" || st.call === "rn_kantax2") { const w = st.when; st.when = G => (!w || w(G)) && G.flags.kanTax !== "stop"; }
  });
  { const i = kp.findIndex(st => st.ch6 && typeof st.ch6 === "object" && /消費税10％を参考に/.test(st.ch6.title)); if (i >= 0) kp.splice(i + 1, 0, { when: fl("kanTax", "stop"), news: [ { o: KA, h: "菅首相、参院選の公約で消費税に触れず", s: "菅首相は参院選の公約の発表で、消費税について「次の総選挙で国民に問う」と述べるにとどめた。" } ] }); }
  const oldCalc = sangiinCalc;
  sangiinCalc = (G, base, ...rest) => oldCalc(G, base + (G.flags.kanTax === "stop" ? 3 : G.flags.kanTax === "go" ? -1 : 0) + (G.flags.kanIra === "back" ? -1 : 0), ...rest);

  // 2010年6月1日：菅首相は辞めない
  const tm = STORY.t9_meet;
  const l1 = tm.find(st => typeof st.t === "function" && /すべて私の力不足でした/.test(st.t.toString()));
  if (l1) { const old = l1.t; l1.t = G => G.flags.leaderName === "kan" && pmKey(G) === "kan" ? "小沢さん。参院選を前に、党の顔を変えろという声が出ています。……私は、続けます。そのかわり、小沢さんには、党の役職を退いていただきたい。" : old(G); }
  const l2 = tm.find(st => typeof st.t === "function" && /一緒に身を引いて/.test(st.t.toString()));
  if (l2) { const w = l2.when; l2.when = G => (!w || w(G)) && !(G.flags.leaderName === "kan" && pmKey(G) === "kan"); }
  const c = tm.find(st => st.choice);
  if (c) { const o = c.choice.find(x => x.set && x.set.t9Choice === "withdraw"); if (o) { const t0 = o.t; o.t = G => G.flags.leaderName === "kan" && pmKey(G) === "kan" ? "「わかった。私が退こう」" : (typeof t0 === "function" ? t0(G) : t0); } }
  // 退陣の報道：菅首相の道では、小沢氏だけが退く
  const wd = STORY.t9_withdraw;
  wd.forEach(st => {
    if (typeof st.news === "function") { const old = st.news; st.news = G => G.flags.leaderName === "kan" && pmKey(G) === "kan" ? [ { o: KT, h: "菅首相が続投　小沢氏は役職を退く", s: "菅直人首相は両院議員総会で続投を表明し、小沢一郎氏は党の役職を退いた。番組では「脱小沢で参院選へ」と伝えた。", p: "ph_meeting" } ] : old(G); }
    if (typeof st.ch6 === "function") { const old = st.ch6; st.ch6 = G => G.flags.leaderName === "kan" && pmKey(G) === "kan" ? { board: "news", title: "【政治】菅首相が続投、小沢氏は役職を退く　★400", date: "2010/06/02(水)", time: "13:00", posts: pad(["空き缶、小沢を切って生き残り", "担いでもらった恩を仇で返す", "脱小沢で支持率回復とか言ってる", "どうせ裏から戻ってくる", "テレビは「菅首相の決断」とか持ち上げ", "麻生さんならこんな内ゲバしない", "閣下カムバック", "参院選どうなる", "メシウマ", "（ ´_ゝ`）ﾌｰﾝ"], true) } : old(G); }
  });

  // 人物の肩書き：菅代表の道では、鳩山は副代表
  ins("t4_dep", st => st.run && /pmKey = G.flags.leaderName/.test(st.run.toString()), { when: G => G.flags.leaderName === "kan", run: G => { setRole(G, "hatoyama", route(G) === "sg" ? "民主党副代表" : "民主党幹事長"); G.flags.kan09 = true; } }, true);

  // 6ちゃんねる：首相のあだ名を、時期と首相に合わせる
  const prev = ch6Extra;
  ch6Extra = th => {
    th = prev(th);
    if (!G || !th || !th.posts) return th;
    const d = th.date || "", n = pmNick6(G, d), hato = pmKey(G) === "hatoyama" && route(G) !== "pm";
    const fix = p => {
      if (typeof p !== "string") return p;
      if (/最低でも県外/.test(p) && !hato && !(route(G) === "pm" && G.flags.ozOki === "kengai") && !/鳩山/.test(th.title)) return "普天間、結局どこに移すんだよ";
      if (/ルーピー/.test(p) && !(hato && d >= "2010/04/10") && !/ルーピー|loopy/.test(th.title)) return p.replace(/ルーピー/g, n);
      return p;
    };
    return { ...th, posts: th.posts.map(fix) };
  };

  // エンディング：菅首相の道の「その後」
  const oldEp = epMore;
  epMore = (G, id) => {
    const out = oldEp(G, id);
    if (G.flags.leaderName === "kan") {
      const i = out.findIndex(a => a.title === "菅 直人");
      const txt = G.flags.kanDatsu === "resign" || G.flags.t9Choice === "withdraw" ? "2009年に首相になり、小沢を党の役職から外して政権を続けた。担いでくれた男を切った首相として、記憶された。" : "2009年の政権交代で首相になった。小沢との二人三脚は、最後まで緊張をはらんでいた。";
      if (i >= 0) out[i] = { title: "菅 直人", text: txt }; else out.push({ title: "菅 直人", text: txt });
    }
    return out;
  };
})();
