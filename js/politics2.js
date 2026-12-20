// 政権100日の支持率、外国人参政権、小林千代美議員の陣営の事件、生方副幹事長の解任騒動、
// 国会法の改正（官僚答弁の禁止）、日曜の討論番組、6ちゃんねるでの小沢の呼び名（2009年〜2010年）
const PA = "akatsuki", PM2 = "minpo", PY = "yamato", PT = "tohto", PB = "bunsho", PK = "yukan";

Object.assign(CHARS, {
  ubukata: { name: "生方 幸夫", role: "民主党 副幹事長", img: "p_ubukata" },
  makabe:  { name: "真壁 玲子", role: "東都テレビ「日曜政治スタジオ」キャスター", img: "p_makabe" },
});
Object.assign(PROFILES, {
  ubukata: { group: "民主党", text: "千葉県選出の衆院議員。党の副幹事長。2010年3月、新聞のインタビューで党の運営を批判した。" },
  makabe:  { group: "記者", text: "48歳。東都テレビの日曜朝の討論番組の司会者。政治家に逃げ道を与えない質問で知られる。（架空の人物）" },
});

// 6ちゃんねるでの小沢の呼び名
var ozNick = G => {
  const f = G.flags, r = f.route;
  if (r === "pm" || f.pm2010) return f.t8Kensin === "stay" ? "剛腕首相（続投中）" : "剛腕首相";
  if (r === "sg") return f.ubukata === "fire" ? "独裁幹事長" : "闇将軍";
  if (r === "cabinet") return "影の総理";
  if (r === "shadow") return "闇将軍";
  if (r === "opp" || r === "newparty" || f.t9Choice === "split") return "壊し屋";
  if (r === "free") return "一兵卒";
  return "小沢";
};
const NICK_POSTS = [
  n => `これも全部${n}ってやつの仕業なんだ`, n => `${n}（笑）`, n => `${n}がまた何かやってる`, n => `どうせ裏で${n}が動いてる`,
  n => `${n}の顔、テレビで見飽きた`, n => `${n}とか呼ばれてて吹く`,
];
var ch6Extra = th => {
  if (!G || !th || th.board !== "news" || !th.date) return th;
  if (th.date < "2009/09/16" || !/小沢|民主|政治|首相|幹事長|参院選|国会|普天間|予算|政権|内閣/.test(th.title)) return th;
  const n = ozNick(G); if (n === "小沢") return th;
  const h = [...th.title].reduce((a, c) => a + c.charCodeAt(0), 0);
  return { ...th, posts: [...th.posts, NICK_POSTS[h % NICK_POSTS.length](n)] };
};

Object.assign(STORY, {

// ─── 2009年12月24日　政権100日の支持率 ───
p2_100: [
  { bg: "study", bgm: "night", date: G => route(G) === "pm" ? "12月24日（木）21時00分　首相公邸" : "12月24日（木）21時00分　私邸" },
  { run: G => { G.flags.poll100 = clamp(5, 90, G.stats.sup); } },
  { t: G => `12月24日。\n${pmName(G)}内閣の発足から、100日が過ぎた。\n各社の世論調査で、内閣支持率は${G.flags.poll100}％だった。` },
  { news: G => [ { o: PA, h: `政権100日　内閣支持率${G.flags.poll100}％`, s: `暁新報社の世論調査で、${pmName(G)}内閣の支持率は${G.flags.poll100}％となった。発足直後の7割台から${G.flags.poll100 >= 60 ? "わずかに下がったものの、高い水準を保っている" : G.flags.poll100 >= 45 ? "大きく下がった" : "急落し、政権運営に黄信号がともった"}。`, p: "ph_kantei" } ] },
  { ch6: G => ({ board: "news", title: `【世論調査】政権100日、内閣支持率${G.flags.poll100}％　★300`, date: "2009/12/24(木)", time: "22:00", posts: pad([
    G.flags.poll100 >= 60 ? "まだこんなに支持してる奴いるのかよ" : G.flags.poll100 >= 45 ? "ハネムーン終了" : "100日で急落ｗｗｗ", "マスゴミの世論調査（笑）", "固定電話にしかかけない調査", "麻生の最後より高いのがムカつく", ">>4\nそのうち抜く",
    "テレビは「まだ高い水準」とか言ってる", "東都テレビの忖度", "子ども手当で釣られた層", "政権交代（笑）", "閣下カムバック",
    "100日で何したの？", ">>11\n仕分け", "来年の参院選が楽しみだなぁ（ニッコリ）", "メシウマの日は近い",
  ], true) }) },
],

// ─── 2010年1月12日　外国人参政権 ───
p2_sansei: [
  { bg: "office", bgm: "office", date: "1月12日（火）10時00分　赤坂・小沢事務所" },
  { who: "mamiya", t: G => route(G) === "pm" ? "総理、永住外国人に地方選挙の投票権を認める法案です。党内の推進派は、通常国会に政府として出してほしいと。……国民新党の亀井さんは、「出すなら連立を考え直す」と言っています。" : "先生、永住外国人の地方参政権の法案です。推進派は、政府に通常国会で出させてほしいと言っています。国民新党の亀井さんは、強く反対しています。" },
  { choice: [
    { t: G => route(G) === "pm" ? "政府の法案として、通常国会に出す" : "政府の法案として出させる", fx: { coal: -3, sup: -3, ideal: 1, rel_kamei: -3 }, set: { sansei: "gov" } },
    { t: "党の議員立法にとどめる", fx: { coal: -1, sup: -1, rel_kamei: -1 }, set: { sansei: "member" } },
    { t: "今国会は見送る", fx: { rel_kamei: 1 }, set: { sansei: "no" } },
  ]},
  { when: fl("sansei", "gov"), who: "kamei", t: "小沢さん、外国人の参政権は、国の形の問題だ。国民新党は、閣議で署名はしない。わしの目の黒いうちは、通さんよ。" },
  { news: G => [ { o: PT, h: ({ gov: "外国人参政権法案、政府提出へ", member: "外国人参政権、議員立法で提出の方向", no: "外国人参政権法案、今国会は見送り" })[G.flags.sansei], s: "永住外国人に地方選挙の投票権を認める法案をめぐり、与党内の調整が続いている。国民新党は強く反対している。", p: "ph_kantei" },
    G.flags.sansei === "no" ? { o: PM2, h: "参政権の議論を止めるな", s: "地域に根を下ろして暮らす永住外国人の声を、どう政治に届けるか。議論は続けるべきだ。", ed: true } : { o: PY, h: "外国人参政権は憲法の趣旨に反する", s: "参政権は国民固有の権利だ。地方選挙であっても、拙速な導入は許されない。", ed: true } ] },
  { ch6: G => ({ board: "news", title: ({ gov: "【政治】外国人参政権法案、政府提出へ　国民新は反対　★1000", member: "【政治】外国人参政権、議員立法で提出の方向　★600", no: "【政治】外国人参政権法案、今国会は見送り　★300" })[G.flags.sansei], date: "2010/01/12(火)", time: "20:00", posts: pad([
    G.flags.sansei === "no" ? "とりあえず阻止" : "ついに来たか", G.flags.sansei === "no" ? "参院選の後に出してくるぞ" : "これが民主の本性", "亀井GJ", "国民新党がんばれ", "テレビはこの話題をほとんど扱わない",
    "マスゴミが報道しない自由を発動", "東都テレビ、完全スルー", "麻生さんなら絶対やらない", "閣下カムバック", "保守層がミンスから離れる",
    "参院選で鉄槌を", "地方から反対の意見書が出まくってる", "これは許せん", "ミンスに入れた奴、今どんな気持ち？",
  ], true) }) },
],

// 2010年3月、外国人参政権のその後
p2_sansei_after: [
  { news: G => [ G.flags.sansei === "gov" ? (G.flags.coalition3 !== false ? { o: PA, h: "外国人参政権法案、提出断念　国民新党が閣議署名を拒否", s: "政府は、永住外国人の地方参政権法案の今国会への提出を断念した。国民新党の亀井代表代行が、閣議での署名を拒む姿勢を崩さなかった。" } : { o: PA, h: "外国人参政権法案を国会に提出　審議入りは見通せず", s: "政府は永住外国人の地方参政権法案を国会に提出した。野党の反発は強く、審議入りの見通しは立っていない。" }) : { o: PA, h: "外国人参政権の議員立法、党内でたなざらし", s: "民主党内の推進派が準備した法案は、参院選への影響を懸念する声に押され、提出の時期が決まらないままだ。" } ] },
],

// ─── 2010年3月1日　小林千代美議員の陣営の事件 ───
p2_kobayashi: [
  { bg: "office", bgm: "tension", date: "3月1日（月）9時00分　赤坂・小沢事務所" },
  { news: [ { o: PT, h: "小林千代美議員の陣営幹部を逮捕　北教組の違法献金事件", s: "札幌地検は1日、民主党の小林千代美衆院議員の陣営に、北海道教職員組合から違法な資金が渡ったとされる事件で、陣営の幹部を政治資金規正法違反の疑いで逮捕した。", p: "ph_raid" }, { o: PY, h: "労組と民主党の不透明な関係を正せ", s: "教職員組合から選挙資金が流れていたとすれば、民主党の支持団体との関係そのものが問われる。", ed: true } ] },
  { who: "mamiya", t: G => route(G) === "pm" ? "総理、小林議員の件です。野党は、議員辞職を求めています。党の代表として、どうされますか。" : "先生、小林千代美議員の件です。党として、どう対応しますか。小林議員を公認したのは、選挙の責任者だった先生です。" },
  { choice: [
    { t: "議員辞職を求める", fx: { sup: 2, grp: -2 }, set: { koba: "resign" } },
    { t: "離党させる", fx: { sup: 1, grp: -1 }, set: { koba: "leave" } },
    { t: "本人の判断に任せる", fx: { sup: -2, grp: 1 }, set: { koba: "keep" } },
  ]},
  { news: G => [ { o: PA, h: ({ resign: "民主、小林議員に辞職を要求", leave: "小林千代美議員が離党", keep: "小林議員の進退「本人の判断」　民主党" })[G.flags.koba], s: ({ resign: "民主党は、陣営の幹部が逮捕された小林千代美衆院議員に、議員辞職を求めた。", leave: "陣営の幹部が逮捕された小林千代美衆院議員は、民主党を離党した。", keep: "民主党は、小林千代美衆院議員の進退について「本人が判断すること」として、辞職を求めない考えを示した。" })[G.flags.koba] } ] },
  { ch6: G => ({ board: "news", title: "【政治】民主・小林千代美議員の陣営幹部を逮捕　北教組から違法献金　★500", date: "2010/03/01(月)", time: "20:00", posts: pad([
    "北教組（笑）", "日教組マネー", "ミンスの支持母体ってこういうの", G.flags.koba === "keep" ? "辞めないのかよ" : "辞職要求は当然", "小沢の秘書に続いてこれ",
    "テレビは北教組の名前をあまり出さない", "マスゴミの労組への配慮", "麻生さんの頃はこんなのなかった", "政治とカネ党", "閣下カムバック",
    "子どもに教える側が違法献金", "参院選の北海道どうなる", "ブーメラン党", "メシウマ",
  ], true) }) },
],

// ─── 2010年3月18日　生方副幹事長の解任騒動（幹事長の道）───
p2_ubukata: [
  { bg: "office", bgm: "tension", date: "3月18日（木）9時00分　民主党本部　幹事長室" },
  { news: [ { o: PA, h: "生方副幹事長「小沢氏は自ら進退を」　インタビューで党運営を批判", s: "民主党の生方幸夫副幹事長は、暁新報のインタビューで、党の運営について「権力が幹事長室に集中し、自由に物が言えない」と批判し、小沢幹事長は自ら進退を判断すべきだと述べた。" } ] },
  { who: "saegusa", t: "幹事長、生方さんのインタビューです。……幹事長室の何人かは、副幹事長を解任すべきだと言っています。" },
  { choice: [
    { t: "副幹事長を解任する", fx: { grp: 2, sup: -2, prs: 1 }, set: { ubukata: "fire" } },
    { t: "本人を呼んで、直接話を聞く", fx: { sup: 1, grp: -1, rel_ubukata: 2 }, set: { ubukata: "talk" } },
    { t: "何もしない。言わせておけ", fx: { front: 1 }, set: { ubukata: "ignore" } },
  ]},
  { when: fl("ubukata", "fire"), news: [ { o: PT, h: "生方副幹事長を解任　党執行部批判で", s: "民主党は18日、党の運営を批判した生方幸夫副幹事長を解任した。番組では「物言えば唇寒し」と、党内の締め付けを批判する声を伝えた。", p: "ph_scrum" }, { o: PY, h: "批判を許さぬ党に政権を担う資格はない", s: "執行部を批判しただけで役職を奪う。自由な言論を掲げてきた党の自己否定だ。", ed: true }, { o: PK, h: "小沢「恐怖政治」の実態", s: "副幹事長の首を一夜で切った幹事長室。党内には「次は自分か」と怯える声が広がっているという。" } ] },
  { when: fl("ubukata", "fire"), ch6: { board: "news", title: "【政治】民主・生方副幹事長を解任　小沢氏批判で　★900", date: "2010/03/18(木)", time: "20:00", posts: pad([
    "粛清きたｗｗｗ", "北朝鮮かよ", "物言えば唇寒し", "これが民主党の言論の自由", "生方がんばれ",
    "テレビもさすがに叩いてる", "東都テレビ、生方を英雄扱い", "麻生さんの自民でもここまでしない", "閣下は批判されても笑ってた", "恐怖政治",
    "これで支持率また下がる", "誰が解任を決めたんだ", ">>12\n言わなくてもわかるだろ", "メシウマ",
  ], true) } },
  { when: fl("ubukata", "fire"), bg: "office", bgm: "tension", date: "3月23日（火）9時00分　民主党本部　幹事長室" },
  { when: fl("ubukata", "fire"), who: "saegusa", t: "幹事長……解任への批判が収まりません。世論調査でも、9割近くが解任はおかしいと答えています。撤回すべきだという声が、党内からも。" },
  { when: fl("ubukata", "fire"), choice: [
    { t: "生方と会い、解任を撤回する", fx: { sup: 1, front: -1, grp: -1, rel_ubukata: 1 }, set: { ubukata: "undo" } },
    { t: "撤回はしない", fx: { sup: -3, grp: 1, prs: 1 }, set: { nonoEnemy: true } },
  ]},
  { when: fl("ubukata", "undo"), news: [ { o: PA, h: "生方氏の解任を撤回　小沢幹事長と会談", s: "民主党は23日、生方幸夫副幹事長の解任を撤回した。小沢幹事長と生方氏が会談し、続投が決まった。" } ] },
  { when: fl("ubukata", "undo"), ch6: { board: "news", title: "【政治】民主、生方副幹事長の解任を撤回　★400", date: "2010/03/23(火)", time: "19:00", posts: pad([
    "5日で撤回ｗｗｗ", "世論にビビった", "最初からやるなよ", "ドタバタ政権", "テレビは「異例の撤回」",
    "結局、生方の勝ち", "党内ガタガタ", "閣下カムバック", "参院選どうすんの", "（ ´_ゝ`）ﾌｰﾝ",
  ], true) } },
  { when: fl("ubukata", "talk"), who: "ubukata", t: "……幹事長。まさか、呼んでいただけるとは思いませんでした。私は、党を良くしたいだけなんです。" },
  { when: fl("ubukata", "talk"), news: [ { o: PA, h: "小沢幹事長、生方副幹事長と会談　「意見は聞く」", s: "小沢幹事長は、党の運営を批判した生方副幹事長と会談し、「意見は意見として聞く」と述べた。処分は見送った。" } ] },
  { when: G => ["talk", "ignore"].includes(G.flags.ubukata), ch6: G => ({ board: "news", title: G.flags.ubukata === "talk" ? "【政治】小沢幹事長、批判した生方副幹事長と会談「意見は聞く」　★300" : "【政治】生方副幹事長が小沢幹事長を批判「自由に物が言えない」　★400", date: "2010/03/18(木)", time: "21:00", posts: pad([
    G.flags.ubukata === "talk" ? "小沢が会って話を聞いたｗｗｗ" : "身内から批判きた", G.flags.ubukata === "talk" ? "意外と大人の対応" : "生方、消されるぞ", "党内ガタガタ", "テレビは生方の発言を何回も流してる", "東都テレビ、反小沢の議員を出しまくり",
    "麻生さんの頃の自民よりひどい", "閣下カムバック", "物言えば唇寒し", "参院選どうすんの", "（ ´_ゝ`）ﾌｰﾝ",
  ], true) }) },
],

// ─── 2010年5月14日　国会法の改正（官僚の国会答弁の禁止）───
p2_kokkai: [
  { bg: "office", bgm: "office", date: "5月14日（金）10時00分　赤坂・小沢事務所" },
  { who: "mamiya", t: G => route(G) === "pm" ? "総理、国会法の改正案です。国会で官僚に答弁させず、大臣や副大臣が答える。政治主導の総仕上げだと、党は言っています。野党は「審議の空洞化だ」と反発しています。" : "先生、国会法の改正案です。官僚の国会での答弁を禁じる。……先生が長年言ってきたことです。会期末まで1か月しかありませんが、どうしますか。" },
  { choice: [
    { t: "会期末までに、押し切って成立させる", fx: { exe: 1, sup: -2, prs: 1, coal: -1 }, set: { kokkai: "force" } },
    { t: "野党と協議しながら、次の国会に回す", fx: { sup: 1, ideal: 1 }, set: { kokkai: "talk" } },
    { t: "参院選の前は見送る", fx: { front: -1 }, set: { kokkai: "no" } },
  ]},
  { when: G => G.flags.kokkai === "force" && G.stats.coal >= 8, run: G => { G.flags.kokkaiPassed = true; addLawG(G, "国会法改正（官僚の国会答弁の禁止）"); } },
  { news: G => [ G.flags.kokkaiPassed ? { o: PT, h: "改正国会法が成立　官僚の答弁を原則禁止", s: "国会で官僚が答弁することを原則として禁じる改正国会法が、与党の賛成多数で成立した。野党は「審議の空洞化だ」と反発し、採決を退席した。", p: "ph_meeting" } : G.flags.kokkai === "force" ? { o: PT, h: "国会法改正案、会期末で廃案に", s: "与党は国会法改正案の成立を目指したが、連立の足並みがそろわず、会期末で廃案となった。", p: "ph_meeting" } : { o: PA, h: "国会法改正案、今国会での成立見送り", s: "民主党は、官僚の国会答弁を禁じる国会法改正案の今国会での成立を見送った。" },
    G.flags.kokkaiPassed ? { o: PY, h: "官僚を黙らせても政治主導にはならない", s: "政策に詳しい官僚の説明を封じれば、国会の審議の質が落ちる。数の力で押し切った与党の責任は重い。", ed: true } : { o: PM2, h: "国会改革は与野党で丁寧に", s: "国会のルールは、与野党が共有するものだ。政治主導の理念は理解できるが、合意づくりを急ぐべきではない。", ed: true } ] },
  { ch6: G => ({ board: "news", title: G.flags.kokkaiPassed ? "【国会】改正国会法が成立　官僚の答弁を禁止　★700" : "【国会】国会法改正案、成立見送り　★200", date: "2010/05/14(金)", time: "20:00", posts: pad([
    G.flags.kokkaiPassed ? "官僚に答弁させないとか独裁" : "見送りｗｗｗ", G.flags.kokkaiPassed ? "大臣が答えられるのかよ" : "政治主導（笑）", "ミンスの大臣、何も知らないのに", "答弁が全部「確認して後日」になるぞ", "テレビは「政治主導の実現」とか持ち上げてる",
    "東都テレビの忖度", "麻生さんは自分の言葉で答弁してた", ">>7\n漢字は読めなかったけどな", ">>8\nそれは言うな", "閣下カムバック",
    "強行採決（笑）", "数の暴力", "国会の空洞化", "メシウマ",
  ], true) }) },
],

// ─── 2010年2月7日　日曜朝の討論番組 ───
p2_tv: [
  { bg: "office", bgm: "office", date: "2月5日（金）18時00分　赤坂・小沢事務所" },
  { who: "mamiya", t: "先生、東都テレビの日曜の討論番組から、出演の依頼です。不起訴のことを、ご自身の言葉で説明してほしいと。……生放送です。" },
  { choice: [
    { t: "出る", fx: {}, set: { tv: "yes" } },
    { t: "断る", fx: { front: 1, sup: -1 }, set: { tv: "no" } },
  ]},
  { when: fl("tv", "no"), ch6: { board: "news", title: "【テレビ】小沢氏、日曜討論の出演を拒否　スタジオに空席の椅子　★300", date: "2010/02/07(日)", time: "10:00", posts: pad([
    "逃げたｗｗｗ", "空席の椅子が全てを物語ってる", "説明責任（笑）", "国会で説明する（しない）", "東都テレビ、空席の演出いやらしい",
    "でもテレビに出ないのは昔から", "麻生さんは毎日ぶら下がりに答えてた", "閣下カムバック", "日曜の朝から空席", "メシウマ",
  ], true) } },
  { when: fl("tv", "no"), news: [ { o: PT, h: "小沢氏、討論番組への出演を断る", s: "東都テレビの日曜討論への出演を依頼された小沢一郎氏は、「国会で説明する」として出演を断った。番組では、空席の椅子を映した。", p: "ph_tvdebate" } ] },
  { when: fl("tv", "yes"), bg: "pressroom", bgm: "tension", date: "2月7日（日）9時00分　東都テレビ　第1スタジオ" },
  { when: fl("tv", "yes"), event: { img: "ph_tvdebate", cap: "2月7日（日）、朝9時。\n東都テレビ「日曜政治スタジオ」。\n赤いランプがついた。生放送が始まった。" } },
  { when: fl("tv", "yes"), run: G => { G.flags.tvScore = 0; G.flags.tvQ = 0; } },
  { when: fl("tv", "yes"), who: "makabe", t: "小沢さん、まず伺います。元秘書が3人起訴されました。ご自身は不起訴です。……国民は、納得していると思いますか。" },
  { when: fl("tv", "yes"), timer: 10, choice: [
    { t: "「検察が1年かけて調べ、不起訴とした。それが答えだ」", fx: { prs: 1 }, set: { tvQ: -1 } },
    { t: "「納得していない方がいるのは、わかっている。だから、ここに来た」", fx: { sup: 1 }, set: { tvQ: 2 } },
    { t: "「真壁さんは、納得していないんですか」と聞き返す", fx: { front: 1 }, set: { tvQ: 0 } },
  ], timeout: { t: "小沢は、しばらく黙った。\nスタジオの空気が凍った。", set: { tvQ: -2 } } },
  { when: fl("tv", "yes"), run: G => { G.flags.tvScore += G.flags.tvQ || 0; G.flags.tvQ = 0; } },
  { when: fl("tv", "yes"), who: "shirakawa", t: "小沢さん、自民党の白河です。4億円の土地の原資は、どこから出たんですか。それを言わないから、誰も信じないんですよ。" },
  { when: fl("tv", "yes"), timer: 10, choice: [
    { t: "「私の個人の資金だ。何度も説明している」", fx: {}, set: { tvQ: 0 } },
    { t: "「白河さん、自民党の時代の政治資金も、ここで全部話しましょうか」", fx: { front: 1, rel_shirakawa: -2 }, set: { tvQ: 1 } },
    { t: "「資料は、すべて公開する。番組にもお渡しする」", fx: { sup: 2, prs: -1 }, set: { tvQ: 2 } },
  ], timeout: { t: "答えに詰まった。\n白河が「答えられないんですね」と重ねた。", set: { tvQ: -2 } } },
  { when: fl("tv", "yes"), run: G => { G.flags.tvScore += G.flags.tvQ || 0; G.flags.tvQ = 0; } },
  { when: fl("tv", "yes"), who: "makabe", t: "最後に伺います。夏の参院選。小沢さんがいることは、民主党にとって、プラスですか、マイナスですか。" },
  { when: fl("tv", "yes"), timer: 10, choice: [
    { t: "「それは、国民が決めることだ」", fx: {}, set: { tvQ: 1 } },
    { t: "「選挙は、私が一番よく知っている。勝たせてみせる」", fx: { grp: 1, sup: -1 }, set: { tvQ: -1 } },
    { t: "「マイナスなら、いつでも身を引く」", fx: { sup: 1, front: -1 }, set: { tvQ: 2 } },
  ], timeout: { t: "沈黙のまま、番組はCMに入った。", set: { tvQ: -2 } } },
  { when: fl("tv", "yes"), run: G => { G.flags.tvScore += G.flags.tvQ || 0; G.flags.tvQ = 0; } },
  { when: fl("tv", "yes"), run: G => { const s = G.flags.tvScore; G.flags.tvResult = s >= 4 ? "good" : s >= 1 ? "mid" : "bad"; G.stats.sup = clamp(0, 100, G.stats.sup + ({ good: 3, mid: 0, bad: -3 })[G.flags.tvResult]); } },
  { when: fl("tv", "yes"), news: G => [ { o: PT, h: ({ good: "小沢氏、生放送で「資料を公開」　討論番組で説明", mid: "小沢氏が討論番組に出演　説明は平行線", bad: "小沢氏、討論番組で答えに詰まる" })[G.flags.tvResult], s: "7日の東都テレビ「日曜政治スタジオ」に小沢一郎氏が出演し、元秘書の起訴などについて語った。", p: "ph_tvdebate" },
    { o: PB, h: ({ good: "テレビ嫌いの小沢が見せた「別の顔」", mid: "小沢、テレビ出演の舞台裏", bad: "小沢、生放送で凍りついた3秒間" })[G.flags.tvResult], s: "めったにテレビに出ない小沢氏の出演の裏側を追った。" } ] },
  { when: fl("tv", "yes"), ch6: G => ({ board: "news", title: ({ good: "【テレビ】小沢氏が日曜討論に生出演「資料は全部公開する」　★600", mid: "【テレビ】小沢氏が日曜討論に生出演　★400", bad: "【テレビ】小沢氏、日曜討論で沈黙　★800" })[G.flags.tvResult], date: "2010/02/07(日)", time: "10:30", posts: pad([
    ({ good: "意外とまともに答えてた", mid: "結局何も説明してない", bad: "黙ったｗｗｗ" })[G.flags.tvResult], "テレビ出るの珍しいな", "白河のツッコミGJ", "キャスターの真壁、容赦ない", G.flags.tvResult === "good" ? "ちょっと見直した" : "やっぱり説明できないんだな",
    "東都テレビ、珍しく攻めてる", "麻生さんは毎日ぶら下がりに答えてた", "閣下カムバック", "日曜の朝から小沢の顔", "実況スレすごい勢いだった",
    "テレビ嫌いの小沢がテレビに出た理由", ">>11\n参院選対策", "（ ´_ゝ`）ﾌｰﾝ", "メシウマ",
  ], true) }) },
],

});

(function hookPolitics2() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };
  const gov = G => ["pm", "sg", "cabinet"].includes(route(G)) && !G.flags.grand09;

  // 政権100日（2009年12月24日）：予算の閣議決定（12月25日）の前
  STORY.t6_budget.unshift({ when: G => G.flags.t4Done && route(G) !== "opp", call: "p2_100" });

  // 外国人参政権（2010年1月12日）：家宅捜索（1月13日）の前
  ins("t7_start", st => st.date && /1月13日/.test(String(st.date)), { when: gov, call: "p2_sansei" }, false);

  // 小林千代美議員（2010年3月1日）と外国人参政権のその後：3月8日の普天間の前
  ins("t8_start", st => st.call === "x8_laws", { when: G => ["pm", "sg"].includes(route(G)), call: "p2_kobayashi" }, true);
  ins("t8_start", st => st.call === "p2_kobayashi", { when: G => G.flags.sansei && G.flags.sansei !== "no", call: "p2_sansei_after" }, true);

  // 生方副幹事長（2010年3月18日）：普天間の判断のあと
  ins("t8_start", st => st.call === "x8_newparties", { when: G => route(G) === "sg", call: "p2_ubukata" }, false);

  // 国会法（2010年5月14日）：5月下旬の場面の前
  const may = STORY.t8_may;
  const idx = may.findIndex(st => ["hf_0523", "bf_package", "bf_delay"].includes(st.call) || (st.date && /5月28日/.test(String(st.date))));
  if (idx >= 0) may.splice(idx, 0, { when: G => ["pm", "sg"].includes(route(G)) && !G.flags.grand09, call: "p2_kokkai" });

  // 討論番組（2010年2月7日）：起訴と不起訴（2月4日）のあと
  ins("t7_taikai", st => st.call === "rn_datsuzei", { when: G => G.flags.route !== "opp", call: "p2_tv" }, true);

  // 参院選への響き
  const oldCalc = sangiinCalc;
  sangiinCalc = (G, base, ...rest) => oldCalc(G, base + (G.flags.sansei === "gov" ? -2 : G.flags.sansei === "member" ? -1 : 0) + (G.flags.koba === "keep" ? -1 : 0) + (G.flags.ubukata === "fire" ? -1 : 0) + (G.flags.tvResult === "good" ? 1 : G.flags.tvResult === "bad" ? -1 : 0), ...rest);

  // 外国人参政権を政府で出そうとした → 亀井が連立を割る話を持ち出す（国民新党の郵政の約束にも響く）
  ins("t8_may", st => st.date && /5月28日/.test(String(st.date)), { when: G => G.flags.sansei === "gov" && G.flags.coalition3 !== false && relOf(G, "kamei") <= -3, news: [ { o: PA, h: "亀井氏「参政権なら連立離脱も」　国民新党", s: "国民新党の亀井静香代表代行は、永住外国人の地方参政権法案について「出すなら連立を離れる」と改めて述べ、政府をけん制した。" } ] }, false);

  // エンディングの「その後」
  const oldEp = epMore;
  epMore = (G, id) => {
    const out = oldEp(G, id), f = G.flags;
    if (f.kokkaiPassed) out.push({ title: "国会", text: "官僚の国会答弁は、原則として禁じられた。大臣たちは、答弁の勉強に追われた。" });
    if (f.sansei === "gov") out.push({ title: "外国人参政権", text: "法案は成立しなかった。この法案をめぐる議論は、その後も保守層の民主党離れの一因として語られた。" });
    if (f.ubukata) out.push({ title: "生方 幸夫", text: f.ubukata === "talk" ? "小沢と直接話したことを、のちに「意外だった」と振り返った。" : f.ubukata === "undo" ? "解任の撤回で、党内の自由な議論の象徴として名前が残った。" : f.ubukata === "fire" ? "副幹事長を解かれたまま、党内の反小沢の論客になった。" : "副幹事長を続け、党の運営に意見を言い続けた。" });
    return out;
  };
})();
