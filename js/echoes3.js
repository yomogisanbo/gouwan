// まだ後に響いていなかった選択に、その後を足す（2009年〜2010年）
const QA = "akatsuki", QM = "minpo", QY = "yamato", QT = "tohto", QB = "bunsho", QK = "yukan";

Object.assign(STORY, {

// 2009年12月　コペンハーゲンの気候変動会議（国連で示した削減目標）
q_cop15: [
  { news: G => [ G.flags.co2 === 25 ? { o: QT, h: "COP15閉幕　日本の「25％削減」、各国から評価も合意は先送り", s: "コペンハーゲンで開かれた気候変動の国際会議が閉幕した。首相が国連で示した「温室ガス25％削減」は途上国から評価されたが、国際的な合意は来年以降に持ち越された。", p: "ph_studio" } : G.flags.co2 === 15 ? { o: QM, h: "COP15　日本の15％、存在感示せず", s: "政権交代で期待された日本の環境外交は、控えめな目標のまま、議論の主役になれなかった。", ed: true } : { o: QA, h: "COP15閉幕　日本は数値目標を示さず", s: "日本政府は、温室ガスの削減の数値目標を最後まで示さなかった。各国の代表からは「日本の顔が見えない」との声が出た。" } ] },
  { ch6: G => ({ board: "news", title: G.flags.co2 === 25 ? "【環境】COP15閉幕　日本の25％削減、空回り　★300" : "【環境】COP15閉幕　合意できず　★150", date: "2009/12/19(土)", time: "12:00", posts: pad([
    G.flags.co2 === 25 ? "25％とか国際公約にしやがって" : "数字出さないのは正解", G.flags.co2 === 25 ? "産業界が死ぬ" : "どうせ守れないしな", "中国とアメリカがやらないのに", "テレビは「日本のリーダーシップ」とか言ってた", "東都テレビの環境推し",
    "麻生さんの15％のほうが現実的", "閣下カムバック", "温暖化とか本当なの？", "エコポイントは麻生の手柄", "（ ´_ゝ`）ﾌｰﾝ",
  ], true) }) },
],

// 2010年4月25日　失言で辞職した議員の補欠選挙
q_hosen: [
  { run: G => { G.flags.hosenWin = G.stats.sup >= 30; } },
  { news: G => [ { o: QA, h: G.flags.hosenWin ? "衆院補選　民主が議席を守る" : "衆院補選　民主が議席失う　失言辞職の影響", s: G.flags.hosenWin ? "子ども手当をめぐる失言で辞職した民主党議員の選挙区で補欠選挙が行われ、民主党の新人が当選した。" : "子ども手当をめぐる失言で辞職した民主党議員の選挙区で補欠選挙が行われ、自民党の候補が当選した。参院選を前に、民主党には痛手となった。" } ] },
  { ch6: G => ({ board: "news", title: G.flags.hosenWin ? "【補選】民主が議席を守る　★100" : "【補選】民主、失言辞職の議席を失う　★400", date: "2010/04/25(日)", time: "22:00", posts: pad([
    G.flags.hosenWin ? "まだ民主に入れる奴いるのか" : "ざまあ", "失言で辞めた議席", "参院選の前哨戦", "テレビは補選の扱い小さい", "麻生さんの頃は補選で負けまくってたけどな",
    "閣下カムバック", "メシウマ", "（ ´_ゝ`）ﾌｰﾝ", "次は参院選", "流れが変わってきた",
  ], true) }) },
],

// 2010年7月17日　改正臓器移植法の施行
q_organ: [
  { news: G => [ { o: QT, h: "改正臓器移植法が施行　家族の同意で提供可能に", s: "本人の意思が不明でも、家族の同意で脳死の人からの臓器提供ができるようになる改正臓器移植法が、17日に全面施行された。" + (G.flags.organ === "a" ? "昨年6月の採決で、小沢氏はグループとともにA案に賛成していた。" : G.flags.organ === "leave" ? "昨年6月の採決で、小沢氏は議場を出ていた。" : "昨年6月の採決は、党議拘束をかけずに行われた。"), p: "ph_studio" } ] },
],

});

(function hookEchoes3() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };

  // 温室ガスの目標 → 12月のCOP15
  ins("t6_start", st => st.date && /12月15日/.test(String(st.date)), { when: G => G.flags.co2 !== undefined, call: "q_cop15" }, true);

  // 失言の議員を辞めさせた → 4月の補欠選挙
  ins("t8_kensin", st => st.call === "w_april", { when: fl("gaffe", "resign"), call: "q_hosen" }, true);

  // 臓器移植法の採決 → 2010年7月の施行
  for (const sc of ["t9_support", "t9_sangiin_pm", "t9_kanpm"]) { const a = STORY[sc]; if (!a) continue; const ri = a.findIndex(st => st.results); if (ri >= 0) a.splice(ri + 1, 0, { when: G => !!G.flags.organ, call: "q_organ" }); }

  // 八ッ場ダム → 2010年1月の地元の反応
  ins("t7_start", st => st.date && /1月13日/.test(String(st.date)), { when: G => !!G.flags.yamba, news: G => [ G.flags.yamba === "stop" ? { o: QT, h: "八ッ場ダム中止　地元の住民が国に説明を要求", s: "建設中止が決まった八ッ場ダムの地元で、住民が国土交通相に生活再建の具体策を求めた。番組では、完成間近の橋脚を映した。", p: "ph_street" } : { o: QA, h: "八ッ場ダム、地元との協議が始まる", s: "工事が凍結された八ッ場ダムをめぐり、国と地元の協議が始まった。住民からは「早く結論を」との声も出ている。" } ] }, false);

  // 予算の骨格を官邸で作ったか、財務省に任せたか → 12月の予算案
  ins("t6_budget", st => !!st.news, { when: G => route(G) === "cabinet" && !!G.flags.senryaku, news: G => [ G.flags.senryaku === "kantei" ? { o: QB, h: "小沢副総理「官邸予算」の舞台裏　財務省との暗闘", s: "予算の骨格を官邸で作った小沢副総理。財務省の幹部は「数字の辻褄合わせに徹夜が続いた」と漏らす。" } : { o: QY, h: "結局は財務省の予算だ", s: "政治主導を掲げた政権の初めての予算は、財務省の案に赤を入れただけのものだった。", ed: true } ], fx: G => G.flags.senryaku === "kantei" ? { ideal: 1, exe: -1 } : { exe: 1 } }, true);

  // 谷垣総裁に予算への協力を持ちかけた → 12月の谷垣からの電話
  ins("t6_pm", st => st.bg === "cabinet", { when: fl("tanigakiOffer", true), set: { tanigakiTalk: true } }, true);

  // 開票前夜に「数を集める」と言った → 連立工作で上積み
  { const a = STORY.t4_coal_ldp, i = a.findIndex(st => st.run && /coalTotal/.test(st.run.toString())); if (i >= 0) a.splice(i, 0, { when: fl("eveNumbers", true), run: G => { G.flags.coalGain = (G.flags.coalGain || 0) + 2; } }); }

  // 離党の名簿を作らせていた → 党を出るときに人数が増える
  { const a = STORY.t9_split; if (a) { const i = a.findIndex(st => st.run && /splitN = /.test(st.run.toString())); if (i >= 0) a.splice(i + 1, 0, { when: fl("splitReady", true), run: G => { const add = 12; G.flags.splitN += add; seatsSplit(G, add); } }); } }

  // 選挙の顔を鳩山に任せた／グループに自由に考えさせた／自民の離党組との約束を守った → 9月の代表選の議員票
  ins("t9_start", st => !!st.chapter, { run: G => {
      const f = G.flags; if (f.q9Done) return; f.q9Done = true;
      if (f.groupFree) f.t10mp = (f.t10mp || 0) - 3;
      if (f.defectorKept) f.t10mp = (f.t10mp || 0) + 2;
      if (f.hatoyamaFace) G.rel.hatoyama = (G.rel.hatoyama || 0) + 1;
      if (f.okadaSgDeal === "reject") G.rel.okada = (G.rel.okada || 0) - 1;
  } }, true);

  // 岡田首相の道：起訴のときに国会で説明したか → 4月の議決のあと
  ins("t8_kensin", st => st.date && /4月27日/.test(String(st.date)), { when: G => !!G.flags.okadaArrest && route(G) !== "pm" && pmKey(G) === "okada", news: G => [ G.flags.okadaArrest === "explain" ? { o: QM, h: "国会で説明した小沢氏、議決をどう受け止めるか", s: "1月に国会で説明に立った小沢氏には、党内からも一定の評価があった。議決を受けて、改めて説明が求められる。", ed: true } : { o: QY, h: "首相の要請を拒んだ小沢氏に、議決は重い", s: "岡田首相の国会での説明の要請を拒んだ小沢氏。市民の判断は、その姿勢にも向けられている。", ed: true } ], fx: G => G.flags.okadaArrest === "explain" ? { sup: 1 } : { sup: -1 } }, true);

  // 2月4日の答え → 4月の議決のときの首相の判断
  ins("t8_kensin", st => st.date && /4月27日/.test(String(st.date)), { when: fl("t7Feb", "entrust"), run: G => { const k = pmKey(G); if (k) G.rel[k] = (G.rel[k] || 0) + 1; } }, true);

  // 首相として消費税の議論に触れていた → 参院選の公約の場面で
  const oldCalc = sangiinCalc;
  sangiinCalc = (G, base, ...rest) => oldCalc(G, base + (G.flags.taxStance === "now" && !G.flags.taxPledge ? -2 : 0) + (G.flags.gaffe === "keep" ? -1 : 0) + (G.flags.yamba === "stop" ? -1 : 0) + (G.flags.okadaMoney === "accept" ? 1 : 0), ...rest);

  // 予算成立の夜に「国のために手を組む道もある」と言っていた → ねじれのあと大連立を持ちかけやすい
  { const a = STORY.t9_nejire, c = a && a.find(st => st.choice); if (c) { const o = c.choice.find(x => x.go === "t9_grand"); if (o) { const w = o.if; o.if = G => (w ? w(G) : true) || (G.flags.grandHint && relOf(G, "tanigaki") >= 1); } } }

  // エンディングの「その後」
  const oldEp = epMore;
  epMore = (G, id) => {
    const out = oldEp(G, id), f = G.flags;
    if (f.grand09Topic) out.push({ title: "大連立の宿題", text: f.grand09Topic === "tax" ? "二つの党で決めた税と社会保障の改革は、のちの政権にも引き継がれた。" : "普天間と外交を任された自民党の閣僚は、辺野古での決着を粛々と進めた。" });
    if (f.co2 !== undefined) out.push({ title: "温室ガス", text: f.co2 === 25 ? "国連で示した25％の目標は、その後の政権を長く縛ることになった。" : f.co2 === 15 ? "15％の目標は、産業界には受け入れられたが、環境団体からは批判され続けた。" : "日本は、数値目標を示さなかった国として記憶された。" });
    if (f.yamba) out.push({ title: "八ッ場ダム", text: f.yamba === "stop" ? "中止の決定は、のちの政権で覆され、ダムは完成した。" : "凍結のまま議論が続き、のちに工事が再開された。" });
    if (f.memory89) out.push({ title: "47歳の夏", text: f.memory89 === "regret" ? "1989年に首相の座を断ったことを、小沢は最後まで悔いていた。" : f.memory89 === "maker" ? "「総理はつくるものだ」。その言葉どおり、小沢は自分ではなく、人を総理にしてきた。" : "47歳の自分は若すぎた、と小沢は言った。それが本心かどうかは、誰にもわからない。" });
    if (f.resignedT8) out.push({ title: "2010年4月", text: "検察審査会の議決のあと、小沢は役職を退いた。その選択が正しかったかどうかは、いまも議論が分かれる。" });
    if (f.oppTanigaki) out.push({ title: "谷垣との夜", text: "野党の時代に谷垣と交わした言葉は、二人だけの秘密として残った。" });
    if (f.organ) out.push({ title: "臓器移植法", text: "2010年7月、改正法が施行され、家族の同意による臓器提供が始まった。" });
    return out;
  };
})();
