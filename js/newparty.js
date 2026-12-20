// 新党の道：2010年6月に党を割ったあと、党名、政権の過半数、組む相手、参院選まで
// 結末：キャスティングボート（新しい結末）／新党（議席で文章が変わる）
const NA = "akatsuki", NM = "minpo", NY = "yamato", NT = "tohto", NB = "bunsho", NK = "yukan";
const npName = G => G.flags.npName || "新党";

Object.assign(STORY, {

n9_name: [
  { bg: "office", bgm: "tension", date: "6月5日（土）10時00分　赤坂・小沢事務所" },
  { t: G => `党を出た${G.flags.splitN}人の議員が、事務所の会議室に集まった。\n壁に、新しい党の名前の候補を書いた紙が3枚、貼られていた。` },
  { choice: [
    { t: "「国民の生活が第一」", set: { npName: "国民の生活が第一" }, fx: { sup: 1 } },
    { t: "「自立と共生の会」", set: { npName: "自立と共生の会" }, fx: { ideal: 1 } },
    { t: "「改革新党」", set: { npName: "改革新党" }, fx: { front: 1 } },
  ]},
  { run: G => setRole(G, "ozawa", npName(G) + " 代表") },
  { news: G => [ { o: NT, h: `小沢新党「${npName(G)}」が発足　衆参${G.flags.splitN}人`, s: "番組では「民主党は政権を維持できるのか」と伝えた。", p: "end_flag" }, { o: NY, h: "政権党を割った責任は重い", s: "政権交代を託された党を割り、自らの党をつくる。有権者への背信ではないのか。", ed: true }, { o: NM, h: "新党は政策を示せ", s: "数の論理だけで党を割ったのなら、国民の支持は得られない。", ed: true } ] },
  { ch6: G => ({ board: "news", title: `【速報】小沢新党「${npName(G)}」結党　★900`, date: "2010/06/05(土)", time: "12:00", posts: pad([
    "壊し屋、本領発揮", "また党つくったのかよ", "党名ダサすぎ", "何回目の新党だよ", ">>5\n数えたら負け",
    "ミンス分裂ｗｗｗ", "メシウマ", "テレビは大騒ぎ", "閣下、今がチャンス", "解散しろ解散",
  ], true) }) },
  { go: "n9_majority" },
],

n9_majority: [
  { bg: "study", bgm: "night", date: "6月7日（月）21時00分　私邸" },
  { run: G => { const s = initSeats(G).shu; G.flags.npRuling = s.dpj + (G.flags.coalition3 !== false ? s.pnp : 0) + (G.flags.sdpStay ? s.sdp : 0); } },
  { t: G => G.flags.npRuling >= 241 ? `民主党の衆院の議席は、${initSeats(G).shu.dpj}。\n与党は、まだ過半数を保っていた。` : `民主党の衆院の議席は、${initSeats(G).shu.dpj}。\n与党は、衆院の過半数を失った。首相は、新党の協力なしには、予算も法案も通せない。` },
  { when: G => G.flags.npRuling < 241, who: "mamiya", t: "先生、民主党の幹事長と、自民党の谷垣総裁の両方から、会いたいと連絡が来ています。" },
  { when: G => G.flags.npRuling < 241, choice: [
    { t: "民主党と会う。首相の交代を条件に、協力する", fx: { coal: 2, rel_kan: 1 }, set: { npPartner: "dpj" }, news: [ { o: NA, h: "小沢新党、民主に協力の条件　首相交代を要求", s: "小沢新党は、民主党政権への協力の条件として、首相の交代を求めた。" } ] },
    { t: "谷垣総裁と会う。自民党と組んで、政権を奪う", fx: { rel_tanigaki: 3, sup: -2, ideal: -2 }, set: { npPartner: "ldp" }, news: [ { o: NB, h: "小沢、自民と「新党連立」密談", s: "小沢新党の小沢氏と自民党の谷垣総裁が会談し、連立政権の可能性を探ったという。民主党は「裏切りだ」と激怒している。" } ] },
    { t: "どちらとも組まない。参院選で、民意を問う", fx: { ideal: 2, front: 1 }, set: { npPartner: "none" } },
  ]},
  { when: G => G.flags.npRuling >= 241, set: { npPartner: "none" } },
  { go: "n9_sangiin" },
],

n9_sangiin: [
  { bg: "pressroom", bgm: "tension", date: "6月26日（土）15時00分　盛岡駅前" },
  { t: G => `参院選の公示から2日。\n${npName(G)}の旗を立てた選挙カーの上から、小沢は「政権交代の原点に戻る」と訴えた。` },
  { choice: [
    { t: "1人区に候補を立て、民主党と正面からぶつかる", fx: { front: 2, rel_kan: -2 }, set: { npCampaign: "fight" } },
    { t: "比例代表に集中し、党の名前を広める", fx: { sup: 1 }, set: { npCampaign: "pr" } },
  ]},
  { bg: "countroom", bgm: "tension", date: "7月11日（日）20時00分　新党本部" },
  { event: { img: "end_flag", cap: "7月11日。\n雑居ビルの一室を借りた新党の本部に、小さなテレビが1台置かれていた。" } },
  { run: G => {
      const f = G.flags, s = G.stats;
      f.npSan = clamp(1, 25, Math.round(f.splitN / 22 + (s.sup - 25) / 3 + (f.npCampaign === "pr" ? 3 : 1) + (f.npPartner === "ldp" ? -2 : 0)));
      const dpjWon = clamp(25, 60, Math.round(40 - f.npSan / 2 + (s.sup - 25) / 4));
      sangiinCalc(G, dpjWon);
      const ss = initSeats(G).san; ss.newp = (ss.newp || 0) + f.npSan; ss.other = Math.max(0, ss.other - f.npSan);
  } },
  { results: { sub: "第22回参議院議員通常選挙　改選121", title: "開票結果",
    rows: G => [["民主党", G.flags.sangiin.dpj + "議席", null], ["自民党", G.flags.sangiin.ldp + "議席", null], [npName(G), G.flags.npSan + "議席", G.flags.npSan >= 8]],
    foot: G => G.flags.npSan >= 8 ? `${npName(G)}は、${G.flags.npSan}議席を得た。どの党も、新党の協力なしには参院の過半数を握れない。` : `${npName(G)}は、${G.flags.npSan}議席にとどまった。` } },
  { news: G => [ { o: NA, h: `小沢新党、${G.flags.npSan}議席　${G.flags.npSan >= 8 ? "参院のカギ握る" : "伸び悩み"}`, s: `11日の参院選で、小沢新党「${npName(G)}」は${G.flags.npSan}議席を獲得した。` }, { o: NT, h: G.flags.npSan >= 8 ? "小沢新党がキャスティングボート" : "小沢新党、伸び悩む", s: "番組では、各党の勢力図を示して新党の存在感を伝えた。", p: "end_flag" } ] },
  { ch6: G => ({ board: "news", title: `【参院選】小沢新党「${npName(G)}」${G.flags.npSan}議席　★500`, date: "2010/07/11(日)", time: "23:00", posts: pad([
    G.flags.npSan >= 8 ? "小沢新党、意外と取ったな" : "小沢新党、惨敗ｗｗｗ", "壊し屋の時代は終わった", ">>3\n終わってない", "テレビは小沢の顔ばっかり", "東都テレビ、まだ小沢を追いかけてる",
    "ミンスも新党もいらん", "閣下の自民に頑張ってほしい", "これからの政局が面白くなる", "メシウマ", "これも全部小沢ってやつの仕業なんだ",
  ], true) }) },
  { if: G => G.flags.npSan >= 8 && G.flags.npPartner !== "none" || G.flags.npSan >= 12, then: "n9_king", else: "n9_end" },
],

n9_king: [
  { bg: "ryotei", bgm: "ryotei", date: "7月20日（火）22時00分　赤坂の料亭" },
  { event: { img: "end_kingmaker", cap: "赤坂の料亭の奥座敷。\n三つ並んだ座布団の、真ん中に、小沢一郎が座った。" } },
  { who: G => G.flags.npPartner === "ldp" ? "tanigaki" : "kan", t: G => G.flags.npPartner === "ldp" ? "小沢さん。自民党と新党で、参院の過半数を握れます。……首相は、どなたに。" : "小沢さん。民主党と新党で、もう一度、政権を立て直したい。条件を、聞かせてください。" },
  { choice: [
    { t: "「首相は、私が決める」", fx: { front: 3, grp: 2 }, set: { kingStyle: "maker" } },
    { t: "「政策で組む。人事には口を出さない」", fx: { ideal: 2 }, set: { kingStyle: "policy" } },
  ]},
  { ending: "kingmaker" },
],
n9_end: [ { ending: "new_party" } ],

});

Object.assign(ENDINGS, {
  kingmaker: G => ({ title: "キャスティングボート", img: "end_kingmaker", share: "新党を率い、政権の行方を握った。", span: "2009年5月11日〜2010年7月20日",
    text: [`2010年7月。小沢一郎が率いる「${npName(G)}」は、参院で${G.flags.npSan}議席を得た。`, G.flags.npPartner === "ldp" ? "自民党と組むか、民主党と組むか。どちらに付くかで、政権が決まる。小沢は、自民党の谷垣総裁と手を握った。" : "どの党も、新党の協力なしには国会を動かせない。小沢は、古巣の民主党と、条件つきで手を組んだ。", G.flags.kingStyle === "maker" ? "首相の名前を決めたのは、首相でも与党でもなく、小沢一郎だった。" : "小沢は、人事には口を出さず、政策の約束だけを求めた。"],
    after: [{ title: npName(G), text: `衆参${G.flags.splitN + G.flags.npSan}人の勢力として、政権の要に座った。` }, { title: "民主党", text: G.flags.npPartner === "dpj" ? "首相を替え、新党との連立で政権を続けた。" : "政権を失い、野党に戻った。" }, ...afterCommon(G)],
    verdict: ["小沢一郎は、政権の主にはならなかった。だが、政権の主を選ぶ立場に立った。", "1993年、8党派をまとめて細川政権をつくったときと、同じ場所だった。", "数で政治を動かす。それを最後まで貫いた男の、ひとつの到達点である。"],
    history: HIST + "史実でも、小沢一郎は2012年に民主党を離れ、新党「国民の生活が第一」を結成した。" }),
});
// 新党の結末：議席で文章を変える
(function patchNewParty() {
  const base = ENDINGS.new_party;
  ENDINGS.new_party = G => {
    const e = base(G);
    if (G.flags.npSan === undefined) return e;
    return { ...e, span: "2009年5月11日〜2010年7月11日",
      text: [`2010年6月、小沢一郎は${G.flags.splitN}人とともに民主党を出て、「${npName(G)}」を旗揚げした。`, `7月の参院選で、${npName(G)}は${G.flags.npSan}議席を得た。`, G.flags.npSan >= 8 ? "政権の行方を左右するほどの数ではなかった。だが、無視できる数でもなかった。" : "新党の旗は、選挙のあと、少しずつ色あせていった。"] };
  };
})();

// ─── 入口：党を割ったら、すぐ結末にせず新党の道へ ───
(function hookNewParty() {
  const a = STORY.t9_split; const i = a.findIndex(st => st.ending === "new_party");
  if (i >= 0) a[i] = { go: "n9_name" };
})();
