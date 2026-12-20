// ⑧のアイデア：小沢メモ（貸し借り帳）、代表選で議員を口説く、6ちゃんねるへの書き込み、岩手の季節、年表、2周目

// ═══ 小沢メモ（貸し借り帳）═══
// 関係の値と、約束の結果から、誰に貸しがあり、誰に借りがあるかを書く
const MEMO_PEOPLE = ["hatoyama", "okada", "kan", "koshiishi", "kamei", "fukushima", "tanigaki", "yamaguchi", "sengoku", "kiryu", "shiga", "numata", "nonogaki", "saegusa", "kuzumi", "chiba", "mamiya"];
function memoBody(G) {
  if (!G) return `<p class="dnote">ゲームを始めると、ここに小沢の手帳が出ます。</p>`;
  const prom = typeof promiseList === "function" ? promiseList(G) : [];
  const rows = MEMO_PEOPLE.filter(k => CHARS[k] && ((G.seenChars || []).includes(k) || G.rel[k])).map(k => {
    const r = relOf(G, k);
    const mine = prom.filter(x => x.p.to === k);
    const kept = mine.filter(x => x.status === "kept").length, broken = mine.filter(x => x.status === "broken").length;
    const lean = r >= 4 ? "必ず動く" : r >= 2 ? "頼めば動く" : r >= 0 ? "様子見" : r >= -2 ? "動かない" : "敵に回る";
    const note = (G.flags.left || []).includes(k) ? "グループを離れた" : k === "nonogaki" && G.flags.nonoEnemy ? "反小沢の勉強会を率いる" : k === "nonogaki" && G.flags.nonoAlly ? "最後は認めてくれた" : "";
    return `<tr><td>${CHARS[k].name}</td><td class="${r >= 2 ? "good" : r <= -2 ? "bad" : ""}">${r > 0 ? "貸し " + r : r < 0 ? "借り " + (-r) : "なし"}</td><td>${lean}${kept || broken ? `<small>約束　守った${kept}・破った${broken}</small>` : ""}${note ? `<small>${note}</small>` : ""}</td></tr>`;
  }).join("");
  return `<h4 class="dgrp">小沢の手帳</h4><p class="dnote">「貸し」は、相手がこちらに恩を感じている度合い。「借り」は、こちらが相手に負っている度合い。代表選の票読みの目安になる。</p>
    <table class="memo-tbl"><tr><th>人物</th><th>貸し借り</th><th>いざというとき</th></tr>${rows || `<tr><td colspan="3">まだ記録がない。</td></tr>`}</table>`;
}

// ═══ 代表選で、態度を決めていない議員を口説く ═══
const UNDECIDED = [
  { id: "u1", name: "早瀬 義孝", sub: "当選3回・旧社会党系・神奈川", why: "連合の支援を受けている", ok: G => !!G.flags.rengoPromise || G.stats.coal >= 14 },
  { id: "u2", name: "井出 和美", sub: "1回生・大阪・元看護師", why: "子ども手当を気にしている", ok: G => G.flags.childCap === false || G.flags.m6 === "child" },
  { id: "u3", name: "倉本 誠", sub: "当選2回・北海道・鳩山グループ", why: "鳩山の意向をうかがっている", ok: G => relOf(G, "hatoyama") >= 3 || !!G.flags.karuizawa },
  { id: "u4", name: "木島 剛", sub: "1回生・長野・元県議", why: "地方の公共事業を気にしている", ok: G => G.flags.m6 === "local" || G.flags.m6 === "half" || relOf(G, "numata") >= 2 },
  { id: "u5", name: "椎名 由紀", sub: "参院1回生・東京・元弁護士", why: "政治とカネの説明を求めている", ok: G => !!G.flags.t7Press || G.flags.debate === "explain" || G.flags.m7 === "brief" },
  { id: "u6", name: "大城 哲也", sub: "当選2回・沖縄", why: "普天間の対応を見ている", ok: G => ["out", "later"].includes(G.flags.futenma) || !!G.flags.sdpStay },
  { id: "u7", name: "坂巻 隆", sub: "当選4回・千葉・野々垣の勉強会", why: "野々垣の顔色を見ている", ok: G => !G.flags.nonoEnemy && relOf(G, "nonogaki") >= 1 },
  { id: "u8", name: "西條 茜", sub: "1回生・広島・元銀行員", why: "財政の規律を気にしている", ok: G => G.flags.gasTax === "keep" || G.flags.manifesto === "strict" || relOf(G, "shiga") >= 2 },
  { id: "u9", name: "藤堂 晃", sub: "参院2回生・山梨・輿石に近い", why: "参院議員会長の判断を待っている", ok: G => relOf(G, "koshiishi") >= 3 },
  { id: "u10", name: "三好 浩之", sub: "1回生・宮崎・畜産農家の出身", why: "口蹄疫の対応を覚えている", ok: G => G.flags.fmd === "visit" },
];
Object.assign(STORY, {
x10_persuade: [
  { who: "mamiya", t: "先生、まだ態度を決めていない議員が、10人います。……時間的に、直接会えるのは4人までです。" },
  { pick: { id: "persuade", n: 4, title: "態度を決めていない議員", lead: "直接会って口説く4人を選ぶ。それぞれ、気にしていることが違う。",
    items: UNDECIDED.map(u => ({ id: u.id, t: u.name, sub: `${u.sub}　─　${u.why}` })) } },
  { run: G => {
      const picked = (G.picks.persuade || []);
      const won = picked.filter(id => { const u = UNDECIDED.find(x => x.id === id); return u && u.ok(G); });
      G.flags.persuadeWon = won;
      G.flags.t10mp = (G.flags.t10mp || 0) + won.length * 2 - (picked.length - won.length);
  } },
  { t: G => { const w = (G.flags.persuadeWon || []).map(id => UNDECIDED.find(x => x.id === id).name.replace(" ", "")); const lost = (G.picks.persuade || []).filter(id => !(G.flags.persuadeWon || []).includes(id)).map(id => UNDECIDED.find(x => x.id === id).name.replace(" ", ""));
      return (w.length ? `${w.join("、")}が、小沢に入れると約束した。仲間の議員にも声をかけるという。` : "会った議員は、誰も首を縦に振らなかった。") + (lost.length ? `\n${lost.join("、")}は、「これまでのことを考えると、入れられない」と言った。` : ""); } },
],
});

// ═══ 6ちゃんねるへの書き込み ═══
const CH6_MY = ["マスゴミもネットも極端すぎ", "小沢を応援してる奴もいるんだぞ", "政治は数だろ常考", "とりあえず選挙には行け"];
const CH6_REPLY = ["本人乙", "小沢事務所からの書き込みですか？", "工作員乙", "釣りだろこれ", "はいはいワロスワロス", "↑ID真っ赤にして書き込んでそう"];

// ═══ 岩手の季節 ═══
Object.assign(STORY, {
// 2009年8月
s_summer: [
  { bg: "hometown", bgm: "home", date: "8月16日（日）19時00分　岩手・奥州市" },
  { t: "盆の夜。\n公民館の前の広場で、盆踊りの太鼓が鳴っていた。選挙の公示まで、あと2日。" },
  { who: "chiba", t: "先生、少しだけでも踊っていってけろ。……ばあさんたちが、先生と一緒に踊るのを、毎年楽しみにしてるんだ。" },
  { choice: [
    { t: "輪に入って、30分だけ踊る", fx: { rel_chiba: 1, prs: -1 } },
    { t: "挨拶だけして、東京に戻る", fx: { front: 1 } },
  ]},
],
// 2009年10月
s_harvest: [
  { bg: "village", bgm: "home", date: "10月10日（土）10時00分　岩手・奥州市" },
  { t: "稲刈りの季節。\n黄金色の田んぼの中を、コンバインがゆっくりと進んでいた。" },
  { who: "chiba", t: G => G.flags.t4Done ? "先生、政権とったんだな。……このあたりの田んぼも、戸別補償ってのが始まったら、少しは楽になるんだべか。" : "先生、今年は豊作だ。" },
  { choice: [
    { t: "「農家が安心して米をつくれるようにする。それが約束だ」", fx: { rel_chiba: 1, sup: 1 } },
    { t: "黙って、千葉と並んで田んぼを眺める", fx: { rel_chiba: 1 } },
  ]},
],
// 2010年4月
s_spring: [
  { bg: "hometown", bgm: "home", date: "4月24日（土）11時00分　岩手・奥州市" },
  { t: "北上川の土手の桜が、満開だった。\n東京の騒ぎが、嘘のように静かだった。" },
  { who: "chiba", t: G => G.flags.t8Kensin || G.flags.t7Stance ? "先生、テレビは毎日、先生の悪口ばっかりだ。……でも、ここの桜は、毎年同じに咲く。" : "先生、今年も桜が咲いたよ。" },
  { choice: [
    { t: "「来年も、この桜を見に来る」", fx: { rel_chiba: 1 } },
    { t: "「東京に戻る。まだ、やることがある」", fx: { front: 1 } },
  ]},
],
});

// ═══ 2周目：1989年の回想（エンディングを3つ以上見たあと）═══
Object.assign(STORY, {
p_memory89: [
  { t: "……もう一つ、思い出すことがある。\n1989年。47歳で、自民党の幹事長になった年のことだ。" },
  { t: "党の金も、選挙も、国会も、すべてが自分の手の中にあった。\n「次の総理は小沢だ」と、誰もが言った。それを、自分で断った。" },
  { choice: [
    { t: "「あのとき、総理になっておくべきだった」", fx: { front: 2 }, set: { memory89: "regret" } },
    { t: "「総理は、つくるものだ。なるものではない」", fx: { front: -2, grp: 2 }, set: { memory89: "maker" } },
    { t: "「47歳の自分は、若すぎた」", fx: { ideal: 1 }, set: { memory89: "young" } },
  ]},
],
});
const seenEndCount = () => { try { return JSON.parse((typeof store !== "undefined" && store.get && store.get("gouwan_endings_v1")) || "[]").length; } catch (e) { return 0; } };

// ═══ 年表：この世界と史実 ═══
function timelineHTML(G) {
  const f = G.flags, s = f.seats, sg = f.sangiin, sept = f.sept;
  const rows = [
    ["2009年5月", f.resigned ? "代表を辞任" + (f.ousted ? "（7月に解任）" : "") : "代表を続投", "代表を辞任"],
    ["2009年5月　代表選", f.leaderName === "okada" ? "岡田克也が勝つ" : f.leaderName === "kan" ? "菅直人が勝つ（三つどもえ）" : f.leaderName === "hatoyama" ? "鳩山由紀夫が勝つ" : "行われず", "鳩山由紀夫が勝つ（124対95）"],
    ["2009年8月　総選挙", s ? `民主党 ${s.dpj}議席` : "―", "民主党 308議席"],
    ["2009年9月　首相", f.t4Done ? (f.route === "pm" && !f.pm2010 ? "小沢一郎" : PM_FULL[f.leaderName] || "鳩山由紀夫") : "麻生太郎（再指名）", "鳩山由紀夫"],
    ["2009年9月　小沢の役職", ({ pm: "首相", sg: "幹事長", cabinet: "副総理", free: "役職なし" })[f.prevRoute || f.route] || (f.t4Done ? "幹事長" : "―"), "幹事長"],
    ["2009年12月　暫定税率", f.gasTax === "abolish" ? "廃止" : f.gasTax === "keep" ? "維持" : "―", "実質的に維持"],
    ["2010年1月　党大会", ({ fight: "「断固として戦う」", explain: "「説明に徹する」", silent: "事件に触れず", resign: "役職を退く", pmneutral: "「捜査に口を出さない」" })[f.t7Stance] || "―", "「断固として戦う」"],
    ["2010年5月　社民党", f.sdpStay ? "連立に残る" : f.coalition3 === false ? "連立に入らず" : "連立を離脱", "連立を離脱"],
    ["2010年6月", ({ withdraw: "首相とともに退く", run: "代表選に出る", support: "首相を支える", split: "党を割る", okadaStay: "岡田に託して退く" })[f.t9Choice] || (f.route === "pm" ? "首相を続ける" : "―"), "鳩山首相とともに退く"],
    ["2010年6月　首相", f.pm2010 && f.juneVote ? "小沢一郎" : f.pmKey === "kan" ? "菅直人" : f.route === "pm" ? "小沢一郎" : f.t4Done ? (PM_FULL[pmKey(G)] || "―") : "麻生太郎", "菅直人"],
    ["2010年7月　参院選", sg ? `民主党 ${sg.dpj}議席${sg.nejire ? "、ねじれ" : ""}` : "―", "民主党 44議席、ねじれ"],
    ["2010年9月　代表選", sept ? `小沢 ${sept.oz}　菅 ${sept.kan}` : f.t10Run === false ? "出馬せず" : "―", "小沢 491　菅 721"],
  ];
  return `<h3 style="font-size:16px;margin-top:22px">この世界と史実</h3><table class="tline"><tr><th></th><th>この世界</th><th>史実</th></tr>${rows.map(r => `<tr class="${r[1] === r[2] ? "same" : "diff"}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join("")}</table>`;
}

// ─── 差し込み ───
(function hookIdeas() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };
  ins("t10_campaign", st => st.allocate, { call: "x10_persuade" }, false);
  ins("t10_pm", st => st.allocate, { call: "x10_persuade" }, false);
  ins("t3_start", st => st.call === "e2", { call: "s_summer" }, false);
  ins("t5_start", st => st.call === "e4", { call: "s_harvest" }, true);
  ins("t8_kensin", st => st.call === "m8", { call: "s_spring" }, true);
  // 2周目の回想
  const pm = STORY.p_memory93; const gi = pm.findIndex(st => st.go === "p_car");
  pm.splice(gi, 0, { when: () => seenEndCount() >= 3, call: "p_memory89" });
  // 口蹄疫で宮崎に入ったかを記録する
  const fmd = STORY.i_fmd.find(st => st.choice); if (fmd) fmd.choice[0].set = { fmd: "visit" };
})();
