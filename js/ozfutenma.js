// 小沢総理の道の普天間：選んだ言葉が、見出しとネットのあだ名になる
// （鳩山首相の道の「最低でも県外」「トラスト・ミー」「腹案」「学べば学ぶほど」にあたる場面）
const ZA = "akatsuki", ZM = "minpo", ZY = "yamato", ZT = "tohto", ZB = "bunsho", ZK = "yukan";
const ozPM = G => route(G) === "pm" && !G.flags.pm2010;
const ozPhrase = G => ({ kengai: "県外を目指す", kokugai: "国外も視野に", gooi: "日米合意を尊重" })[G.flags.ozOki] || "";

Object.assign(STORY, {

// ─── 2009年7月19日　代表として沖縄で（代表を続けた道）───
oz_0719: [
  { bg: "pressroom", bgm: "tension", date: "7月19日（日）15時00分　沖縄市" },
  { t: "沖縄市の体育館。\n選挙を前にした集会に、3000人が詰めかけていた。\n普天間のことを、誰もが代表の口から聞きたがっていた。" },
  { choice: [
    { t: "「普天間は、最低でも県外。政権をとったら、必ずやる」", fx: { sup: 2, coal: 2, exe: -1 }, set: { ozOki: "kengai" } },
    { t: "「国外への移転も視野に、アメリカと対等に話をする」", fx: { sup: 1, coal: 1, ideal: 1 }, set: { ozOki: "kokugai" } },
    { t: "「日米の合意は尊重する。そのうえで、沖縄の負担を減らす」", fx: { exe: 2, coal: -1, sup: -1 }, set: { ozOki: "gooi" } },
  ]},
  { news: G => [ { o: ZT, h: `小沢代表、沖縄で「${ozPhrase(G)}」`, s: "番組では、会場の大きな拍手と、米政府の関係者の困惑の声を伝えた。", p: "ph_street" }, { o: ZA, h: `普天間、小沢代表「${ozPhrase(G)}」`, s: "民主党の小沢代表は沖縄で演説し、普天間飛行場の移設についての考えを示した。政権交代後の日米関係に影響しそうだ。" }, { o: ZY, h: G.flags.ozOki === "gooi" ? "現実的な発言を評価する" : "選挙向けの空約束は禍根を残す", s: G.flags.ozOki === "gooi" ? "日米合意の尊重を明言した点は評価できる。" : "日米の合意を覆すような発言を、選挙の集会でするべきではない。", ed: true } ] },
  { ch6: G => ({ board: "news", title: `【普天間】小沢代表、沖縄で「${ozPhrase(G)}」　★200`, date: "2009/07/19(日)", time: "18:00", posts: pad([
    G.flags.ozOki === "kengai" ? "最低でも県外（キリッ" : G.flags.ozOki === "kokugai" ? "国外も視野（笑）" : "小沢にしてはまともなこと言ってる", "できもしないこと言うな", "選挙向けのリップサービス", "テレビは拍手の場面ばっかり流してる", "東都テレビ、完全に民主の応援団",
    "アメリカ怒らせて大丈夫か", "親中の小沢が日米同盟とか", "麻生さんの方が現実的", "閣下はこういうこと言わない", "政権取ったら絶対後悔するぞこれ", "これはフラグ", "沖縄の人、本気にしちゃうぞ",
  ], true) }) },
],

// ─── 2009年11月14日　首脳会談の翌朝 ───
oz_trust: [
  { bg: "cabinet", bgm: "office", date: "11月14日（土）8時00分　首相公邸" },
  { news: G => [ G.flags.obama === "trust" ? { o: ZT, h: "小沢首相「私を信じてほしい」　米側は年内決着と受け止め", s: "首脳会談での首相の発言を、米政府は「辺野古での年内決着の約束」と受け止めた。番組では「首相の真意はどこにあるのか」と伝えた。", p: "ph_kantei" } : G.flags.obama === "review" ? { o: ZT, h: "小沢首相「合意は見直す」　オバマ大統領の表情こわばる", s: "番組では、会談後の記者会見で笑顔を見せなかった大統領の様子を伝えた。", p: "ph_kantei" } : { o: ZT, h: "小沢首相「対等な同盟を」　普天間の結論は示さず", s: "番組では「対等な同盟の中身が見えない」と伝えた。", p: "ph_kantei" },
    { o: ZK, h: G.flags.obama === "trust" ? "米紙「小沢の『信じろ』を信じるな」" : G.flags.obama === "review" ? "ホワイトハウス激怒「小沢は同盟を壊す気か」" : "オバマ、小沢の「対等」に首をかしげる", s: "首脳会談の舞台裏で、米国側の不満が噴き出しているという。" } ] },
  { who: "katagiri", t: G => G.flags.obama === "trust" ? "総理、米国務省から、「年内に辺野古で決着するという理解でよいか」と確認が来ています。……どうお答えしますか。" : "総理、米国務省から、普天間の結論の時期について、問い合わせが来ています。" },
  { choice: [
    { t: "「年内に結論を出す。それは約束どおりだ」", fx: { exe: 1, coal: -1 }, set: { ozDec: "promise" } },
    { t: "「辺野古と決めたわけではない、と伝えろ」", fx: { coal: 1, exe: -2 }, set: { ozDec: "deny" } },
  ]},
  { ch6: G => ({ board: "news", title: G.flags.obama === "trust" ? "【日米首脳会談】小沢首相「私を信じてほしい」　★400" : "【日米首脳会談】小沢首相とオバマ大統領、普天間で溝　★300", date: "2009/11/14(土)", time: "10:00", posts: pad([
    G.flags.obama === "trust" ? "信じてくれ小沢（キリッ" : G.flags.obama === "review" ? "合意見直し（キリッ" : "対等な同盟（笑）", G.flags.obama === "trust" ? "西松の説明もしない男を信じろとか" : "アメリカ完全に怒ってる", "オバマの苦笑いが全てを物語ってる", "テレビは「日米の新しい関係」とか持ち上げてる", "東都テレビの忖度",
    "麻生さんならちゃんと結論持っていった", "閣下カムバック", "剛腕外交（笑）", "親中首相の対米外交", "中国が喜んでる",
  ], true) }) },
],

// ─── 2009年12月15日　年内の決着 ───
oz_dec: [
  { bg: "cabinet", bgm: "tension", date: "12月15日（火）19時00分　首相官邸" },
  { who: "katagiri", t: G => G.flags.ozDec === "promise" ? "総理、年内の決着をお約束になっています。……社民党は、辺野古なら連立を離れると言っています。" : "総理、普天間の結論を、年内に出すかどうかです。社民党は、辺野古なら連立を離れると言っています。" },
  { choice: [
    { t: "年内に辺野古で決着させる", fx: { exe: 3, coal: -4, sup: -1, rel_fukushima: -3 }, set: { ozDecResult: "henoko09" }, news: [ { o: ZA, h: "普天間、年内に辺野古で決着　社民は反発", s: "小沢首相は、普天間飛行場を辺野古に移設する方針を年内に決めた。社民党は連立離脱も辞さない構えだ。" }, { o: ZT, h: "首相、辺野古移設を決断　沖縄に怒り", s: "番組では、沖縄の街の怒りの声を伝えた。", p: "ev_okinawa" } ] },
    { t: "年内の決着は見送り、来年5月までに決める", fx: { coal: 1, exe: -2 }, set: { ozDecResult: "may" }, news: [ { o: ZY, h: G => G.flags.ozDec === "promise" ? "「信じてほしい」の1か月後の先送り" : "決められない首相", s: "普天間の決着を先送りした首相に、米国の不信は深まるばかりだ。", ed: true } ] },
  ]},
  { when: fl("ozDecResult", "henoko09"), run: G => { G.flags.sdpCan = false; } },
  { ch6: G => ({ board: "news", title: G.flags.ozDecResult === "henoko09" ? "【普天間】小沢首相、年内に辺野古で決着　社民反発　★300" : "【普天間】小沢首相、年内決着を断念　★250", date: "2009/12/15(火)", time: "21:00", posts: pad([
    G.flags.ozDecResult === "henoko09" ? "剛腕、辺野古で押し切る" : "信じてくれ（笑）の結果がこれ", G.flags.ozOki === "kengai" ? "最低でも県外はどこ行った" : "結局決められない", "社民どうするんだ", "テレビは沖縄の怒りを流しまくり", "東都テレビ、急に小沢に厳しい",
    "麻生がやったら1週間叩かれる案件", "マスゴミのダブスタ", "アメリカは喜んでるのか？", "閣下カムバック", "剛腕首相（笑）",
  ], true) }) },
],

// ─── 2010年3月　党首討論で普天間を問われる ───
oz_debate: [
  { bg: "plenary", bgm: "tension", date: "3月31日（水）15時00分　国会　党首討論" },
  { who: "tanigaki", t: "総理。普天間の移設先を、5月末までに決めるとおっしゃった。あと2か月です。……移設先は、どこなんですか。今ここで、お答えください。" },
  { timer: 12, choice: [
    { t: "「移設先は、私の頭の中にある。時が来れば示す」", fx: { sup: -2, front: 2, prs: 1 }, set: { ozDebate: "head" } },
    { t: "「辺野古を軸に、沖縄の負担を減らす具体策と一緒に示す」", fx: { exe: 2, coal: -2 }, set: { ozDebate: "henoko" } },
    { t: "「谷垣さん、自民党が14年かけて決められなかったことを、2か月で決めろとおっしゃるのか」", fx: { sup: 1, rel_tanigaki: -2, front: 1 }, set: { ozDebate: "counter" } },
  ], timeout: { t: "首相は、言葉に詰まった。\n谷垣が「答えられないのですか」と重ね、議場の自民党の席から失笑が漏れた。", set: { ozDebate: "silent" }, fx: { sup: -3 } } },
  { news: G => [ { o: ZT, h: ({ head: "小沢首相「移設先は私の頭の中に」", henoko: "小沢首相、党首討論で辺野古を示唆", counter: "党首討論　小沢首相「自民は14年決められなかった」", silent: "党首討論　小沢首相、普天間で答えに詰まる" })[G.flags.ozDebate], s: "31日の党首討論で、谷垣総裁が普天間の移設先を問い、首相が答えた。番組では、そのやりとりを繰り返し流した。", p: "ph_meeting" },
    { o: ZY, h: G.flags.ozDebate === "head" ? "「頭の中」では国民は納得しない" : "首相は移設先を明らかにせよ", s: "期限まで2か月。首相は、国民に説明する責任がある。", ed: true },
    { o: ZK, h: G.flags.ozDebate === "head" ? "小沢の「頭の中」に何がある？　永田町で推理合戦" : "小沢 vs 谷垣　党首討論の舞台裏", s: "首相の答弁をめぐり、与党の中からも「聞いていない」との声が出ているという。" } ] },
  { ch6: G => ({ board: "news", title: `【党首討論】小沢首相「${({ head: "移設先は私の頭の中にある", henoko: "辺野古を軸に", counter: "自民は14年決められなかった", silent: "……（沈黙）" })[G.flags.ozDebate]}」　★600`, date: "2010/03/31(水)", time: "16:00", posts: pad([
    G.flags.ozDebate === "head" ? "頭の中案（笑）" : G.flags.ozDebate === "silent" ? "答えられない首相" : "谷垣GJ", G.flags.ozDebate === "head" ? "頭の中には西松の説明もあるんだろうな" : "結局辺野古かよ", "谷垣、意外とやるじゃん", "テレビはこのやりとりを何回も流してる", "東都テレビ、ついに小沢を叩き始めた",
    "去年あれだけ持ち上げてたのに", "マスゴミの手のひら返し", G.flags.ozOki === "kengai" ? "最低でも県外→頭の中" : "剛腕首相の外交", "閣下カムバック", "流行語大賞いける",
  ], true) }) },
],

// ─── 2010年4月　米紙が付けたあだ名 ───
oz_shogun: [
  { bg: "office", bgm: "office", date: "4月15日（木）8時00分　首相公邸" },
  { news: G => [ { o: ZT, h: "米紙、小沢首相を「光の下に出た闇将軍」と評す", s: "米国の有力紙が、小沢首相について「闇将軍が光の下に出てきたが、日米同盟をどこへ導くのか誰にもわからない」と論評した。", p: "ph_studio" }, { o: ZB, h: "「Shadow Shogun」小沢をワシントンはこう見ている", s: "米国の政府関係者の間で、小沢首相は「何を考えているかわからない男」として警戒されているという。" }, { o: ZY, h: "同盟国から警戒される首相", s: "米国の有力紙に、同盟の行方を危ぶまれる首相。日米関係の冷え込みは深刻だ。", ed: true } ] },
  { who: "katagiri", t: "総理、米国の新聞に「闇将軍」と書かれています。官房長官は、抗議すべきか迷っているそうです。" },
  { choice: [
    { t: "「抗議などいらない。闇でも光でも、日本の首相は私だ」", fx: { front: 2, sup: 1 } },
    { t: "「米国に直接、日本の考えを説明する場を設けろ」", fx: { exe: 1, ideal: 1 } },
  ]},
  { ch6: { board: "news", title: "【国際】米紙、小沢首相を「光の下に出た闇将軍」　★800", date: "2010/04/15(木)", time: "07:30", posts: pad([
    "Shadow Shogun（笑）", "闇将軍が首相になったらただの将軍", "アメリカにもバレてるｗｗｗ", "かっこいいのか悪口なのか", "これは名誉ある称号",
    "テレビは「米国の警戒感」とか言ってる", "外国に自国の首相を馬鹿にされるのは複雑", ">>8\nそれはわかる", "麻生さんならこうはならなかった", "閣下カムバック", "日米同盟大丈夫か",
  ], true) } },
],

// ─── 2010年5月　首相として沖縄へ ───
oz_okinawa: [
  { bg: "cabinet", bgm: "tension", date: "5月4日（火）14時00分　沖縄県庁" },
  { event: { img: "ev_okinawa", cap: "5月4日。\n首相として、沖縄の地を踏んだ。県庁の前には、プラカードを持った人たちが並んでいた。" } },
  { who: "nakaima", t: "総理。……県民は、政権交代で、普天間が変わると信じていました。総理のお考えを、県民の前で、ご自身の言葉で話していただきたい。" },
  { choice: [
    { t: "「抑止力のことを、私は分かっていたつもりだった。分かっていなかった」と頭を下げる", fx: { sup: 1, prs: -1, exe: -1 }, set: { ozOkinawa: "apology" } },
    { t: "「辺野古しかない。それが、日本の安全のための結論だ」", fx: { exe: 2, coal: -2, sup: -2 }, set: { ozOkinawa: "firm" } },
    { t: "「沖縄の負担を、私の任期中に必ず減らす。その約束だけはさせてほしい」", fx: { coal: 1, sup: 1 }, set: { ozOkinawa: "promise" } },
  ]},
  { news: G => [ { o: ZT, h: ({ apology: "小沢首相「分かっていなかった」　沖縄で陳謝", firm: "小沢首相「辺野古しかない」　沖縄で明言", promise: "小沢首相「任期中に負担軽減を」　沖縄で約束" })[G.flags.ozOkinawa], s: "番組では、首相の言葉に怒号を上げる県民の姿を伝えた。", p: "ev_okinawa" }, { o: ZM, h: G.flags.ozOkinawa === "firm" ? "「辺野古しかない」は沖縄を見ていない" : "首相の言葉は、沖縄に届いたか", s: "沖縄の人々が聞きたかったのは、謝罪や決意の言葉ではなく、具体的な答えだった。", ed: true } ] },
  { ch6: G => ({ board: "news", title: `【普天間】小沢首相、沖縄で「${({ apology: "分かっていなかった", firm: "辺野古しかない", promise: "任期中に負担軽減を" })[G.flags.ozOkinawa]}」　★1000`, date: "2010/05/04(火)", time: "18:00", posts: pad([
    G.flags.ozOkinawa === "apology" ? "分かっていなかった（キリッ" : G.flags.ozOkinawa === "firm" ? "剛腕、沖縄で押し切る" : "任期中（笑）\nいつまで首相やるつもりだよ", G.flags.ozOki === "kengai" ? "最低でも県外→これ" : "結局こうなる", "沖縄の人が本気で怒ってる", "テレビも今回ばかりは擁護できない", "東都テレビ、ついに小沢を見放す",
    "去年あれだけ持ち上げてたのに", "麻生さんの頃は辺野古で決まってた", "結局8か月かけて元に戻っただけ", "閣下カムバック", "剛腕首相の名言集が増えた",
  ], true) }) },
],

// ─── 2010年5月28日　福島党首をどうするか（小沢総理）───
oz_fire: [
  { who: "katagiri", t: "総理……福島大臣が、辺野古の閣議決定に署名しないと言っています。署名を拒めば、罷免するしかありません。" },
  { choice: [
    { t: "罷免する。閣議の一致は、内閣の原則だ", fx: { exe: 2, coal: -3, rel_fukushima: -3 }, set: { ozFire: "fire" } },
    { t: "閣議決定にせず、首相の談話にとどめる", fx: { coal: 2, exe: -2, rel_fukushima: 2 }, set: { ozFire: "keep" } },
  ]},
  { when: fl("ozFire", "fire"), run: G => { G.flags.sdpCan = false; G.flags.fukushimaFired = true; } },
  { when: fl("ozFire", "keep"), run: G => { if (G.flags.coalition3 !== false && G.stats.coal >= 12 && G.flags.ozDecResult !== "henoko09") G.flags.sdpCan = true; } },
  { news: G => [ G.flags.ozFire === "fire" ? { o: ZT, h: "小沢首相、福島消費者相を罷免", s: "小沢首相は、普天間の閣議決定への署名を拒んだ福島瑞穂消費者・少子化担当相を罷免した。番組では、記者会見で涙ぐむ福島氏の姿を伝えた。", p: "ph_kantei" } : { o: ZT, h: "普天間、閣議決定見送り　首相談話で決着", s: "小沢首相は、普天間の移設方針を閣議決定とせず、首相の談話にとどめた。社民党に配慮した。", p: "ph_kantei" } ] },
  { ch6: G => ({ board: "news", title: G.flags.ozFire === "fire" ? "【政治】小沢首相、福島瑞穂消費者相を罷免　★1200" : "【普天間】閣議決定見送り、首相談話で決着　★300", date: "2010/05/28(金)", time: "22:00", posts: pad([
    G.flags.ozFire === "fire" ? "みずぽ罷免ｗｗｗ" : "剛腕どこ行った", G.flags.ozFire === "fire" ? "剛腕で切り捨て" : "社民の顔色うかがいすぎ", "テレビは福島さんの涙を繰り返し流してる", "東都テレビ、福島さん応援モード", "政権の迷走ここに極まる",
    "次は不信任案か", "参院選どうなるんだこれ", "麻生さんの頃に戻して", "閣下カムバック", "メシウマ",
  ], true) }) },
],

});

// ─── 差し込み ───
(function hookOzFutenma() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };
  // 代表を続けた道の沖縄発言（鳩山代表の道の7月19日と同じ日）
  STORY.t2_kaisan.unshift({ when: G => isLeader(G), call: "oz_0719" });
  ins("t5_shiwake", st => st.call === "xP_obama", { when: G => ozPM(G) && !G.flags.grand09, call: "oz_trust" }, true);
  ins("t6_start", st => !!st.if, { when: G => ozPM(G) && !G.flags.grand09, call: "oz_dec" }, false);
  ins("t8_kensin", st => st.call === "w_march", { when: G => ozPM(G) && !G.flags.grand09, call: "oz_debate" }, true);
  ins("t8_kensin", st => st.call === "oz_debate", { when: G => ozPM(G) && (G.flags.usFrozen || G.flags.obama === "review" || G.flags.ozDebate === "head"), call: "oz_shogun" }, true);
  ins("t8_may", st => st.call === "xP_dc", { when: G => ozPM(G) && !["delay", "abroad"].includes(G.flags.futenma), call: "oz_okinawa" }, true);
  // 期限を延ばした道、国外移設が決まった道では、閣議の署名の場面そのものがない
  const fs = STORY.t8_may.find(st => st.t === "社民党の福島瑞穂党首は、閣議での署名を拒んだ。");
  if (fs) { const w = fs.when; fs.when = G => w(G) && G.flags.futenma !== "delay" && !G.flags.abroadOK; }
  ins("t8_may", st => st.t === "社民党の福島瑞穂党首は、閣議での署名を拒んだ。", { when: G => ozPM(G) && G.flags.coalition3 !== false && !["delay"].includes(G.flags.futenma) && !G.flags.abroadOK, call: "oz_fire" }, true);
})();
