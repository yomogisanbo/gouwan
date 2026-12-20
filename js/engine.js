// 『剛腕 ―小沢一郎 2009―』エンジン
// 前作『総理、ご決断を。』のエンジンを土台に、2009年の道具（二つ折り携帯、6ちゃんねる、FAX、秘書のメモ）に作り替えたもの
const $ = id => document.getElementById(id);
const sleep = ms => new Promise(r => setTimeout(r, ms));

const STAT_LABEL = { sup: "世論", grp: "小沢グループ", coal: "連立の信頼", exe: "政権の実行力", prs: "捜査と報道の圧力" };
const STAT_UNIT = { sup: "%", grp: "人", coal: " / 20", exe: " / 20", prs: " / 20" };
const SAVE_KEY = "gouwan_save_v1";
const OPT_KEY = "gouwan_opts_v1";
const READ_KEY = "gouwan_read_v1";
const TURNS_KEY = "gouwan_turns_v1";
const ENDS_KEY = "gouwan_endings_v1";
const ENDINFO_KEY = "gouwan_endinfo_v1";

let G = null;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} },
};
const OPTS = Object.assign({ timer: true, textSpeed: 26 }, JSON.parse(store.get(OPT_KEY) || "{}"));

function newGame() {
  return {
    stats: { sup: 27, grp: 50, coal: 12, exe: 10, prs: 14 },
    hidden: { front: 10, ideal: 10 },
    rel: {}, flags: { route: "leader" }, picks: {}, seenChars: [], seenTerms: [],
    mails: [], ch6: [], media: [], faxes: [], unread: { mail: 0, ch6: 0 }, mediaUnread: {},
    startSup: 27, history: [], votes: {}, alloc: {},
  };
}

// ─── 値の変化 ───
function applyFx(fx) {
  if (!fx) return;
  for (const [k, v] of Object.entries(fx)) {
    if (!v) continue;
    if (k in G.stats) {
      const max = k === "sup" ? 100 : k === "grp" ? 250 : 20;
      const before = G.stats[k];
      G.stats[k] = Math.max(0, Math.min(max, before + v));
      const d = G.stats[k] - before;
      if (d) {
        const good = k === "prs" ? d < 0 : d > 0;
        toast(`${STAT_LABEL[k]} ${d > 0 ? "+" : ""}${d}${k === "sup" ? "%" : k === "grp" ? "人" : ""}`, good ? "up" : "down");
      }
    } else if (k.startsWith("rel_")) {
      const who = k.slice(4);
      G.rel[who] = Math.max(-10, Math.min(10, (G.rel[who] || 0) + v));
      const c = CHARS[who];
      const name = c ? c.name.replace(/ /g, "") : who;
      if (Math.abs(v) >= 2) toast(v > 0 ? `${name}は、このことを覚えている` : `${name}は、このことを忘れない`, v > 0 ? "up" : "down");
    } else if (k in G.hidden) {
      G.hidden[k] = Math.max(0, Math.min(20, G.hidden[k] + v));
    }
  }
  renderHud();
}

function renderHud() {
  for (const k of Object.keys(G.stats)) {
    const el = $("hud-" + k);
    if (el && el.textContent !== String(G.stats[k])) {
      el.textContent = G.stats[k];
      el.animate([{ transform: "scale(1.4)", color: "#e5c983" }, { transform: "scale(1)" }], { duration: 600 });
    }
  }
}

function toast(text, cls = "") {
  const el = document.createElement("div");
  el.className = "toast " + cls;
  el.textContent = text;
  const box = $("toasts");
  box.appendChild(el);
  while (box.children.length > 4) box.firstChild.remove();
  setTimeout(() => el.remove(), 2700);
}

const val = v => typeof v === "function" ? v(G) : v;
const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

// ─── 舞台 ───
function setBg(name) {
  const bg = $("bg");
  if (bg.style.backgroundImage.includes(`bg_${name}.jpg`)) return;
  bg.classList.add("fade");
  setTimeout(() => { bg.style.backgroundImage = `url(img/bg_${name}.jpg)`; bg.classList.remove("fade"); }, 350);
}

function setPortrait(img) {
  const p = $("portrait");
  if (!img) { p.classList.remove("show"); p.dataset.img = ""; return; }
  if (p.dataset.img === img) { p.classList.add("show"); return; }
  p.classList.remove("show");
  p.dataset.img = img;
  // 実在の人物の写真は、あとから img/p_名前.jpg を置けば出る。ファイルがなければ肖像は出さない
  const im = new Image();
  im.onload = () => setTimeout(() => { if (p.dataset.img !== img) return; p.style.backgroundImage = `url(img/${img}.jpg)`; p.classList.add("show"); }, 120);
  im.onerror = () => { if (p.dataset.img === img) p.classList.remove("show"); };
  im.src = `img/${img}.jpg`;
}

// ─── 会話 ───
let tapResolver = null;
function waitTap() { return new Promise(r => { tapResolver = r; }); }

function onStageTap(e) {
  if (e.target.closest(".term, .choice, button, #phone, #dict, #scrap, #pc, .popup")) return;
  if (typing) { typing.skip = true; return; }
  if (tapResolver) { const r = tapResolver; tapResolver = null; Sound.fx("click"); r(); }
}

let typing = null;
async function typeText(raw, narr, instant) {
  const el = $("text");
  el.className = narr ? "narr" : "";
  const plain = raw.replace(/\{\{(.+?)\}\}/g, "$1");
  raw.replace(/\{\{(.+?)\}\}/g, (_, w) => { if (DICT[w] && !G.seenTerms.includes(w)) G.seenTerms.push(w); });
  typing = { skip: !!instant };
  el.textContent = "";
  $("tapnext").hidden = true;
  for (let i = 0; i < plain.length; i++) {
    if (typing.skip) break;
    el.textContent = plain.slice(0, i + 1);
    if (plain[i] !== "\n") await sleep(OPTS.textSpeed);
  }
  el.innerHTML = dictHTML(esc(raw));
  typing = null;
}

function dictHTML(s) { return String(s).replace(/\{\{(.+?)\}\}/g, (_, w) => DICT[w] ? `<span class="term" data-term="${w}">${w}</span>` : w); }

// ─── 既読の記録と早送り ───
const READ = new Set(JSON.parse(store.get(READ_KEY) || "[]"));
let readDirty = false, skipMode = false, curKey = null;
function saveRead() { if (readDirty) { store.set(READ_KEY, JSON.stringify([...READ])); readDirty = false; } }
function setSkip(on) { skipMode = on; const b = $("btn-skip"); if (b) b.classList.toggle("on", on); }

async function say(who, text) {
  $("dialog").hidden = false;
  $("choices").innerHTML = "";
  const np = $("nameplate");
  if (who) {
    const c = CHARS[who];
    seeChar(who);
    np.innerHTML = `${c.name}${val(c.role) ? `<span class="role">${val(c.role)}</span>` : ""}`;
    setPortrait(c.img);
  } else {
    np.innerHTML = "";
    setPortrait(null);
  }
  const key = curKey; curKey = null;
  const fast = skipMode && key && READ.has(key);
  if (skipMode && !fast) setSkip(false);
  if (fast) typing = { skip: true };
  await typeText(val(text), !who, fast);
  if (key && !READ.has(key)) { READ.add(key); readDirty = true; }
  if (fast && skipMode) { await sleep(90); if (skipMode) return; }
  $("tapnext").hidden = false;
  await waitTap();
}

async function choose(step) {
  $("dialog").hidden = false;
  $("tapnext").hidden = true;
  const box = $("choices");
  box.innerHTML = "";
  const opts = step.choice.filter(o => !o.if || o.if(G));
  return new Promise(resolve => {
    let timerId = null, done = false;
    const finish = (o) => { if (done) return; done = true; clearTimeout(timerId); box.innerHTML = ""; resolve(o); };
    opts.forEach(o => {
      const b = document.createElement("button");
      b.className = "choice";
      b.innerHTML = dictHTML(val(o.t));
      b.onclick = (e) => { if (e.target.closest(".term")) return; Sound.fx("click"); finish(o); };
      box.appendChild(b);
    });
    if (step.timer && OPTS.timer) {
      const bar = document.createElement("div");
      bar.className = "timer";
      bar.innerHTML = "<i></i>";
      box.appendChild(bar);
      bar.firstChild.animate([{ width: "100%" }, { width: "0%" }], { duration: step.timer * 1000, fill: "forwards" });
      timerId = setTimeout(() => finish({ timeout: true }), step.timer * 1000);
    }
  });
}

// ─── 全画面の画面 ───
function overlay(html, cls = "") {
  const o = $("overlay");
  o.className = cls;
  o.innerHTML = html;
  o.hidden = false;
  o.scrollTop = 0;
  return o;
}
function closeOverlay() { $("overlay").hidden = true; $("overlay").innerHTML = ""; $("overlay").className = ""; }
const clickOnce = (el) => new Promise(r => { el.onclick = (e) => { e.stopPropagation(); Sound.fx("click"); r(); }; });

async function showChapter(c) {
  $("dialog").hidden = true;
  setPortrait(null);
  const o = overlay(`<div class="chapter"><div class="kicker">${c.kicker}</div><h2>${c.title}</h2><div class="date">${c.date}</div></div>`);
  Sound.fx("stamp");
  await new Promise(r => { const t = setTimeout(r, 3200); o.onclick = () => { clearTimeout(t); r(); }; });
  o.onclick = null;
  closeOverlay();
}

async function showEvent(ev) {
  $("dialog").hidden = true;
  setPortrait(null);
  const o = overlay(`<div class="event" style="background-image:url(img/${ev.img}.jpg)"><div class="cap">${dictHTML(val(ev.cap)).replace(/\n/g, "<br>")}</div><button class="btn-main">次へ</button></div>`);
  if (ev.sfx) setTimeout(() => Sound.fx(ev.sfx), 400);
  await clickOnce(o.querySelector(".btn-main"));
  closeOverlay();
}

// ─── 動静（幹事長動静、首相動静）───
const optShown = op => !op.show || op.show(G);
async function runPlanner(id) {
  const P = PLANNERS[id];
  $("dialog").hidden = true;
  setPortrait(null);
  const picks = {};
  const o = overlay(`<div class="planner"><h3>${val(P.title)}</h3><p class="lead">${val(P.lead)}</p>${P.slots.map(sl => `
    <div class="slot" data-k="${sl.key}"><h4>${sl.label}</h4>${sl.opts.filter(optShown).map(op => `
      <button class="opt" data-id="${op.id}">${val(op.t)}<small>${val(op.sub) || ""}</small></button>`).join("")}</div>`).join("")}
    <button class="btn-main" disabled>この日程で決める</button></div>`);
  const go = o.querySelector(".btn-main");
  o.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    const slot = b.closest(".slot");
    slot.querySelectorAll(".opt").forEach(x => x.classList.remove("on"));
    b.classList.add("on");
    Sound.fx("tick");
    picks[slot.dataset.k] = b.dataset.id;
    go.disabled = Object.keys(picks).length < P.slots.length;
  });
  await new Promise(r => { go.onclick = () => { Sound.fx("stamp"); r(); }; });
  closeOverlay();
  G.picks[id] = picks;
  for (const sl of P.slots) {
    const op = sl.opts.find(x => x.id === picks[sl.key]);
    if (!op) continue;
    if (op.fx) applyFx(op.fx);
    if (op.set) Object.assign(G.flags, op.set);
    let n = op.scene;
    while (n) n = await runScene(n);
  }
}
function plannerLog(id) {
  const P = PLANNERS[id], picks = G.picks[id] || {};
  const out = {};
  for (const sl of P.slots) {
    const op = sl.opts.find(x => x.id === picks[sl.key]);
    if (!op) continue;
    (out[sl.day || ""] = out[sl.day || ""] || []).push(val(op.log));
  }
  return out;
}

// ─── 二つ折り携帯 ───
// メール：{ from, subj, text, replies: [{ t, fx, reply }] }
function pushMail(m) {
  m = val(m);
  if (!m) return;
  G.mails.unshift({ from: m.from, subj: m.subj || "（件名なし）", text: m.text, time: curClock(), replies: m.replies || null, read: false });
  G.unread.mail++;
  seeChar(m.from);
  updateBadge();
  Sound.fx("notify");
  toast(`メール：${CHARS[m.from] ? CHARS[m.from].name.replace(/ /g, "") : m.from}`);
}
function curClock() {
  const m = /(\d+月\d+日)（.）\s*(\d+)時(\d+)分/.exec($("dateplate").textContent || "");
  return m ? `${m[1]} ${m[2]}:${m[3]}` : (/(\d+月\d+日)/.exec($("dateplate").textContent || "") || [""])[0];
}

// 着信：{ id, from, text?, yes: 場面, no: 場面, voicemail: 留守電の文 }
async function showRing(r) {
  $("dialog").hidden = true;
  setPortrait(null);
  const c = CHARS[r.from];
  const name = c ? c.name : r.from;
  const o = overlay(`<div class="ring"><div class="flip ringing"><div class="flip-top"><div class="flip-screen">
      <p class="fs-clock">${curClock()}</p><p class="fs-big">着信</p><p class="fs-name">${name}</p><p class="fs-sub">${r.number || ""}</p></div></div>
      <div class="flip-hinge"></div><div class="flip-bottom"><div class="keys">${"1234567890*#".split("").map(k => `<i>${k}</i>`).join("")}</div></div></div>
    <p class="ring-note">${val(r.text) || ""}</p>
    <div class="ring-btns"><button class="btn-main" id="r-yes">出る</button><button class="btn-main" id="r-no">出ない</button></div></div>`, "ringwrap");
  Sound.fx("notify");
  const bell = setInterval(() => Sound.fx("notify"), 1800);
  const ans = await new Promise(res => { o.querySelector("#r-yes").onclick = () => res(true); o.querySelector("#r-no").onclick = () => res(false); });
  clearInterval(bell);
  Sound.fx("click");
  closeOverlay();
  if (r.id) G.flags["ring_" + r.id] = ans;
  if (!ans && r.voicemail) {
    G.mails.unshift({ from: r.from, subj: "留守番電話", text: val(r.voicemail), time: curClock(), vm: true, read: false });
    G.unread.mail++; updateBadge();
    toast(`留守電：${name.replace(/ /g, "")}`);
  }
  if (ans && r.fx) applyFx(val(r.fx));
  if (!ans && r.nofx) applyFx(val(r.nofx));
  return ans ? r.yes : r.no;
}

// ─── 6ちゃんねる ───
// ch6: { board, title, date: "2009/05/11(月)", time: "15:02", posts: ["本文", ...] }
const CH6_BOARD = { news: "ニュース速報板", seiji: "政治板" };
function ch6Id(seed) {
  let h = 2166136261 >>> 0;
  for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const a = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let s = "";
  for (let i = 0; i < 8; i++) { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; h >>>= 0; s += a[h % 64]; }
  return s;
}
function ch6HTML(th, upto) {
  const [hh, mm] = (th.time || "12:00").split(":").map(Number);
  return `<div class="ch6"><div class="ch6-head"><span class="ch6-logo">6ちゃんねる</span><span>${CH6_BOARD[th.board] || th.board}</span></div>
    <h3 class="ch6-title">${th.title}</h3>
    <dl>${th.posts.slice(0, upto).map((p, i) => {
      const t = hh * 60 + mm + Math.floor(i * (th.pace || 1.4));
      const ss = String((i * 17 + 7) % 60).padStart(2, "0");
      const nm = i === 0 && th.reporter ? `<b class="ch6-rep">${th.reporter}</b>` : `<b>名無しさん＠6周年</b>`;
      return `<dt>${i + 1} ：${nm}：${th.date} ${String(Math.floor(t / 60) % 24).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}:${ss} ID:${i === 0 && th.reporter ? "???0" : ch6Id(th.title + i)}</dt><dd>${esc(val(p)).replace(/&gt;&gt;(\d+)/g, '<span class="anc">&gt;&gt;$1</span>').replace(/\n/g, "<br>")}</dd>`;
    }).join("")}</dl></div>`;
}
// ニュース速報板の形：1は記者がソースの記事を貼る。2以降は「2げと」「1乙」などが続く
const CH6_REPORTER = ["そよ風φ ★", "かじきマグロ★", "ちゅんちゅんφ ★", "くるみ割りφ ★"];
const CH6_OPEN = ["2げと", "1乙", ">>1\n乙", "2なら日本復活", "ソースは？", "いちおつ"];
function pushCh6(th) {
  th = val(th);
  if (!th) return;
  if (typeof ch6Extra === "function") th = ch6Extra(th);
  const h = ch6Id(th.title).charCodeAt(0);
  const src = (G.media || []).find(a => !a.ed && ["tohto", "akatsuki"].includes(a.o)) || (G.media || []).find(a => !a.ed && MEDIA[a.o] && MEDIA[a.o].kind !== "weekly");
  const shift = p => String(p).replace(/>>(\d+)/g, (m, n) => ">>" + (+n === 0 ? 1 : +n + 2));
  const lead = th.board === "iwate" || !src ? null
    : `【ソース】${MEDIA[src.o].name}\n\n${src.s}\n\n（以下略）`;
  const posts = lead ? [lead, CH6_OPEN[h % CH6_OPEN.length], ...th.posts.map(p => shift(val(p)))] : th.posts.map(val);
  G.ch6.unshift({ ...th, posts, reporter: lead ? CH6_REPORTER[h % CH6_REPORTER.length] : null, read: false });
  G.unread.ch6++;
  updateBadge();
  Sound.fx("notify");
  toast(`6ちゃんねる：新しいスレッド「${th.title.replace(/^【.+?】/, "").slice(0, 18)}…」`);
}

// ─── FAX ───
// fax: { from, to, title, lines: [...], foot }
async function showFax(f) {
  f = val(f);
  $("dialog").hidden = true;
  setPortrait(null);
  G.faxes.unshift(f);
  const o = overlay(`<div class="faxwrap"><div class="fax-machine"></div><div class="fax-paper">
    <p class="fax-hd">${curClock()}　FROM：${f.from}${f.to ? `　TO：${f.to}` : ""}　P.1/1</p>
    <h4>${f.title}</h4>${f.lines.map(l => `<p>${esc(val(l))}</p>`).join("")}${f.foot ? `<p class="fax-ft">${f.foot}</p>` : ""}</div>
    <button class="btn-main">次へ</button></div>`, "faxov");
  Sound.fx("paper");
  await clickOnce(o.querySelector(".btn-main"));
  closeOverlay();
}

// ─── 秘書のメモ ───
async function showMemo(m) {
  m = val(m);
  $("dialog").hidden = true;
  setPortrait(null);
  const o = overlay(`<div class="memowrap"><div class="memo"><p>${esc(m.text || m).replace(/\n/g, "<br>")}</p><small>${m.sign || "間宮"}</small></div><p class="memo-tap">タップで閉じる</p></div>`, "clear memov");
  Sound.fx("paper");
  await new Promise(r => { o.onclick = () => { Sound.fx("click"); r(); }; });
  o.onclick = null;
  closeOverlay();
}

// ─── 社説の見比べ（民報と大和新聞）───
function pushEditorial(e) {
  e = val(e);
  if (!e) return;
  addArticles([{ o: "minpo", h: e.minpo, s: e.minpoS, ed: true }, { o: "yamato", h: e.yamato, s: e.yamatoS, ed: true }]);
  toast("民報と大和新聞が、社説で取り上げた");
}
function addArticles(list) {
  const date = (/(\d+月\d+日)/.exec($("dateplate").textContent || "") || [""])[0];
  const u = G.mediaUnread || (G.mediaUnread = {});
  list.forEach(a => { if (!MEDIA[a.o]) return; G.media.unshift({ o: a.o, h: val(a.h), s: val(a.s) || "", p: a.p || null, ed: !!a.ed, date }); u[a.o] = (u[a.o] || 0) + 1; });
  Sound.fx("notify");
  updateBadge();
}
// ─── 報道（選択肢の news）───
// news: [{ o: 社, h: 見出し, s: リード, p: 写真 }]。テレビは携帯のワンセグ、新聞と週刊誌は切り抜き帳に入る
function pushNews(list) {
  list = val(list);
  if (!list) return;
  addArticles(list);
  const a = list.find(x => MEDIA[x.o]);
  if (a) toast(`${MEDIA[a.o].kind === "tv" ? "ワンセグ" : "切り抜き"}：${MEDIA[a.o].name}「${val(a.h)}」`);
}

function setBadge(id, n) { const b = $(id); if (b) { b.hidden = !n; b.textContent = n; } }
function updateBadge() {
  const u = G.mediaUnread || {};
  const tv = Object.keys(MEDIA).filter(k => MEDIA[k].kind === "tv").reduce((a, k) => a + (u[k] || 0), 0);
  const paper = Object.keys(MEDIA).filter(k => MEDIA[k].kind !== "tv").reduce((a, k) => a + (u[k] ? 1 : 0), 0);
  setBadge("phone-badge", (G.unread.mail || 0) + (tv ? 1 : 0));
  setBadge("paper-badge", paper);
  setBadge("pc-badge", G.unread.ch6 || 0);
}

// ─── 記事の紙面（前作の形を使い回す）───
const mPhoto = (a, cls = "") => a.p ? `<div class="mp-photo ${cls}"><img src="img/${a.p}.jpg" alt="" onerror="this.parentNode.remove()"></div>` : "";
function outletList(o) { return G.media.filter(a => a.o === o); }
function mediaPage(o) {
  const M = MEDIA[o], list = outletList(o), top = list[0], rest = list.slice(1, 40);
  const older = rest.length ? `<h6 class="mp-old">これまでの記事</h6><ul class="mp-list">${rest.map(a => `<li><span>${a.date}</span>${a.ed ? "【社説】" : ""}${a.h}</li>`).join("")}</ul>` : "";
  if (!top) return `<div class="mp mp-${M.kind} mp-${o}"><header><b class="mp-name">${M.name}</b></header><p class="mp-none">まだ記事はありません</p></div>`;
  if (M.kind === "tv") return `<div class="mp mp-tv"><header><b class="mp-name">${M.name}</b><span>${M.en}</span></header>
    <div class="mp-screen">${mPhoto(top)}<div class="telop"><i>ニュース</i><b>${top.h}</b></div><span class="clock">${top.date}</span></div>
    <p class="mp-lede">${top.s}</p>${older}</div>`;
  if (M.kind === "tabloid") return `<div class="mp mp-tabloid"><header><b class="mp-name">${M.name}</b><span>${top.date}（夕刊）</span></header>
    <h2><span>${top.h}</span></h2>${mPhoto(top, "hot")}<p class="mp-lede">${top.s}</p>${older}</div>`;
  if (M.kind === "weekly") return `<div class="mp mp-weekly"><header><b class="mp-name">${M.name}</b><span>${top.date}発売号</span></header>
    <div class="nakazuri"><div class="nz-top">${mPhoto(top, "gray")}<h2>${top.h}</h2><p>${top.s}</p></div>
    ${rest.slice(0, 5).map((a, i) => `<div class="nz nz${i % 3}"><b>${a.h}</b></div>`).join("")}</div></div>`;
  return `<div class="mp mp-paper mp-${o}"><header><b class="mp-name">${M.name}</b><span class="mp-meta">${M.en}<br>${top.date}付　朝刊</span></header>
    ${top.ed ? `<p class="mp-edmark">社説</p>` : ""}<h2>${top.h}</h2>${mPhoto(top, "gray")}<p class="mp-lede">${top.s}</p>${older}</div>`;
}

// ─── 携帯：メールとワンセグ ───
let phoneTab = "mail";
function openPhone() { $("phone").hidden = false; Sound.fx("click"); renderPhone(); }
function renderPhone(open) {
  document.querySelectorAll(".flip-tabs button").forEach(b => b.classList.toggle("on", b.dataset.tab === phoneTab));
  $("phone-clock").textContent = curClock() || "";
  const body = $("phone-body");
  if (phoneTab === "tv") {
    const u = G.mediaUnread || (G.mediaUnread = {});
    Object.keys(MEDIA).filter(k => MEDIA[k].kind === "tv").forEach(k => u[k] = 0);
    updateBadge();
    const tv = G.media.filter(a => MEDIA[a.o].kind === "tv");
    if (!tv.length) { body.innerHTML = `<div class="k-1seg-off">ワンセグ<br><small>ニュースはまだありません</small></div>`; return; }
    const top = tv[0];
    body.innerHTML = `<div class="k-1seg"><div class="k-1seg-bar"><span>ワンセグ</span><span>${MEDIA[top.o].name}</span></div>
      <div class="mp-screen">${mPhoto(top)}<div class="telop"><i>ニュース</i><b>${top.h}</b></div><span class="clock">${top.date}</span></div>
      <p class="k-text" style="margin-top:6px">${top.s}</p>
      ${tv.length > 1 ? `<p class="k-meta" style="margin-top:10px">これまでのニュース</p>${tv.slice(1).map(a => `<p class="k-subj">${a.date}　${a.h}</p>`).join("")}` : ""}</div>`;
    return;
  }
  if (open !== undefined) {
    const m = G.mails[open];
    if (!m.read) { m.read = true; G.unread.mail = Math.max(0, G.unread.mail - 1); updateBadge(); }
    const c = CHARS[m.from];
    body.innerHTML = `<div class="k-head"><button id="k-back">◀ 戻る</button></div><div class="k-mail"><p class="k-meta">${m.time}<br>From：${c ? c.name : m.from}<br>Sub：${m.subj}</p><p class="k-text">${esc(m.text).replace(/\n/g, "<br>")}</p>
      ${m.sent ? `<p class="k-sent">送信：${esc(m.sent)}</p>` : ""}${m.answer ? `<p class="k-text k-ans">${esc(m.answer)}</p>` : ""}
      ${m.replies ? `<div class="k-replies">${m.replies.map((r, i) => `<button data-i="${i}">${r.t}</button>`).join("")}</div>` : ""}</div>`;
    $("k-back").onclick = () => renderPhone();
    body.querySelectorAll(".k-replies button").forEach(b => b.onclick = () => {
      const r = m.replies[+b.dataset.i];
      m.replies = null; m.sent = r.t.replace(/^「|」$/g, "");
      applyFx(val(r.fx)); if (r.set) Object.assign(G.flags, r.set);
      Sound.fx("click");
      if (r.reply) setTimeout(() => { m.answer = r.reply; Sound.fx("notify"); if (!$("phone").hidden) renderPhone(open); }, 1300);
      renderPhone(open);
    });
    return;
  }
  body.innerHTML = G.mails.length ? G.mails.map((m, i) => { const c = CHARS[m.from];
    return `<button class="k-row${m.read ? "" : " new"}" data-i="${i}"><span class="k-ico">${m.vm ? "☎" : "✉"}</span><span class="k-from">${c ? c.name : m.from}<small>${m.time}</small></span><span class="k-subj">${m.subj}${m.replies ? "　【返信待ち】" : ""}</span></button>`; }).join("")
    : `<p class="k-none">メールはありません</p>`;
  body.querySelectorAll(".k-row").forEach(b => b.onclick = () => renderPhone(+b.dataset.i));
}

// ─── 新聞：秘書がつくる切り抜き帳 ───
let scrapTab = "akatsuki";
function openScrap() { Sound.fx("paper"); renderScrap(); $("scrap").hidden = false; }
function renderScrap() {
  const u = G.mediaUnread || (G.mediaUnread = {});
  const papers = Object.keys(MEDIA).filter(k => MEDIA[k].kind !== "tv");
  if (!papers.includes(scrapTab)) scrapTab = papers[0];
  u[scrapTab] = 0; updateBadge();
  const el = $("scrap");
  el.innerHTML = `<div class="scrap-head"><b>切り抜き帳</b><small>2009年　小沢事務所</small><button class="scrap-close">✕</button></div>
    <div class="scrap-tabs">${papers.map(k => `<button data-k="${k}" class="${k === scrapTab ? "on" : ""}">${MEDIA[k].name}${u[k] ? "<i></i>" : ""}</button>`).join("")}</div>
    <div class="scrap-page"><div class="scrap-clip">${mediaPage(scrapTab)}</div><p class="scrap-note">切り抜き：間宮</p></div>`;
  el.scrollTop = 0;
  el.querySelectorAll(".scrap-tabs button").forEach(b => b.onclick = () => { scrapTab = b.dataset.k; Sound.fx("paper"); renderScrap(); });
  el.querySelector(".scrap-close").onclick = () => { el.hidden = true; Sound.fx("click"); };
}

// ─── パソコン：事務所のパソコンで6ちゃんねるを見る ───
let pcView = { board: null, th: null };
function openPC() { Sound.fx("click"); pcView = { board: null, th: null }; renderPC(); $("pc").hidden = false; }
function renderPC() {
  const el = $("pc");
  const clock = (/(\d+)時(\d+)分/.exec($("dateplate").textContent || "") || []).slice(1).join(":") || "";
  let url = "http://www.6ch.net/", title = "6ちゃんねる（掲示板）", body;
  if (pcView.th !== null) {
    const th = G.ch6[pcView.th];
    if (!th.read) { th.read = true; G.unread.ch6 = Math.max(0, G.unread.ch6 - 1); updateBadge(); }
    url = `http://news.6ch.net/test/read.cgi/${th.board}/12${String(4e8 + pcView.th * 7919 + th.title.length * 131).slice(0, 8)}/`;
    title = th.title;
    body = `<p class="pc-crumb"><a data-go="top">6ちゃんねる</a> ＞ <a data-go="board">${CH6_BOARD[th.board]}</a></p>${ch6HTML(th, 999)}` +
      (typeof CH6_MY !== "undefined" && !th.myPost ? `<div class="pc-post"><p>このスレッドに書き込む（名前：名無しさん＠6周年）</p>${CH6_MY.map((l, i) => `<button data-my="${i}">${l}</button>`).join("")}</div>` : "");
  } else if (pcView.board) {
    const list = G.ch6.map((t, i) => [t, i]).filter(([t]) => t.board === pcView.board);
    url = `http://news.6ch.net/${pcView.board}/`;
    title = CH6_BOARD[pcView.board];
    body = `<p class="pc-crumb"><a data-go="top">6ちゃんねる</a> ＞ ${CH6_BOARD[pcView.board]}</p><div class="pc-board"><h3>${CH6_BOARD[pcView.board]}</h3>
      ${list.length ? `<ol>${list.map(([t, i]) => `<li><a data-th="${i}">${t.title}（${t.posts.length}）</a>${t.read ? "" : `<span class="pc-new">新着</span>`}</li>`).join("")}</ol>` : `<p>スレッドはまだありません。</p>`}</div>`;
  } else {
    body = `<div class="pc-top"><h2>6ちゃんねる</h2><p class="pc-sub">いろんな話題の掲示板</p>
      <ul>${Object.entries(CH6_BOARD).map(([k, n]) => { const c = G.ch6.filter(t => t.board === k), nw = c.filter(t => !t.read).length;
        return `<li><a data-board="${k}">${n}</a>　<small>${c.length}スレッド</small>${nw ? `<span class="pc-new">新着${nw}</span>` : ""}</li>`; }).join("")}</ul>
      <p class="pc-foot">このページは、ゲーム内の架空の掲示板です。</p></div>`;
  }
  el.innerHTML = `<div class="xp-win"><div class="xp-title"><span class="xp-ico">e</span><span class="xp-tt">${title.replace(/<[^>]+>/g, "")} - インターネット ブラウザ</span><span class="xp-btns"><i>_</i><i>□</i><i class="xp-x">×</i></span></div>
    <div class="xp-menu">ファイル(F)　編集(E)　表示(V)　お気に入り(A)　ツール(T)　ヘルプ(H)</div>
    <div class="xp-bar"><button class="xp-back">◀ 戻る</button><span class="xp-addr"><small>アドレス(D)</small><b>${url}</b></span><span class="xp-go">移動</span></div>
    <div class="xp-page">${body}</div>
    <div class="xp-status"><span>ページが表示されました</span><span>インターネット</span></div></div>
    <div class="xp-task"><span class="xp-start">メニュー</span><span class="xp-tab">${title.replace(/<[^>]+>/g, "").slice(0, 12)}…</span><span class="xp-clock">${clock}</span></div>`;
  el.querySelector(".xp-x").onclick = () => { el.hidden = true; Sound.fx("click"); };
  el.querySelector(".xp-back").onclick = () => { if (pcView.th !== null) pcView.th = null; else pcView.board = null; Sound.fx("tick"); renderPC(); };
  el.querySelectorAll("[data-board]").forEach(a => a.onclick = () => { pcView.board = a.dataset.board; Sound.fx("tick"); renderPC(); });
  el.querySelectorAll("[data-my]").forEach(b => b.onclick = () => {
    const th = G.ch6[pcView.th]; if (!th || th.myPost) return;
    th.myPost = true; th.posts = [...th.posts, CH6_MY[+b.dataset.my]];
    Sound.fx("click"); renderPC();
    setTimeout(() => { th.posts = [...th.posts, `>>${th.posts.length}\n${CH6_REPLY[Math.floor(Math.random() * CH6_REPLY.length)]}`]; if (!$("pc").hidden && pcView.th !== null) { renderPC(); const pg = $("pc").querySelector(".xp-page"); if (pg) pg.scrollTop = pg.scrollHeight; } }, 2500);
  });
  el.querySelectorAll("[data-th]").forEach(a => a.onclick = () => { pcView.th = +a.dataset.th; Sound.fx("tick"); renderPC(); el.querySelector(".xp-page").scrollTop = 0; });
  el.querySelectorAll("[data-go]").forEach(a => a.onclick = () => { if (a.dataset.go === "top") pcView = { board: null, th: null }; else pcView.th = null; Sound.fx("tick"); renderPC(); });
}

// ─── 事典 ───
function showTerm(w) {
  document.querySelectorAll(".popup").forEach(p => p.remove());
  const p = document.createElement("div");
  p.className = "popup";
  p.innerHTML = `<b>${w}</b>${DICT[w]}<div style="text-align:right;margin-top:8px;color:#b8913f">閉じる</div>`;
  p.onclick = () => p.remove();
  $("app").appendChild(p);
}
// ─── 約束（systems.js の PROMISES）───
const PROMISE_LABEL = { open: "まだ果たしていない", kept: "果たした", broken: "破った" };
function promiseRows(list) {
  return list.map(x => { const c = x.p.to ? CHARS[x.p.to] : null;
    return `<div class="promise ${x.status}"><b>${c ? c.name : (x.p.toName || "国民")}</b><p>${pval(x.p.text, G)}</p><small>${PROMISE_LABEL[x.status]}</small></div>`; }).join("");
}
function promiseBody() {
  const list = G ? promiseList(G) : [];
  if (!list.length) return `<p class="dnote">誰かと約束を交わすと、ここに記録されます。</p>`;
  return ["open", "kept", "broken"].map(st => { const l = list.filter(x => x.status === st);
    return l.length ? `<h4 class="dgrp">${PROMISE_LABEL[st]}（${l.length}件）</h4>${promiseRows(l)}` : ""; }).join("");
}
function notePromises() {
  const seen = G.flags.promSeen || (G.flags.promSeen = []);
  for (const x of promiseList(G)) if (!seen.includes(x.id)) { seen.push(x.id); toast(`約束：${(x.p.to && CHARS[x.p.to] ? CHARS[x.p.to].name.replace(/ /g, "") : x.p.toName || "国民")}と（事典に記録）`, "up"); }
}

let dictTab = "people";
function seeChar(k) { if (G && CHARS[k] && PROFILES[k] && !G.seenChars.includes(k)) G.seenChars.push(k); }
function dictBody() {
  if (dictTab === "terms") {
    const terms = G ? G.seenTerms : [];
    return `<dl>${terms.length ? terms.map(w => `<dt>${w}</dt><dd>${DICT[w]}</dd>`).join("") : "<dd>文章中の黄色い言葉をタップすると、ここに記録されます。</dd>"}</dl>`;
  }
  if (dictTab === "power") return typeof powerBody === "function" ? powerBody(G) : "";
  if (dictTab === "promise") return promiseBody();
  if (dictTab === "memo") return typeof memoBody === "function" ? memoBody(G) : "";
  const seen = ["ozawa", ...((G && G.seenChars) || []).filter(k => k !== "ozawa")];
  return PROFILE_GROUPS.map(g => {
    const ks = seen.filter(k => PROFILES[k] && PROFILES[k].group === g);
    if (!ks.length) return "";
    return `<h4 class="dgrp">${g}</h4>` + ks.map(k => { const c = CHARS[k];
      return `<div class="person">${c.img ? `<img src="img/${c.img}.jpg" alt="" onerror="this.outerHTML='<span class=&quot;noimg&quot;>${c.name.slice(0, 1)}</span>'">` : `<span class="noimg">${c.name.slice(0, 1)}</span>`}<div><b>${c.name}</b><small>${val(c.role) || ""}</small><p>${val(PROFILES[k].text)}</p></div></div>`; }).join("");
  }).join("") + `<p class="dnote">会った人物が、ここに追加されていきます。実在の人物の経歴は、2009年5月時点の公の記録にもとづきます。</p>`;
}
function openDict() {
  const d = $("dict");
  d.innerHTML = `<div class="dtabs">${[["people", "人物"], ["power", "勢力図"], ["memo", "貸し借り"], ["promise", "約束"], ["terms", "用語"]].map(([k, l]) =>
    `<button data-t="${k}" class="${dictTab === k ? "on" : ""}">${l}</button>`).join("")}<button class="close" aria-label="閉じる">✕</button></div><div class="dbody">${dictBody()}</div>`;
  d.hidden = false;
  d.scrollTop = 0;
  d.querySelectorAll(".dtabs button[data-t]").forEach(b => b.onclick = () => { dictTab = b.dataset.t; Sound.fx("tick"); openDict(); });
  d.querySelector(".close").onclick = () => { d.hidden = true; };
}

// ─── 新聞（PAPERS[id](G) が紙面の中身を返す）───
function paperHTML(d) {
  const s = G.stats;
  const prev = G.history.length ? G.history[G.history.length - 1].sup : G.startSup;
  const diff = s.sup - prev;
  const log = d.doseki ? plannerLog(d.doseki) : null;
  const briefs = (d.briefs || []).filter(Boolean);
  return `<div class="paper-wrap"><article class="paper">
    <header class="masthead"><div class="ptitle">暁新報</div>
      <div class="meta"><span class="ed">AKATSUKI SHIMPO ・ 東京本社 ・ 14版</span><span class="dt">${d.date}</span><span class="no">第${(d.no || 47210).toLocaleString()}号　日刊</span></div></header>
    <div class="lead"><div>${d.photo ? `<div class="photo"><img src="img/${d.photo}.jpg" alt=""></div><p class="cap">${d.cap || ""}</p>` : ""}
      ${d.kick ? `<p class="kick">${d.kick}</p>` : ""}
      <div class="body">${(d.body || []).map(p => `<p>${p}</p>`).join("")}</div></div>
      <h1 class="hl">${d.hl}${d.hlSub ? `<small>${d.hlSub}</small>` : ""}</h1></div>
    <hr>
    <div class="poll"><h5><span>暁新報 世論調査</span><span>${d.pollDate || ""}</span></h5>
      <div><span class="num">${s.sup}<span>%</span></span><span class="diff">${d.pollLabel || "民主党の支持率"}（前回比 ${diff >= 0 ? "+" : ""}${diff}）</span></div>
      <div class="bar"><i style="width:${s.sup}%"></i></div>
      <p class="note">全国の有権者${(d.pollN || 1052).toLocaleString()}人に電話で調査</p></div>
    <hr>
    <div class="briefs">${briefs.map((b, i) => `<div class="brief${briefs.length % 2 && i === briefs.length - 1 ? " wide" : ""}"><h6>${b[0]}</h6><p>${b[1]}</p></div>`).join("")}</div>
    ${log && Object.keys(log).length ? `<hr><div class="doseki"><h6>${d.dosekiLabel || "小沢氏の動静"}</h6>${Object.entries(log).map(([dd, ls]) => `<p>${dd ? `<span class="d">【${dd}】</span>` : ""}${ls.join("")}</p>`).join("")}</div>` : ""}
    <hr>
    <div class="column"><div class="nm">暁鐘</div><p>${d.column || ""}</p></div>
    <p class="disc">この紙面はゲーム内の架空の新聞です。史実をもとにしたフィクションを含みます。</p>
  </article></div>`;
}
async function showPaper(id) {
  $("dialog").hidden = true;
  setPortrait(null);
  Sound.fx("paper");
  const o = overlay(paperHTML(PAPERS[id](G)) + `<button class="btn-main paper-next">次へ</button>`);
  await clickOnce(o.querySelector(".paper-next"));
  closeOverlay();
}

// ─── 採決・票読み ───
// vote: { id, title, house, need, okText, ngText, blocs: G => [{ name, seats, yes }] }
async function showVote(v) {
  $("dialog").hidden = true;
  setPortrait(null);
  const blocs = v.blocs(G).filter(b => b.seats > 0);
  let yes = 0;
  const rows = blocs.map(b => {
    const y = b.yes === true ? b.seats : b.yes === false ? 0 : Math.max(0, Math.min(b.seats, Math.round(b.yes)));
    yes += y;
    return { ...b, y };
  });
  const total = v.total || blocs.reduce((a, b) => a + b.seats, 0);
  const no = blocs.reduce((a, b) => a + b.seats, 0) - yes;
  const need = val(v.need) || Math.floor(total / 2) + 1;
  const passed = yes >= need;
  G.votes[v.id] = { yes, no, need, passed };
  const o = overlay(`<div class="tally"><p class="kicker">${val(v.house) || ""}</p><h3>${val(v.title)}</h3>
    <div class="trows">${rows.map(r => `<div class="trow"><span class="tn">${r.name}</span><span class="tb"><i style="width:${r.y / r.seats * 100}%"></i></span><span class="tv">${r.y}<small>/${r.seats}</small></span></div>`).join("")}</div>
    <div class="ttotal"><div><small>${v.yesLabel || "賛成"}</small><b id="ty">0</b></div><div><small>${v.noLabel || "反対"}</small><b id="tno">0</b></div><div><small>必要</small><b>${need}</b></div></div>
    <div class="tstamp ${passed ? "ok" : "ng"}" hidden>${passed ? (val(v.okText) || "可決") : (val(v.ngText) || "否決")}</div>
    <button class="btn-main" hidden>次へ</button></div>`);
  Sound.fx("tick");
  for (let i = 1; i <= 30; i++) {
    o.querySelector("#ty").textContent = Math.round(yes * i / 30);
    o.querySelector("#tno").textContent = Math.round(no * i / 30);
    await sleep(45);
  }
  await sleep(300);
  o.querySelector(".tstamp").hidden = false; Sound.fx("stamp");
  if (passed) setTimeout(() => Sound.fx("applause", 2.5), 300);
  const b = o.querySelector(".btn-main"); b.hidden = false;
  await clickOnce(b);
  closeOverlay();
}

// ─── いくつかを選ぶ（n人を選ぶなど）───
async function showPick(p) {
  $("dialog").hidden = true;
  setPortrait(null);
  const chosen = new Set();
  const o = overlay(`<div class="planner pick"><h3>${val(p.title)}</h3><p class="lead">${val(p.lead) || ""}</p><p class="left">あと <b id="pleft">${p.n}</b> 人</p>
    ${p.items.map(it => `<button class="opt" data-id="${it.id}">${it.t}<small>${it.sub || ""}</small></button>`).join("")}
    <button class="btn-main" disabled>この${p.n}人に会う</button></div>`);
  const go = o.querySelector(".btn-main");
  o.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    const id = b.dataset.id;
    if (chosen.has(id)) chosen.delete(id); else if (chosen.size < p.n) chosen.add(id); else return;
    b.classList.toggle("on", chosen.has(id)); Sound.fx("tick");
    o.querySelector("#pleft").textContent = p.n - chosen.size;
    go.disabled = chosen.size !== p.n;
  });
  await new Promise(r => { go.onclick = () => { Sound.fx("stamp"); r(); }; });
  G.picks[p.id] = [...chosen];
  closeOverlay();
}

// ─── 配分 ───
async function showAllocate(a) {
  $("dialog").hidden = true;
  setPortrait(null);
  const vals = {};
  a.items.forEach(it => vals[it.key] = it.start || 0);
  const used = () => Object.values(vals).reduce((x, y) => x + y, 0);
  const o = overlay(`<div class="alloc"><h3>${val(a.title)}</h3><p class="lead">${val(a.lead) || ""}</p>
    <p class="left">残り <b id="aleft"></b> / ${a.points}</p>
    ${a.items.map(it => `<div class="arow" data-k="${it.key}"><div class="al"><b>${it.label}</b><small>${it.sub || ""}</small></div>
      <button class="am">−</button><span class="av"></span><button class="ap">＋</button></div>`).join("")}
    <button class="btn-main" disabled>この配分で決める</button></div>`);
  const draw = () => {
    o.querySelector("#aleft").textContent = a.points - used();
    o.querySelectorAll(".arow").forEach(r => { const v = vals[r.dataset.k]; r.querySelector(".av").innerHTML = "■".repeat(v) + `<span>${"□".repeat(Math.max(0, 5 - v))}</span>`; });
    o.querySelector(".btn-main").disabled = used() !== a.points;
  };
  o.querySelectorAll(".arow").forEach(r => {
    r.querySelector(".ap").onclick = () => { if (used() < a.points && vals[r.dataset.k] < 5) { vals[r.dataset.k]++; Sound.fx("tick"); draw(); } };
    r.querySelector(".am").onclick = () => { if (vals[r.dataset.k] > 0) { vals[r.dataset.k]--; Sound.fx("tick"); draw(); } };
  });
  draw();
  await new Promise(r => { o.querySelector(".btn-main").onclick = () => { Sound.fx("stamp"); r(); }; });
  G.alloc[a.id] = { ...vals };
  closeOverlay();
}

// ─── 結果を1行ずつ発表する（選挙、代表選など）───
async function showResults(rs) {
  $("dialog").hidden = true;
  setPortrait(null);
  const rows = rs.rows(G);
  const o = overlay(`<div class="results"><p class="kicker">${val(rs.sub) || ""}</p><h3>${val(rs.title)}</h3><div class="rrows"></div><p class="rfoot" hidden>${val(rs.foot) || ""}</p><button class="btn-main" hidden>次へ</button></div>`);
  const box = o.querySelector(".rrows");
  for (const [label, value, good] of rows) {
    await sleep(700);
    const el = document.createElement("div");
    el.className = "rrow " + (good === true ? "good" : good === false ? "bad" : "");
    el.innerHTML = `<span>${label}</span><b>${value}</b>`;
    box.appendChild(el);
    Sound.fx(good === false ? "tick" : "stamp");
  }
  await sleep(500);
  o.querySelector(".rfoot").hidden = !val(rs.foot);
  const b = o.querySelector(".btn-main"); b.hidden = false;
  await clickOnce(b);
  closeOverlay();
}

// ─── ターンのまとめ ───
async function showSummary(sm) {
  const te = turnEnd(G, sm.turn);
  te.leaks.forEach(l => { pushNews(l.s.news(G)); applyFx(l.s.fx); });
  if (te.leaks.length) { Sound.fx("notify"); toast(`表に出ていなかった取引が、週刊誌に漏れた`, "down"); }
  renderHud();
  G.history.push({ turn: sm.turn, sup: G.stats.sup });
  Sound.play("title");
  const s = G.stats;
  const rels = Object.entries(G.rel).filter(([, v]) => v).sort((a, b) => b[1] - a[1]);
  const relName = k => CHARS[k] ? CHARS[k].name : k;
  const f = G.hidden.front;
  const tone = f >= 13 ? "永田町は、小沢一郎がふたたび表に出てくるのではないかと身構えている。" : f <= 7 ? "小沢一郎は表から姿を消した。だが、永田町の誰もが、その影の濃さを知っている。" : "小沢一郎が表に立つのか、裏に回るのか。永田町はまだ測りかねている。";
  const o = overlay(`<div class="summary"><h3>${sm.title || `ターン${sm.turn}　終了`}</h3><p>${val(sm.note) || tone}</p>
    <table>${Object.entries(STAT_LABEL).map(([k, l]) => `<tr><td>${l}</td><td>${s[k]}${STAT_UNIT[k]}</td></tr>`).join("")}</table>
    ${supChart()}
    ${te.leaks.length ? `<h3 style="font-size:16px;margin-top:22px">漏れた話</h3><p>${te.leaks.map(l => val(l.s.news)[0].h).join("<br>")}</p>` : ""}
    ${te.promises.length ? `<h3 style="font-size:16px;margin-top:22px">約束</h3>${promiseRows(te.promises)}` : ""}
    ${G.laws && G.laws.length ? `<h3 style="font-size:16px;margin-top:22px">成立した法律</h3><p>${G.laws.join("<br>")}</p>` : ""}
    ${te.econ ? `<h3 style="font-size:16px;margin-top:22px">経済指標</h3>${econTable(G)}` : ""}
    ${rels.length ? `<h3 style="font-size:16px;margin-top:22px">関係</h3><table>${rels.map(([k, v]) => `<tr><td>${relName(k)}</td><td style="color:${v > 0 ? "#8fbf88" : "#d06a60"}">${v > 0 ? "▲" : "▼"} ${Math.abs(v)}</td></tr>`).join("")}</table>` : ""}
    <button class="btn-main" id="to-next">${sm.next ? "次のターンへ" : "タイトルへ"}</button></div>`);
  await clickOnce(o.querySelector("#to-next"));
  closeOverlay();
  if (!sm.next) { store.del(SAVE_KEY); showTitle(); }
}
function supChart() {
  const h = [{ turn: 0, sup: G.startSup }, ...G.history];
  return `<h3 style="font-size:16px;margin-top:22px">世論の推移</h3><div class="schart">${h.map(x =>
    `<div class="sc"><i style="height:${x.sup}%"></i><span>${x.sup}</span><small>${x.turn ? "T" + x.turn : "開始"}</small></div>`).join("")}</div>`;
}

// ─── エンディング ───
// ENDINGS[id](G) => { kicker, title, img, text: [段落], after: [{ title, text }], verdict: [段落], history: "史実との比較" }
async function showEnding(id) {
  const e = ENDINGS[id](G);
  $("dialog").hidden = true; $("hud").hidden = true; $("dock").hidden = true; $("dateplate").hidden = true;
  setPortrait(null);
  Sound.play(e.bgm || "title");
  let o = overlay(`<div class="event" style="background-image:url(img/${e.img}.jpg)"><div class="cap"><p class="kicker" style="color:#e5c983;font-family:var(--gothic);font-size:12px;letter-spacing:.3em">${e.kicker || "エンディング"}</p><h2 style="font-size:28px;margin:6px 0 12px">${e.title}</h2>${e.text.map(p => `<p style="margin-bottom:.6em">${p}</p>`).join("")}</div><button class="btn-main">次へ</button></div>`);
  await clickOnce(o.querySelector(".btn-main"));
  if (e.after && e.after.length) {
    o = overlay(`<div class="summary epilogue"><p class="kicker" style="color:#e5c983;font-size:12px;letter-spacing:.3em">その後</p>
      ${e.after.map(c => `<div class="epi"><div><b>${c.title}</b><p>${c.text}</p></div></div>`).join("")}
      <button class="btn-main" id="to-verdict">後世の評価へ</button></div>`);
    await clickOnce(o.querySelector("#to-verdict"));
  }
  o = overlay(`<div class="summary verdict"><p class="kicker" style="color:#e5c983;font-size:12px;letter-spacing:.3em">後世の評価</p>
    <h3>小沢一郎</h3><p>${e.span || "2009年5月11日〜2010年9月14日"}</p>
    <div class="vtext">${e.verdict.map(p => `<p>${p}</p>`).join("")}<p class="vsig">──『平成政治史』（2041年刊、架空の書物）より</p></div>
    ${e.history ? `<h3 style="font-size:16px;margin-top:22px">史実では</h3><p>${e.history}</p>` : ""}
    ${typeof timelineHTML === "function" ? timelineHTML(G) : ""}
    ${supChart()}
    ${promiseList(G).length ? `<h3 style="font-size:16px;margin-top:22px">約束</h3><p>果たした ${promiseCount(G, "kept")}件　／　破った ${promiseCount(G, "broken")}件　／　果たせなかった ${promiseCount(G, "open")}件</p>` : ""}
    <h3 style="font-size:16px;margin-top:22px">成立した法律</h3><p>${G.laws && G.laws.length ? G.laws.join("<br>") : "なし"}</p>
    ${G.econ && G.econ.cur ? `<h3 style="font-size:16px;margin-top:22px">経済指標</h3>${econTable(G)}` : ""}
    <h3 style="font-size:16px;margin-top:22px">最後の数字</h3>
    <table>${Object.entries(STAT_LABEL).map(([k, l]) => `<tr><td>${l}</td><td>${G.stats[k]}${STAT_UNIT[k]}</td></tr>`).join("")}</table>
    <p class="end-credit">制作：よもぎ参謀（<a href="https://x.com/yomogisanbo" target="_blank" rel="noopener">@yomogisanbo</a>）</p>
    <button class="btn-main share" id="to-share">結果をシェアする</button>
    <button class="btn-main" id="to-title">タイトルへ</button></div>`);
  const seen = JSON.parse(store.get(ENDS_KEY) || "[]");
  if (!seen.includes(id)) { seen.push(id); store.set(ENDS_KEY, JSON.stringify(seen)); }
  const einfo = JSON.parse(store.get(ENDINFO_KEY) || "{}");
  // 一覧から読み返せるように、本文もとっておく（最後にたどり着いたときのもの）
  einfo[id] = { title: e.title, img: e.img, kicker: e.kicker, text: e.text, after: e.after, verdict: e.verdict, history: e.history, span: e.span,
    stats: { ...G.stats }, prom: promiseList(G).length ? [promiseCount(G, "kept"), promiseCount(G, "broken"), promiseCount(G, "open")] : null };
  store.set(ENDINFO_KEY, JSON.stringify(einfo));
  saveRead(); setSkip(false);
  store.del(SAVE_KEY);
  o.querySelector("#to-share").onclick = (ev) => { ev.stopPropagation(); Sound.fx("click"); shareResult(e); };
  await new Promise(r => { o.querySelector("#to-title").onclick = r; });
  showTitle();
  return "__end";
}

// ─── 実行 ───
async function runScene(name) {
  const steps = STORY[name];
  if (!steps) { console.error("no scene", name); return null; }
  for (const [si, st] of steps.entries()) {
    if (st.when && !st.when(G)) continue;
    if (st.chapter) await showChapter(val(st.chapter));
    if (st.bg) setBg(val(st.bg));
    if (st.bgm) Sound.play(val(st.bgm));
    if (st.date) { const d = $("dateplate"); d.textContent = val(st.date); d.hidden = false; }
    if (st.event) await showEvent(val(st.event));
    if (st.sfx && !st.event) Sound.fx(st.sfx);
    if (st.run) st.run(G);
    if (st.set) Object.assign(G.flags, val(st.set));
    if (st.fx && !st.choice) applyFx(val(st.fx));
    if (st.mail) pushMail(st.mail);
    if (st.news && !st.choice) pushNews(st.news);
    if (st.fax) await showFax(st.fax);
    if (st.memo) await showMemo(st.memo);
    if (st.ch6) pushCh6(st.ch6);
    if (st.editorial) pushEditorial(st.editorial);
    if (st.ring) { const n = await showRing(st.ring); if (n) { let m = n; while (m) m = await runScene(m); } }
    if (st.t !== undefined && !st.choice) { curKey = name + ":" + si; await say(val(st.who) || null, st.t); }
    if (st.me) { curKey = name + ":" + si + "m"; await say("ozawa", st.me); }
    if (st.choice) {
      setSkip(false); saveRead();
      const o = await choose(st);
      if (o.timeout) {
        const to = st.timeout || {};
        if (to.news) pushNews(to.news);
        applyFx(val(to.fx));
        if (to.set) Object.assign(G.flags, to.set);
        if (to.t) await say(null, to.t);
        if (to.go) return to.go;
      } else {
        if (o.run) o.run(G);
        if (o.news) pushNews(o.news);
        applyFx(val(o.fx));
        if (o.set) Object.assign(G.flags, val(o.set));
        notePromises();
        if (o.go) return val(o.go);
      }
    }
    if (st.planner) await runPlanner(st.planner);
    if (st.call) { let n = val(st.call); while (n) n = await runScene(n); }
    if (st.vote) await showVote(st.vote);
    if (st.allocate) await showAllocate(st.allocate);
    if (st.pick) await showPick(val(st.pick));
    if (st.results) await showResults(st.results);
    if (st.paper) await showPaper(st.paper);
    if (st.summary) await showSummary(st.summary);
    if (st.ending) return await showEnding(val(st.ending));
    if (st.if) { if (st.if(G)) return val(st.then); else if (st.else) return val(st.else); }
    if (st.go) return val(st.go);
  }
  return null;
}

const TURN_MONTH = ["", "2009年5月", "2009年6月〜7月", "2009年8月", "2009年9月", "2009年10月〜11月", "2009年12月", "2010年1月〜2月", "2010年3月〜5月", "2010年6月〜7月", "2010年8月〜9月"];
function loadGame(d) {
  G = Object.assign(newGame(), JSON.parse(JSON.stringify(d.G)));
  G.hidden = Object.assign(newGame().hidden, d.G.hidden);
  G.unread = Object.assign(newGame().unread, d.G.unread);
  play(d.scene);
}
async function play(from) {
  $("hud").hidden = false; $("dock").hidden = false;
  renderHud(); updateBadge();
  let next = from;
  while (next && next !== "__end") {
    store.set(SAVE_KEY, JSON.stringify({ scene: next, G }));
    const tm = /^t(\d+)_start$/.exec(next);
    if (tm) {
      const turns = JSON.parse(store.get(TURNS_KEY) || "{}");
      turns[tm[1]] = { scene: next, G };
      store.set(TURNS_KEY, JSON.stringify(turns));
    }
    saveRead();
    next = await runScene(next);
  }
}

function showTitle() {
  $("hud").hidden = true; $("dock").hidden = true; $("dialog").hidden = true; $("dateplate").hidden = true;
  setPortrait(null);
  const saved = store.get(SAVE_KEY);
  const turns = JSON.parse(store.get(TURNS_KEY) || "{}");
  const seenN = JSON.parse(store.get(ENDS_KEY) || "[]").length;
  setSkip(false);
  const o = overlay(`<div class="title-screen" style="background-image:url(img/title.jpg)">
    <h1 class="title-logo">剛腕<span class="title-genre">― 小沢一郎 2009 ―</span></h1>
    <p class="title-sub">政治ノベルゲーム</p>
    <button class="btn-main" id="t-new">はじめから</button>
    ${saved ? '<button class="btn-main" id="t-cont">つづきから</button>' : ""}
    <button class="btn-main t-small" id="t-timer">制限時間：${OPTS.timer ? "あり" : "なし"}</button>
    ${Object.keys(turns).length ? '<button class="btn-main t-small" id="t-turn">ターンを選んで始める</button>' : ""}
    <button class="btn-main t-small" id="t-ends">エンディング一覧　${seenN} / ${Object.keys(ENDINGS).length}</button>
    <p class="title-note">この作品は史実をもとにしたフィクションです。<br>史実と異なる展開、発言、出来事が含まれます。<br>報道機関と一部の人物は架空です。</p>
    <p class="title-credit">制作：よもぎ参謀（<a href="https://x.com/yomogisanbo" target="_blank" rel="noopener" id="t-credit">@yomogisanbo</a>）</p></div>`);
  const start = (fromSave, e) => {
    if (e) e.stopPropagation();
    Sound.init(); Sound.fx("stamp");
    closeOverlay();
    if (fromSave) loadGame(JSON.parse(saved));
    else { G = newGame(); play("start"); }
  };
  o.querySelector("#t-new").onclick = (e) => start(false, e);
  const c = o.querySelector("#t-cont"); if (c) c.onclick = (e) => start(true, e);
  const tt = o.querySelector("#t-turn"); if (tt) tt.onclick = (e) => { e.stopPropagation(); Sound.init(); Sound.fx("click"); showTurnSelect(); };
  { const cr = o.querySelector("#t-credit"); if (cr) cr.onclick = (e) => e.stopPropagation(); }
  o.querySelector("#t-ends").onclick = (e) => { e.stopPropagation(); Sound.init(); Sound.fx("click"); showGallery(); };
  o.querySelector("#t-timer").onclick = (e) => {
    e.stopPropagation(); OPTS.timer = !OPTS.timer; store.set(OPT_KEY, JSON.stringify(OPTS));
    e.target.textContent = `制限時間：${OPTS.timer ? "あり" : "なし"}`;
  };
  o.querySelector(".title-screen").addEventListener("click", () => { Sound.init(); Sound.play("title"); }, { once: true });
}

function showTurnSelect() {
  const turns = JSON.parse(store.get(TURNS_KEY) || "{}");
  const o = overlay(`<div class="summary gallery"><h3>ターンを選んで始める</h3>
    <p class="g-note">前に遊んだときの、各ターンの始まりの状態から再開します。</p>
    ${Object.keys(turns).map(Number).sort((a, b) => a - b).map(n => `<button class="turn-row" data-n="${n}"><b>ターン${n}</b><span>${TURN_MONTH[n] || ""}</span><span>世論 ${turns[n].G.stats.sup}%</span></button>`).join("")}
    <button class="btn-main" id="g-back">もどる</button></div>`);
  o.querySelectorAll(".turn-row").forEach(b => b.onclick = () => { Sound.fx("stamp"); closeOverlay(); loadGame(turns[b.dataset.n]); });
  o.querySelector("#g-back").onclick = () => { Sound.fx("click"); showTitle(); };
}

function showGallery() {
  const seen = JSON.parse(store.get(ENDS_KEY) || "[]");
  const info = JSON.parse(store.get(ENDINFO_KEY) || "{}");
  const ids = Object.keys(ENDINGS);
  const o = overlay(`<div class="summary gallery"><h3>エンディング一覧</h3>
    <p class="g-note">${seen.length} / ${ids.length}</p>
    <div class="g-grid">${ids.map((id, i) => {
      if (!seen.includes(id)) return `<div class="g-cell lock"><i>？</i><small>${String(i + 1).padStart(2, "0")}</small></div>`;
      const f = info[id] || {};
      return `<button class="g-cell" data-id="${id}" style="background-image:url(img/${f.img || "title"}.jpg)"><small>${String(i + 1).padStart(2, "0")}</small><b>${f.title || "記録あり"}</b></button>`;
    }).join("")}</div>
    <button class="btn-main" id="g-back">もどる</button></div>`);
  o.querySelector("#g-back").onclick = () => { Sound.fx("click"); showTitle(); };
  o.querySelectorAll(".g-cell[data-id]").forEach(b => b.onclick = () => { Sound.fx("click"); replayEnding(b.dataset.id, info[b.dataset.id] || {}); });
}
// 一覧から、たどり着いたエンディングを読み返す
async function replayEnding(id, f) {
  // 本文をとっておく前の記録は、標準の本文で見せる
  if (!f.text) { const saved = G; try { G = newGame(); f = { ...ENDINGS[id](G), ...f, text: ENDINGS[id](G).text }; } catch (e) {} G = saved; }
  Sound.play("title");
  let o = overlay(`<div class="event" style="background-image:url(img/${f.img || "title"}.jpg)"><div class="cap"><p class="kicker" style="color:#e5c983;font-family:var(--gothic);font-size:12px;letter-spacing:.3em">${f.kicker || "エンディング"}</p><h2 style="font-size:28px;margin:6px 0 12px">${f.title || ""}</h2>${(f.text || ["もう一度このエンディングにたどり着くと、本文を読み返せるようになります。"]).filter(Boolean).map(p => `<p style="margin-bottom:.6em">${p}</p>`).join("")}</div><button class="btn-main">次へ</button></div>`);
  await clickOnce(o.querySelector(".btn-main"));
  if (f.after && f.after.length) {
    o = overlay(`<div class="summary epilogue"><p class="kicker" style="color:#e5c983;font-size:12px;letter-spacing:.3em">その後</p>
      ${f.after.map(c => `<div class="epi"><div><b>${c.title}</b><p>${c.text}</p></div></div>`).join("")}
      <button class="btn-main">後世の評価へ</button></div>`);
    await clickOnce(o.querySelector(".btn-main"));
  }
  if (f.verdict) {
    o = overlay(`<div class="summary verdict"><p class="kicker" style="color:#e5c983;font-size:12px;letter-spacing:.3em">後世の評価</p>
      <h3>小沢一郎</h3><p>${f.span || "2009年5月11日〜2010年9月14日"}</p>
      <div class="vtext">${f.verdict.map(p => `<p>${p}</p>`).join("")}<p class="vsig">──『平成政治史』（2041年刊、架空の書物）より</p></div>
      ${f.history ? `<h3 style="font-size:16px;margin-top:22px">史実では</h3><p>${f.history}</p>` : ""}
      ${f.prom ? `<h3 style="font-size:16px;margin-top:22px">約束</h3><p>果たした ${f.prom[0]}件　／　破った ${f.prom[1]}件　／　果たせなかった ${f.prom[2]}件</p>` : ""}
      ${f.stats ? `<h3 style="font-size:16px;margin-top:22px">最後の数字</h3><table>${Object.entries(STAT_LABEL).map(([k, l]) => `<tr><td>${l}</td><td>${f.stats[k]}${STAT_UNIT[k]}</td></tr>`).join("")}</table>` : ""}
      <button class="btn-main">一覧へもどる</button></div>`);
    await clickOnce(o.querySelector(".btn-main"));
  }
  showGallery();
}

// ─── 結果のシェア（作品名と結末の名前だけ。架空の人名や紙名は入れない）───
const GAME_URL = "https://yomogisanbo.github.io/gouwan/";
function shareText(e) { return `『剛腕 ―小沢一郎 2009―』\nたどり着いた結末：${e.title}\n${e.share || ""}\n#剛腕2009`.trim(); }
function shareResult(e) {
  const text = shareText(e);
  const url = GAME_URL || location.href.split("#")[0].split("?")[0];
  const intent = "https://x.com/intent/post?text=" + encodeURIComponent(text) + "&url=" + encodeURIComponent(url);
  const box = document.createElement("div");
  box.className = "share-sheet";
  box.innerHTML = `<div class="share-in"><p class="share-text">${esc(text).replace(/\n/g, "<br>")}</p>
    <button class="btn-main share" id="sh-x">Xに投稿する</button>
    <button class="btn-main" id="sh-copy">文をコピーする</button>
    <button class="btn-main" id="sh-close">とじる</button></div>`;
  $("overlay").appendChild(box);
  box.addEventListener("click", ev => ev.stopPropagation());
  box.querySelector("#sh-x").onclick = () => window.open(intent, "_blank", "noopener");
  box.querySelector("#sh-copy").onclick = () => { (navigator.clipboard ? navigator.clipboard.writeText(text + "\n" + url) : Promise.reject()).then(() => toast("コピーしました", "up")).catch(() => toast("コピーできませんでした", "down")); };
  box.querySelector("#sh-close").onclick = () => box.remove();
}

// ─── 起動 ───
window.addEventListener("DOMContentLoaded", () => {
  $("stage").addEventListener("click", onStageTap);
  $("dialog").addEventListener("click", onStageTap);
  document.addEventListener("click", e => { const t = e.target.closest(".term"); if (t) { e.stopPropagation(); showTerm(t.dataset.term); } }, true);
  $("btn-phone").onclick = openPhone;
  $("btn-paper").onclick = openScrap;
  $("btn-pc").onclick = openPC;
  $("phone-close").onclick = () => { $("phone").hidden = true; Sound.fx("click"); };
  document.querySelectorAll(".flip-tabs button").forEach(b => b.onclick = () => { phoneTab = b.dataset.tab; Sound.fx("tick"); renderPhone(); });
  $("btn-dict").onclick = openDict;
  $("btn-skip").onclick = () => { Sound.fx("click"); setSkip(!skipMode); if (skipMode && tapResolver && !typing) { const r = tapResolver; tapResolver = null; r(); } };
  $("btn-sound").onclick = (e) => { Sound.init(); const m = Sound.toggleMute(); e.target.classList.toggle("off", m); };
  showTitle();
});
