// 「その後」を厚くする：エンディングのあと、人物と政策のその後を、歩んだ道に合わせて足す
// 実在の人物には、史実にない犯罪や私生活を書かない。史実のエンディングでは、史実どおりに書く

const EP_HIST = ["history", "private"];   // 史実に近い結末
function epMore(G, id) {
  const f = G.flags, r = k => relOf(G, k), out = [];
  const hist = EP_HIST.includes(id);
  // ── 政治家 ──
  if (!["pm2009", "pm2010"].includes(id) || f.leaderName) out.push({ title: "鳩山 由紀夫", text: hist ? "首相を退いたあと、2012年の総選挙には立たず、政界を引退した。" : f.t9Choice === "support" ? "小沢に支えられて首相を続けた。退陣の時期は、最後まで自分で選べなかった。" : r("hatoyama") >= 4 ? "小沢との友情を、生涯の財産だと語った。" : "政権の最初の首相として記録された。小沢との関係は、晩年まで微妙なままだった。" });
  out.push({ title: "菅 直人", text: hist ? "首相として、2011年3月11日の東日本大震災に向き合うことになる。" : ["pm2010"].includes(id) ? "代表選に敗れたあと、党の中で小沢政権への批判を強めた。" : r("kan") >= 3 ? "小沢の後ろ盾を得て、党の中枢を歩んだ。" : "小沢とは、最後まで交わらなかった。" });
  if (f.leaderName === "okada" || r("okada") !== 0) out.push({ title: "岡田 克也", text: id === "two_party" ? "首相として、政治資金の全面公開を法律にした。「筋を通した首相」と呼ばれた。" : r("okada") >= 3 ? "小沢とは政治の手法が正反対だった。それでも、互いを認め合う仲になった。" : "党の中で、小沢と最後まで距離を置いた。" });
  out.push({ title: "輿石 東", text: r("koshiishi") >= 4 ? "参院の重鎮として、小沢を最後まで支えた。" : "参院の民主党をまとめ続けた。" });
  if (f.pnpPostal || f.kameiMinister) out.push({ title: "亀井 静香", text: f.kameiMinister && G.laws && G.laws.includes("郵政改革法") ? "郵政改革法の成立を見届け、「わしの政治家人生に悔いはない」と語った。" : "郵政の見直しを最後まで訴え続けた。" });
  out.push({ title: "福島 瑞穂", text: f.sdpStay ? "社民党を連立にとどめ、沖縄との協議の場を守り続けた。" : "連立を離れたあと、社民党の党首として護憲を訴え続けた。" });
  out.push({ title: "谷垣 禎一", text: id === "grand_coalition" ? "大連立内閣の副総理として、税と社会保障の改革をまとめた。" : r("tanigaki") >= 3 ? "野党の党首として、小沢と水面下で言葉を交わし続けた。" : "野党に転じた自民党を、総裁として立て直した。" });
  out.push({ title: "麻生 太郎", text: "政権を失ったあとも衆院議員を続けた。2009年の夏の敗北について、多くを語らなかった。" });
  if (f.kmtSecret || f.kmtCoop || id === "minko") out.push({ title: "山口 那津男", text: id === "minko" ? "民公連立の一方の党首として、福祉と平和の看板を政権の柱に据えた。" : f.kmtBroken ? "小沢との約束が破られたことを、表では一度も口にしなかった。" : "公明党の代表として、与野党の間で独自の立場を守った。" });
  // ── 架空の脇役 ──
  const left = f.left || [];
  out.push({ title: "桐生 真理", text: left.includes("kiryu") ? "小沢グループを離れ、子育て政策の専門家として党内で地歩を固めた。" : r("kiryu") >= 3 ? "小沢グループの若手の顔になった。テレビ時代の同僚は「別人のように強くなった」と言う。" : "1期で議席を失い、テレビの仕事に戻った。" });
  out.push({ title: "志賀 拓海", text: left.includes("shiga") ? "グループを離れ、財政再建を訴える超党派の勉強会をつくった。" : r("shiga") >= 3 ? "予算の組み替えの実務を担い、のちに財務副大臣になった。" : "財務省の同期から「戻ってこい」と言われ続けた。" });
  out.push({ title: "沼田 健一", text: r("numata") >= 3 ? "秋田の地盤を固め、2期目も当選した。地元では「小沢の東北の目」と呼ばれた。" : "県連と党本部の板挟みに苦しみ、2期目は公認されなかった。" });
  out.push({ title: "野々垣 修", text: f.nonoEnemy ? "反小沢の勉強会を率い、党の次の世代の中心になった。" : f.nonoAlly ? "小沢の手法に反対しながら、最後は小沢を認めた。その複雑な胸の内を、回顧録に書いた。" : "政策通として、党の政策調査会を支え続けた。" });
  out.push({ title: "三枝 達也", text: "選挙対策局に残った。300の選挙区の票の数は、今も頭に入っている。" });
  if (G.flags.route === "pm" || G.flags.pm2010) out.push({ title: "片桐 恭子", text: "財務省に戻った。官邸での日々を、誰にも話さなかった。" });
  out.push({ title: "宇佐美 剛", text: "特捜部の取材を続けた。小沢の無罪が確定した日、短い記事を書いた。" });
  if (f.kuzumiBook) out.push({ title: "久住 沙織の本", text: `『${({ pm2009: "首相官邸の剛腕", pm2010: "最後の代表選", shadow: "闇将軍の1年", history: "491の夜", private: "一兵卒の背中", new_party: "壊し屋の旗", grand_coalition: "二つの椅子", two_party: "退く者", minko: "白票の夜", homecoming: "柿の木の下で", pm_resign: "短い宰相", no_change: "届かなかった308" })[id] || "剛腕"}』。小沢一郎の1年を追ったノンフィクションとして、版を重ねた。` });
  // ── 政策 ──
  if (f.t4Done) {
    out.push({ title: "子ども手当", text: f.childFailed ? "法案は廃案になり、看板政策は幻に終わった。" : f.childCap ? "所得制限つきで支給された。「すべての子どもに」という理念は、最初から崩れていた。" : "所得制限なしで支給が始まった。財源の議論は、その後も続いた。" });
    out.push({ title: "ガソリン税", text: f.gasTax === "abolish" ? "暫定税率は廃止された。ガソリンは安くなったが、国債の発行はさらに膨らんだ。" : "暫定税率は、名前を変えて残った。" });
    out.push({ title: "普天間飛行場", text: f.futenma === "out" && f.dcPlan === "alt" ? "県外への移設案は実らず、辺野古への移設の議論が続いた。" : "日米は辺野古への移設で合意したが、沖縄の反対は続いた。" });
    if (f.shiwake && f.shiwake !== "no") out.push({ title: "事業仕分け", text: "公開の場で予算を議論する試みとして、その後の政権にも形を変えて引き継がれた。" });
  }
  // ── 国 ──
  if (G.econ && G.econ.cur) out.push({ title: "経済", text: `2010年秋の日経平均は${G.econ.cur.nikkei.toLocaleString()}円、円相場は1ドル${G.econ.cur.yen.toFixed(1)}円、失業率は${G.econ.cur.job.toFixed(1)}％だった。` });
  return out;
}
// エンディングの「その後」に足す
(function wrapEndings() {
  for (const id of Object.keys(ENDINGS)) {
    const fn = ENDINGS[id];
    ENDINGS[id] = G => {
      const e = fn(G);
      const seen = new Set((e.after || []).map(a => a.title));
      e.after = [...(e.after || []), ...epMore(G, id).filter(a => !seen.has(a.title))];
      return e;
    };
  }
})();
