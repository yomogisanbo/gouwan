// 岡田首相・菅首相の道を厚くする（2009年9月〜2010年6月）
// 史実の出来事（記者会見の開放、日米首脳会談、党首討論、核安全保障サミット、沖縄訪問、日米共同声明と社民党）を、
// それぞれの首相の世界で起こす
const PZA = "akatsuki", PZM = "minpo", PZY = "yamato", PZT = "tohto", PZB = "bunsho", PZK = "yukan";
const ozT = G => route(G) === "sg" ? "小沢幹事長" : route(G) === "cabinet" ? "小沢副総理" : "小沢さん";
const okWorld = G => route(G) !== "pm" && pmKey(G) === "okada";
const knWorld = G => route(G) !== "pm" && pmKey(G) === "kan" && !G.flags.coupDone;

Object.assign(STORY, {

// ═══════════ 岡田首相 ═══════════

// 2009年9月29日　首相会見を全メディアに開放
oa_kaiken: [
  { bg: "office", bgm: "office", date: "9月29日（火）9時00分　赤坂・小沢事務所" },
  { news: [ { o: PZT, h: "岡田首相、首相会見を全メディアに開放　記者クラブ以外も", s: "岡田首相は、首相の記者会見を、記者クラブに加盟していない雑誌やインターネットの記者にも開放すると発表した。", p: "ph_kantei" }, { o: PZM, h: "会見の開放を評価する", s: "権力と報道の関係を見直す一歩だ。ほかの省庁にも広げるべきだ。", ed: true } ] },
  { who: "mamiya", t: G => route(G) === "sg" ? "先生、総理が会見を全部開放しました。党の幹事長会見も開放しろという声が来ています。" : "先生、総理が首相会見を全部開放したそうです。先生の会見はどうしますか。" },
  { choice: [
    { t: "「私の会見も、すべて開放する」", fx: { sup: 1, ideal: 1, rel_okada: 1 }, set: { oaKaiken: "open" } },
    { t: "「会見は、記者クラブとの約束で続けている。変えない」", fx: { prs: 1, rel_okada: -1 }, set: { oaKaiken: "keep" } },
  ]},
  { ch6: G => ({ board: "news", title: "【政治】岡田首相、首相会見を全メディアに開放　★300", date: "2009/09/29(火)", time: "20:00", posts: pad([
    "これは評価する", "記者クラブ涙目", "原理主義者の本領", "ニコ生の記者も入れるのか", G.flags.oaKaiken === "open" ? "小沢も開放するってよ" : "小沢は開放しないのかよ",
    "テレビはこのニュース小さく扱う", "マスゴミが報道しない自由", "麻生さんもぶら下がりは毎日やってた", "閣下カムバック", "岡田、まじめすぎて面白くない",
    "イオンの息子は金に困ってないから清廉でいられる", ">>11\nそれは関係ないだろ", "これはGJ", "（ ´_ゝ`）ﾌｰﾝ",
  ], true) }) },
],

// 2009年11月13日　日米首脳会談（岡田首相）
oa_obama: [
  { bg: "study", bgm: "night", date: "11月13日（金）23時00分　私邸" },
  { news: [ { o: PZT, h: "日米首脳会談　岡田首相「合意の経緯を検証する」", s: "岡田首相はオバマ大統領との会談で、普天間飛行場の移設について「日米合意に至った経緯を検証したうえで結論を出す」と述べた。大統領は早期の決着を求めた。", p: "ph_kantei" }, { o: PZY, h: "検証より決断を", s: "検証の名のもとに結論を先送りすれば、米国の不信を招くだけだ。", ed: true } ] },
  { who: "okada", t: "小沢さん。……嘉手納に統合する案を、本気で考えています。辺野古に新しい基地を造らずに済む。アメリカの空軍は嫌がるでしょうが。" },
  { choice: [
    { t: "「筋はいい。だが、嘉手納の地元が黙っていない。地元を先に固めろ」", fx: { rel_okada: 1, exe: 1 }, set: { oaFutenma: "kadena" } },
    { t: "「理屈で基地は動かない。辺野古で年内に決めろ」", fx: { rel_okada: -1, exe: 2, coal: -2 }, set: { oaFutenma: "henoko" } },
    { t: "「総理の考えで行けばいい」", fx: { rel_okada: 1 }, set: { oaFutenma: "free" } },
  ]},
  { ch6: { board: "news", title: "【日米首脳会談】岡田首相「合意の経緯を検証する」　★300", date: "2009/11/13(金)", time: "22:00", posts: pad([
    "検証（キリッ", "原理主義者が普天間を検証", "オバマ困惑", "嘉手納統合とか言い出しそう", "アメリカ怒ってる",
    "テレビは「誠実な外交」とか持ち上げてる", "東都テレビの忖度", "麻生さんならちゃんと結論持っていった", "閣下カムバック", "まじめなだけで決められない",
    "岡田は外交わかってると思ってた", "これが政権交代", "（ ´_ゝ`）ﾌｰﾝ", "メシウマ",
  ], true) } },
],

// 2010年3月31日　党首討論（岡田首相）
oa_tohron: [
  { bg: "plenary", bgm: "tension", date: "3月31日（水）15時00分　国会　党首討論" },
  { who: "tanigaki", t: G => `岡田総理。総理は「政治とカネ」に厳しい方だと思っていました。……その総理が、なぜ${ozT(G)}の問題には黙っているんですか。` },
  { t: "首相の答えを、党首討論の会場の後ろの席で聞いていた。\n首相は、一瞬、こちらを見た。" },
  { choice: [
    { t: "首相に「私のことは気にせず、思うとおりに答えろ」と伝えてあった", fx: { rel_okada: 2, sup: 1, prs: 1 }, set: { oaTohron: "free" } },
    { t: "首相に「党の人事に触れるな」と伝えてあった", fx: { rel_okada: -2, prs: -1, grp: 1 }, set: { oaTohron: "gag" } },
  ]},
  { who: "okada", t: G => G.flags.oaTohron === "free" ? `……政治とカネの問題は、誰であっても、説明責任を果たすべきです。${ozT(G)}にも、そう求めています。` : "……党の人事については、ここで申し上げることではありません。" },
  { news: G => [ { o: PZT, h: G.flags.oaTohron === "free" ? "岡田首相「小沢氏にも説明責任」　党首討論で" : "岡田首相、小沢氏の問題で答弁を避ける　党首討論", s: "31日の党首討論で、谷垣総裁が小沢氏の政治資金の問題を取り上げた。番組では、首相の答弁を繰り返し流した。", p: "ph_meeting" } ] },
  { ch6: G => ({ board: "news", title: G.flags.oaTohron === "free" ? "【党首討論】岡田首相「小沢氏にも説明責任」　★500" : "【党首討論】原理主義者、小沢の話から逃げる　★600", date: "2010/03/31(水)", time: "16:00", posts: pad([
    G.flags.oaTohron === "free" ? "岡田、小沢に言ったｗｗｗ" : "原理主義者が小沢にだけ甘い", "谷垣GJ", "党首討論の谷垣、意外と鋭い", "テレビは何回も流してる", "東都テレビ、岡田に同情的",
    "麻生さんの頃の党首討論のほうが面白かった", "閣下カムバック", "内ゲバ政権", "参院選どうすんの", "メシウマ",
  ], true) }) },
],

// 2010年4月13日　核安全保障サミット（岡田首相）
oa_summit: [
  { news: G => [ { o: PZA, h: G.flags.oaFutenma === "henoko" ? "岡田首相、オバマ大統領と正式会談　普天間で信頼回復" : "岡田首相とオバマ大統領、夕食会で短い会話", s: G.flags.oaFutenma === "henoko" ? "核安全保障サミットで、岡田首相はオバマ大統領と正式に会談した。普天間の辺野古移設の方針を説明し、大統領は「首相の決断を評価する」と述べた。" : "核安全保障サミットで、岡田首相はオバマ大統領と夕食会の席で短く言葉を交わした。正式な首脳会談は設定されなかった。" } ] },
  { ch6: G => ({ board: "news", title: G.flags.oaFutenma === "henoko" ? "【国際】岡田首相、オバマと正式会談　★200" : "【国際】岡田首相、オバマと正式会談できず　★400", date: "2010/04/14(水)", time: "08:00", posts: pad([
    G.flags.oaFutenma === "henoko" ? "岡田はちゃんと会ってもらえてる" : "夕食会で立ち話（笑）", "嘉手納の話、まだ引きずってるのか", "アメリカの本音", "テレビは扱い小さい", "麻生さんはオバマと最初に会った首脳",
    "閣下カムバック", "日米同盟大丈夫か", "（ ´_ゝ`）ﾌｰﾝ", "原理主義者の外交", "メシウマ",
  ], true) }) },
],

// 2010年5月4日　岡田首相の沖縄訪問
oa_okinawa: [
  { bg: "study", bgm: "night", date: "5月4日（火）21時00分　私邸" },
  { news: G => [ { o: PZT, h: G.flags.oaFutenma === "kadena" ? "岡田首相、沖縄で嘉手納統合案を説明　地元は反発" : "岡田首相、沖縄を訪問　辺野古への移設を説明", s: "岡田首相は4日、就任後初めて沖縄県を訪れ、普天間飛行場の移設について知事に説明した。番組では、県庁前で抗議する人々の姿を伝えた。", p: "ev_okinawa" }, { o: PZM, h: "首相の誠実さだけでは基地は動かない", s: "首相の説明は丁寧だった。だが、県民が求めているのは丁寧さではなく、負担の軽減の実感だ。", ed: true } ] },
  { who: "okada", t: G => G.flags.oaFutenma === "kadena" ? "小沢さん。嘉手納の町長に、門前払いされました。……筋が通っていれば、わかってもらえると思っていた。" : "小沢さん。沖縄で、説明はしました。……誰も納得していない顔でした。" },
  { choice: [
    { t: "「筋だけでは、人は動かない。それがわかっただけでも、行った意味はある」", fx: { rel_okada: 2 } },
    { t: "「あとは、私が沖縄の県議たちと話す」", fx: { rel_okada: 1, grp: 1, front: 1 }, set: { oaOkiHelp: true } },
  ]},
  { ch6: G => ({ board: "news", title: G.flags.oaFutenma === "kadena" ? "【普天間】岡田首相、嘉手納統合案を説明も地元反発　★700" : "【普天間】岡田首相、沖縄で辺野古移設を説明　★600", date: "2010/05/04(火)", time: "18:00", posts: pad([
    G.flags.oaFutenma === "kadena" ? "嘉手納統合（笑）" : "結局辺野古", "原理主義者、沖縄で論破される", "沖縄の人怒ってる", "テレビは県庁前の抗議ばっかり", "東都テレビ、岡田に冷たくなった",
    "麻生さんの頃に決まってた案", "閣下カムバック", "この半年なんだったんだ", "参院選どうすんの", "メシウマ",
  ], true) }) },
],

// 2010年6月1日　岡田首相の退陣の夜の振り返り
oa_last: [
  { who: "okada", t: G => {
      const f = G.flags, a = [];
      if (f.oaFutenma === "kadena") a.push("嘉手納の案は、正しいと今でも思っています。でも、正しいだけでは、何も動かなかった");
      if (f.oaTohron === "free") a.push("党首討論で、小沢さんのことを言ってしまった。……許してくれとは言いません");
      if (f.oaKaiken === "open") a.push("会見を開いてくれたこと、感謝しています");
      return (a.length ? a.join("。\n") + "。\n" : "") + "……原理主義者と言われ続けた9か月でした。";
  } },
],

// ═══════════ 菅首相 ═══════════

// 2009年10月20日　国家戦略局
kn_senryaku: [
  { bg: "office", bgm: "office", date: "10月20日（火）9時00分　赤坂・小沢事務所" },
  { news: [ { o: PZT, h: "菅首相、国家戦略局を法律で設置へ　予算の骨格を官邸で", s: "菅首相は、予算の骨格を官邸で決める「国家戦略局」を法律で正式に設置する方針を示した。財務省からは戸惑いの声が出ている。", p: "ph_kantei" } ] },
  { who: "kan", t: "小沢さん。国家戦略局は、私が野党時代から言い続けてきたことです。……党の要望も、戦略局を通してもらえませんか。" },
  { choice: [
    { t: "「党の陳情は、幹事長室でまとめる。戦略局に回すのは、その結果だけだ」", fx: { rel_kan: -2, grp: 2, front: 1 }, set: { knSenryaku: "party" } },
    { t: "「それでいい。政府の予算は、政府で決めろ」", fx: { rel_kan: 2, exe: 1, grp: -1 }, set: { knSenryaku: "gov" } },
  ]},
  { ch6: G => ({ board: "news", title: G.flags.knSenryaku === "party" ? "【政治】小沢幹事長、菅首相の国家戦略局に「待った」　★400" : "【政治】菅首相、国家戦略局を法律で設置へ　★200", date: "2009/10/20(火)", time: "20:00", posts: pad([
    G.flags.knSenryaku === "party" ? "早速、二重権力" : "国家戦略局（笑）", "市民運動家が国家戦略", "イラ菅の戦略", "財務省に勝てるのか", "テレビは「政治主導」で持ち上げ",
    "東都テレビの菅推し", "麻生さんの頃は経済財政諮問会議があった", "閣下カムバック", "（ ´_ゝ`）ﾌｰﾝ", "メシウマ",
  ], true) }) },
],

// 2009年11月13日　日米首脳会談（菅首相）
kn_obama: [
  { bg: "study", bgm: "night", date: "11月13日（金）23時00分　私邸" },
  { news: [ { o: PZT, h: "日米首脳会談　菅首相「普天間は政府で責任をもって」", s: "菅首相はオバマ大統領との会談で、普天間飛行場の移設について「政府が責任をもって早期に結論を出す」と述べた。大統領は「首相の指導力に期待する」と応じた。", p: "ph_kantei" } ] },
  { who: "kan", t: "小沢さん。オバマ大統領は、思っていたより気さくな人でした。……でも、目は笑っていなかった。普天間の答えを待っている目でした。" },
  { choice: [
    { t: "「アメリカとは、対等に話せ。言いなりになる必要はない」", fx: { rel_kan: 1, ideal: 1, exe: -1 }, set: { knObama: "equal" } },
    { t: "「同盟は、信頼がすべてだ。約束した時期は守れ」", fx: { exe: 1 }, set: { knObama: "trust" } },
  ]},
  { ch6: { board: "news", title: "【日米首脳会談】菅首相「普天間は政府で責任をもって」　★300", date: "2009/11/13(金)", time: "22:00", posts: pad([
    "責任をもって（キリッ", "イラ菅、オバマの前では大人しい", "市民運動家が日米同盟", "カイワレの人が首脳会談", "アメリカの本音は辺野古",
    "テレビは「堂々とした外交」とか言ってる", "東都テレビの忖度", "麻生さんならちゃんと結論持っていった", "閣下カムバック", "（ ´_ゝ`）ﾌｰﾝ",
  ], true) } },
],

// 2010年3月31日　党首討論（菅首相）
kn_tohron: [
  { bg: "plenary", bgm: "tension", date: "3月31日（水）15時00分　国会　党首討論" },
  { who: "tanigaki", t: G => `菅総理。総理は野党の頃、自民党の首相に「説明責任」を求め続けた。……今、総理の足元の${ozT(G)}について、同じことを言えますか。` },
  { t: "首相の顔が、みるみる赤くなっていくのがわかった。\n「イラ菅」と呼ばれる男が、言葉を探していた。" },
  { timer: 10, choice: [
    { t: "首相に、メモで「怒るな」と渡す", fx: { rel_kan: 1, sup: 1 }, set: { knTohron: "calm" } },
    { t: "何もしない", fx: {}, set: { knTohron: "none" } },
  ], timeout: { t: "メモを書く間もなく、首相は声を荒らげた。", set: { knTohron: "none" } } },
  { who: "kan", t: G => G.flags.knTohron === "calm" ? `……谷垣総裁。説明責任は、誰であっても果たすべきです。${ozT(G)}にも、私から求めています。` : "谷垣さん！　自民党が50年間やってきたことを棚に上げて、よくそんなことが言えますね！" },
  { run: G => { if (G.flags.knTohron !== "calm") G.stats.sup = clamp(0, 100, G.stats.sup - 2); } },
  { news: G => [ { o: PZT, h: G.flags.knTohron === "calm" ? "菅首相「小沢氏にも説明責任求める」　党首討論" : "菅首相、党首討論で声荒らげる　「イラ菅」再び", s: "31日の党首討論で、谷垣総裁が小沢氏の政治資金の問題を取り上げた。番組では、首相の答弁の様子を繰り返し流した。", p: "ph_meeting" } ] },
  { ch6: G => ({ board: "news", title: G.flags.knTohron === "calm" ? "【党首討論】菅首相「小沢氏にも説明責任」　★400" : "【党首討論】空き缶、谷垣にキレる　★900", date: "2010/03/31(水)", time: "16:00", posts: pad([
    G.flags.knTohron === "calm" ? "空き缶、意外と冷静" : "キレたｗｗｗ", G.flags.knTohron === "calm" ? "誰かに止められたな" : "イラ菅健在", "谷垣GJ", "テレビは何回も流してる", "東都テレビ、さすがに擁護できない",
    "麻生さんはキレなかった", "閣下カムバック", "カラカラ鳴ってる", "参院選どうすんの", "メシウマ",
  ], true) }) },
],

// 2010年4月13日　核安全保障サミット（菅首相）
kn_summit: [
  { news: G => [ { o: PZA, h: G.flags.knFutenma === "henoko" ? "菅首相、オバマ大統領と正式会談　「普天間の決断に感謝」" : "菅首相とオバマ大統領、夕食会で短い会話のみ", s: G.flags.knFutenma === "henoko" ? "核安全保障サミットで、菅首相はオバマ大統領と正式に会談した。大統領は、普天間の辺野古移設を年内に決めた首相の判断に謝意を示した。" : "核安全保障サミットで、菅首相はオバマ大統領と夕食会の席で短く言葉を交わした。正式な首脳会談は設定されなかった。" } ] },
  { ch6: G => ({ board: "news", title: G.flags.knFutenma === "henoko" ? "【国際】空き缶、オバマと正式会談　★200" : "【国際】空き缶、オバマと立ち話だけ　★500", date: "2010/04/14(水)", time: "08:00", posts: pad([
    G.flags.knFutenma === "henoko" ? "辺野古で決めたのが効いてる" : "立ち話（笑）", "アメリカの本音", "テレビは扱い小さい", "麻生さんはオバマと最初に会った首脳", "閣下カムバック",
    "日米同盟大丈夫か", "（ ´_ゝ`）ﾌｰﾝ", "空き缶の外交", "メシウマ", "英語しゃべれるのか",
  ], true) }) },
],

// 2010年5月4日　菅首相の沖縄訪問
kn_okinawa: [
  { bg: "study", bgm: "night", date: "5月4日（火）21時00分　私邸" },
  { news: G => [ { o: PZT, h: G.flags.knFutenma === "henoko" ? "菅首相、沖縄を訪問　辺野古移設に理解求める" : "菅首相、沖縄を訪問　「県外は困難」", s: "菅首相は4日、沖縄県を訪れ、普天間飛行場の移設について知事に説明した。番組では、県庁前の抗議の様子を伝えた。", p: "ev_okinawa" } ] },
  { who: "kan", t: "小沢さん。沖縄で、昔の市民運動の仲間に会いました。……「菅さん、あんたも変わったね」と言われました。" },
  { choice: [
    { t: "「変わらなければ、首相は務まらない」", fx: { rel_kan: 1, exe: 1 } },
    { t: "「変わったと言われるのが嫌なら、沖縄の声をもう一度聞け」", fx: { rel_kan: -1, ideal: 1, coal: 1 } },
  ]},
  { ch6: G => ({ board: "news", title: "【普天間】空き缶、沖縄を訪問　★500", date: "2010/05/04(火)", time: "18:00", posts: pad([
    "市民運動家が基地を押し付ける側に", "結局辺野古", "沖縄の人怒ってる", "テレビは県庁前の抗議ばっかり", "東都テレビ、菅に冷たくなった",
    "麻生さんの頃に決まってた案", "閣下カムバック", "参院選どうすんの", "カラカラ鳴ってる", "メシウマ",
  ], true) }) },
],

// 2010年5月28日　岡田首相・菅首相の共同声明と社民党
g_fire: [
  { who: G => pmKey(G), t: "小沢さん……福島さんが、辺野古の閣議決定に署名しないと言っています。罷免すれば、社民党は連立を離れるでしょう。" },
  { choice: [
    { t: "「罷免しろ。閣議の一致は、内閣の原則だ」", fx: G => ({ exe: 2, coal: -3, rel_fukushima: -3, ["rel_" + pmKey(G)]: 1 }), set: { gFire: "fire" } },
    { t: "「閣議決定にせず、首相の談話にとどめろ」", fx: { coal: 2, exe: -2, rel_fukushima: 2 }, set: { gFire: "keep" } },
  ]},
  { when: fl("gFire", "fire"), run: G => { G.flags.sdpCan = false; G.flags.fukushimaFired = true; } },
  { when: fl("gFire", "keep"), run: G => { if (G.flags.coalition3 !== false && G.stats.coal >= 12) G.flags.sdpCan = true; } },
  { news: G => [ G.flags.gFire === "fire" ? { o: PZT, h: `${pmName(G)}首相、福島消費者相を罷免`, s: `${pmFull(G)}首相は、普天間の閣議決定への署名を拒んだ社民党の福島瑞穂党首を、消費者・少子化担当大臣から罷免した。`, p: "ph_kantei" } : { o: PZT, h: "普天間、閣議決定見送り　首相談話で決着", s: "政府は普天間の移設方針を閣議決定とせず、首相の談話にとどめた。社民党に配慮した。", p: "ph_kantei" } ] },
  { ch6: G => ({ board: "news", title: G.flags.gFire === "fire" ? `【政治】${pmName(G)}首相、福島瑞穂消費者相を罷免　★1000` : "【普天間】閣議決定見送り、首相談話で決着　★300", date: "2010/05/28(金)", time: "22:00", posts: pad([
    G.flags.gFire === "fire" ? "みずぽ罷免ｗｗｗ" : "閣議決定もできない内閣", "テレビは福島さんの涙を流してる", "東都テレビ、福島さん応援", "政権の迷走", "次の首相は誰だ",
    "麻生さんの頃に戻して", "閣下カムバック", "参院選どうなる", "メシウマ", "（ ´_ゝ`）ﾌｰﾝ",
  ], true) }) },
],

});

(function hookPm2() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };
  // 岡田首相
  ins("t4_tanigaki", st => st.date && /9月28日/.test(String(st.date)), { when: okWorld, call: "oa_kaiken" }, false);
  ins("t5_shiwake", st => !!st.paper, { when: okWorld, call: "oa_obama" }, false);
  ins("t8_kensin", st => st.call === "w_march", { when: okWorld, call: "oa_tohron" }, true);
  ins("t8_kensin", st => st.call === "w_april", { when: okWorld, call: "oa_summit" }, false);
  ins("t8_may", st => st.date && /5月28日/.test(String(st.date)), { when: okWorld, call: "oa_okinawa" }, false);
  ins("t9_meet", st => st.call === "fu_hato_last", { when: G => route(G) !== "pm" && pmKey(G) === "okada", call: "oa_last" }, true);
  // 菅首相
  ins("t5_start", st => !!st.if, { when: G => knWorld(G) && route(G) === "sg", call: "kn_senryaku" }, false);
  ins("t5_shiwake", st => !!st.paper, { when: knWorld, call: "kn_obama" }, false);
  ins("t8_kensin", st => st.call === "w_march", { when: knWorld, call: "kn_tohron" }, true);
  ins("t8_kensin", st => st.call === "w_april", { when: knWorld, call: "kn_summit" }, false);
  ins("t8_may", st => st.date && /5月28日/.test(String(st.date)), { when: knWorld, call: "kn_okinawa" }, false);
  // 共同声明と社民党（岡田首相・菅首相）
  ins("t8_may", st => st.t === "社民党の福島瑞穂党首は、閣議での署名を拒んだ。", { when: G => (okWorld(G) || knWorld(G)) && G.flags.coalition3 !== false && !G.flags.sdpLeft09, call: "g_fire" }, true);
  // 3月の普天間：岡田首相の嘉手納案、辺野古の決断
  const pl = STORY.t8_start.find(st => st.who && typeof st.t === "function" && /最低でも県外/.test(st.t.toString()));
  if (pl) { const old = pl.t; pl.t = G => pmKey(G) === "okada" && route(G) !== "pm" ? (G.flags.oaFutenma === "kadena" ? "小沢さん。嘉手納への統合案は、アメリカの空軍が首を縦に振りません。……5月末まで、あと3か月です。" : G.flags.oaFutenma === "henoko" ? "小沢さん。辺野古で行くと、アメリカにはもう伝えてあります。あとは、沖縄と社民党です。" : "小沢さん。普天間の移設先です。アメリカとの約束を守るか、沖縄の声に応えるか。5月末までに、決めなければなりません。") : old(G); }
  // 参院選と「その後」
  const oldCalc = sangiinCalc;
  sangiinCalc = (G, base, ...rest) => oldCalc(G, base + (G.flags.oaOkiHelp ? 1 : 0) + (G.flags.knTohron === "none" && knWorld(G) ? -1 : 0) + (G.flags.oaTohron === "free" ? 1 : 0), ...rest);
  const oldEp = epMore;
  epMore = (G, id) => {
    const out = oldEp(G, id), f = G.flags;
    if (f.leaderName === "okada" && f.oaFutenma) out.push({ title: "嘉手納", text: f.oaFutenma === "kadena" ? "岡田首相が描いた嘉手納への統合案は、実現しなかった。それでも、辺野古以外の道を本気で探った首相として、沖縄の一部に記憶された。" : "岡田首相は、辺野古での決着を選んだ。「筋を通した」と評価する声と、「沖縄を裏切った」と非難する声が、最後まで割れた。" });
    if (f.knSenryaku) out.push({ title: "国家戦略局", text: f.knSenryaku === "gov" ? "国家戦略局は法律で設置され、予算の骨格を官邸で決める仕組みが根づきかけた。" : "国家戦略局は、党の幹事長室との綱引きの中で、法律にならないまま終わった。" });
    return out;
  };
})();
