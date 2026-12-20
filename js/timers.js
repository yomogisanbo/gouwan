// 制限時間つきの選択：とっさの返しが求められる場面に付ける。時間切れのときは、黙ったことになる
(function addTimers() {
  const T = (scene, pred, sec, timeout) => {
    const a = STORY[scene]; if (!a) return;
    const st = a.find(s => s.choice && (!pred || pred(s)));
    if (!st || st.timer) return;
    st.timer = sec; st.timeout = timeout;
  };
  const silent = (t, fx) => ({ t, fx: fx || { front: -1, sup: -1 } });
  T("t1_resign", null, 12, silent("言葉に詰まった。\nフラッシュの音だけが、会見場に響いた。"));
  T("t1_stay", null, 12, silent("答えが出てこなかった。\n記者たちが、互いに顔を見合わせた。"));
  T("t1s_press", null, 10, silent("沈黙が続いた。\n司会役の職員が、次の質問へ促した。", { prs: 1 }));
  T("t1s_tv", null, 10, silent("キャスターは、答えを待たずに次の話題に移った。", { sup: -1 }));
  T("t2_tohron", s => s.choice.length === 3, 12, silent("答えに詰まった一瞬を、麻生は見逃さなかった。\n議場の自民党の席から、笑いが起きた。", { sup: -2 }));
  T("t2_kaisan", null, 15, { t: "決めかねているうちに、時間が過ぎた。\n結局、事務所に残ることにした。", set: { t2Night: "office" }, fx: { front: -1 } });
  T("x3_debate", s => s.choice.length === 2, 12, silent("答えに詰まった。\n司会者が、次の論点に移った。", { sup: -1 }));
  T("xL_heckle", null, 8, silent("ヤジに答えられなかった。\nテレビのカメラは、言葉に詰まった代表の顔を映し続けた。", { sup: -2, prs: 1 }));
  T("t7_taikai", s => s.choice.some(o => /断固として戦う/.test(String(o.t))), 15, { t: "言葉が出てこなかった。\n会場の沈黙が、テレビで何度も流された。", set: { t7Stance: "silent" }, fx: { prs: 2, sup: -1 } });
  T("xP_tohron", null, 12, silent("答弁に詰まった首相に、谷垣が畳みかけた。", { sup: -2, rel_tanigaki: -1 }));
  T("x10_debate", null, 12, { t: "答えに詰まった。\n菅が、静かに次の質問を重ねた。", set: { debate: "silent" }, fx: { sup: -2 } });
  T("x10m_tv", null, 10, silent("答えに窮した。\nキャスターが、世論調査の数字をもう一度読み上げた。", { sup: -1 }));
  T("t8_kensin", s => s.when && /route\(G\) === "pm"/.test(s.when.toString()) && s.choice.some(o => /続ける/.test(String(o.t))), 15, { t: "決められなかった。\n官邸の電話が、鳴り続けた。", set: { t8Kensin: "stay" }, fx: { sup: -2, prs: 1 } });
  T("xP_obama", null, 12, silent("答えに詰まった。\n大統領は、穏やかに微笑んだまま、次の議題に移った。", { exe: -1 }));
  T("x6_kunaicho", null, 10, silent("答えに詰まった。\n記者たちは、それを「沈黙」と書いた。", { prs: 1 }));
})();
