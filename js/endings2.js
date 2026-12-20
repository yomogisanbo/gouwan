// エンディングを2つ足す：「解散」（不信任案の可決のあと、衆院を解散する）、「海の向こうへ」（海兵隊のグアム移転を成し遂げて政権を続ける）
// 2010年5月〜9月

Object.assign(ENDINGS, {
  dissolution: G => {
    const f = G.flags, win = f.dissWin, n = f.dissDpj;
    return {
      title: "解散", img: "end_dissolve", share: win ? "不信任をつきつけられ、解散で勝った。" : "不信任をつきつけられ、解散に打って出た。",
      span: f.pm2010 ? "2010年6月4日〜" : "2009年9月16日〜",
      text: [
        "2010年5月14日。不信任案の可決から、わずか10分後だった。\n議長が解散詔書を読み上げると、議場に「万歳」の声が響いた。",
        "6月20日、投票。",
        win ? `民主党は${n}議席。与党で過半数を守った。\n造反した議員の多くは、民主党の公認を得られず、議席を失った。` : `民主党は${n}議席にとどまった。\n政権交代から9か月。政権は、再び自民党の手に戻った。`,
        win ? "党の中で、首相に逆らう者は、いなくなった。\nそれが政党として健全なことなのかどうか、答える者はいなかった。" : "首相官邸を出る車の中で、小沢は、窓の外の雨を見ていた。\n「数は、裏切る。だから、数をつくり続けなければならない」",
      ],
      after: [
        { title: "民主党", text: win ? "造反組のいなくなった党は、小沢の党になった。参院選は、解散から1か月後に行われた。" : "野党に戻った党は、代表選で出直しを図った。" },
        { title: "自民党", text: win ? "政権の奪還に失敗した自民党は、谷垣総裁の責任を問う声で揺れた。" : "谷垣禎一が首相に就いた。下野から、わずか9か月だった。" },
        ...afterCommon(G),
      ],
      verdict: win ? ["史実の民主党政権は、党内の対立を最後まで抱えたまま、3年で終わった。", "この世界の小沢は、党を割る者を、選挙で退場させた。剛腕と呼ぶか、独裁と呼ぶかは、見る者による。"] : ["史実の民主党政権は3年続いた。この世界では、9か月で終わった。", "解散は首相の伝家の宝刀と呼ばれる。だが、抜けば、自分にも刃が向く。"],
      history: HIST,
    };
  },
  guam: G => ({
    title: "海の向こうへ", img: "end_guam", share: "普天間の海兵隊を、海の向こうへ送り出した。",
    span: G.flags.pm2010 ? "2010年6月4日〜" : "2009年9月16日〜",
    text: [
      "2010年の秋。\n普天間飛行場の格納庫から、海兵隊の最初の部隊が、グアムへ向けて飛び立った。",
      "宜野湾の住宅地の上を、輸送機が低く飛んでいった。\nフェンスの外で、手を振る人がいた。黙って見上げる人もいた。",
      "辺野古の海に、新しい基地は造られないことになった。\nその代わりに、日本は、移転の費用と、自らの防衛の重さを背負うことになった。",
      "小沢は、首相公邸で、沖縄から届いた一枚の写真を見ていた。\n滑走路の向こうに、朝日が昇っていた。",
    ],
    after: [
      { title: "沖縄", text: "普天間の返還の日程が、初めて具体的に示された。基地のすべてがなくなったわけではないことも、県民は知っていた。" },
      { title: "日米関係", text: G.flags.abroadOffer === "defense" ? "日本の防衛費の増額と役割分担の見直しは、その後の日米同盟の形を変えた。" : "移転の費用の負担をめぐり、日米の協議はその後も長く続いた。" },
      { title: "民主党", text: grpText(G) },
      ...afterCommon(G),
    ],
    verdict: ["史実では、普天間の移設先は辺野古のまま、2010年5月に日米が合意した。", "この世界の小沢は、アメリカと直接向き合い、海兵隊を海の向こうへ送り出した。それが成功だったのかどうかは、次の世代が決めることになる。"],
    history: HIST,
  }),
});

Object.assign(STORY, {
  // 不信任案の可決のあと（2010年5月14日）
  q_noconf_after: [
    { who: "katagiri", t: "総理……。憲法の定めで、10日以内に、内閣が総辞職するか、衆議院を解散するかです。" },
    { choice: [
      { t: "総辞職する", fx: {}, set: { noconfDissolve: false } },
      { t: "衆議院を解散する", fx: { front: 2 }, set: { noconfDissolve: true } },
    ]},
    { when: fl("noconfDissolve", true), run: G => {
        const s = G.stats, f = G.flags;
        const n = clamp(120, 320, Math.round(170 + (s.sup - 25) * 4 + (s.grp - 120) / 4 + (f.coalition3 !== false ? 0 : -5) + (Math.random() * 20 - 10)));
        const partner = f.coalition3 !== false && !f.sdpLeft09 ? 10 : f.coalition3 !== false ? 4 : 0;
        f.dissDpj = n; f.dissWin = n + partner >= 241;
    } },
    { when: fl("noconfDissolve", true), results: { sub: "第45回衆議院議員総選挙　2010年6月20日", title: "開票結果", rows: G => [["民主党", G.flags.dissDpj + "議席", G.flags.dissWin ? true : null], ["自民党", clamp(80, 330, 480 - G.flags.dissDpj - 80) + "議席", G.flags.dissWin ? null : true], ["そのほか", "80議席", null], ["与党", G.flags.dissWin ? "過半数" : "過半数割れ", G.flags.dissWin]], foot: G => G.flags.dissWin ? "与党は、過半数を守った。" : "与党は、過半数を失った。" } },
  ],
});

(function hookEndings2() {
  // 不信任案が可決されたら、総辞職か解散かを選ぶ
  const v = STORY.v_noconf; if (v) v.push({ when: G => G.votes.noconf && G.votes.noconf.passed, call: "q_noconf_after" });
  // 可決のあとのエンディング
  for (const a of Object.values(STORY)) for (const st of a) {
    if (st.ending === "pm_resign" && st.when && /noconf/.test(st.when.toString())) st.ending = G => G.flags.noconfDissolve ? "dissolution" : "pm_resign";
    if (["pm2009", "pm2010", "long_reign"].includes(st.ending)) { const id = st.ending; st.ending = G => G.flags.abroadOK ? "guam" : id; }
  }
})();
