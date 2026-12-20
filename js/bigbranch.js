// 史実から大きく外れる分岐（8つ）
// ①普天間（期限延長／徳之島／国外移設／振興策） ②2009年5月に菅を担ぐ ③2009年秋の大連立 ④指揮権の発動
// ⑤2010年1月の倒閣 ⑥自民党の分裂 ⑦衆参同日選 ⑧消費税
const BA = "akatsuki", BM = "minpo", BY = "yamato", BT = "tohto", BB = "bunsho", BK = "yukan";

Object.assign(CHARS, {
  obama:     { name: "バラク・オバマ", role: "アメリカ合衆国大統領", img: "p_obama" },
  nakaima:   { name: "仲井真 弘多", role: "沖縄県知事", img: "p_nakaima" },
  miyasaka:  { name: "宮坂 孝", role: "法務大臣（小沢内閣）", img: "p_miyasaka" },
  harris:    { name: "ケビン・ハリス", role: "米国務省 東アジア担当の高官", img: "p_harris" },
  shirakawa: { name: "白河 剛三", role: "自民党 元幹事長", img: "p_shirakawa" },
  mayor:     { name: "島の町長", role: "鹿児島県 徳之島の町長", img: "p_mayor" },
});
Object.assign(PROFILES, {
  obama:     { group: "海外", text: "2009年1月に就任した、第44代アメリカ合衆国大統領。2009年11月に来日した。" },
  nakaima:   { group: "連立の相手", text: "沖縄県知事。普天間飛行場の移設をめぐり、政府と県民の間で難しい判断を迫られる。" },
  miyasaka:  { group: "民主党", text: "62歳。小沢内閣の法務大臣。元判事の弁護士。検察庁法に定められた法相の「指揮権」の重さを、誰よりも知っている。（架空の人物）" },
  harris:    { group: "海外", text: "55歳。米国務省で東アジアを担当する高官。日米の基地問題の実務の責任者。（架空の人物）" },
  shirakawa: { group: "自民党", text: "70歳。自民党の元幹事長。党内の穏健派の重鎮で、野党に転じた党の行く末を案じている。（架空の人物）" },
  mayor:     { group: "そばにいる人", text: "66歳。鹿児島県の徳之島の町長。普天間の移設先の候補として島の名前が挙がり、反対の先頭に立つ。（架空の人物）" },
});
if (!PROFILE_GROUPS.includes("海外")) PROFILE_GROUPS.push("海外");
Object.assign(PM_NAME, { kan: "菅" });

Object.assign(STORY, {

// ═══════════ ① 普天間（2010年、小沢総理の道） ═══════════
// 選んだ移設方針（futenma）が delay / island / abroad / package のときの場面
bf_delay: [
  { bg: "pressroom", bgm: "tension", date: "5月25日（火）18時00分　首相官邸　記者会見室" },
  { t: "首相官邸の会見室。\n5月末の決着を待っていた記者たちが、身を乗り出した。" },
  { me: "普天間の移設先は、5月末には決めません。沖縄の皆さんの理解なしに、決めることはできない。あと1年、県外を探ります。" },
  { news: [ { o: BT, h: "小沢首相、普天間の決着を1年延期　米側は反発", s: "小沢首相は普天間飛行場の移設先の決定を1年先送りすると表明した。米政府は在日米軍再編の協議を事実上止めた。", p: "ph_kantei" }, { o: BY, h: "期限の延期は同盟の危機を招く", s: "国と国の約束の期限を、一方的に延ばす。米国の不信は決定的になった。", ed: true }, { o: BM, h: "沖縄の声に応えた決断だ", s: "拙速な決着より、時間をかけて県外を探る道を選んだ首相の判断を評価したい。", ed: true }, { o: BK, h: "小沢、オバマに「待った」　米国が激怒", s: "首相の延期表明に、米政府の高官は「信じられない」と漏らしたという。" } ] },
  { run: G => { G.flags.usFrozen = true; G.flags.sdpCan = true; } },
  { fx: { coal: 3, exe: -3, sup: -1, rel_fukushima: 2 } },
  { ch6: { board: "news", title: "【普天間】小沢首相、決着を1年延期　米国激怒　★800", date: "2010/05/25(火)", time: "19:00", posts: pad([
    "延期とかありえねえ", "アメリカ完全に怒ってるぞ", "日米同盟終了のお知らせ", "株価も下がってる", "テレビは「沖縄に寄り添う首相」とか持ち上げてる",
    "東都テレビ、正気か", "麻生さんなら絶対こんなことしない", "閣下カムバック", "親中の小沢がアメリカを捨てた", "沖縄の人は喜んでるのか？", ">>11\n知事は困惑してるらしい", "中国が喜んでる",
  ], true) } },
],
bf_island: [
  { bg: "village", bgm: "tension", date: "4月18日（日）14時00分　鹿児島県・徳之島" },
  { event: { img: "ph_street", cap: "4月18日。\n徳之島で、移設に反対する島民の大会が開かれた。\n島の人口の半分を超える人が集まった、と報じられた。" } },
  { who: "mayor", t: "総理。この島は、子どもたちが夏休みに泳ぐ海と、サトウキビの畑で生きています。基地はいらない。……東京の人の都合で、島の暮らしを変えないでください。" },
  { choice: [
    { t: "「島の振興に、国が責任を持つ。どうか、受け入れてほしい」", fx: { exe: 1, sup: -2, coal: -1 }, set: { islandMove: "push" } },
    { t: "「島の皆さんの声は聞いた。この案は、取り下げる」", fx: { sup: 1, exe: -2 }, set: { islandMove: "drop" } },
  ]},
  { who: "mayor", t: G => G.flags.islandMove === "push" ? "……お金の話をしに来たんですね。総理には、がっかりしました。" : "……ありがとうございます。総理が島に来てくださったことは、忘れません。" },
  { news: G => [ { o: BT, h: G.flags.islandMove === "push" ? "徳之島に首相、受け入れ要請　島民は猛反発" : "首相、徳之島案を撤回", s: "番組では、首相を迎える島民の厳しい表情を伝えた。", p: "ph_street" }, { o: BA, h: "普天間の徳之島案、地元の反対で難航", s: "普天間飛行場の機能の一部を徳之島に移す案は、地元の強い反対に直面している。" } ] },
  { ch6: G => ({ board: "news", title: "【普天間】徳之島で反対集会　島民の半数以上が参加　★300", date: "2010/04/18(日)", time: "18:00", posts: pad([
    "徳之島の人かわいそう", "いきなり候補地にされたら誰でも怒る", "最低でも県外の結果がこれ", "テレビは島民の怒りを流しまくり", "どこに持っていっても反対される",
    G.flags.islandMove === "push" ? "金で解決しようとしてて吹いた" : "撤回早すぎだろ", "ミンスは何も決められない", "麻生さんの頃は辺野古で決まってた", "閣下カムバック", "沖縄も徳之島も振り回されてる",
  ], true) }) },
],
bf_abroad: [
  { bg: "cabinet", bgm: "tension", date: "4月12日（月）23時00分　首相公邸" },
  { t: "深夜の首相公邸。\n米国務省のハリスが、通訳を連れて、裏口から入ってきた。" },
  { who: "harris", t: "総理。グアムやテニアンへの全面移転は、2006年の合意を白紙に戻すことです。国防総省は、絶対に受け入れません。……それでも、話を聞けとおっしゃるなら、聞きましょう。" },
  { choice: [
    { t: "「移転の費用は、日本が全額持つ。抑止力は、嘉手納と自衛隊で補う」", fx: { exe: -2 }, set: { abroadOffer: "money" } },
    { t: "「日本の防衛費を増やし、日米の役割分担を見直す」", fx: { ideal: -1, coal: -1 }, set: { abroadOffer: "defense" } },
    { t: "「大統領と直接話をさせてほしい」", fx: { front: 1 }, set: { abroadOffer: "obama" } },
  ]},
  { when: fl("abroadOffer", "obama"), ring: { id: "bf_obama", from: "obama", text: "4月13日、午前2時。ホワイトハウスからの電話。", yes: "bf_obama_yes", no: null, voicemail: "（通訳）大統領は、総理と話す機会を改めて持ちたい、とのことです。", fx: {} } },
  { run: G => {
      const f = G.flags, s = G.stats;
      let p = 0.12 + (s.exe - 10) * 0.02 + (f.abroadOffer === "money" ? 0.12 : f.abroadOffer === "defense" ? 0.15 : 0.05) + (f.obamaTalk ? 0.1 : 0) + (f.obama === "trust" ? 0.05 : f.obama === "review" ? -0.08 : 0);
      f.abroadOK = Math.random() < Math.max(0.05, Math.min(0.6, p));
  } },
  { when: G => G.flags.abroadOK, t: "5月の初め。\nワシントンから、短い連絡が届いた。\n「海兵隊の主力のグアムへの移転を、前倒しで検討する」" },
  { when: G => G.flags.abroadOK, run: G => { G.flags.sdpCan = true; } },
  { when: G => G.flags.abroadOK, fx: { sup: 8, coal: 4, exe: 2, rel_fukushima: 3 }, news: [ { o: BT, h: "普天間、海兵隊のグアム移転で日米が大筋合意へ", s: "日米両政府は、普天間飛行場の海兵隊の主力をグアムに移転する方向で大筋合意した。番組では「沖縄の負担軽減に歴史的な一歩」と伝えた。", p: "ev_okinawa" }, { o: BY, h: "抑止力の空白を誰が埋めるのか", s: "海兵隊の移転で生じる抑止力の低下を、日本はどう補うのか。費用の負担も含め、説明が足りない。", ed: true }, { o: BM, h: "沖縄の負担軽減へ大きな前進", s: "「県外」を超えた「国外」での決着は、沖縄の声に応える画期的な成果だ。", ed: true } ] },
  { when: G => !G.flags.abroadOK, t: "5月の初め。\nワシントンからの返事は、「受け入れられない」だった。\n米国の新聞は「日本の首相が同盟を揺るがしている」と書いた。" },
  { when: G => !G.flags.abroadOK, run: G => { G.flags.usFrozen = true; } },
  { when: G => !G.flags.abroadOK, fx: { exe: -3, sup: -2 }, news: [ { o: BA, h: "国外移設案、米国が拒否　日米関係が冷え込む", s: "首相が米側に打診した普天間の国外移設案について、米政府は受け入れられないと回答した。" } ] },
  { ch6: G => ({ board: "news", title: G.flags.abroadOK ? "【普天間】海兵隊のグアム移転で日米大筋合意　★2000" : "【普天間】国外移設案、米国が拒否　★600", date: "2010/05/07(金)", time: "20:00", posts: pad([
    G.flags.abroadOK ? "マジかよ、小沢やりやがった" : "そりゃ拒否されるわ", G.flags.abroadOK ? "これは正直すごい" : "アメリカに喧嘩売っただけ", "費用全部日本持ちとかじゃないだろうな", "テレビは大騒ぎ", G.flags.abroadOK ? "6ちゃんねる民も今日だけは認める" : "日米同盟の危機",
    "沖縄の人はどう思ってるんだろ", "抑止力はどうなるんだよ", "中国が喜ぶだけ", "麻生さんならこうはならなかった", G.flags.abroadOK ? "悔しいけど評価せざるをえない" : "ミンスに外交は無理",
  ], true) }) },
],
bf_obama_yes: [
  { who: "obama", t: "（通訳）総理、率直に申し上げます。私は、日本の新しい政権を尊重したい。ですが、同盟は、約束の上に成り立っています。" },
  { choice: [
    { t: "「約束を守るために、約束の中身を変えたい。沖縄に、未来を約束したい」", fx: { ideal: 2 }, set: { obamaTalk: true } },
    { t: "「日本は、責任を果たす。費用も、役割も」", fx: { exe: 1 }, set: { obamaTalk: true } },
  ]},
  { who: "obama", t: "（通訳）……検討させましょう。約束はできませんが。" },
],
bf_package: [
  { bg: "cabinet", bgm: "office", date: "5月10日（月）14時00分　沖縄県庁" },
  { who: "nakaima", t: "総理。辺野古への移設を受け入れろと言うのなら、県民が納得する形が要ります。基地の負担の軽減と、沖縄の将来の姿を、国が示していただかないと。" },
  { choice: [
    { t: "「10年で3兆円の沖縄振興策と、嘉手納以南の基地の返還の前倒しを約束する」", fx: { exe: 2, sup: 1, coal: -1, ideal: -1 }, set: { pkg: "big" }, news: [ { o: BA, h: "首相、沖縄に3兆円の振興策　辺野古受け入れを要請", s: "小沢首相は沖縄県知事と会談し、大型の振興策と基地の返還の前倒しを示して、辺野古への移設への理解を求めた。" }, { o: BM, h: "札束で沖縄の頬をたたくな", s: "振興策と基地を引き換えにする手法は、自民党政権と何も変わらない。", ed: true } ] },
    { t: "「振興策ではなく、基地の負担そのものを減らす。訓練の県外移転から始める」", fx: { coal: 1, exe: 1 }, set: { pkg: "burden" } },
  ]},
  { who: "nakaima", t: G => G.flags.pkg === "big" ? "……県議会に、諮ってみます。ただ、名護の市長は、反対を崩さないでしょう。" : "……具体的な中身を、見せてください。言葉だけでは、県民は信じません。" },
],

// ═══════════ ② 2009年5月　菅を担ぐ ═══════════
bf_kan09: [
  { bg: "study", bgm: "night", date: "5月12日（火）22時00分　私邸" },
  { t: "辞任会見の翌日の夜。\n鳩山と岡田の一騎打ちになるはずの代表選に、もう一人の名前を立てることもできる。" },
  { choice: [
    { t: "菅直人に電話をかけ、代表選に出るよう勧める", fx: { rel_kan: 3, rel_hatoyama: -2 }, set: { kanRun: true } },
    { t: "二人の一騎打ちのままにする", fx: {} },
  ]},
  { when: fl("kanRun", true), who: "kan", t: "……小沢さんが、私を？　鳩山さんでも岡田さんでもなく？　本気ですか。" },
  { when: fl("kanRun", true), me: "市民運動から来た君なら、選挙の顔になれる。私は、選挙を勝たせる。" },
  { when: fl("kanRun", true), news: [ { o: BT, h: "民主代表選に菅氏も出馬へ　三つどもえに", s: "民主党代表選に、菅直人代表代行も立候補する意向を固めた。小沢氏の勧めがあったとされる。番組では「代表選が一気に混戦に」と伝えた。", p: "ph_hq" } ] },
],

// ═══════════ ③ 2009年秋　政権交代の直後に大連立 ═══════════
bf_grand09: [
  { bg: "cabinet", bgm: "tension", date: "10月5日（月）21時00分　首相公邸" },
  { t: "政権交代から3週間。\n参院では、民主党と連立の相手を合わせても、法案が通るかは綱渡りだった。" },
  { who: "katagiri", t: "総理、自民党の谷垣新総裁が、総理との会談を受けると言っています。……議題は、総理がお決めください。" },
  { choice: [
    { t: "谷垣に、大連立を持ちかける", set: { grand09Try: true } },
    { t: "国会運営の協力だけを頼む", fx: { rel_tanigaki: 1 } },
  ]},
  { when: fl("grand09Try", true), bg: "ryotei", bgm: "ryotei", date: "10月8日（木）20時00分　都内のホテル" },
  { when: fl("grand09Try", true), who: "tanigaki", t: "総理……。選挙で308議席をとった党が、負けた党に連立を持ちかける。前代未聞です。私たちに、何をしろとおっしゃるんですか。" },
  { when: fl("grand09Try", true), choice: [
    { t: "「税と社会保障の改革を、二つの党で決める。誰も逃げられない形にする」", fx: { ideal: 2 }, set: { grand09Topic: "tax" } },
    { t: "「普天間と外交は、自民党の閣僚に任せる」", fx: { exe: 2, coal: -2 }, set: { grand09Topic: "security" } },
  ]},
  { when: fl("grand09Try", true), run: G => { G.flags.grand09 = relOf(G, "tanigaki") >= 2 || G.flags.memory07 === "right" || Math.random() < 0.35; } },
  { when: G => G.flags.grand09Try && G.flags.grand09, who: "tanigaki", t: "……党に持ち帰ります。ですが、私個人としては、悪い話ではないと思っています。" },
  { when: G => G.flags.grand09Try && G.flags.grand09, run: G => { setRole(G, "tanigaki", "副総理（自民党総裁）"); G.flags.coalition3 = false; } },
  { when: G => G.flags.grand09Try && G.flags.grand09, fx: { sup: -6, exe: 4, coal: -4, grp: -12, rel_fukushima: -3, rel_kamei: -2 }, set: { nonoEnemy: true } },
  { when: G => G.flags.grand09Try && G.flags.grand09, news: [ { o: BT, h: "民主と自民が大連立へ　政権交代から1か月", s: "小沢首相と自民党の谷垣総裁は、大連立政権を発足させることで合意した。番組では「有権者への裏切りではないか」と街の怒りの声を伝えた。", p: "ph_kantei" }, { o: BM, h: "政権交代の民意を踏みにじるな", s: "有権者は自民党の政治を退けたはずだ。その自民党と組む大義はどこにあるのか。", ed: true }, { o: BY, h: "大連立は国難に挑む現実的な選択だ", s: "税と社会保障という逃げられない課題に、二大政党が共に責任を負う意義は大きい。", ed: true }, { o: BK, h: "民主の若手、大連立に「話が違う」と怒号", s: "大連立の合意に、民主党の1回生の間から「何のために選挙を戦ったのか」との声が噴き出している。" } ] },
  { when: G => G.flags.grand09Try && G.flags.grand09, ch6: { board: "news", title: "【速報】民主と自民が大連立合意　★3000", date: "2009/10/08(木)", time: "23:00", posts: pad([
    "は？？？？", "政権交代とは何だったのか", "308議席とって自民と組むとかｗｗｗ", "ミンスに入れた奴、今どんな気持ち？", "閣下……自民が小沢に取り込まれた",
    "谷垣、何考えてんだ", "テレビは「裏切り」の大合唱", "東都テレビが民主を叩いてて吹いた", "社民と国民新党は捨てられたのか", "これも全部小沢ってやつの仕業なんだ（確信）", "2007年のリベンジか", "日本の政治、完全に終わった",
  ], true) } },
  { when: G => G.flags.grand09Try && !G.flags.grand09, who: "tanigaki", t: "総理、お話はうかがいました。……ですが、自民党は野党として、総理の政権と戦います。それが、有権者への責任です。" },
  { when: G => G.flags.grand09Try && !G.flags.grand09, fx: { rel_tanigaki: -1, sup: -1 }, news: [ { o: BB, h: "小沢首相、谷垣総裁に大連立を打診か　谷垣氏は拒否", s: "政権交代直後に、小沢首相が自民党の谷垣総裁に大連立を持ちかけていたことがわかった。谷垣氏は拒否したという。" } ] },
],

// ═══════════ ④ 2010年1月　指揮権の発動（小沢総理の道） ═══════════
bf_shiki: [
  { bg: "cabinet", bgm: "tension", date: "1月16日（土）7時00分　首相公邸" },
  { t: "元秘書たちの逮捕から一夜。\n首相公邸の応接間に、法務大臣の宮坂が、青ざめた顔で座っていた。" },
  { who: "miyasaka", t: "総理……。検察庁法には、法務大臣が個別の事件について検事総長を指揮できる、という条文があります。いわゆる指揮権です。戦後、一度だけ使われ、内閣が倒れました。……総理は、何を私にお求めですか。" },
  { choice: [
    { t: "「起訴を見送るよう、検事総長を指揮してほしい」", set: { shiki: "use" } },
    { t: "「何も求めない。検察には、検察の仕事をさせる」", fx: { ideal: 2, prs: -1, rel_miyasaka: 2 }, set: { shiki: "no" } },
  ]},
  { when: fl("shiki", "use"), who: "miyasaka", t: "……私は、判事でした。総理の命令でも、それは、できません。……辞表を、お預けします。" },
  { when: fl("shiki", "use"), choice: [
    { t: "辞表を受け取り、別の法務大臣を任命して指揮権を発動させる", fx: { sup: -14, prs: 6, front: 3, grp: -8, exe: -3, rel_miyasaka: -5 }, set: { shikiDone: true } },
    { t: "辞表を返し、指揮権の話はなかったことにする", fx: { prs: 1, rel_miyasaka: 1 }, set: { shiki: "withdrawn" } },
  ]},
  { when: fl("shikiDone", true), set: { nonoEnemy: true } },
  { when: fl("shikiDone", true), news: [ { o: BT, h: "小沢首相が指揮権を発動　元秘書の起訴見送り指示", s: "小沢首相は、新たに任命した法務大臣を通じて、元秘書らの事件について検事総長に起訴の見送りを指揮させた。番組では「戦後2度目の指揮権発動」と伝え、街の怒りの声を流した。", p: "ph_kantei" }, { o: BA, h: "指揮権発動、前法相は辞任「判事として従えない」", s: "首相の指揮権の発動に反対した宮坂法相は辞任した。検察内部からも強い反発が出ている。" }, { o: BM, h: "法の支配を首相が踏みにじった", s: "自らの元秘書の事件に指揮権を使う。民主主義の根幹を揺るがす暴挙だ。", ed: true }, { o: BY, h: "首相は直ちに退陣せよ", s: "これほど露骨な権力の私物化を、国民は許さない。", ed: true } ] },
  { when: fl("shikiDone", true), ch6: { board: "news", title: "【速報】小沢首相が指揮権発動　★5000", date: "2010/01/16(土)", time: "12:00", posts: pad([
    "ついにやりやがった", "独裁国家かよ", "指揮権発動とか造船疑獄以来だろ", "これは右も左も怒るやつ", "テレビも総叩き", "東都テレビですら擁護してない",
    "法相が辞表叩きつけたのはGJ", "ミンス終わった", "不信任案いつ出るんだ", "麻生さんカムバック（本気）", "国会前でデモやるらしいぞ", "日本の民主主義どうなるんだ",
  ], true) } },
  { when: fl("shikiDone", true), run: G => { G.flags.t7Stance = G.flags.t7Stance || "fight"; } },
],

// ═══════════ ⑤ 2010年2月　首相を先に降ろす（幹事長の道） ═══════════
bf_coup: [
  { bg: "dpj_hq", bgm: "tension", date: "2月10日（水）22時00分　民主党本部　幹事長室" },
  { t: G => `元秘書たちの起訴から6日。\n${pmName(G)}首相の周辺で、「幹事長を切って、参院選を戦うべきだ」という声が強まっていた。` },
  { who: "mamiya", t: "先生……首相の側近が、幹事長の交代を首相に進言したそうです。切られる前に、動かれますか。" },
  { choice: [
    { t: "首相を先に降ろす。後任には岡田を立てる", if: G => pmKey(G) !== "okada", set: { coupTo: "okada" } },
    { t: "首相を降ろし、自分が首相になる", set: { coupTo: "self" } },
    { t: "動かない。首相の判断を待つ", set: { coupTo: "none" } },
  ]},
  { when: G => ["okada", "self"].includes(G.flags.coupTo), run: G => { G.flags.coupOK = G.stats.grp + relOf(G, "koshiishi") * 6 - (G.flags.coupTo === "self" ? 40 : 0) - G.stats.prs * 2 >= 90; } },
  { when: G => G.flags.coupTo === "okada" && G.flags.coupOK, run: G => { G.flags.pmKey = "okada"; setRole(G, "okada", "内閣総理大臣"); setRole(G, "hatoyama", "前首相"); G.flags.coupDone = true; } },
  { when: G => G.flags.coupTo === "okada" && G.flags.coupOK, fx: { sup: 3, rel_okada: 3, rel_hatoyama: -4, prs: 1 }, news: [ { o: BT, h: "鳩山首相が退陣　後任に岡田氏　小沢幹事長が主導", s: "鳩山首相が突然退陣を表明し、民主党は岡田克也氏を後任の代表に選んだ。番組では「幹事長による首相のすげ替え」と伝えた。", p: "ph_kantei" }, { o: BY, h: "首相のすげ替えは民意の無視だ", s: "党の実力者が首相を交代させる。国民が選んだ政権の正統性はどこにあるのか。", ed: true } ] },
  { when: G => G.flags.coupTo === "self" && G.flags.coupOK, run: G => { G.flags.route = "pm"; G.flags.pmEarly = true; setRole(G, "ozawa", "内閣総理大臣"); setRole(G, "hatoyama", "前首相"); G.flags.coupDone = true; } },
  { when: G => G.flags.coupTo === "self" && G.flags.coupOK, fx: { sup: -6, front: 5, grp: 3, rel_hatoyama: -5, prs: 3 }, news: [ { o: BT, h: "小沢幹事長が首相に　鳩山首相を退陣に追い込む", s: "鳩山首相が退陣し、民主党の両院議員総会は小沢一郎幹事長を後任の代表に選んだ。小沢氏はその日のうちに首相に指名された。番組では「政権内のクーデター」と伝えた。", p: "ph_kantei" }, { o: BM, h: "疑惑の渦中の首相誕生に異議あり", s: "元秘書が起訴された直後に、その実力者が首相の座に就く。国民の理解は得られない。", ed: true }, { o: BK, h: "剛腕、ついに官邸へ　鳩山は「裏切られた」", s: "首相の座を追われた鳩山氏は、周辺に「小沢さんに裏切られた」と漏らしたという。" } ] },
  { when: G => ["okada", "self"].includes(G.flags.coupTo) && !G.flags.coupOK, t: "党内の多数派工作は、実らなかった。\n首相を降ろそうとした動きは表に出て、逆に幹事長の更迭論に火をつけた。" },
  { when: G => ["okada", "self"].includes(G.flags.coupTo) && !G.flags.coupOK, run: G => { G.flags.route = "free"; G.flags.resignedT7 = true; setRole(G, "ozawa", "衆院議員"); } },
  { when: G => ["okada", "self"].includes(G.flags.coupTo) && !G.flags.coupOK, fx: { grp: -10, sup: -2, rel_hatoyama: -4 }, news: [ { o: BA, h: "小沢幹事長を更迭　「倒閣の動き」に首相激怒", s: "首相は、自らを退陣させようとする動きがあったとして、小沢一郎幹事長を更迭した。" } ] },
  { when: G => G.flags.coupTo !== "none", ch6: G => ({ board: "news", title: G.flags.coupDone ? (G.flags.coupTo === "self" ? "【速報】小沢首相誕生　鳩山首相を追い落とす　★3000" : "【速報】鳩山首相退陣、後任に岡田氏　★1500") : "【速報】小沢幹事長を更迭　倒閣失敗　★1500", date: "2010/02/12(金)", time: "20:00", posts: pad([
    G.flags.coupDone ? "クーデターじゃねーか" : "小沢、返り討ちｗｗｗ", G.flags.coupTo === "self" && G.flags.coupDone ? "起訴された秘書の親分が首相とか" : "ルーピー退場", "ミンスの内ゲバ、ついに極まる", "テレビは大騒ぎ", "国民に選ばれてない首相", "閣下カムバック",
    "解散しろ解散", "これも全部小沢ってやつの仕業なんだ", "参院選どうなるんだこれ", "メシウマ",
  ], true) }) },
],

// ═══════════ ⑥ 2009年秋〜冬　自民党を割らせる ═══════════
bf_ldpsplit: [
  { bg: "ryotei", bgm: "ryotei", date: "11月24日（火）21時00分　赤坂の料亭" },
  { t: "赤坂の料亭の奥座敷。\n自民党の元幹事長、白河剛三が、杯を手に待っていた。" },
  { who: "shirakawa", t: "小沢君。久しぶりだな。……自民党は、もう駄目かもしれん。若い連中は、谷垣では次の選挙も勝てんと言っておる。" },
  { choice: [
    { t: "「白河さん、新しい党を一緒につくりませんか。民主党と組む、保守の党を」", set: { ldpSplitTry: "new" } },
    { t: "「自民党を出る議員がいれば、民主党は喜んで迎える」", set: { ldpSplitTry: "join" } },
    { t: "「今日は、昔話をしに来ただけです」", fx: { rel_shirakawa: 1 } },
  ]},
  { when: G => !!G.flags.ldpSplitTry, run: G => { G.flags.ldpSplitN = clamp(0, 45, Math.round(10 + relOf(G, "shirakawa") * 3 + (G.stats.sup - 30) / 2 + (G.flags.ldpSplitTry === "new" ? 12 : 4) + (Math.random() * 10 - 5))); G.flags.ldpSplit = G.flags.ldpSplitN >= 15; } },
  { when: G => G.flags.ldpSplit, who: "shirakawa", t: G => `……わしについてくる者は、衆参で${G.flags.ldpSplitN}人おる。年明けに、党を出る。` },
  { when: G => G.flags.ldpSplit, run: G => { const s = initSeats(G); const n = G.flags.ldpSplitN, sh = Math.round(n * 0.7); s.shu.ldp -= sh; s.shu.defect = (s.shu.defect || 0) + sh; s.san.ldp -= (n - sh); s.san.defect = (s.san.defect || 0) + (n - sh); s.note = "2010年1月　自民党から白河派が離党"; G.flags.coalGain = (G.flags.coalGain || 0) + sh; G.flags.coalTotal = (G.flags.coalTotal || 0) + 1; G.flags.sanBonus = (G.flags.sanBonus || 0) + 4; } },
  { when: G => G.flags.ldpSplit, fx: { exe: 2, coal: 2, sup: 1, rel_tanigaki: -3 }, news: G => [ { o: BT, h: `自民党が分裂　白河元幹事長ら${G.flags.ldpSplitN}人が離党へ`, s: "自民党の白河剛三元幹事長らが離党し、新党を結成して与党に協力する方針を固めた。番組では「自民党、結党以来の危機」と伝えた。", p: "ph_hq" }, { o: BY, h: "保守の分裂は国を誤る", s: "野党に転じた自民党が割れれば、政権を監視する力はさらに弱まる。", ed: true }, { o: BB, h: "小沢と白河、料亭で交わした「保守新党」の盟約", s: "自民党分裂の陰には、赤坂の料亭での小沢氏と白河氏の密会があったという。" } ] },
  { when: G => G.flags.ldpSplit, ch6: G => ({ board: "news", title: `【速報】自民党分裂、白河元幹事長ら${G.flags.ldpSplitN}人離党　★2000`, date: "2010/01/12(火)", time: "15:00", posts: pad([
    "自民終わった", "小沢の仕業に決まってる", "裏切り者どもめ", "谷垣どうすんだよ", "麻生さん、自民を守って",
    "テレビは大はしゃぎ", "ミンスと組む保守ってなんだよ", "政界再編キター", "これで参院選もミンス有利か", "閣下……自民が壊れていく",
  ], true) }) },
  { when: G => !!G.flags.ldpSplitTry && !G.flags.ldpSplit, who: "shirakawa", t: "……ついてくる者が、思ったより少ない。小沢君、この話は、なかったことにしてくれ。" },
  { when: G => !!G.flags.ldpSplitTry && !G.flags.ldpSplit, news: [ { o: BK, h: "小沢、自民切り崩しに失敗か", s: "小沢氏が自民党の重鎮に接触し、離党を促していたとの情報がある。自民党は「露骨な分断工作だ」と反発している。" } ] },
],

// ═══════════ ⑦ 2010年夏　衆参同日選（小沢総理の道） ═══════════
bf_double: [
  { bg: "pressroom", bgm: "tension", date: "6月21日（月）18時00分　首相官邸　記者会見室" },
  { me: "参議院選挙と同じ日に、衆議院の総選挙を行います。小沢内閣を続けるかどうか、国民の皆さんに、直接お決めいただきます。" },
  { news: [ { o: BT, h: "小沢首相が衆院解散　7月11日に衆参同日選", s: "小沢首相は衆院を解散し、参院選と同じ7月11日に総選挙を行うと表明した。番組では「首相の大博打」と伝えた。", p: "ph_kantei" }, { o: BY, h: "大義なき解散だ", s: "政権の行き詰まりを、選挙で打開しようとする党利党略にすぎない。", ed: true } ] },
  { bg: "countroom", bgm: "tension", date: "7月11日（日）20時00分　民主党本部　開票センター" },
  { run: G => { const s = G.stats, f = G.flags; const d = clamp(170, 330, Math.round(f.seats.dpj - 40 + (s.sup - 25) * 3.5 - s.prs * 2 + (f.abroadOK ? 25 : 0) - (f.shikiDone ? 60 : 0) + (f.ldpSplit ? 15 : 0))); f.seatsD = { dpj: d, ldp: 427 - d }; const ss = initSeats(G); ss.shu.dpj = d; ss.shu.ldp = 427 - d; ss.note = "2010年7月11日の衆参同日選のあと"; } },
  { results: { sub: "第46回衆議院議員総選挙　定数480", title: "開票結果", rows: G => [["民主党", G.flags.seatsD.dpj + "議席", G.flags.seatsD.dpj >= 241], ["自民党", G.flags.seatsD.ldp + "議席", null]],
    foot: G => G.flags.seatsD.dpj >= 241 ? "民主党が、衆院の過半数を守った。" : "民主党は、衆院の過半数を失った。" } },
],

});

// ─── 新しい結末：長期政権 ───
Object.assign(ENDINGS, {
  long_reign: G => ({ title: "長期政権", img: "end_kantei", share: "衆参同日選に勝ち、長期政権の礎を築いた。", span: G => G.flags.pm2010 ? "2010年6月4日〜" : "2009年9月16日〜",
    text: ["2010年7月11日。衆参同日選で、民主党は衆院の過半数を守り、参院でも多数を得た。", "ねじれは、どこにもなかった。", "小沢一郎は、衆参の両方を握った首相として、2年目の秋を迎えようとしていた。"],
    after: [{ title: "自民党", text: "2度続けて敗れ、党の立て直しに長い時間を要した。" }, ...afterCommon(G)],
    verdict: ["史実では一度も首相にならなかった男が、この世界では、衆参の両方を握った。", "政治主導、地方分権、二大政党。彼が言い続けたことを、形にする時間が与えられた。", "それを何に使ったのかは、また別の物語である。"],
    history: HIST }),
});
// 総理退陣・大連立・小沢総理の結末の文章を、大きな分岐に合わせて変える
(function patchEndings() {
  const pr = ENDINGS.pm_resign;
  ENDINGS.pm_resign = G => { const e = pr(G); const f = G.flags;
    if (f.shikiDone) return { ...e, text: ["首相官邸の会見室。小沢一郎は、退陣を表明した。", "指揮権の発動から、すべてが崩れた。世論も、党も、二度と首相の側には戻らなかった。", "会見のあと、官邸の玄関を出ると、外は雨だった。"], verdict: ["戦後2度目の指揮権の発動は、内閣とともに歴史に刻まれた。", "それを「元秘書を守った」と言う者はいない。「法の支配を踏みにじった」と、どの教科書にも書かれている。"] };
    if (f.doubleLost) return { ...e, text: ["2010年7月11日。衆参同日選で、民主党は衆院の過半数を失った。", "首相の大博打は、裏目に出た。", "翌日、小沢一郎は退陣を表明した。"] };
    return e; };
  const gc = ENDINGS.grand_coalition;
  ENDINGS.grand_coalition = G => { const e = gc(G); if (!G.flags.grand09) return e;
    return { ...e, text: ["2009年10月。政権交代から1か月で、小沢一郎首相は自民党と大連立を組んだ。", "308議席をとった党が、負けた党と手を組む。有権者の多くは、それを裏切りと呼んだ。", "それでも、大連立内閣は、税と社会保障の改革を前に進めた。"] }; };
  for (const id of ["pm2009", "pm2010"]) {
    const base = ENDINGS[id];
    ENDINGS[id] = G => { const e = base(G); const f = G.flags; const extra = [];
      if (f.abroadOK) extra.push("普天間の海兵隊のグアムへの移転で、日米が合意した。沖縄の新聞は、一面で「国外」の二文字を大きく掲げた。");
      if (f.usFrozen) extra.push("一方で、普天間をめぐって冷え込んだ日米関係は、最後まで元に戻らなかった。");
      if (f.ldpSplit) extra.push("自民党の分裂は、政界の地図を塗り替えた。");
      if (f.coupDone && f.pmEarly) extra.push("鳩山首相を退陣に追い込んで手にした首相の座だった。そのことを、永田町の誰もが覚えていた。");
      return extra.length ? { ...e, text: [...e.text, ...extra] } : e; };
  }
})();

// ─── 差し込み ───
(function hookBig() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };

  // ① 普天間：小沢総理の選択肢を足す
  const fs = STORY.t8_start.find(st => st.choice && st.choice.some(o => /辺野古/.test(String(typeof o.t === "function" ? o.t({ flags: { route: "pm" } }) : o.t))));
  if (fs) fs.choice.push(
    { t: "期限を延ばし、1年かけて県外を探ると宣言する", if: G => route(G) === "pm", fx: { coal: 1 }, set: { futenma: "delay" } },
    { t: "県外の候補地（徳之島）と、本気で交渉する", if: G => route(G) === "pm", fx: { coal: 1, exe: -1 }, set: { futenma: "island" } },
    { t: "海兵隊の国外移転を、米国と直接交渉する", if: G => route(G) === "pm", fx: { coal: 2, exe: -1 }, set: { futenma: "abroad" } },
    { t: "辺野古で決着させ、沖縄に大型の振興策を約束する", if: G => route(G) === "pm", fx: { exe: 1 }, set: { futenma: "package" } },
  );
  ins("t8_kensin", st => st.bg === "office", { when: fl("futenma", "abroad"), call: "bf_abroad" }, false);
  ins("t8_kensin", st => st.call === "s_spring", { when: fl("futenma", "island"), call: "bf_island" }, false);
  ins("t8_may", st => st.bg === "cabinet", { when: fl("futenma", "package"), call: "bf_package" }, false);
  ins("t8_may", st => st.bg === "cabinet", { when: fl("futenma", "delay"), call: "bf_delay" }, false);
  // 5月28日の共同声明：延期した道、国外移設が決まった道では、辺野古の声明は出ない
  const may = STORY.t8_may;
  for (const st of may) {
    if (st.t === "5月28日。\n日米両政府は、普天間飛行場の移設先を、沖縄県名護市の辺野古周辺とする共同声明を発表した。") { st.t = G => G.flags.futenma === "delay" ? "5月28日。\n日米の共同声明は、出なかった。\n首相の延期表明を受けて、米政府は協議を打ち切っていた。" : G.flags.abroadOK ? "5月28日。\n日米両政府は、普天間飛行場の海兵隊の主力をグアムへ移すことを柱とする共同声明を発表した。" : "5月28日。\n日米両政府は、普天間飛行場の移設先を、沖縄県名護市の辺野古周辺とする共同声明を発表した。"; }
    if (typeof st.t === "function" && /県外を貫け、と進言した/.test(st.t.toString())) { const old = st.t; st.t = G => ({ delay: "首相の決断で、普天間の結論は1年先に延びた。\n沖縄では喜ぶ声と、「また振り回される」という声が入り混じった。", island: "徳之島の反対で、県外の案は消えた。\n結局、移設先は辺野古に戻った。", abroad: G.flags.abroadOK ? "海兵隊の主力は、グアムへ移る。\n辺野古の海に、新しい基地は造られないことになった。" : "国外の案は、米国に拒まれた。\n移設先は、辺野古に戻った。", package: G.flags.pkg === "big" ? "大型の振興策を受けて、沖縄県は辺野古への移設の検討に入った。\n名護の市長は、反対を崩さなかった。" : "基地の負担の軽減を約束して、辺野古での決着を求めた。\n沖縄の反応は冷ややかだった。" })[G.flags.futenma] || old(G); }
    if (st.run && /sdpCan/.test(st.run.toString())) { const old = st.run; st.run = G => { old(G); if (["delay"].includes(G.flags.futenma) || G.flags.abroadOK) G.flags.sdpCan = G.flags.coalition3 !== false && G.stats.coal >= 10; if (G.flags.futenma === "island" || G.flags.futenma === "package") G.flags.sdpCan = false; }; }
    if (st.news && typeof st.news === "function" && /辺野古移設で日米合意/.test(st.news.toString())) { const old = st.news; st.news = G => { const n = old(G); if (G.flags.futenma === "delay") n[0] = { o: "akatsuki", h: "普天間、日米の協議が中断", s: "首相の決着延期の表明を受け、日米の協議は事実上中断した。" }; if (G.flags.abroadOK) n[0] = { o: "akatsuki", h: "普天間、海兵隊のグアム移転で日米が共同声明", s: "日米両政府は、普天間飛行場の海兵隊の主力をグアムに移すことを柱とする共同声明を発表した。", p: "ev_okinawa" }; return n; }; }
  }
  // 大連立の道では、自民党も与党
  const oldRP = rulingParties;
  rulingParties = G => G.flags.grand09 ? ["dpj", "ldp"] : oldRP(G);
  // 日米関係が冷えたら、経済と参院選に響く
  const oldEcon = econStep;
  econStep = (G, turn) => { const r = oldEcon(G, turn); if (r && G.flags.usFrozen && turn >= 8) { G.econ.cur.nikkei -= 300; G.econ.cur.yen = Math.round((G.econ.cur.yen - 2) * 10) / 10; } if (r && G.flags.shikiDone && turn >= 7) G.econ.cur.nikkei -= 200; return r; };

  // ② 菅を担ぐ：辞任の夜の翌日に
  ins("t1_resign_night", st => st.planner === "t1_week", { call: "bf_kan09" }, false);
  const vt = STORY.t1_vote.find(st => st.choice && st.timer);
  if (vt) vt.choice.splice(2, 0, { t: "菅の名前を、グループの何人かに耳打ちする", if: G => !!G.flags.kanRun, set: { t1Back: "kan" }, fx: { rel_kan: 2, rel_hatoyama: -2, rel_okada: -1 } });
  const vr = STORY.t1_vote.find(st => st.run && /t1Votes/.test(st.run.toString()));
  if (vr) { const old = vr.run; vr.run = G => { old(G); const f = G.flags; if (f.kanRun) { const [h, o] = f.t1Votes; let k = 40 + (f.t1Back === "kan" ? 30 + Math.floor(G.stats.grp / 6) : 0); const h2 = Math.max(30, h - Math.round(k * 0.6)), o2 = Math.max(30, o - Math.round(k * 0.4)); f.t1Votes = [h2, o2, k]; f.leaderName = k > h2 && k > o2 ? "kan" : h2 > o2 ? "hatoyama" : "okada"; if (f.leaderName === "kan") f.kan09 = true; } }; }
  const rs = STORY.t1_vote.find(st => st.results);
  if (rs) { const oldRows = rs.results.rows, oldFoot = rs.results.foot;
    rs.results.rows = G => G.flags.kanRun ? [["鳩山由紀夫", G.flags.t1Votes[0] + "票", G.flags.leaderName === "hatoyama"], ["岡田克也", G.flags.t1Votes[1] + "票", G.flags.leaderName === "okada"], ["菅直人", G.flags.t1Votes[2] + "票", G.flags.leaderName === "kan"]] : oldRows(G);
    rs.results.foot = G => G.flags.leaderName === "kan" ? "菅直人が、民主党の新しい代表に選ばれた。" : oldFoot(G); }
  const vif = STORY.t1_vote.find(st => st.if);
  if (vif) { vif.if = G => G.flags.leaderName === "hatoyama" || G.flags.leaderName === "kan"; vif.then = G => G.flags.leaderName === "kan" ? "t1_kan" : "t1_hatoyama"; }
  STORY.t1_kan = [
    { t: "会場がどよめいた。\n三つどもえの代表選を制したのは、菅直人だった。" },
    { t: "史実では、鳩山由紀夫が124票で勝った代表選だった。" },
    { bg: "dpj_hq", date: "5月17日（日）10時00分　民主党本部" },
    { who: "kan", t: "小沢さん。……正直、勝てるとは思っていませんでした。選挙は、小沢さんにお任せします。代表代行を、お願いできますか。" },
    { choice: [
      { t: "「引き受けよう。選挙は、私がやる」", set: { route: "deputy", t1Post: "deputy" }, fx: { rel_kan: 3, grp: 2 }, news: [ { o: "akatsuki", h: "民主新代表に菅氏　小沢氏は代表代行に", s: "民主党は16日の代表選で菅直人代表代行を新代表に選んだ。菅氏は17日、小沢一郎前代表を選挙担当の代表代行に起用した。", p: "ph_hq" } ] },
      { t: "「しばらくは、一兵卒として汗をかく」", set: { route: "deputy", t1Post: "none" }, fx: { rel_kan: -1, front: -3 } },
    ]},
    { run: G => { setRole(G, "kan", "民主党代表"); setRole(G, "hatoyama", "民主党幹事長"); } },
    { ch6: { board: "news", title: "【民主代表選】菅直人氏が新代表に　鳩山・岡田両氏破る　★200", date: "2009/05/16(土)", time: "16:35", posts: pad([
      "まさかの菅", "小沢が担いだらしいぞ", "市民運動家が代表とか", "カイワレ大根", "鳩山も岡田も負けたのかよ",
      "これで政権交代したら菅首相か", "テレビは「庶民派代表」とか言ってる", "院政確定", "閣下との党首討論が楽しみ", "メシウマ",
    ], true) } },
    { go: "t1_paper" },
  ];
  // 菅代表の道：後の場面の名前を合わせる
  const bossOld = boss, bossNameOld = bossName;
  boss = G => !isLeader(G) && G.flags.leaderName === "kan" ? "kan" : bossOld(G);
  bossName = G => boss(G) === "kan" ? "菅" : bossNameOld(G);
  // 2010年6月、菅首相の道で「一緒に退く」を選んだときの文章
  const wd = STORY.t9_withdraw;
  const wt = wd.find(st => typeof st.t === "function" && /涙をこらえながら/.test(st.t.toString()));
  if (wt) { const old = wt.t; wt.t = G => G.flags.kan09 && pmKey(G) === "kan" ? "両院議員総会。\n菅首相は、続投を表明した。そして、「小沢さんには、党の役職を退いていただく」と告げた。" : old(G); }
  const kp = STORY.t9_kanpm;
  for (const st of kp) if ((typeof st.t === "string" && /樽床伸二を破った/.test(st.t)) || (st.news && String(typeof st.news === "function" ? st.news.toString() : JSON.stringify(st.news)).includes("菅内閣が発足"))) { const w = st.when; st.when = G => !G.flags.kan09 && (!w || w(G)); }

  // ③ 大連立（2009年秋）：小沢総理の道で、所信表明の前に
  ins("t5_start", st => !!st.if, { when: G => route(G) === "pm", call: "bf_grand09" }, false);
  //   大連立の道では、谷垣が野党として追及する場面を出さない
  for (const st of STORY.t5_pm) if (st.who === "tanigaki" || (typeof st.t === "string" && /代表質問/.test(st.t)) || (st.choice && st.choice.some(o => /谷垣総裁/.test(String(o.t))))) { const w = st.when; st.when = G => !G.flags.grand09 && (!w || w(G)); }
  for (const s of ["t7_taikai"]) for (const st of STORY[s]) if (st.call === "xP_tohron") { const w = st.when; st.when = G => !G.flags.grand09 && (!w || w(G)); }
  //   大連立の道では、参院選でねじれず、終わりに大連立の結末になる
  const oldCalc = sangiinCalc;
  sangiinCalc = (G, base) => { oldCalc(G, base); if (G.flags.grand09) { G.flags.sangiin.ruling += 84; G.flags.sangiin.nejire = false; } };
  ins("t9_pm_end", st => !!st.paper, { when: G => !!G.flags.grand09, ending: "grand_coalition" }, false);

  // ④ 指揮権：小沢総理の道で、逮捕の翌朝
  ins("t7_taikai", st => !!st.event, { when: G => route(G) === "pm", call: "bf_shiki" }, false);
  const nc = STORY.v_noconf && STORY.v_noconf.find(st => st.vote);
  if (nc) { const oldB = nc.vote.blocs; nc.vote.blocs = G => { const b = oldB(G); if (G.flags.shikiDone) b.forEach(x => { if (x.name === "民主党" && typeof x.yes === "number") x.yes += 40; }); return b; }; }
  for (const st of STORY.t8_may) if (st.call === "v_noconf") { const w = st.when; st.when = G => (G.flags.shikiDone && route(G) === "pm") || (w && w(G)); }

  // ⑤ 倒閣：幹事長の道で、起訴のあと
  ins("t7_taikai", st => !!st.paper, { when: G => route(G) === "sg" && pmKey(G) !== "ozawa", call: "bf_coup" }, false);

  // ⑥ 自民党の分裂：政権を取った道で、11月に
  ins("t5_shiwake", st => !!st.paper, { when: G => !!G.flags.t4Done && G.stats.grp >= 100 && route(G) !== "free", call: "bf_ldpsplit" }, false);

  // ⑦ 衆参同日選：小沢総理の道で、6月1日の選択肢に
  const pc = STORY.t9_pm.find(st => st.choice);
  if (pc) pc.choice.push({ t: "「衆院を解散し、衆参同日選で信を問う」", set: { double10: true }, go: "t9_double" });
  STORY.t9_double = [
    { call: "bf_double" },
    { run: G => sangiinCalc(G, 38 + (G.stats.sup - 20) * 0.8 + 4 + (G.flags.abroadOK ? 4 : 0) - (G.flags.shikiDone ? 10 : 0)) },
    { results: { sub: "第22回参議院議員通常選挙　改選121", title: "開票結果", rows: sangiinRows, foot: G => G.flags.sangiin.nejire ? "与党は、参院の過半数を失った。" : "与党は、参院の過半数を得た。" } },
    { if: G => G.flags.seatsD.dpj >= 241 && !G.flags.sangiin.nejire, then: "t9_double_win", else: G => G.flags.seatsD.dpj >= 241 ? "t9_nejire" : "t9_double_lose" },
  ];
  STORY.t9_double_win = [ { ending: "long_reign" } ];
  STORY.t9_double_lose = [ { set: { doubleLost: true, pmResignWhy: "double" } }, { ending: "pm_resign" } ];

  // ⑧ 消費税：小沢総理の参院選で
  const sp = STORY.t9_sangiin_pm; const ci = sp.findIndex(st => st.choice && st.choice.some(o => /1人区に力を集め/.test(String(o.t))));
  if (ci >= 0) sp.splice(ci + 1, 0,
    { who: "katagiri", t: "総理、参院選の公約です。消費税をどう書くか、財務省と党で意見が割れています。" },
    { choice: [
      { t: "「消費税は、4年間上げない。凍結を約束する」", fx: { sup: 3, exe: -2 }, set: { taxPledge: "freeze" }, news: [ { o: "tohto", h: "小沢首相「消費税は4年間上げない」", s: "番組では「選挙向けの約束」と批判する声も紹介した。", p: "ph_kantei" } ] },
      { t: "「消費税を10％にして、すべて社会保障に回す」と正面から訴える", fx: { sup: -4, exe: 3, ideal: 2 }, set: { taxPledge: "raise" }, news: [ { o: "akatsuki", h: "首相、消費税10％を公約に　「社会保障に全額」", s: "小沢首相は参院選の公約に、消費税率の10％への引き上げを明記した。" }, { o: "yamato", h: "増税を正面から訴えた勇気は評価する", s: "選挙で増税を訴えるのは容易ではない。首相の覚悟は本物か。", ed: true } ] },
      { t: "消費税には触れない", fx: { front: -1 }, set: { taxPledge: "none" } },
    ]},
  );
  const oldCalc2 = sangiinCalc;
  sangiinCalc = (G, base) => oldCalc2(G, base + (G.flags.route === "pm" ? (G.flags.taxPledge === "freeze" ? 3 : G.flags.taxPledge === "raise" ? -4 : 0) : 0));
  //   増税を訴えて勝てば、法律が成立する
  ins("t9_pm_end", st => !!st.paper, { when: G => G.flags.taxPledge === "raise" && !G.flags.sangiin.nejire, run: G => addLawG(G, "消費税率引き上げ法（10％）") }, false);
})();
