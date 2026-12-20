// 終盤の呼び返し：代表選の前夜（2010年9月13日の夜）、これまで関わった人が訪ねてくる、電話をかけてくる
// 条件に合う人のうち、関係の深さ（よくも悪くも）の大きい順に、最大4人。来た人の言葉で、票が少し動く。

const CB = [
  { key: "mamiya", score: G => 99, steps: [
    { who: "mamiya", t: G => G.stats.grp >= 150 ? "先生、票読みは、ぎりぎりです。……でも、1年前の5月の朝を思えば、ここまで来たこと自体が信じられません。" : "先生、票読みは厳しいです。……それでも、最後まで電話をかけます。" },
  ] },
  { key: "kiryu", score: G => Math.abs(relOf(G, "kiryu")) + ((G.flags.left || []).includes("kiryu") ? 3 : 0), steps: [
    { when: G => !(G.flags.left || []).includes("kiryu") && relOf(G, "kiryu") >= 1, who: "kiryu", t: G => G.flags.m3 === "go" || G.flags.m3 === "even" ? "先生。去年の選挙の最後の1週間、先生が私の選挙区に来てくださらなかったら、私は今ここにいません。……明日、1回生の何人かを連れて、先生に入れます。" : "先生。明日は、先生に入れます。……去年、名前も知られていなかった私を、議員にしてくださったんですから。" },
    { when: G => !(G.flags.left || []).includes("kiryu") && relOf(G, "kiryu") >= 1, run: G => { G.flags.t10mp = (G.flags.t10mp || 0) + 3; } },
    { when: G => (G.flags.left || []).includes("kiryu") || relOf(G, "kiryu") < 1, who: "kiryu", t: "……先生。ごめんなさい。明日は、菅さんに入れます。地元の母親たちに、顔向けできないんです。" },
  ] },
  { key: "shiga", score: G => Math.abs(relOf(G, "shiga")), steps: [
    { when: G => relOf(G, "shiga") >= 1, who: "shiga", t: "先生、財務省の同期から電話がありました。「小沢さんが勝ったら、予算は本当に組み替えられるのか」と。……私は、できると答えました。" },
    { when: G => relOf(G, "shiga") >= 1, run: G => { G.flags.t10mp = (G.flags.t10mp || 0) + 2; } },
    { when: G => relOf(G, "shiga") < 1, who: "shiga", t: "先生。数字で考えました。……明日は、先生には入れられません。" },
  ] },
  { key: "numata", score: G => Math.abs(relOf(G, "numata")), steps: [
    { when: G => relOf(G, "numata") >= 1, who: "numata", t: "先生、秋田の県議を全員回ってきました。地方の票は、任せてください。地元では、まだ先生のほうが人気があるんです。" },
    { when: G => relOf(G, "numata") >= 1, run: G => { G.flags.t10lo = (G.flags.t10lo || 0) + 5; G.flags.t10mp = (G.flags.t10mp || 0) + 1; } },
    { when: G => relOf(G, "numata") < 1, who: "numata", t: "先生……すまねえ。県連が、菅さんで固まっちまった。俺一人じゃ、ひっくり返せねえんです。" },
  ] },
  { key: "nonogaki", score: G => Math.abs(relOf(G, "nonogaki")) + (G.flags.nonoEnemy || G.flags.nonoAlly ? 3 : 0), steps: [
    { when: G => relOf(G, "nonogaki") >= 2, who: "nonogaki", t: "小沢さん。私は、明日は白票を投じます。あなたに入れることはできない。でも、菅さんに入れることも、筋が違う気がするんです。" },
    { when: G => relOf(G, "nonogaki") >= 2, run: G => { G.flags.t10mp = (G.flags.t10mp || 0) + 2; } },
    { when: G => relOf(G, "nonogaki") < 2, who: "nonogaki", t: "小沢さん。明日、あなたは負けます。……私たちが、そうさせます。この党を、あなたのものにはさせない。" },
    { when: G => relOf(G, "nonogaki") < 2, run: G => { G.flags.t10mp = (G.flags.t10mp || 0) - 2; } },
  ] },
  { key: "kuzumi", score: G => relOf(G, "kuzumi") + (G.flags.kuzumiOff || G.flags.kuzumiOff2 ? 2 : 0), steps: [
    { who: "kuzumi", t: G => relOf(G, "kuzumi") >= 3 ? "小沢さん。……いつか、この1年のことを本に書きたいと思っています。勝っても、負けても。最後のページは、明日の夜にします。" : "小沢さん。明日の結果がどうであれ、明日の夜も、私はこの門の前に立っています。" },
    { when: G => relOf(G, "kuzumi") >= 3, set: { kuzumiBook: true } },
  ] },
  { key: "chiba", score: G => relOf(G, "chiba") + (G.flags.chibaPromise ? 2 : 0), steps: [
    { ring: { id: "cb_chiba", from: "chiba", text: "代表選の前夜。", yes: "cb_chiba_yes", no: null, voicemail: "千葉です。先生、明日は岩手のみんなでテレビの前に座ってるから。勝っても負けても、帰ってきてけろ。", fx: { rel_chiba: 1 } } },
  ] },
  { key: "kamei", score: G => G.flags.pnpPostal ? 4 + Math.abs(relOf(G, "kamei")) : 0, steps: [
    { ring: { id: "cb_kamei", from: "kamei", text: "夜の10時を回っていた。", yes: "cb_kamei_yes", no: null, voicemail: "亀井だ。郵政の約束、覚えてるな。それだけだ。", fx: {} } },
  ] },
  { key: "fukushima", score: G => (G.flags.sdpYield === "all" ? 3 : 0) + (G.flags.sdpStay ? 3 : 0) + Math.abs(relOf(G, "fukushima")), steps: [
    { who: "fukushima", t: G => G.flags.sdpStay ? "小沢さん、社民党は党として、民主党の代表選には口を出しません。……でも、普天間のとき、つなぎ止めてくださったことは、忘れていません。" : G.flags.sdpYield === "all" ? "小沢さん、去年、選挙区を譲ってくださったこと、今も感謝しています。……明日の結果がどうであれ。" : "小沢さん。社民党が連立を離れたこと、小沢さんにも責任があると思っています。それだけは、申し上げておきます。" },
  ] },
  { key: "tanigaki", score: G => G.flags.tanigakiLetter ? 3 + relOf(G, "tanigaki") : relOf(G, "tanigaki") >= 3 ? relOf(G, "tanigaki") : 0, steps: [
    { who: "tanigaki", t: "……小沢さん、谷垣です。野党の党首が、与党の代表選の前夜に電話をするのも妙な話ですが。……去年、花をいただいたお礼を、まだちゃんと言っていなかったので。" },
  ] },
  { key: "hatoyama", score: G => relOf(G, "hatoyama") + (G.flags.karuizawa ? 3 : 0), steps: [
    { who: "hatoyama", t: G => G.flags.karuizawa ? "小沢さん。軽井沢に来てくださったこと、私のグループのみんなが覚えています。明日は、全員で小沢さんに入れます。" : "小沢さん。……私は、小沢さんに首相にしてもらった。そのことを、明日、票で返します。" },
    { run: G => { G.flags.t10mp = (G.flags.t10mp || 0) + (relOf(G, "hatoyama") >= 3 ? 3 : 1); } },
  ] },
  { key: "young_mail", score: G => (G.mails || []).some(m => m.sent === "明日、事務所に来い") ? 5 : 0, steps: [
    { t: "事務所の扉が開いた。\n去年の5月、辞任の夜にメールをくれた1回生が、立っていた。" },
    { who: "young", t: "先生。あの夜、「明日、事務所に来い」と返してくださった。……あれから、毎朝ここに来ています。明日も、来ます。" },
    { run: G => { G.flags.t10mp = (G.flags.t10mp || 0) + 1; } },
  ] },
];

Object.assign(STORY, {
cb10: [
  { bg: "office", bgm: "night", date: "9月13日（月）22時00分　赤坂・小沢事務所" },
  { t: "投票の前の夜。\n事務所の明かりは、まだ消えていなかった。" },
  { run: G => {
      const cand = CB.filter(c => c.key !== "mamiya").map(c => [c.key, c.score(G)]).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([k]) => k);
      G.flags.cbList = cand;
  } },
  ...CB.flatMap(c => c.steps.map(st => ({ ...st, when: st.when ? (G => (G.flags.cbList || []).includes(c.key) && st.when(G)) : (G => (G.flags.cbList || []).includes(c.key)) }))),
  ...CB[0].steps,
  { t: "午前0時。\n間宮が帰ったあと、小沢は一人、地図の貼られた壁の前に立っていた。" },
],
cb_chiba_yes: [
  { who: "chiba", t: G => G.flags.chibaPromise ? "先生。去年の5月、「秋にはいい知らせを持って帰る」って言ってくれたべ。……あれは、ちゃんと守ってくれた。だから明日は、勝っても負けても、胸張って帰ってきてけろ。" : "先生、明日は岩手のみんなで、公民館のテレビの前に座ってる。……勝っても負けても、帰ってきてけろ。" },
  { fx: { rel_chiba: 1 } },
],
cb_kamei_yes: [
  { who: "kamei", t: G => G.flags.postalClause || G.flags.kameiMinister ? "小沢さん。郵政の約束、守ってくれたな。……国民新党の議員はいねえが、わしの知り合いの民主党の議員には、小沢に入れろと言っておいた。" : "小沢さん。郵政の約束、守ってもらえなかったな。……まあ、いい。わしは、あんたが嫌いじゃねえ。" },
  { when: G => G.flags.postalClause || G.flags.kameiMinister, run: G => { G.flags.t10mp = (G.flags.t10mp || 0) + 2; } },
],
});

(function hookCallbacks() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };
  ins("t10_campaign", st => st.go === "t10_vote", { call: "cb10" }, false);
  ins("t10_pm", st => st.bg === "kaikan", { call: "cb10" }, false);
})();
