// 国会の採決（票読みの画面）
// 議席は systems.js の勢力図（G.seatsState）から取る。与党、野党、造反の数で結果が変わる。
const VB = (G, house, yesOf) => {
  const s = initSeats(G)[house];
  return Object.keys(PARTY).filter(k => s[k] > 0).map(k => ({ name: PARTY[k].name, seats: s[k], yes: yesOf(k, s[k]) }));
};
const isRuling = (G, k) => rulingParties(G).includes(k);
// 与党の中の造反（党内の関係が冷えているほど増える）
const rebels = G => (G.flags.nonoEnemy ? 12 : 0) + (relOf(G, "kan") <= -3 ? 8 : 0) + (G.stats.grp < 80 && G.flags.route === "pm" ? 6 : 0);

Object.assign(STORY, {

// ─── 首班指名（2009年9月16日、衆院）───
v_shuhan: [
  { vote: { id: "shuhan", house: "衆議院本会議　2009年9月16日", title: G => `内閣総理大臣の指名（${route(G) === "pm" ? "小沢一郎" : pmFull(G)}）`, yesLabel: "投票", noLabel: "ほかの候補・白票",
    blocs: G => { const H = { ...G, flags: { ...G.flags, t4Done: true } }; return VB(G, "shu", k => isRuling(H, k) || k === "defect" ? true : false); },
    need: G => { const s = initSeats(G).shu; const blank = G.flags.kmtSecret ? s.kmt : 0; return Math.floor((480 - blank - 2) / 2) + 1; },
    okText: "指名", ngText: "決選投票へ" } },
  { when: G => G.flags.kmtSecret, t: "公明党の21票は、すべて白票だった。\n議場の自民党の席から、怒号が上がった。" },
],

// ─── 来年度予算案（2010年3月24日、参院）───
v_budget: [
  { vote: { id: "budget", house: "参議院本会議　2010年3月24日", title: "2010年度予算案", 
    blocs: G => VB(G, "san", k => isRuling(G, k) ? true : false), okText: "可決・成立", ngText: "否決" } },
  { when: G => !G.votes.budget.passed, t: "予算案は、参院で否決された。\nだが、憲法の定めで、衆院の議決が優先される。予算は、そのまま成立した。" },
  { when: G => !G.votes.budget.passed, news: [ { o: "akatsuki", h: "予算案、参院で否決　衆院の議決で成立", s: "2010年度予算案は参院で否決されたが、憲法の規定により衆院の議決が国会の議決となり、成立した。参院で過半数を持たない政権の弱さが浮き彫りになった。" } ] },
],

// ─── 子ども手当法案（2010年3月26日、参院）───
v_child: [
  { vote: { id: "child", house: "参議院本会議　2010年3月26日", title: "子ども手当法案",
    blocs: G => VB(G, "san", k => isRuling(G, k) ? true : k === "kmt" && (G.flags.kmtSecret || G.flags.kmtCoopHint) ? true : false), okText: "可決・成立", ngText: "否決" } },
  { when: G => !G.votes.child.passed, run: G => { G.flags.childFailed = true; } },
  { when: G => G.flags.childFailed, t: "子ども手当法案は、参院で否決された。\n衆院で3分の2の賛成を集めて再び可決しなければ、法律にはならない。" },
  { when: G => G.flags.childFailed, vote: { id: "child2", house: "衆議院本会議　2010年3月31日（再可決）", title: "子ども手当法案（3分の2での再可決）",
    blocs: G => VB(G, "shu", k => isRuling(G, k) || k === "defect" ? true : k === "kmt" ? (relOf(G, "yamaguchi") >= 2) : false), need: 320, okText: "再可決・成立", ngText: "廃案" } },
  { when: G => G.flags.childFailed && G.votes.child2 && G.votes.child2.passed, run: G => { G.flags.childFailed = false; } },
  { when: G => G.flags.childFailed, news: [ { o: "tohto", h: "子ども手当法案が廃案　看板政策つまずく", s: "子ども手当法案は参院で否決され、衆院での再可決にも届かず廃案となった。番組では「政権交代の看板が倒れた」と伝えた。", p: "ph_studio" }, { o: "yamato", h: "ばらまき法案の廃案は当然", s: "財源の裏付けのない子ども手当が廃案になったのは、参院の良識の表れだ。", ed: true } ] },
  { when: G => G.flags.childFailed, fx: { sup: -4, exe: -2 } },
],

// ─── 郵政改革法案（2010年6月、小沢総理の道で亀井が郵政を担うとき）───
v_postal: [
  { bg: "plenary", bgm: "tension", date: "6月11日（金）14時00分　参議院本会議場" },
  { t: "郵政改革法案の採決。\n亀井静香が、議場の後ろの席から、腕を組んでじっと票の数を見ていた。" },
  { vote: { id: "postal", house: "参議院本会議　2010年6月11日", title: "郵政改革法案",
    blocs: G => VB(G, "san", (k, n) => isRuling(G, k) ? (k === "dpj" ? n - (G.flags.nonoEnemy ? 8 : 2) : true) : false), okText: "可決・成立", ngText: "否決・廃案" } },
  { when: G => G.votes.postal && G.votes.postal.passed, run: G => addLawG(G, "郵政改革法") },
  { when: G => G.votes.postal && G.votes.postal.passed, who: "kamei", t: "総理、ありがとう。……これで、わしの政治家人生に悔いはねえ。" },
  { when: G => G.votes.postal && G.votes.postal.passed, fx: { rel_kamei: 3, coal: 2, sup: -1 }, news: [ { o: "akatsuki", h: "郵政改革法が成立　民営化を大幅見直し", s: "郵政改革法が成立した。日本郵政グループの株式売却を凍結し、郵便局のサービスを全国一律で保つ。" }, { o: "yamato", h: "郵政民営化の逆行を憂う", s: "国民が郵政選挙で選んだ改革を、連立の取引で覆した。", ed: true } ] },
  { when: G => G.votes.postal && !G.votes.postal.passed, who: "kamei", t: "……総理。約束が違うじゃねえか。" },
  { when: G => G.votes.postal && !G.votes.postal.passed, fx: { rel_kamei: -3, coal: -3 } },
],

// ─── 内閣不信任案（2010年5月、小沢総理の道で検察審査会のあと続投したとき）───
v_noconf: [
  { bg: "plenary", bgm: "tension", date: "5月14日（金）15時00分　衆議院本会議場" },
  { t: "自民党と公明党などが、小沢内閣の不信任決議案を提出した。\n検察審査会の議決のあとも続投する首相に、民主党の中からも同調する声が出ていた。" },
  { who: "katagiri", t: "総理、党の国対からの報告です。造反は、多くても十数人の見込みと。……ただ、野々垣さんのグループの動きが読めません。" },
  { choice: [
    { t: "造反の動きのある議員に、一人ずつ電話をかける", fx: { grp: 1 }, set: { noconfAct: "call" } },
    { t: "「造反した者は、次の選挙で公認しない」と伝えさせる", fx: { prs: 1, front: 1 }, set: { noconfAct: "threat" } },
    { t: "何もしない。結果を受け入れる", fx: { ideal: 1 }, set: { noconfAct: "none" } },
  ]},
  { vote: { id: "noconf", house: "衆議院本会議　2010年5月14日", title: "小沢内閣不信任決議案", yesLabel: "賛成", noLabel: "反対",
    blocs: G => { const r = Math.max(0, rebels(G) + (G.flags.noconfAct === "call" ? -6 : G.flags.noconfAct === "threat" ? -3 : 2)); return VB(G, "shu", (k, n) => isRuling(G, k) ? (k === "dpj" ? r : false) : k === "defect" ? false : true); },
    okText: "可決", ngText: "否決" } },
  { when: G => G.votes.noconf && !G.votes.noconf.passed, t: "不信任案は、否決された。\n民主党の席から、まばらな拍手が起きた。" },
  { when: G => G.votes.noconf && !G.votes.noconf.passed, news: [ { o: "akatsuki", h: "小沢内閣不信任案を否決", s: "衆院は14日、自民党などが提出した小沢内閣不信任決議案を反対多数で否決した。" } ] },
  { when: G => G.votes.noconf && G.votes.noconf.passed, t: "不信任案は、可決された。\n与党の席から、造反した議員たちが立ち上がっていた。" },
  { when: G => G.votes.noconf && G.votes.noconf.passed, set: { pmResignWhy: "noconf" } },
  { when: G => G.votes.noconf && G.votes.noconf.passed, news: [ { o: "tohto", h: "小沢内閣不信任案、可決　民主から造反", s: "衆院は小沢内閣不信任決議案を可決した。民主党の議員の一部が賛成に回った。首相は総辞職か解散を迫られる。", p: "ph_kantei" } ] },
],

});

(function hookVotes() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };
  // 首班指名：小沢総理と、代表代行の道の両方
  ins("t4_pm", st => typeof st.t === "string" && st.t.startsWith("「小沢一郎君を"), { call: "v_shuhan" }, false);
  ins("t4_dep", st => typeof st.t === "function" && /首班指名/.test(st.t.toString()), { call: "v_shuhan" }, true);
  // 予算と子ども手当：政権の道で
  ins("x8_laws", st => st.run && /子ども手当法/.test(st.run.toString()), { when: G => !!G.flags.t4Done, call: "v_budget" }, false);
  ins("x8_laws", st => st.run && /子ども手当法/.test(st.run.toString()), { when: G => !!G.flags.t4Done, call: "v_child" }, false);
  // 郵政：小沢総理で亀井が担当
  ins("t9_sangiin_pm", st => st.bg === "dpj_hq", { when: G => route(G) === "pm" && G.flags.kameiMinister, call: "v_postal" }, false);
  // 不信任：検察審査会のあと続投した小沢総理
  ins("t8_may", st => st.bg === "cabinet", { when: G => route(G) === "pm" && G.flags.t8Kensin === "stay", call: "v_noconf" }, false);
  ins("t8_may", st => st.call === "v_noconf", { when: G => G.votes.noconf && G.votes.noconf.passed, ending: "pm_resign" }, true);
})();
// 子ども手当法が廃案になったら、法律の記録から外す
(function fixChildLaw() {
  const a = STORY.x8_laws; const i = a.findIndex(st => st.run && /子ども手当法/.test(st.run.toString()));
  if (i >= 0) a[i] = { when: G => !!G.flags.t4Done, run: G => { if (!G.flags.childFailed) addLawG(G, "子ども手当法"); addLawG(G, "高校授業料無償化法"); } };
  const j = a.findIndex(st => st.news && JSON.stringify(st.news).includes("子ども手当法、高校無償化法が成立"));
  if (j >= 0) a[j].when = G => !!G.flags.t4Done && !G.flags.childFailed;
})();
