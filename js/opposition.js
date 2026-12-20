// 野党の道：総選挙に負けた（または連立の工作が失敗した）あと、野党として2010年夏まで戦う
// 結末：遅れてきた政権交代（衆参同日選で勝つ）／雪辱の夏（参院選で大勝）／野党からの大連立／政権交代ならず
const OA = "akatsuki", OM = "minpo", OY = "yamato", OT = "tohto", OB = "bunsho", OK = "yukan";
const oppLead = G => G.flags.oppLead === true;   // 代表を続けたか

Object.assign(STORY, {

// ═══ ターン4　野党の秋（2009年9月）═══
o4_start: [
  { run: G => { G.flags.wasLeader = isLeader(G); G.flags.route = "opp"; G.flags.opp = true; } },
  { chapter: { kicker: "ターン4", title: "野党の秋", date: "2009年（平成21年）9月16日（水曜日）" } },
  { bg: "plenary", bgm: "tension", date: "9月16日（水）13時40分　衆議院本会議場" },
  { t: "首班指名。\n議長が、麻生太郎の名前を読み上げた。\n与党の席から拍手が起き、民主党の席は静まり返っていた。" },
  { when: G => G.flags.seats.dpj > G.flags.seats.ldp, t: G => `民主党は${G.flags.seats.dpj}議席で第1党だった。\nそれでも、自民党と公明党が、決選投票で麻生の名前を書いた。……数が、わずかに足りなかった。` },
  { when: G => G.flags.seats.dpj > G.flags.seats.ldp, t: "自民党と公明党を合わせても、衆院の過半数には届かない。\n麻生内閣は、少数与党として出発することになった。" },
  { bg: "dpj_hq", bgm: "tension", date: "9月17日（木）10時00分　民主党本部" },
  { who: "hatoyama", t: G => G.flags.wasLeader ? "代表……。党内では、責任をとってほしいという声が出ています。私は、代表に続けてほしいと思っていますが。" : "小沢さん。私が代表として負けました。……辞めるべきでしょうか。" },
  { when: G => G.flags.wasLeader, choice: [
    { t: "「代表を辞める。次の戦いは、君がやれ」", fx: { sup: 2, front: -3, rel_hatoyama: 2 }, set: { oppLead: false, leaderName: "hatoyama" }, run: G => setRole(G, "ozawa", "衆院議員") },
    { t: "「辞めない。来年の夏に、必ず取り返す」", fx: { front: 3, prs: 1, sup: -2 }, set: { oppLead: true }, run: G => setRole(G, "ozawa", "民主党代表") },
  ]},
  { when: G => !G.flags.wasLeader, choice: [
    { t: "「辞めるな。次の戦いの準備を、私がする」", fx: { rel_hatoyama: 2, front: 1 }, set: { oppLead: false }, run: G => setRole(G, "ozawa", "民主党代表代行") },
    { t: "「私が代表に戻る。来年の夏は、私が戦う」", fx: { front: 3, rel_hatoyama: -2, sup: -1 }, set: { oppLead: true }, run: G => setRole(G, "ozawa", "民主党代表") },
  ]},
  { news: G => [
    { o: OA, h: "麻生首相を再指名　少数与党での出発", s: "16日の特別国会で、麻生太郎首相が再び首相に指名された。自民、公明両党は衆院の過半数を持たず、不安定な政権運営を強いられる。", p: "ph_kantei" },
    { o: OT, h: oppLead(G) ? "民主・小沢代表が続投　「来年の夏に取り返す」" : "民主党、鳩山代表で再出発", s: oppLead(G) ? "番組では「政権交代を逃した民主党に、反省はあるのか」と厳しく伝えた。" : "番組では「政権交代は先送り。それでも、民意は変化を求めている」と伝えた。", p: "ph_hq" },
    { o: OY, h: "敗れた民主党は政策を磨け", s: "政権交代の風に乗るだけでは、国民の信頼は得られない。野党として、責任ある対案を示すべきだ。", ed: true },
  ] },
  { ch6: G => ({ board: "news", title: "【政治】麻生首相を再指名　民主、政権交代ならず　★500", date: "2009/09/16(水)", time: "15:00", posts: pad([
    "ざまあｗｗｗ", "閣下、続投おめでとうございます", "ローゼン閣下の時代は終わらない", "マスゴミの政権交代キャンペーン、完全敗北", "テレビの開票特番、お通夜みたいだった",
    "東都テレビのキャスター、泣きそうな顔してて吹いた", oppLead(G) ? "小沢、まだ辞めないのかよ" : "ルーピーが代表で再出発とか", "でも少数与党だから、すぐ不信任くるだろ", "メシウマ", "日本は救われた",
    "とてつもない日本、もう一回買ってくる", "麻生さんありがとう", "ミンスに入れた情弱涙目",
  ], true) }) },
  { paper: "o4" },
  { summary: { turn: 4, next: "o5_start", note: "政権交代は、果たせなかった。だが、少数与党の麻生内閣は、いつ倒れてもおかしくない。" } },
  { go: "o5_start" },
],

// ═══ ターン5　臨時国会の攻防（2009年11月）═══
o5_start: [
  { chapter: { kicker: "ターン5", title: "野党の戦い", date: "2009年（平成21年）11月2日（月曜日）" } },
  { bg: "office", bgm: "office", date: "11月2日（月）8時00分　赤坂・小沢事務所" },
  { who: "mamiya", t: "臨時国会です。麻生内閣は、景気対策の補正予算を出してきます。少数与党なので、民主党が反対すれば、衆院でも通らないかもしれません。" },
  { choice: [
    { t: "補正予算に反対し、徹底的に審議で追い込む", fx: { front: 2, sup: -1, exe: -1 }, set: { oppTactic: "fight" }, news: [ { o: OA, h: "民主、補正予算に反対へ　「政権を追い込む」", s: "民主党は、麻生内閣の補正予算案に反対する方針を決めた。少数与党の政権は、成立のめどが立たない。" }, { o: OY, h: "景気より政局か", s: "国民生活に直結する補正予算を、政局の道具にしてはならない。", ed: true } ] },
    { t: "対案を出し、景気対策では協力する姿勢を見せる", fx: { sup: 2, ideal: 2, front: -1 }, set: { oppTactic: "counter" }, news: [ { o: OT, h: "民主が対案　「責任野党」をアピール", s: "番組では「政権担当能力を示す狙い」と伝えた。", p: "ph_studio" }, { o: OM, h: "対案路線を評価する", s: "反対のための反対ではなく、対案で競う。野党のあるべき姿だ。", ed: true } ] },
    { t: "自民党の中の不満分子に、ひそかに声をかける", fx: { grp: 2, front: 1 }, set: { oppTactic: "split" }, news: [ { o: OB, h: "小沢一郎、自民の「造反予備軍」に接触", s: "少数与党の麻生内閣を揺さぶるため、小沢氏が自民党の中堅議員にひそかに接触しているという。" } ] },
  ]},
  { when: fl("oppTactic", "split"), bg: "ryotei", bgm: "ryotei", date: "11月10日（火）22時00分　赤坂の料亭" },
  { when: fl("oppTactic", "split"), t: "料亭の離れに、自民党の中堅議員が4人、別々の車で来た。\n誰も、目を合わせようとしなかった。" },
  { when: fl("oppTactic", "split"), who: "member", t: "小沢さん。麻生さんでは、次の参院選は戦えない。……不信任案が出たら、我々は欠席するかもしれません。それ以上は、約束できない。" },
  { when: fl("oppTactic", "split"), run: G => { G.flags.ldpRebels = (G.flags.ldpRebels || 0) + 8 + Math.floor(G.stats.grp / 30); } },
  { ch6: G => ({ board: "news", title: G.flags.oppTactic === "fight" ? "【国会】民主、補正予算に反対　景気より政局か　★200" : G.flags.oppTactic === "counter" ? "【国会】民主が補正予算の対案　★80" : "【政治】小沢氏、自民議員に接触か　★150", date: "2009/11/02(月)", time: "20:00", posts: pad([
    G.flags.oppTactic === "fight" ? "景気より政局のミンス" : G.flags.oppTactic === "counter" ? "ミンスが対案とか珍しい" : "小沢の切り崩し工作キター", "麻生さんがんばれ", "少数与党はつらいな", "テレビは民主寄りの報道を続けてる", "マスゴミは選挙に負けても民主の味方",
    "閣下の景気対策は正しい", "ミンスは反対しかできない", "参院選まで持つのかこの政権", "でも麻生さんでいいよ", "ローゼン閣下",
  ], true) }) },
  { paper: "o5" },
  { summary: { turn: 5, next: "o6_start" } },
  { go: "o6_start" },
],

// ═══ ターン6　自民と公明の亀裂（2009年12月）═══
o6_start: [
  { chapter: { kicker: "ターン6", title: "亀裂", date: "2009年（平成21年）12月7日（月曜日）" } },
  { bg: "study", bgm: "night", date: "12月7日（月）21時00分　私邸" },
  { news: [ { o: OA, h: "自公に隙間風　公明、参院選の協力見直しも", s: "少数与党の麻生内閣のもとで、公明党の中に自民党との選挙協力を見直す声が出始めた。" } ] },
  { who: "mamiya", t: "先生、公明党の幹部から、内々にお会いしたいと。……自民党との10年に、疲れているようです。" },
  { choice: [
    { t: "山口代表と会う。参院選の選挙区の調整を持ちかける", fx: { coal: 3, rel_yamaguchi: 2 }, set: { oppKmt: true }, news: [ { o: OB, h: "小沢と公明、ホテルで密会か", s: "民主党の小沢氏と公明党の幹部が、都内のホテルで会っていたという。自公の関係にひびが入るのか。" } ] },
    { t: "谷垣禎一と会う。麻生のあとの自民党について話す", fx: { rel_tanigaki: 3, front: 1 }, set: { oppTanigaki: true }, news: [ { o: OB, h: "小沢と谷垣、極秘会談の中身", s: "自民党の谷垣元財務相と小沢氏が、ひそかに会っていたという。「ポスト麻生」をにらんだ動きか。" } ] },
    { t: "麻生首相と、党首会談を申し入れる", fx: { rel_aso: 3, sup: 1 }, set: { oppAso: true }, news: [ { o: OT, h: "麻生首相と民主代表が党首会談", s: "番組では「2年前の大連立騒動を思い出させる」と伝えた。", p: "ph_kantei" } ] },
  ]},
  { when: fl("oppAso", true), bg: "ryotei", date: "12月14日（月）19時00分　首相官邸" },
  { when: fl("oppAso", true), who: "aso", t: "小沢さん。……少数与党で、私も国会運営に苦労してましてね。福田さんのときの話、覚えておいででしょう。あれは、今でも悪い話じゃなかったと思っているんですよ。" },
  { when: fl("oppAso", true), choice: [
    { t: "「国のためになるなら、考える余地はある」", fx: { rel_aso: 2, ideal: -1 }, set: { oppGrandHint: true } },
    { t: "「我々が求めているのは、政権交代だ」", fx: { rel_aso: -1, front: 1 } },
  ]},
  { paper: "o6" },
  { summary: { turn: 6, next: "o7_start" } },
  { go: "o7_start" },
],

// ═══ ターン7　冬の捜査（2010年1〜2月）═══
o7_start: [
  { chapter: { kicker: "ターン7", title: "冬の捜査", date: "2010年（平成22年）1月15日（金曜日）" } },
  { bg: "study", bgm: "night", date: "1月15日（金）21時40分　私邸" },
  { event: { img: "ev_snow", cap: "1月15日。\n石川知裕衆院議員ら、元秘書を含む3人が逮捕された。\n野党になっても、捜査は止まらなかった。" } },
  { news: [ { o: OT, h: "石川衆院議員ら3人を逮捕", s: "東京地検特捜部は15日、民主党の石川知裕衆院議員ら3人を、政治資金規正法違反の疑いで逮捕した。", p: "ev_snow" }, { o: OY, h: "野党の実力者も説明責任から逃れられない", s: "政権を逃した民主党の実力者に、捜査が及んだ。説明を尽くすべきだ。", ed: true } ] },
  { who: "mamiya", t: G => oppLead(G) ? "代表……。党内からは、代表を辞めるべきだという声が出ています。" : "先生……。党の執行部は、先生に説明を求めています。" },
  { timer: 15, choice: [
    { t: "「私は、何ら法に触れることはしていない。戦う」", fx: { grp: 3, prs: 3, sup: -3 }, set: { oppCase: "fight" } },
    { t: "「国民に、一つずつ説明する」", fx: { sup: 2, prs: -1 }, set: { oppCase: "explain" } },
    { t: G => oppLead(G) ? "「代表を辞める。党に迷惑はかけられない」" : "「表に出るのは控える」", fx: { sup: 3, prs: -2, front: -4 }, set: { oppCase: "step" }, run: G => { if (oppLead(G)) { G.flags.oppLead = false; setRole(G, "ozawa", "衆院議員"); } } },
  ], timeout: { t: "言葉が出てこなかった。\nテレビは、門の前で黙ったままの姿を繰り返し流した。", set: { oppCase: "silent" }, fx: { prs: 2, sup: -2 } } },
  { ch6: G => ({ board: "news", title: "【政治】石川議員ら逮捕　野党でも捜査は止まらず　★300", date: "2010/01/15(金)", time: "22:30", posts: pad([
    "政権取れなくてよかったわ", "もし首相になってたらと思うとゾッとする", "テレビもさすがに小沢を叩き始めた", "去年あれだけ持ち上げてたマスゴミ", "閣下の時代でよかった",
    G.flags.oppCase === "fight" ? "「戦う」とか言ってる場合かよ" : G.flags.oppCase === "step" ? "辞めるのか、さすがに" : "説明しろよ", "ミンスは政治とカネの党", "参院選、ミンス大敗確定", "メシウマ", "麻生さん、今のうちに解散して勝て",
  ], true) }) },
  { paper: "o7" },
  { summary: { turn: 7, next: "o8_start" } },
  { go: "o8_start" },
],

// ═══ ターン8　内閣不信任案（2010年5月）═══
o8_start: [
  { chapter: { kicker: "ターン8", title: "不信任", date: "2010年（平成22年）5月14日（金曜日）" } },
  { bg: "office", bgm: "tension", date: "5月14日（金）9時00分　赤坂・小沢事務所" },
  { news: [ { o: OA, h: "麻生内閣、支持率2割を切る", s: "少数与党の麻生内閣は、予算の成立に手間取り、支持率が2割を切った。" } ] },
  { who: "mamiya", t: "先生、野党各党が、内閣不信任案を出す準備をしています。可決されれば、麻生首相は解散か総辞職しかありません。……参院選と同じ日の、衆参同日選もありえます。" },
  { choice: [
    { t: "不信任案を出す。自民党の不満分子と公明党の動きに賭ける", set: { oppNoconf: true } },
    { t: "出さない。参院選で決着をつける", fx: { ideal: 1 }, set: { oppNoconf: false } },
  ]},
  { when: fl("oppNoconf", true), vote: { id: "oppNoconf", house: "衆議院本会議　2010年5月18日", title: "麻生内閣不信任決議案", yesLabel: "賛成", noLabel: "反対・欠席",
    blocs: G => VB(G, "shu", (k, n) => k === "ldp" ? Math.min(n, G.flags.ldpRebels || 0) : k === "kmt" ? (G.flags.oppKmt && relOf(G, "yamaguchi") >= 3 ? n : false) : true),
    need: G => 241 - Math.floor((G.flags.ldpRebels || 0) / 2), okText: "可決", ngText: "否決" } },
  { when: G => G.flags.oppNoconf && G.votes.oppNoconf && G.votes.oppNoconf.passed, t: "不信任案は、可決された。\n麻生首相は、その日のうちに衆院を解散した。\n7月11日、衆参同日選になる。" },
  { when: G => G.flags.oppNoconf && G.votes.oppNoconf && G.votes.oppNoconf.passed, set: { doubleElection: true } },
  { when: G => G.flags.oppNoconf && G.votes.oppNoconf && !G.votes.oppNoconf.passed, t: "不信任案は、否決された。\n自民党の中の不満分子は、最後に踏みとどまった。" },
  { news: G => [ G.flags.doubleElection ? { o: OT, h: "不信任案可決、衆院解散　7月に衆参同日選", s: "麻生内閣の不信任決議案が可決され、首相は衆院を解散した。番組では「政権交代、二度目の挑戦」と伝えた。", p: "ph_kantei" } : { o: OA, h: G.flags.oppNoconf ? "内閣不信任案を否決" : "民主、不信任案の提出見送り", s: G.flags.oppNoconf ? "衆院は、野党が提出した麻生内閣不信任決議案を否決した。" : "民主党は、内閣不信任案の提出を見送り、参院選に全力を挙げる方針を決めた。" } ] },
  { ch6: G => ({ board: "news", title: G.flags.doubleElection ? "【速報】麻生内閣不信任案可決、衆院解散　同日選へ　★1000" : "【国会】麻生内閣不信任案、否決　★200", date: "2010/05/18(火)", time: "16:00", posts: pad([
    G.flags.doubleElection ? "マジかよ！" : "閣下、生き残った！", G.flags.doubleElection ? "自民の裏切り者め" : "造反組、ビビったな", "麻生さんがんばれ", "テレビは大はしゃぎ", "東都テレビ、政権交代のチャンスってうれしそう",
    "マスゴミの民主びいき", "ミンスに政権渡したら終わる", "同日選とか盛り上がるな", "閣下を信じる", "とてつもない日本",
  ], true) }) },
  { paper: "o8" },
  { summary: { turn: 8, next: "o9_start" } },
  { go: "o9_start" },
],

// ═══ ターン9　2010年夏の選挙 ═══
o9_start: [
  { chapter: G => ({ kicker: "ターン9", title: G.flags.doubleElection ? "衆参同日選" : "参院選", date: "2010年（平成22年）7月11日（日曜日）" }) },
  { bg: "countroom", bgm: "tension", date: "7月11日（日）20時00分　民主党本部　開票センター" },
  { event: { img: "ev_roses", cap: "7月11日。\n1年前と同じ白い板に、また名前の札が並んでいた。" } },
  { run: G => {
      const f = G.flags, s = G.stats;
      let swing = (s.sup - 25) * 1.2 + (f.oppTactic === "counter" ? 6 : f.oppTactic === "split" ? 3 : 0) + (f.oppCase === "explain" || f.oppCase === "step" ? 5 : f.oppCase === "fight" ? -4 : -2) + (f.oppKmt ? 5 : 0) - (f.oppLead ? s.prs : 0) / 2;
      f.oppSan = clamp(30, 70, Math.round(48 + swing / 2));
      sangiinCalc(G, f.oppSan);
      if (f.doubleElection) { const d = clamp(180, 320, Math.round(f.seats.dpj + swing * 2.5)); f.seats2 = { dpj: d, ldp: 427 - d }; const s2 = initSeats(G); s2.shu.dpj = d; s2.shu.ldp = 427 - d; s2.note = "2010年7月11日の衆参同日選のあと"; }
  } },
  { when: G => !!G.flags.doubleElection, results: { sub: "第46回衆議院議員総選挙　定数480", title: "開票結果",
    rows: G => [["民主党", G.flags.seats2.dpj + "議席", G.flags.seats2.dpj >= 241], ["自民党", G.flags.seats2.ldp + "議席", null]],
    foot: G => G.flags.seats2.dpj >= 241 ? "民主党が、単独で過半数を超えた。" : "民主党は、過半数に届かなかった。" } },
  { results: { sub: "第22回参議院議員通常選挙　改選121", title: "開票結果", rows: sangiinRows,
    foot: G => G.flags.oppSan >= 55 ? "民主党が、参院選で大勝した。" : "民主党は、議席を伸ばせなかった。" } },
  { if: G => G.flags.doubleElection && G.flags.seats2.dpj >= 241, then: "o9_late", else: G => G.flags.oppSan >= 55 ? "o9_rematch" : (G.flags.oppGrandHint || relOf(G, "aso") >= 3 || relOf(G, "tanigaki") >= 4) ? "o9_grand" : "o9_lose" },
],
o9_late: [
  { t: "白い板が、赤い花で埋まっていった。\n1年遅れの政権交代だった。" },
  { news: [ { o: OT, h: "衆参同日選で民主圧勝　1年遅れの政権交代", s: "7月11日の衆参同日選で、民主党が衆院の過半数を獲得した。番組では「1年越しの政権交代」と伝えた。", p: "ev_roses" } ] },
  { ending: "late_change" },
],
o9_rematch: [
  { t: "参院選で、民主党は大勝した。\n翌朝、麻生首相は、退陣の意向を表明した。" },
  { news: [ { o: OA, h: "参院選で民主大勝　麻生首相が退陣表明", s: "11日の参院選で民主党が大勝したことを受け、麻生太郎首相は退陣の意向を表明した。" } ] },
  { ending: "rematch" },
],
o9_grand: [
  { bg: "ryotei", bgm: "ryotei", date: "7月20日（火）21時00分　都内のホテル" },
  { t: "参院選のあと、国会は動かなくなっていた。\nホテルの一室に、自民党の幹部が待っていた。" },
  { who: G => G.flags.oppAso || relOf(G, "aso") >= 3 ? "aso" : "tanigaki", t: "……小沢さん。もう、この国会では何も決められない。2年前の話を、もう一度、しませんか。" },
  { choice: [
    { t: "「手を組もう。国のためだ」", go: "o9_grand_yes" },
    { t: "「我々は、政権交代を目指す」", go: "o9_lose" },
  ]},
],
o9_grand_yes: [ { ending: "opp_grand" } ],
o9_lose: [
  { t: "参院選でも、民主党は伸びなかった。\n政権交代の風は、1年前の夏に吹き抜けたきりだった。" },
  { set: { oppLost: true } },
  { ending: "no_change" },
],

});

// ─── 新聞（野党の道）───
const ov = (x, G) => typeof x === "function" ? x(G) : x;
const oppPaper = (no, date, kick, hl, hlSub, body, briefs, col, photo) => G => ({ date, no, photo: photo || "ph_kantei", cap: "東京・永田町", kick, hl: ov(hl, G), hlSub: ov(hlSub, G), body: ov(body, G), pollDate: "", pollLabel: "民主党の支持率", briefs, column: col });
Object.assign(PAPERS, {
  o4: oppPaper(47367, "2009年（平成21年）9月17日（木曜日）", "特別国会", "麻生首相を再指名", "少数与党の船出", G => ["16日の特別国会で、麻生太郎首相が再び首相に指名された。自民、公明両党は衆院の過半数に届かず、不安定な政権運営を迫られる。", oppLead(G) ? "民主党の小沢一郎代表は続投を表明し、「来年の夏に取り返す」と述べた。" : "民主党は、鳩山由紀夫代表のもとで再出発する。"], [["民主、来夏の参院選へ準備", "民主党は、参院選の候補者擁立を急ぐ。"], ["公明、自民との距離に悩む", "少数与党の一角となった公明党の中に、戸惑いが広がっている。"], ["株価、政治の混迷で軟調", "政権の不安定さを嫌い、株価は軟調に推移した。"]], "政権交代の風は吹いた。だが、あと少し届かなかった。届かなかった分の重さを、民主党はどう受け止めるのか。"),
  o5: oppPaper(47417, "2009年（平成21年）11月18日（水曜日）", "臨時国会", G => G.flags.oppTactic === "counter" ? "民主、補正予算に対案" : G.flags.oppTactic === "fight" ? "補正予算、成立のめど立たず" : "自民に造反の兆し", G => G.flags.oppTactic === "split" ? "小沢氏の接触、波紋" : "少数与党の苦境", G => ["臨時国会で、麻生内閣は景気対策の補正予算の成立を目指している。少数与党のため、野党の協力なしでは成立が難しい。", G.flags.oppTactic === "split" ? "民主党の小沢一郎氏が、自民党の中堅議員にひそかに接触しているとの情報があり、自民党内に動揺が広がっている。" : "民主党は、政権担当能力を示すため、独自の対案を示している。"], [["新型インフル、患者急増", "全国で新型インフルエンザの患者が増えている。"], ["五輪招致、東京は落選", "2016年夏季五輪の開催地は、リオデジャネイロに決まった。"], ["麻生内閣の支持率、3割を切る", "少数与党の政権運営に、厳しい目が向けられている。"]], "少数与党の国会は、毎日が綱渡りだ。綱の下で網を張るのか、綱を揺らすのか。野党の器量が試されている。"),
  o6: oppPaper(47455, "2009年（平成21年）12月26日（土曜日）", "政局", "自公に隙間風", "参院選へ揺れる与党", G => ["少数与党の麻生内閣のもとで、公明党の中に自民党との選挙協力を見直す声が出ている。", G.flags.oppKmt ? "民主党の小沢一郎氏と公明党の幹部が会っていたとの情報もある。" : G.flags.oppAso ? "麻生首相と民主党の代表が党首会談を行い、2年前の大連立騒動を思い起こさせた。" : "自民党内では、「ポスト麻生」をにらんだ動きも始まっている。"], [["来年度予算案、年明けに閣議決定へ", "少数与党のため、予算編成も難航している。"], ["習副主席が来日", "中国の習近平国家副主席が来日した。"], ["民主、参院選の公認を発表", "民主党は、参院選の第1次公認を発表した。"]], "冬の永田町に、隙間風が吹いている。風の通り道を見つけた者が、来年の夏を制する。"),
  o7: oppPaper(47496, "2010年（平成22年）2月5日（金曜日）", "陸山会の土地購入事件", "元秘書ら3人起訴", "小沢氏は不起訴", G => ["東京地検特捜部は4日、小沢一郎氏の資金管理団体の土地購入をめぐり、石川知裕衆院議員ら3人を起訴した。小沢氏は嫌疑不十分で不起訴とした。", G.flags.oppCase === "step" ? "小沢氏は、表舞台から退く考えを示している。" : "小沢氏は、職務を続ける考えを示している。"], [["麻生内閣、予算の成立に苦戦", "少数与党の麻生内閣は、来年度予算の成立に苦戦している。"], ["日航が経営破綻", "日本航空が会社更生法の適用を申請した。"], ["長崎知事選、与党系が勝利", "長崎県知事選で、自民、公明両党が支援した候補が当選した。"]], "政権を逃した男にも、捜査は容赦しなかった。野党の冬は、長い。"),
  o8: oppPaper(47611, "2010年（平成22年）5月19日（水曜日）", "内閣不信任案", G => G.flags.doubleElection ? "不信任可決、衆院解散" : G.flags.oppNoconf ? "不信任案を否決" : "参院選へ決戦", G => G.flags.doubleElection ? "7月11日、衆参同日選" : "麻生内閣、薄氷の存続", G => [G.flags.doubleElection ? "衆院は18日、麻生内閣不信任決議案を可決した。麻生首相は衆院を解散し、7月11日に衆参同日選が行われる。" : "麻生内閣は、少数与党のまま参院選を迎える。", "民主党は、1年越しの政権交代を目指す。"], [["普天間、辺野古で日米合意を確認", "日米両政府は、普天間飛行場の辺野古への移設を確認した。"], ["口蹄疫、宮崎で拡大", "宮崎県で口蹄疫の感染が広がっている。"], ["新党、相次ぎ結成", "参院選を前に、新党の結成が相次いだ。"]], "1年前の夏の熱気を、有権者はまだ覚えているだろうか。それとも、もう忘れただろうか。"),
});

// ─── 結末（野党の道）───
Object.assign(ENDINGS, {
  late_change: G => ({ title: "遅れてきた政権交代", img: "end_latechange", share: "1年遅れで、政権交代を果たした。", span: "2009年5月11日〜2010年7月11日",
    text: ["2010年7月11日。衆参同日選で、民主党は衆院の過半数を得た。", "1年前の夏に届かなかった政権交代が、1年遅れでやってきた。", oppLead(G) ? "首班指名で読み上げられたのは、小沢一郎の名前だった。" : "首班指名で読み上げられたのは、鳩山由紀夫の名前だった。小沢は、党の幹事長に就いた。"],
    after: [{ title: "麻生 太郎", text: "不信任案の可決を受けて解散に打って出たが、敗れた。「勝負には出た」と、最後まで胸を張った。" }, ...afterCommon(G)],
    verdict: ["政権交代は、1年遅れた。その1年が、民主党に何を教えたのか。", "少数与党の麻生内閣を、不信任案で倒した手腕を、ある者は「剛腕の真骨頂」と呼び、ある者は「数の政治」と呼んだ。", "史実より1年遅れた政権が、史実より長く続いたかどうかは、また別の物語である。"],
    history: "史実では、2009年8月30日の総選挙で民主党が308議席を得て、政権交代を果たした。" }),
  rematch: G => ({ title: "雪辱の夏", img: "end_rematch", share: "参院選で大勝し、麻生内閣を退陣に追い込んだ。", span: "2009年5月11日〜2010年7月12日",
    text: ["2010年7月11日。参院選で、民主党は大勝した。", "翌朝、麻生首相は退陣を表明した。", "政権交代は、まだ果たしていない。だが、自民党の時代は、確かに終わろうとしていた。"],
    after: [{ title: "自民党", text: "麻生首相の退陣を受けて総裁選を行い、党の立て直しを図った。少数与党のまま、解散の時期を探り続けた。" }, ...afterCommon(G)],
    verdict: ["1年前の夏に届かなかったものを、彼は1年かけて取り返しにいった。", "参院選の勝利は、次の総選挙への序章になった。", "史実では、2010年の参院選で敗れたのは民主党だった。この世界では、逆だった。"],
    history: HIST }),
  opp_grand: G => ({ title: "野党からの大連立", img: "ev_handshake", share: "野党の党首として、自民党と手を組んだ。", span: "2009年5月11日〜2010年7月20日",
    text: ["2010年7月。動かなくなった国会を前に、自民党と民主党は連立を組んだ。", "2007年に党に拒まれた大連立が、野党の側から現実になった。", "政権交代は、果たせなかった。そのかわりに、政権の中に入った。"],
    after: [{ title: "麻生 太郎", text: "大連立内閣の首相として、政権を続けた。「国難のときに、党派はない」と語った。" }, ...afterCommon(G)],
    verdict: ["二大政党をつくると言い続けた男が、政権交代を果たせないまま、相手の党と手を組んだ。", G.flags.memory07 === "right" ? "2007年の大連立を「間違っていなかった」と言い続けた男の、ひとつの答えだった。" : "それを妥協と呼ぶ者も、現実主義と呼ぶ者もいる。"],
    history: HIST }),
});
// 政権交代ならず：野党として戦って負けたときの文章
(function patchNoChange() {
  const base = ENDINGS.no_change;
  ENDINGS.no_change = G => {
    const e = base(G);
    if (!G.flags.oppLost) return e;
    return { ...e, span: "2009年5月11日〜2010年7月11日",
      text: ["2010年7月11日。参院選でも、民主党は伸びなかった。", "1年前の夏、あと少しで届かなかった政権交代は、さらに遠ざかった。", "開票センターの白い板は、2年続けて、赤い花で埋まらなかった。"],
      verdict: ["史実では308議席を得て政権を取った民主党が、この世界では、2年かけても政権に届かなかった。", "小沢一郎の名は、「二度目の政権交代を果たせなかった男」として記録された。"] };
  };
})();

// ─── 入口：負けたら野党の道へ ───
(function hookOpposition() {
  const lost = STORY.t3_lost; const i = lost.findIndex(st => st.ending === "no_change"); if (i >= 0) lost[i] = { go: "o4_start" };
  const ng = STORY.t4_coal_ng; const j = ng.findIndex(st => st.ending === "no_change"); if (j >= 0) ng[j] = { go: "o4_start" };
})();
