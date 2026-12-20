// 幹事長室の朝（定例の会議）と、架空の脇役たち
// ターン2〜8に毎ターン1回、党内の2人が正面からぶつかり、小沢がどちらかの肩を持つか、自分の案を出すか、先送りする。
// 関係（G.rel）がたまり、深ければ代表選で票を運び、冷えればグループを離れたり、敵に回ったりする。
// 会議の場所は、小沢の立場で変わる（代表室、幹事長室、総理執務室、副総理室、赤坂の事務所）。

Object.assign(CHARS, {
  kiryu:    { name: "桐生 真理", role: G => G && G.flags && G.flags.seats && G.flags.seats.dpj > G.flags.seats.ldp ? "民主党 衆院1回生（群馬）" : "民主党 新人候補（群馬）", img: "p_kiryu" },
  shiga:    { name: "志賀 拓海", role: G => G && G.flags && G.flags.seats ? "民主党 衆院1回生（比例南関東）" : "民主党 新人候補（神奈川）", img: "p_shiga" },
  numata:   { name: "沼田 健一", role: G => G && G.flags && G.flags.seats ? "民主党 衆院1回生（秋田）" : "民主党 新人候補・元秋田県議", img: "p_numata" },
  nonogaki: { name: "野々垣 修", role: "民主党 衆院議員・当選4回", img: "p_nonogaki" },
  saegusa:  { name: "三枝 達也", role: "民主党本部 選挙対策局", img: "p_saegusa" },
  usami:    { name: "宇佐美 剛", role: "大和新聞 社会部記者", img: "p_usami" },
  katagiri: { name: "片桐 恭子", role: "首相秘書官（財務省出身）", img: "p_katagiri" },
});
Object.assign(PROFILES, {
  kiryu:    { group: "小沢グループ", text: "34歳。元東都テレビのアナウンサー。小沢氏の面接を受け、自民党の元閣僚の選挙区に「刺客」として立った。口ぐせは「まず、名前を覚えてもらうことから」。（架空の人物）" },
  shiga:    { group: "小沢グループ", text: "38歳。元財務省の主計官補佐。予算の組み方を知る1回生として、小沢氏に目をかけられる。口ぐせは「数字は、うそをつきません」。（架空の人物）" },
  numata:   { group: "小沢グループ", text: "52歳。秋田県議を3期務めてから国政に転じた。農協や建設業界に顔が利く。口ぐせは「地元では、そうはいかねえんです」。（架空の人物）" },
  nonogaki: { group: "民主党", text: "50歳。当選4回の政策通。旧さきがけの流れをくみ、小沢氏の手法に批判的な議員の中心にいる。口ぐせは「それは、筋が違います」。（架空の人物）" },
  saegusa:  { group: "民主党", text: "45歳。民主党本部の選挙対策局の職員。300の選挙区の票の数を、すべて頭に入れている。小沢氏の選挙を20年見てきた。（架空の人物）" },
  usami:    { group: "報道", text: "46歳。大和新聞の社会部記者。東京地検特捜部の担当が長い。久住とは同じ「小沢番」でも、追っているものが違う。（架空の人物）" },
  katagiri: { group: "そばにいる人", text: "42歳。財務省から送り込まれた首相秘書官。小沢総理の日程と、官僚とのやりとりを一手に引き受ける。（架空の人物）" },
});
if (!PROFILE_GROUPS.includes("小沢グループ")) PROFILE_GROUPS.splice(2, 0, "小沢グループ");

// 会議の場所
const mtgPlace = G => ({ pm: "首相官邸　総理執務室", sg: "民主党本部　幹事長室", leader: "民主党本部　代表室", cabinet: "首相官邸　副総理室" })[route(G)] || "赤坂・小沢事務所";
const mtgIntro = G => ({
  pm: "朝の8時。\n官邸の執務室に、党の幹部と若手が呼ばれていた。秘書官の片桐が、議題の紙を配る。",
  sg: "朝の8時。\n幹事長室の長机に、副幹事長と若手の議員、選挙対策局の職員が並んでいた。",
  leader: "朝の8時。\n代表室の長机に、党の幹部と若手が顔をそろえた。",
  cabinet: "朝の8時。\n副総理室に、党の議員たちが陳情とも相談ともつかない顔で集まっていた。",
})[route(G)] || "朝の8時。\n赤坂の事務所の会議室で、一新会の朝食会が開かれていた。トーストとゆで卵が並んでいる。";
const mtgStart = (date) => [
  { bg: G => ({ pm: "cabinet", cabinet: "cabinet" })[route(G)] || (["sg", "leader"].includes(route(G)) ? "dpj_hq" : "office"), bgm: "office", date: G => `${date}　${mtgPlace(G)}` },
  { t: mtgIntro },
  { when: G => route(G) === "free", t: "役職のない小沢の朝食会に、なぜか党の中堅の野々垣まで、顔を出していた。" },
];
// 関係の動きをまとめる
const mtgOpt = (t, rel, extra, set, news) => ({ t, fx: Object.assign({}, ...Object.entries(rel).map(([k, v]) => ({ ["rel_" + k]: v })), extra || {}), set, news });

Object.assign(STORY, {

// ─── ターン2：候補者は公募か、地元の県連か ───
m2: [
  ...mtgStart("6月2日（火）8時00分"),
  { t: "議題は、まだ候補者の決まっていない選挙区の選び方だった。" },
  { who: "nonogaki", t: "公募で選ぶべきです。誰が、どこで、どう決めたのか。それを見せなければ、「小沢さんの面接で決まる党」と言われ続けます。" },
  { who: "numata", t: "公募で来た人は、地元のことを何も知らねえんです。県連が推す人でなきゃ、農協も建設業界も動きません。地元では、そうはいかねえんです。" },
  { choice: [
    mtgOpt("野々垣の言うとおり、公募で選ぶ", { nonogaki: 2, numata: -2 }, { ideal: 1 }, { m2: "kobo" }, [ { o: "akatsuki", h: "民主、空白区は公募で", s: "民主党は、候補者の決まっていない選挙区について、公募で候補を選ぶ方針を決めた。" } ]),
    mtgOpt("沼田の言うとおり、県連の推薦を重んじる", { numata: 2, nonogaki: -2 }, { grp: 1 }, { m2: "kenren" }),
    mtgOpt("「公募で集めて、最後は県連と私が面接する」", { nonogaki: -1, numata: 1 }, { grp: 2, front: 1 }, { m2: "mine" }, [ { o: "bunsho", h: "公募でも最後は「小沢面接」", s: "民主党の公募の候補者は、最後に必ず小沢氏の面接を受けるという。落ちた候補は「何を見られたのかわからない」とこぼす。" } ]),
    mtgOpt("「その話は、選挙のあとにしよう」", { nonogaki: -1, numata: -1 }, { front: -1 }, { m2: "later" }),
  ]},
  { when: fl("m2", "kobo"), who: "numata", t: "……わかりました。でも先生、秋田の空白区だけは、俺に任せてください。" },
  { when: fl("m2", "kenren"), who: "nonogaki", t: "それは、筋が違います。……覚えておきます。" },
],

// ─── ターン3：選挙の終盤、資金をどこへ注ぐか ───
m3: [
  ...mtgStart("8月24日（月）8時00分"),
  { t: "投票日まで6日。\n選挙対策局の三枝が、選挙区ごとの情勢を書き込んだ地図を広げた。" },
  { who: "saegusa", t: "接戦区が42あります。残りの資金は、ここに集中すべきです。楽勝の選挙区と、どうやっても勝てない選挙区には、もう1円も出さない。" },
  { who: "kiryu", t: "私の選挙区は、まだ10ポイント負けています。……「勝てない選挙区」に入れられたら、私たち新人は見殺しです。最後の1週間で、ひっくり返せるんです。" },
  { choice: [
    mtgOpt("三枝の言うとおり、接戦区に集中する", { saegusa: 2, kiryu: -2 }, {}, { m3: "focus" }, null),
    mtgOpt("桐生の言うとおり、新人には均等に配る", { kiryu: 2, saegusa: -1 }, { grp: 1 }, { m3: "even" }),
    mtgOpt("「負けている新人の選挙区には、私が入る」", { kiryu: 2, saegusa: 1 }, { front: 1, grp: 1 }, { m3: "go" }, [ { o: "tohto", h: "小沢氏、劣勢の新人の選挙区へ", s: "小沢一郎氏は選挙戦の終盤、劣勢の新人の選挙区に入り、支援を訴えた。", p: "ph_street" } ]),
    mtgOpt("「三枝、配分は君に任せる」", { saegusa: 1, kiryu: -1 }, { front: -1 }, { m3: "trust" }),
  ]},
  { run: G => { if (G.flags.m3 === "focus") G.flags.t3Adj = (G.flags.t3Adj || 0) + 3; if (G.flags.m3 === "go") G.flags.t3Adj = (G.flags.t3Adj || 0) + 2; if (G.flags.m3 === "even") G.flags.t2GroupNew = (G.flags.t2GroupNew || 0) + 3; } },
],

// ─── ターン4：1回生をどう扱うか ───
m4: [
  ...mtgStart("9月24日（木）8時00分"),
  { t: "政権が発足して1週間。\n140人を超える1回生の扱いが、議題に上った。" },
  { who: "shiga", t: "1回生にも、政務官や党の部会の役職を与えるべきです。役所の予算を知る者が、私を含めて何人もいる。使わない手はありません。" },
  { who: "nonogaki", t: "当選1回で政府に入れるのは、早すぎます。まずは国会の仕事を覚えるべきだ。それに……1回生を役職で釣れば、ますます「小沢チルドレン」と言われます。" },
  { choice: [
    mtgOpt("志賀の言うとおり、1回生を政府と党の役職に登用する", { shiga: 2, nonogaki: -2 }, { grp: 3, exe: 1 }, { m4: "use" }, [ { o: "akatsuki", h: "民主1回生、政務官に異例の起用", s: "新政権で、当選1回の議員が政務官などに相次いで起用された。" } ]),
    mtgOpt("野々垣の言うとおり、1回生は国会の仕事から", { nonogaki: 2, shiga: -2 }, { ideal: 1 }, { m4: "wait" }),
    mtgOpt("「1回生は、選挙区に帰って次の選挙の準備をしろ」", { shiga: -1, nonogaki: 1, numata: 1 }, { grp: 2 }, { m4: "home" }, [ { o: "yukan", h: "小沢氏、1回生に「国会より選挙区」", s: "当選したばかりの1回生に、小沢氏は「次の選挙の準備をしろ」と指示したという。" } ]),
    mtgOpt("「一人ずつ、私が会って決める」", { shiga: 1, nonogaki: -1 }, { grp: 2, front: 1 }, { m4: "me" }),
  ]},
],

// ─── ターン5：業界団体とどう付き合うか ───
m5: [
  ...mtgStart("11月5日（木）8時00分"),
  { t: "自民党を支えてきた業界団体が、次々と民主党に面会を求めてきていた。\n医師会、建設業界、農協。" },
  { who: "numata", t: "業界団体とは、話をすべきです。あの人たちは、自民党が好きなんじゃねえ。与党が好きなんです。こっちを向いてくれるなら、来年の参院選は楽勝です。" },
  { who: "nonogaki", t: "自民党と同じことをするなら、政権交代の意味がない。業界団体と組んで予算を配るのは、私たちが壊すと言ってきた政治そのものです。" },
  { choice: [
    mtgOpt("沼田の言うとおり、業界団体と話をする", { numata: 2, nonogaki: -2 }, { grp: 1, sup: -1 }, { m5: "talk" }, [ { o: "yamato", h: "民主、業界団体の「取り込み」に動く", s: "政権交代後、民主党が自民党の支持団体の取り込みに動いている。「自民党と同じ」との批判も出ている。", ed: true } ]),
    mtgOpt("野々垣の言うとおり、業界団体とは距離を置く", { nonogaki: 2, numata: -2 }, { ideal: 1 }, { m5: "away" }),
    mtgOpt("「陳情は受ける。だが、選挙で味方しない団体の予算は後回しだ」", { numata: 1, nonogaki: -3 }, { grp: 2, prs: 1 }, { m5: "deal" }, [ { o: "bunsho", h: "「民主に付かねば予算なし」業界団体に走った戦慄", s: "業界団体の幹部たちの間で、民主党を支持しなければ予算が回ってこない、という話が広がっているという。" } ]),
    mtgOpt("「業界団体の話は、各省の大臣に任せる」", { numata: -1, nonogaki: 1 }, { front: -1 }, { m5: "minister" }),
  ]},
],

// ─── ターン6：予算の重点はどこか ───
m6: [
  ...mtgStart("12月8日（火）8時00分"),
  { t: "予算の重点要望の最後の詰め。\n残った財源は、多くはなかった。" },
  { who: "kiryu", t: "子ども手当は、選挙で一番多く聞かれた約束です。地元のお母さんたちに「本当にもらえるの」と、毎日聞かれます。これだけは、満額でやらせてください。" },
  { who: "numata", t: "地方は、道路も橋も直す金がねえんです。子ども手当を満額にするなら、地方の公共事業を削ることになる。秋田の年寄りは、子ども手当じゃ食えません。" },
  { choice: [
    mtgOpt("桐生の言うとおり、子ども手当を優先する", { kiryu: 2, numata: -2 }, { sup: 1 }, { m6: "child" }),
    mtgOpt("沼田の言うとおり、地方の公共事業を守る", { numata: 2, kiryu: -2 }, { grp: 1, rel_koshiishi: 1 }, { m6: "local" }, [ { o: "minpo", h: "「コンクリートから人へ」はどこへ", s: "地方の公共事業を守る要望が、民主党から相次いでいる。政権交代の理念はどうしたのか。", ed: true } ]),
    mtgOpt("「子ども手当は半額で始める。その分を、地方に回す」", { kiryu: 1, numata: 1 }, { exe: 1, ideal: 1 }, { m6: "half" }),
    mtgOpt("「決めるのは、政府だ」", { kiryu: -1, numata: -1 }, { front: -1 }, { m6: "gov" }),
  ]},
],

// ─── ターン7：事件と党 ───
m7: [
  ...mtgStart("2月1日（月）8時00分"),
  { t: "元秘書たちの逮捕から、2週間あまり。\n会議の空気は、重かった。" },
  { who: "nonogaki", t: "党として、議員向けの説明会を開くべきです。地元で何を聞かれても、私たちは何も答えられない。……小沢さんご自身の口から、説明していただきたい。" },
  { who: "shiga", t: "説明会を開けば、そこで話したことが全部漏れて、報道の材料になるだけです。党は政策に集中すべきです。予算の審議が止まれば、国民が困る。" },
  { choice: [
    mtgOpt("野々垣の言うとおり、議員向けの説明会を開く", { nonogaki: 2, shiga: -1 }, { prs: -1, sup: 1 }, { m7: "brief" }, [ { o: "akatsuki", h: "小沢氏、民主議員向けに説明会", s: "小沢一郎氏は、民主党の議員を対象に、政治資金をめぐる事件について説明会を開いた。" } ]),
    mtgOpt("志賀の言うとおり、党は政策に集中する", { shiga: 2, nonogaki: -2 }, { exe: 1, prs: 1 }, { m7: "policy" }),
    mtgOpt("「一人ずつ、私の部屋に来い。そこで話す」", { nonogaki: -1, shiga: 1 }, { grp: 2, front: 1 }, { m7: "private" }, [ { o: "yukan", h: "小沢氏、議員を一人ずつ呼び「密室説明」", s: "事件について、小沢氏は議員を一人ずつ自室に呼んで説明しているという。中身は誰も語らない。" } ]),
    mtgOpt("「事件の話は、弁護士に任せている」", { nonogaki: -2, shiga: -1 }, { prs: 1 }, { m7: "lawyer" }),
  ]},
],

// ─── ターン8：参院選の候補者の立て方 ───
m8: [
  ...mtgStart("4月20日（火）8時00分"),
  { t: "参院選まで、3か月。\n三枝が、選挙区ごとの候補者の一覧を配った。" },
  { who: "saegusa", t: "2人区、3人区に2人立てれば、共倒れになります。1人区に資金と人を集中すべきです。去年の総選挙と同じ戦い方です。" },
  { who: "nonogaki", t: "それでは、党の議席は増えません。都市部の複数区で2人立てて、民主党の票を掘り起こすべきだ。……それに、1人区の候補者は、みんな小沢さんが選んだ人ばかりです。" },
  { choice: [
    mtgOpt("三枝の言うとおり、1人区に集中する", { saegusa: 2, nonogaki: -2 }, { grp: 1 }, { m8: "one" }),
    mtgOpt("野々垣の言うとおり、複数区に2人立てる", { nonogaki: 2, saegusa: -1 }, { ideal: 1 }, { m8: "two" }),
    mtgOpt("「1人区は私が、複数区は野々垣に任せる」", { nonogaki: 2, saegusa: 1 }, { grp: -1, ideal: 1 }, { m8: "split" }, [ { o: "akatsuki", h: "民主の参院選、小沢氏と反小沢派が「分担」", s: "民主党の参院選の候補者選びで、1人区は小沢氏が、都市部の複数区は党の中堅が担う形になった。" } ]),
    mtgOpt("「候補者は、すべて私が決める」", { nonogaki: -3, saegusa: 1 }, { grp: 2, front: 2 }, { m8: "mine" }),
  ]},
  { run: G => { const f = G.flags; if (f.m8 === "one" || f.m8 === "mine") f.sanBonus = (f.sanBonus || 0) + 2; if (f.m8 === "split") f.sanBonus = (f.sanBonus || 0) + 3; } },
],

// ─── 関係が冷えた・深まったことの結果（次のターンの頭）───
mtg_result: [
  ...["kiryu", "shiga", "numata"].map(k => ({ when: G => relOf(G, k) <= -3 && !(G.flags.left || []).includes(k), run: G => { (G.flags.left = G.flags.left || []).push(k); G.stats.grp = Math.max(0, G.stats.grp - 4); G.flags.leftNow = k; } })),
  { when: G => G.flags.leftNow, who: "mamiya", t: G => `先生……${CHARS[G.flags.leftNow].name.replace(" ", "")}さんが、一新会の会合に来なくなりました。ほかの1回生も、何人か一緒です。` },
  { when: G => G.flags.leftNow, news: G => [ { o: "bunsho", h: `「小沢チルドレン」離反の始まり　${CHARS[G.flags.leftNow].name.replace(" ", "")}議員の決断`, s: "小沢氏のグループの1回生が、会合から姿を消した。周辺は「先生に話を聞いてもらえなかった」と漏らす。", p: "ph_meeting" } ] },
  { when: G => G.flags.leftNow, run: G => { G.flags.leftNow = null; } },
  { when: G => relOf(G, "nonogaki") <= -4 && !G.flags.nonoEnemy, run: G => { G.flags.nonoEnemy = true; } },
  { when: G => G.flags.nonoEnemy && !G.flags.nonoEnemyShown, who: "mamiya", t: "野々垣さんが、反小沢の議員を集めて勉強会を始めました。30人を超えているそうです。" },
  { when: G => G.flags.nonoEnemy && !G.flags.nonoEnemyShown, run: G => { G.flags.nonoEnemyShown = true; } },
  { when: G => relOf(G, "nonogaki") >= 4 && !G.flags.nonoAlly, run: G => { G.flags.nonoAlly = true; } },
  { when: G => G.flags.nonoAlly && !G.flags.nonoAllyShown, who: "nonogaki", t: "小沢さん。……あなたのやり方には、今でも反対です。でも、筋は通っていた。そのことは、認めます。" },
  { when: G => G.flags.nonoAlly && !G.flags.nonoAllyShown, run: G => { G.flags.nonoAllyShown = true; } },
],

});

// 代表選の票への影響（国会議員の票）
function mtgVotes(G) {
  let n = 0;
  for (const k of ["kiryu", "shiga", "numata"]) { const r = relOf(G, k); n += r >= 3 ? 3 : r >= 1 ? 1 : r <= -3 ? -3 : 0; }
  if (G.flags.nonoEnemy) n -= 5; if (G.flags.nonoAlly) n += 5;
  if (relOf(G, "saegusa") >= 3) n += 2;
  return n;
}

// ─── 差し込み ───
(function hookMeetings() {
  const ins = (scene, matcher, step, after) => { const a = STORY[scene]; if (!a) return; const i = a.findIndex(matcher); if (i < 0) return; a.splice(after ? i + 1 : i, 0, step); };
  ins("t2_start", st => st.go === "t2_kyoryoku", { call: "m2" }, false);
  ins("t3_night", st => st.bg === "study", { call: "m3" }, false);
  ins("t4_tanigaki", st => !!st.ch6, { call: "m4" }, false);
  ins("t5_shiwake", st => st.bg === "study", { call: "m5" }, false);
  ins("t6_start", st => !!st.if, { call: "m6" }, false);
  ins("t7_taikai", st => st.bg === "pressroom" && /2月4日/.test(String(st.date)), { call: "m7" }, false);
  ins("t8_kensin", st => st.bg === "office", { call: "m8" }, false);
  for (const s of ["t5_start", "t6_start", "t8_start", "t9_start"]) ins(s, st => !!st.chapter, { call: "mtg_result" }, true);
  // 代表選の国会議員の票に、脇役との関係を足す
  ins("t10_campaign", st => !!st.bg, { run: G => { G.flags.t10mp = (G.flags.t10mp || 0) + mtgVotes(G); } }, true);
  ins("t10_pm", st => !!st.bg, { run: G => { G.flags.t10mp = (G.flags.t10mp || 0) + mtgVotes(G); } }, true);
})();
