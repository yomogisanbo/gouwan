// 『剛腕 ―小沢一郎 2009―』人物、報道、用語
// 書き方（前作と同じ）：各場面は手順の配列。engine.js が上から順に実行する。
//   {t} 地の文  {who, t} せりふ  {me} 小沢のせりふ  {bg} 背景  {bgm} 曲  {sfx} 効果音
//   {date} 日付の札  {chapter} 章  {event} イベント絵  {choice} 選択肢  {timer} 制限時間
//   {fx} 数値  {set} フラグ  {go} 移動  {if/then/else} 分岐  {when} 条件つきの手順
//   {mail} メールが届く  {ring} 電話が鳴る  {ch6} 6ちゃんねるのスレッド  {fax} FAX  {memo} 秘書のメモ
//   {editorial} 民報と大和新聞の社説  {news} 記事  {planner} 動静  {results} 開票  {paper} 新聞  {summary} まとめ
// 数値：sup 世論（%）、grp 小沢グループ（人）、coal 連立の信頼、exe 政権の実行力、prs 捜査と報道の圧力（高いほど悪い）
// 隠れた数値：front 表舞台度、ideal 理念

// 実在の人物は img/p_名前.jpg を置くと肖像が出る（ファイルがなければ出ない）
const CHARS = {
  ozawa:    { name: "小沢 一郎", role: G => ({ leader: "民主党代表", deputy: "民主党代表代行", sg: "民主党幹事長", pm: "内閣総理大臣", cabinet: "副総理", free: "衆院議員", newparty: "新党代表" })[G.flags.route] || "衆院議員", img: "p_ozawa" },
  mamiya:   { name: "間宮 健吾", role: "小沢事務所 秘書", img: "p_mamiya" },
  kuzumi:   { name: "久住 沙織", role: "暁新報 政治部記者", img: "p_kuzumi" },
  chiba:    { name: "千葉 善三郎", role: "小沢一郎後援会 会長", img: "p_chiba" },
  hatoyama: { name: "鳩山 由紀夫", role: G => G.flags.leaderName === "hatoyama" ? "民主党代表" : "民主党幹事長", img: "p_hatoyama" },
  okada:    { name: "岡田 克也", role: G => G.flags.leaderName === "okada" ? "民主党代表" : "民主党副代表", img: "p_okada" },
  kan:      { name: "菅 直人", role: "民主党代表代行", img: "p_kan" },
  koshiishi:{ name: "輿石 東", role: "民主党参院議員会長", img: "p_koshiishi" },
  kamei:    { name: "亀井 静香", role: "国民新党代表代行", img: "p_kamei" },
  fukushima:{ name: "福島 瑞穂", role: "社民党党首", img: "p_fukushima" },
  tanigaki: { name: "谷垣 禎一", role: "自民党総裁", img: "p_tanigaki" },
  yamaguchi:{ name: "山口 那津男", role: "公明党代表", img: "p_yamaguchi" },
  ota:      { name: "太田 昭宏", role: G => G && G.flags && G.flags.t4Done ? "公明党前代表" : "公明党代表", img: "p_ota" },
  sengoku:  { name: "仙谷 由人", role: "行政刷新担当大臣", img: "p_sengoku" },
  hirano:   { name: "平野 博文", role: "内閣官房長官", img: "p_hirano" },
  aso:      { name: "麻生 太郎", role: "内閣総理大臣・自民党総裁", img: "p_aso" },
  young:    { name: "若手議員", role: "民主党 衆院1回生", img: "p_mob_young" },
  member:   { name: "ベテラン議員", role: "民主党", img: "p_mob_member" },
  reporter: { name: "記者", role: "", img: "p_mob_reporter" },
  caster:   { name: "東都テレビ キャスター", role: "", img: "p_mob_caster" },
};

const PROFILE_GROUPS = ["主人公", "そばにいる人", "民主党", "連立の相手", "自民党", "記者"];
const PROFILES = {
  ozawa:    { group: "主人公", text: "1942年5月24日生まれ。岩手県選出。1969年に27歳で初当選。自民党幹事長を務めたのち、1993年に自民党を離党。新生党、新進党、自由党を率い、2003年に民主党と合併。2006年4月から民主党代表。2009年3月、公設第一秘書が西松建設事件で逮捕された。" },
  mamiya:   { group: "そばにいる人", text: "36歳。岩手県出身。私設秘書から事務所に入って10年になる。携帯電話を2台持ち歩き、日程と情報を一手に握る。口数は少ないが、先生の沈黙の意味は誰よりもわかる。（架空の人物）" },
  chiba:    { group: "そばにいる人", text: "74歳。奥州市の農家。初当選のころから後援会を支えてきた。東京の政局には興味がない。気にするのは、田んぼと、先生が元気かどうか。（架空の人物）" },
  kuzumi:   { group: "記者", text: "31歳。暁新報の政治部。小沢番になって2年。夜回りで私邸の前に立ち続け、まだ一度も中に入れてもらったことはない。（架空の人物）" },
  hatoyama: { group: "民主党", text: "北海道選出の衆院議員。1996年に民主党を結党した一人。小沢代表のもとで幹事長を務める。" },
  okada:    { group: "民主党", text: "三重県選出の衆院議員。元通商産業省の官僚。2004年から2005年まで民主党代表。筋を通すことで知られる。" },
  kan:      { group: "民主党", text: "東京都選出の衆院議員。市民運動の出身。民主党の結党に加わり、代表を2度務めた。代表代行。" },
  koshiishi:{ group: "民主党", text: "山梨県選出の参院議員。元小学校の教員。参院議員会長として、参院の民主党をまとめる。" },
  kamei:    { group: "連立の相手", text: "広島県選出の衆院議員。元警察官僚。郵政民営化に反対して自民党を離れ、国民新党の結成に加わった。" },
  fukushima:{ group: "連立の相手", text: "参院議員。弁護士の出身。社民党党首。" },
  aso:      { group: "自民党", text: "福岡県選出の衆院議員。2008年9月に首相に就いた。衆院議員の任期満了は2009年9月10日に迫っている。" },
};

// 報道機関（架空）。民報は民主党政権に好意的だが小沢氏には厳しい。大和新聞は政権に批判的
const MEDIA = {
  akatsuki: { name: "暁新報", tag: "全国紙・中道", kind: "paper", en: "AKATSUKI SHIMPO" },
  minpo:    { name: "民報", tag: "全国紙・リベラル", kind: "paper", en: "THE MINPO" },
  yamato:   { name: "大和新聞", tag: "全国紙・保守", kind: "paper", en: "THE YAMATO SHIMBUN" },
  bunsho:   { name: "週刊文潮", tag: "週刊誌", kind: "weekly", en: "" },
  yukan:    { name: "夕刊ニッポン", tag: "夕刊紙", kind: "tabloid", en: "" },
  tohto:    { name: "東都テレビ", tag: "テレビ", kind: "tv", en: "TOHTO NEWS" },
};

const DICT = {
  "西松建設事件": "2009年3月3日、小沢一郎代表の公設第一秘書が、準大手ゼネコンの西松建設からの献金をめぐり、政治資金規正法違反の疑いで東京地検特捜部に逮捕された事件。",
  "代表代行": "党代表を補佐する役職。2009年5月、鳩山代表のもとで小沢氏は選挙を担当する代表代行に就いた。",
  "両院議員総会": "党に所属する衆院議員と参院議員の全員が集まる会議。党の重要な決定を行う。2009年5月の民主党代表選は、党員投票を行わず、この場での議員の投票で決まった。",
  "挙党一致": "党内の対立を抑え、党全体が一つにまとまること。",
  "政権交代": "選挙の結果、与党と野党が入れ替わること。日本では1955年以来、自民党がほぼ一貫して政権を担ってきた。",
  "マニフェスト": "選挙のときに政党が示す、政策の数値目標、期限、財源つきの公約。2003年の総選挙から広まった。",
  "一新会": "小沢一郎を支持する民主党の衆院議員の集まり。参院議員の集まりなどと合わせて「小沢グループ」と呼ばれる。",
  "夜回り": "記者が、夜に政治家の自宅や宿舎の前で帰りを待ち、話を聞くこと。記事にしない約束の「オフレコ」で話すことも多い。",
  "番記者": "特定の政治家に張り付いて取材する記者。",
  "大連立": "2007年11月、福田康夫首相と小沢代表が党首会談で、自民党と民主党の連立政権を話し合ったこと。民主党の役員会が反対し、実現しなかった。小沢氏は辞意を表明したのち、撤回した。",
  "新生党": "1993年6月、宮沢内閣の不信任案に賛成した小沢一郎、羽田孜らが自民党を離れて結成した政党。同年8月、非自民の細川連立政権を生んだ。",
  "解散": "首相が衆院議員の任期の途中で全員の身分を失わせ、総選挙を行うこと。2009年の衆院議員の任期は9月10日に満了する。",
  "川上作戦": "小沢一郎の選挙の流儀。選挙区の中心の街より先に、山間や川の上流の集落から回り、小さな集まりで有権者と直接向き合う。",
  "公設第一秘書": "国会議員の秘書のうち、給与を国が払う公設秘書の一人。議員の事務所を取り仕切ることが多い。",
  "政治資金規正法": "政治家や政党のお金の出入りを、報告書で公開させる法律。",
};

const STORY = {};
const PAPERS = {};
const PLANNERS = {};
const ENDINGS = {};

// 勢力図（事典）
function powerBody(G) {
  const f = (G && G.flags) || {};
  const leader = f.leaderName === "okada" ? "岡田克也" : f.leaderName === "hatoyama" ? "鳩山由紀夫" : "小沢一郎";
  const rows = [
    ["内閣総理大臣", "麻生太郎（自民党総裁）"],
    ["民主党代表", leader],
    ["民主党幹事長", f.leaderName === "hatoyama" ? "岡田克也" : f.leaderName === "okada" ? "鳩山由紀夫（留任）" : "鳩山由紀夫"],
    ["民主党代表代行", f.route === "deputy" ? "菅直人、小沢一郎、輿石東" : "菅直人"],
    ["社民党党首", "福島瑞穂"],
  ];
  return `<h4 class="dgrp">主な顔ぶれ（${f.leaderName ? "2009年5月17日" : "2009年5月11日"}時点）</h4>
    <table class="roster">${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>
    <h4 class="dgrp">小沢グループ</h4>
    <p class="dnote">いまの人数：${G ? G.stats.grp : 50}人。衆院の{{一新会}}を中心に、参院議員を含む。総選挙で当選した新人が加われば、党内最大の勢力になる。</p>`.replace(/\{\{(.+?)\}\}/g, "$1");
}

const R = (a) => a[Math.floor(Math.random() * a.length)];
