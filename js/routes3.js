// 道を厚くする：岡田首相の道、副総理の道、6月に勝った小沢総理の道、闇将軍の道（9月まで）、代表を解任された道
const RA = "akatsuki", RM = "minpo", RY = "yamato", RT = "tohto", RB = "bunsho", RK = "yukan";
const okadaPM = G => pmKey(G) === "okada" && route(G) !== "pm";

Object.assign(STORY, {

// ═══ 岡田首相の道 ═══
// 2009年12月　予算の財源
xO_budget: [
  { bg: "cabinet", bgm: "tension", date: "12月10日（木）21時00分　首相官邸" },
  { who: "okada", t: "小沢さん。財源の裏付けのない約束は、予算に入れません。子ども手当は初年度は半額、高速道路の無料化は社会実験だけにします。……党から反発が出るでしょう。抑えていただけますか。" },
  { choice: [
    { t: "「わかった。党は私が抑える」", fx: { rel_okada: 3, grp: -2, ideal: 2, exe: 1 }, set: { okadaBudget: "back" }, news: [ { o: RA, h: "岡田内閣、マニフェストを大幅に修正", s: "岡田内閣は来年度予算で、子ども手当を半額で始めるなど、マニフェストの事業を大幅に絞り込んだ。小沢氏が党内の反発を抑えたとされる。" }, { o: RM, h: "誠実な修正を評価する", s: "できないことはできないと認める。政権の信頼は、そこから生まれる。", ed: true } ] },
    { t: "「選挙で約束したことだ。全部やれ」", fx: { rel_okada: -3, sup: 1, exe: -2 }, set: { okadaBudget: "oppose" }, news: [ { o: RB, h: "岡田首相と小沢氏、予算で全面衝突", s: "マニフェストの修正をめぐり、岡田首相と小沢氏が激しく対立しているという。官邸と党の溝は、深まるばかりだ。" } ] },
  ]},
  { ch6: G => ({ board: "news", title: G.flags.okadaBudget === "back" ? "【予算】岡田内閣、マニフェスト大幅修正　子ども手当半額　★200" : "【政治】岡田首相と小沢氏、予算で対立　★150", date: "2009/12/10(木)", time: "23:00", posts: pad([
    G.flags.okadaBudget === "back" ? "マニフェスト詐欺確定" : "内ゲバはじまた", "岡田の原理主義", "でも財源ないのは事実", "テレビは「誠実な修正」とか持ち上げてる", "東都テレビの岡田推し",
    "ミンスに入れた奴、今どんな気持ち？", "麻生さんの頃はちゃんと予算組んでた", "子ども手当半額（笑）", "小沢と岡田、どっちが勝つか", "メシウマ",
  ], true) }) },
],
// 2010年3月　普天間の嘉手納統合案
xO_kadena: [
  { bg: "ryotei", bgm: "ryotei", date: "3月12日（金）21時00分　首相公邸" },
  { who: "okada", t: "小沢さん。普天間の移設先として、嘉手納基地への統合を検討しています。新しい基地を造らずに済む。……アメリカも地元も反対していますが、筋は通る案だと思うんです。" },
  { choice: [
    { t: "「筋が通るなら、最後まで通せ」", fx: { rel_okada: 2, coal: 1, exe: -1 }, set: { kadena: "push" } },
    { t: "「アメリカが反対する案は、通らない。現実を見ろ」", fx: { rel_okada: -1, exe: 1 }, set: { kadena: "drop" } },
  ]},
  { news: G => [ { o: RA, h: G.flags.kadena === "push" ? "岡田首相、嘉手納統合案を米側に提示へ" : "嘉手納統合案、断念へ", s: "普天間飛行場の移設先として岡田首相が検討してきた嘉手納基地への統合案について、政府内の調整が続いている。" } ] },
],
// 2010年4月　政治資金の全面公開法案
xO_law: [
  { bg: "dpj_hq", bgm: "tension", date: "4月14日（水）18時00分　民主党本部" },
  { who: "okada", t: "小沢さん。企業・団体献金の全面禁止と、政治資金の全面公開の法案を、今国会に出します。……党の議員の多くは、反対するでしょう。小沢さんは、どうされますか。" },
  { choice: [
    { t: "法案を党として支持し、グループにも賛成させる", fx: { rel_okada: 3, ideal: 2, grp: -3, sup: 2, prs: -2 }, set: { okadaLaw: "yes" }, run: G => addLawG(G, "政治資金透明化法") , news: [ { o: RA, h: "企業献金禁止法が成立　小沢グループも賛成", s: "企業・団体献金を禁止し、政治資金を全面公開する法律が成立した。小沢氏のグループの賛成が、成立の決め手になった。" }, { o: RT, h: "政治とカネに終止符か　献金禁止法が成立", s: "番組では「政権交代の最大の成果」と伝えた。", p: "ph_meeting" } ] },
    { t: "「選挙の金はどうする。法案は、廃案にさせる」", fx: { rel_okada: -4, grp: 3, sup: -2 }, set: { okadaLaw: "no" }, news: [ { o: RM, h: "改革を葬った党の実力者", s: "政治とカネの改革法案を廃案にした責任は、重い。", ed: true }, { o: RB, h: "小沢、献金禁止法を「握りつぶし」", s: "岡田首相が肝いりで出した法案は、党の実力者の一言で廃案になったという。" } ] },
  ]},
  { ch6: G => ({ board: "news", title: G.flags.okadaLaw === "yes" ? "【政治】企業献金禁止法が成立　★200" : "【政治】企業献金禁止法案、廃案へ　小沢氏が反対か　★180", date: "2010/04/14(水)", time: "21:00", posts: pad([
    G.flags.okadaLaw === "yes" ? "小沢が賛成とか何があった" : "政治とカネの党が献金禁止を潰すとかｗｗｗ", "岡田はこれだけはGJ", "テレビは大きく扱ってる", "自民はどうするんだ", "労組の献金はどうなるんだよ",
    ">>6\nそこが抜け穴", "麻生さんの頃はこんな法案出なかった", "ミンスの中でも割れてるな", "メシウマ", "これは評価が分かれる",
  ], true) }) },
],

// ═══ 副総理の道 ═══
// 2009年9月　予算の主導権
xC_senryaku: [
  { bg: "cabinet", bgm: "office", date: "9月25日（金）10時00分　首相官邸　副総理室" },
  { t: "副総理室の机に、財務省の主計局長が来ていた。\n来年度予算の概算要求の段取りを、説明に来たのだ。" },
  { who: "member", t: "副総理。予算の骨格は、例年どおり財務省で作り、政治の判断が要るところだけ、上げさせていただきます。" },
  { choice: [
    { t: "「骨格から、官邸で作る。財務省は、計算だけしてくれ」", fx: { exe: -1, ideal: 2, front: 2 }, set: { senryaku: "kantei" }, news: [ { o: RA, h: "小沢副総理、予算編成を官邸主導に", s: "小沢一郎副総理は、来年度予算の骨格を官邸で作る方針を財務省に伝えた。" } ] },
    { t: "「財務省の案を出してくれ。そこから、私が赤を入れる」", fx: { exe: 2, ideal: -1 }, set: { senryaku: "mof" } },
  ]},
],
// 2010年4月　首相との距離
xC_pmrift: [
  { bg: "cabinet", bgm: "tension", date: "4月20日（火）19時00分　首相官邸　閣議室" },
  { t: G => `閣議のあと、${pmName(G)}首相が、小沢を呼び止めた。` },
  { who: G => pmKey(G), t: "小沢さん……閣議で、小沢さんがうなずかないと、誰も発言しないんです。閣僚たちは、私ではなく、小沢さんの顔を見ている。" },
  { choice: [
    { t: "「閣議では、黙っていることにする」", fx: G => ({ ["rel_" + pmKey(G)]: 2, front: -2 }) },
    { t: "「総理が、自分で決めればいい。私は意見を言うだけだ」", fx: G => ({ ["rel_" + pmKey(G)]: -1, front: 1, exe: 1 }) },
  ]},
],

// ═══ 6月に勝った小沢総理の道 ═══
xP10_shoshin: [
  { bg: "plenary", bgm: "tension", date: "6月11日（金）14時00分　衆議院本会議場" },
  { t: "首相になって1週間。\n最初の所信表明演説。参院選まで、1か月しかない。" },
  { choice: [
    { t: "「政権交代の原点に戻る」。マニフェストを守ると誓う", fx: { sup: 2, exe: -1 }, set: { p10speech: "origin" } },
    { t: "「財政を立て直す」。消費税の議論を始めると言う", fx: { sup: -3, exe: 2, ideal: 1 }, set: { p10speech: "tax" }, news: [ { o: RT, h: "小沢首相、消費税の議論に言及　参院選に影響も", s: "番組では「参院選前の増税論議は、民主党に逆風になる」と伝えた。", p: "ph_kantei" } ] },
    { t: "「政治とカネについて、私自身の言葉で説明する」", fx: { prs: -2, sup: 1 }, set: { p10speech: "self" } },
  ]},
  { news: G => [ { o: RA, h: "小沢首相が所信表明", s: G.flags.p10speech === "origin" ? "小沢一郎首相は所信表明演説で、政権交代の原点に戻ると訴えた。" : G.flags.p10speech === "tax" ? "小沢一郎首相は所信表明演説で、消費税を含む税制の議論を始める考えを示した。" : "小沢一郎首相は所信表明演説で、自らの政治資金の問題について説明した。" } ] },
],
xP10_okinawa: [
  { bg: "cabinet", bgm: "tension", date: "6月19日（土）11時00分　那覇空港" },
  { event: { img: "ev_okinawa", cap: "6月19日。\n首相として初めて、沖縄の地を踏んだ。" } },
  { t: "日米の共同声明で、普天間の移設先は辺野古と決まっていた。\n県知事は、硬い表情で首相を迎えた。" },
  { choice: [
    { t: "「日米の合意は守る。そのかわり、沖縄の負担を減らす具体策を出す」", fx: { exe: 1, coal: -1 } },
    { t: "「合意の見直しも、アメリカと話し合う」", fx: { coal: 2, exe: -2 } },
    { t: "「前政権の約束で、沖縄の皆さんを振り回したことを詫びる」", fx: { sup: 2, rel_fukushima: 1 } },
  ]},
],

// ═══ 闇将軍の道：9月の代表選まで ═══
xS_sept: [
  { chapter: { kicker: "ターン10", title: "影の代表選", date: "2010年（平成22年）9月1日（水曜日）" } },
  { bg: "dpj_hq", bgm: "tension", date: "9月1日（水）13時00分　民主党本部" },
  { t: G => `民主党の代表選が告示された。\n${pmFull(G)}首相に、菅直人が挑む。\n小沢は、立候補しなかった。首相の陣営の選対本部長は、名目上は別の議員だった。` },
  { who: G => pmKey(G), t: "小沢さん……菅さんの陣営は、「小沢の操り人形の首相を替える」と言っています。私は、どうすればいいでしょう。" },
  { choice: [
    { t: "「私が表に出て、首相の応援演説をする」", fx: { front: 4, prs: 1 }, set: { shadowMove: "front" } },
    { t: "「私は表に出ない。電話だけで票を固める」", fx: { grp: 2, front: -1 }, set: { shadowMove: "phone" } },
    { t: "「菅と話をつける。役職を約束して、立候補を取り下げさせる」", fx: { rel_kan: 2, ideal: -2 }, set: { shadowMove: "deal" } },
  ]},
  { when: fl("shadowMove", "deal"), run: G => { G.flags.shadowDeal = relOf(G, "kan") >= 2; } },
  { when: G => G.flags.shadowMove === "deal" && G.flags.shadowDeal, t: "菅は、副総理の椅子と引き換えに、立候補を取り下げた。\n代表選は、首相の無投票再選となった。" },
  { when: G => G.flags.shadowMove === "deal" && G.flags.shadowDeal, ending: "shadow" },
  { when: G => G.flags.shadowMove === "deal" && !G.flags.shadowDeal, t: "菅は、話し合いを拒んだ。\n「密室の取引には応じない」と、記者団に語った。" },
  { bg: "kaikan", date: "9月14日（火）14時00分　都内のホテル　民主党臨時党大会" },
  { run: G => {
      const s = G.stats, f = G.flags;
      const mp = clamp(140, 280, 190 + Math.round((s.grp - 130) / 4) + (f.shadowMove === "phone" ? 8 : f.shadowMove === "front" ? 4 : 0) + relOf(G, pmKey(G)) * 2 + mtgVotes(G));
      const su = clamp(20, 260, 120 + (s.sup - 25) * 4 - (f.shadowMove === "front" ? 30 : 0) - s.prs * 2);
      const lo = clamp(15, 85, 50 + Math.round((s.sup - 25) / 2));
      f.septS = { mp, su, lo, pm: mp * 2 + lo + su, kan: (406 - mp) * 2 + (100 - lo) + (300 - su) };
  } },
  { results: { sub: "民主党代表選挙　合計1212ポイント", title: "開票結果",
    rows: G => { const v = G.flags.septS; return [[pmFull(G), v.pm + "ポイント", v.pm > v.kan], ["菅直人", v.kan + "ポイント", v.kan > v.pm ? false : null]]; },
    foot: G => G.flags.septS.pm > G.flags.septS.kan ? `${pmFull(G)}首相が、再選された。` : "菅直人が、新しい代表に選ばれた。" } },
  { when: G => G.flags.septS.pm > G.flags.septS.kan, ending: "shadow" },
  { set: { shadowLost: true } },
  { ending: "private" },
],

// ═══ 代表を解任された道（2009年7月）═══
xU_after: [
  { bg: "study", bgm: "night", date: "7月18日（土）22時00分　私邸" },
  { t: "解任から2日。\n私邸の電話は、ほとんど鳴らなかった。" },
  { who: "hatoyama", t: "……小沢さん。こんな形になって、申し訳ありません。でも、選挙は、小沢さん抜きでは戦えない。候補者の面倒を、陰で見ていただけませんか。" },
  { choice: [
    { t: "「候補者は、私が育てた。最後まで面倒を見る」", fx: { rel_hatoyama: 2, grp: 3 }, set: { ousted2: "help" } },
    { t: "「私を降ろした党の選挙を、なぜ私がやる」", fx: { rel_hatoyama: -3, grp: -2, front: -2 }, set: { ousted2: "refuse" } },
  ]},
  { ch6: { board: "news", title: "【政治】解任された小沢氏、沈黙続く　★90", date: "2009/07/18(土)", time: "23:00", posts: pad([
    "小沢、完全に干されたな", "剛腕（笑）", "でも裏で動いてるに決まってる", "テレビは「小沢抜きで追い風」とか言ってる", "東都テレビの小沢叩きが始まった",
    "去年まで持ち上げてたくせに", "マスゴミの手のひら返し", "麻生さん、今がチャンス", "閣下がんばれ", "選挙が楽しみ",
  ], true) } },
],
xU_t3: [
  { when: G => G.flags.ousted2 === "refuse", t: "選挙戦の12日間、小沢は地元の岩手4区から一歩も出なかった。\n民主党の候補者たちは、それぞれの力で戦うしかなかった。" },
  { when: G => G.flags.ousted2 === "refuse", run: G => { G.flags.t3Adj = (G.flags.t3Adj || 0) - 8; } },
  { when: G => G.flags.ousted2 === "help", t: "表には出なかった。\nだが、新人候補たちの事務所には、毎晩、赤坂の事務所から電話がかかってきた。" },
  { when: G => G.flags.ousted2 === "help", run: G => { G.flags.t3Adj = (G.flags.t3Adj || 0) + 3; } },
],

});

(function hookRoutes3() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };
  // 岡田首相
  ins("t6_start", st => !!st.if, { when: G => okadaPM(G) && route(G) !== "free", call: "xO_budget" }, false);
  ins("t8_start", st => st.go === "t8_kensin", { when: okadaPM, call: "xO_kadena" }, false);
  ins("t8_kensin", st => st.call === "w_march", { when: G => okadaPM(G) && ["sg", "free", "cabinet"].includes(route(G)), call: "xO_law" }, true);
  // 副総理
  ins("t4_tanigaki", st => st.call === "m4", { when: G => route(G) === "cabinet", call: "xC_senryaku" }, false);
  ins("t8_kensin", st => st.call === "m8", { when: G => route(G) === "cabinet", call: "xC_pmrift" }, false);
  // 6月に勝った小沢総理
  ins("t9_sangiin_pm", st => st.bg === "dpj_hq", { when: G => !!G.flags.pm2010, call: "xP10_shoshin" }, false);
  ins("t9_sangiin_pm", st => st.bg === "dpj_hq", { when: G => !!G.flags.pm2010, call: "xP10_okinawa" }, false);
  // 闇将軍：参院選のあと、9月の代表選まで
  const sp = STORY.t9_support; const ei = sp.findIndex(st => st.ending === "shadow");
  if (ei >= 0) sp.splice(ei, 1, { go: "xS_sept" });
  // 解任された道
  ins("t2_togisen", st => st.call === "xL_coup", { when: G => !!G.flags.ousted, call: "xU_after" }, true);
  ins("t3_count", st => st.event && st.event.img === "ev_roses", { when: G => !!G.flags.ousted, call: "xU_t3" }, false);
})();
// 闇将軍・一兵卒の結末の文章を、道に合わせて変える
(function patchShadow() {
  const sh = ENDINGS.shadow;
  ENDINGS.shadow = G => { const e = sh(G); if (!G.flags.septS && G.flags.shadowMove !== "deal") return e;
    return { ...e, text: [`2010年9月14日。民主党の代表選で、${pmFull(G)}首相が再選された。`, G.flags.shadowMove === "deal" ? "菅直人は、副総理の椅子と引き換えに、立候補を取り下げていた。話をつけたのは、小沢一郎だった。" : G.flags.shadowMove === "front" ? "首相の応援に、小沢自身が街頭に立った。「影」が、初めて表に出た代表選だった。" : "小沢は、一度も表に出なかった。電話だけで、国会議員の票を固めきった。", "首相官邸の主は、変わらなかった。その主を支えている者が誰なのかを、永田町の誰もが知っていた。"] }; };
  const pv = ENDINGS.private;
  ENDINGS.private = G => { const e = pv(G); if (!G.flags.shadowLost) return e;
    return { ...e, text: ["2010年9月14日。民主党の代表選で、菅直人が勝った。", `${pmFull(G)}首相を支え続けた小沢の影の力は、最後に届かなかった。`, "新しい代表は、就任の会見で「脱小沢」を宣言した。"] }; };
})();
