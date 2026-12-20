// BGMと効果音をWeb Audioでその場で合成する（音声ファイル不要）
const Sound = (() => {
  let ctx = null, master = null, musicBus = null, sfxBus = null, reverb = null;
  let current = null;      // 再生中の曲の停止関数
  let currentName = "";
  let muted = false;

  function init() {
    if (ctx) { if (ctx.state === "suspended") ctx.resume(); return; }
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    reverb = makeReverb(3.2);
    const wet = ctx.createGain(); wet.gain.value = 0.35; reverb.connect(wet); wet.connect(master);
    musicBus = ctx.createGain(); musicBus.gain.value = 0.32; musicBus.connect(master); musicBus.connect(reverb);
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0.6; sfxBus.connect(master);
  }

  function makeReverb(seconds) {
    const len = ctx.sampleRate * seconds;
    const buf = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buf.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
    }
    const conv = ctx.createConvolver(); conv.buffer = buf; return conv;
  }

  const midi = n => 440 * Math.pow(2, (n - 69) / 12);

  // 柔らかいパッド（和音を長く鳴らす）
  function pad(notes, t, dur, vol = 0.05, type = "sine") {
    notes.forEach((n, i) => {
      [0, 4].forEach(det => {
        const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
        o.type = type; o.frequency.value = midi(n); o.detune.value = det * (i % 2 ? 1 : -1);
        f.type = "lowpass"; f.frequency.value = 1400;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vol, t + dur * 0.35);
        g.gain.linearRampToValueAtTime(0, t + dur);
        o.connect(f); f.connect(g); g.connect(musicBus);
        o.start(t); o.stop(t + dur + 0.1);
      });
    });
  }

  // ピアノ風の単音
  function pluck(n, t, vol = 0.12, len = 2.2) {
    const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter();
    o.type = "triangle"; o.frequency.value = midi(n);
    o2.type = "sine"; o2.frequency.value = midi(n + 12);
    f.type = "lowpass"; f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(600, t + len);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    o.connect(f); o2.connect(g2); g2.connect(f); f.connect(g); g.connect(musicBus);
    o.start(t); o2.start(t); o.stop(t + len + 0.1); o2.stop(t + len + 0.1);
  }

  // 低いうなり
  function drone(n, t, dur, vol = 0.06) {
    const o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = midi(n);
    f.type = "lowpass"; f.frequency.value = 240;
    lfo.frequency.value = 0.12; lg.gain.value = 120; lfo.connect(lg); lg.connect(f.frequency);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 2); g.gain.linearRampToValueAtTime(0, t + dur);
    o.connect(f); f.connect(g); g.connect(musicBus);
    o.start(t); lfo.start(t); o.stop(t + dur + 0.1); lfo.stop(t + dur + 0.1);
  }

  // 脈打つ低音（緊張）
  function pulse(n, t, vol = 0.08) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine"; o.frequency.setValueAtTime(midi(n) * 1.5, t); o.frequency.exponentialRampToValueAtTime(midi(n), t + 0.08);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.5);
    o.connect(g); g.connect(musicBus); o.start(t); o.stop(t + 0.6);
  }

  // 曲の定義：小節ごとに呼ばれ、次の小節の長さを返す
  const songs = {
    // タイトル：短調のゆっくりした和音とまばらなピアノ
    title: (t, bar) => {
      const prog = [[45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59], [40, 47, 52, 56]];
      const ch = prog[bar % 4];
      pad(ch, t, 8.4, 0.045);
      const mel = [[69, 72, 76], [65, 69, 72], [67, 71, 74], [64, 68, 71]][bar % 4];
      pluck(mel[0], t + 0.2, 0.1); pluck(mel[1], t + 2.2, 0.08); pluck(mel[2], t + 4.6, 0.09);
      if (bar % 2) pluck(mel[1] + 12, t + 6.4, 0.05, 3);
      return 8;
    },
    // 執務：穏やかな長調、時計のような刻み
    office: (t, bar) => {
      const prog = [[48, 55, 60, 64], [45, 52, 57, 60], [41, 48, 53, 57], [43, 50, 55, 59]];
      pad(prog[bar % 4], t, 6.6, 0.035);
      const arp = [[72, 76, 79, 76], [69, 72, 76, 72], [65, 69, 72, 69], [67, 71, 74, 71]][bar % 4];
      arp.forEach((n, i) => pluck(n, t + i * 1.5, 0.05, 1.6));
      return 6;
    },
    // 緊張：低いうなりと脈
    tension: (t, bar) => {
      drone(33, t, 8.4, 0.05);
      pad([45, 48, 51], t, 8.4, 0.025, "triangle");
      for (let i = 0; i < 8; i++) pulse(i % 4 === 3 ? 31 : 33, t + i * 1.0, i % 4 === 0 ? 0.1 : 0.05);
      if (bar % 2 === 1) pluck(63, t + 5.5, 0.05, 3);
      return 8;
    },
    // 料亭：和の響き（都節音階）と低い持続音
    ryotei: (t, bar) => {
      drone(38, t, 10.4, 0.035);
      const scale = [62, 63, 67, 69, 70, 74, 75];
      const seq = bar % 2 ? [4, 3, 1, 0] : [2, 4, 5, 3];
      seq.forEach((k, i) => pluck(scale[k], t + 0.5 + i * 2.2, 0.08, 3.4));
      return 10;
    },
    // 家族：温かい長調
    home: (t, bar) => {
      const prog = [[53, 57, 60, 64], [50, 57, 62, 65], [46, 53, 58, 62], [48, 55, 60, 64]];
      pad(prog[bar % 4], t, 6.6, 0.04);
      [76, 74, 72, 69].slice(0, 2 + (bar % 3)).forEach((n, i) => pluck(n - (bar % 4 === 2 ? 2 : 0), t + 0.4 + i * 1.6, 0.06, 2));
      return 6;
    },
    // 高揚：演説や勝利
    rise: (t, bar) => {
      const prog = [[48, 55, 60, 64, 67], [53, 60, 65, 69], [55, 62, 67, 71], [48, 55, 64, 67, 72]];
      pad(prog[bar % 4], t, 4.4, 0.05, "triangle");
      for (let i = 0; i < 4; i++) pulse(36 + (bar % 4 === 1 ? 5 : bar % 4 === 2 ? 7 : 0), t + i, 0.06);
      pluck([79, 77, 79, 84][bar % 4], t + 0.1, 0.08, 2.5);
      return 4;
    },
  };

  function play(name) {
    if (!ctx || name === currentName) return;
    stop();
    currentName = name;
    const fn = songs[name];
    if (!fn) return;
    let bar = 0, alive = true;
    let next = ctx.currentTime + 0.1;
    const tick = () => {
      if (!alive) return;
      while (next < ctx.currentTime + 1.5) { next += fn(next, bar++); }
      setTimeout(tick, 400);
    };
    tick();
    current = () => { alive = false; };
  }

  function stop() {
    if (current) current();
    current = null; currentName = "";
    if (musicBus && ctx) {  // 鳴っている音を素早く消す
      const g = musicBus.gain.value;
      musicBus.gain.setValueAtTime(g, ctx.currentTime);
      musicBus.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
      musicBus.gain.setValueAtTime(muted ? 0 : 0.32, ctx.currentTime + 0.7);
    }
  }

  // ノイズ（新聞、拍手などの素材）
  function noise(t, dur, vol, fType, freq, q = 1) {
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    const s = ctx.createBufferSource(); s.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = fType; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f); f.connect(g); g.connect(sfxBus); s.start(t);
  }

  const sfx = {
    click() { const t = ctx.currentTime; noise(t, 0.04, 0.25, "bandpass", 2600, 2); },
    paper() { const t = ctx.currentTime; for (let i = 0; i < 6; i++) noise(t + i * 0.07 + Math.random() * 0.03, 0.18, 0.18, "bandpass", 1800 + Math.random() * 2500, 0.7); },
    notify() { const t = ctx.currentTime;
      [[88, 0], [93, 0.11]].forEach(([n, d]) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "sine"; o.frequency.value = midi(n);
        g.gain.setValueAtTime(0.18, t + d); g.gain.exponentialRampToValueAtTime(0.0008, t + d + 0.5); o.connect(g); g.connect(sfxBus); o.start(t + d); o.stop(t + d + 0.6); }); },
    applause(dur = 3.5) { const t = ctx.currentTime; for (let i = 0; i < dur * 40; i++) noise(t + Math.random() * dur, 0.05, 0.08 * (1 - i / (dur * 50)), "bandpass", 1200 + Math.random() * 2000, 1.2); },
    tick() { const t = ctx.currentTime; noise(t, 0.03, 0.2, "highpass", 4000); },
    stamp() { const t = ctx.currentTime; noise(t, 0.25, 0.5, "lowpass", 300); pulse(28, t, 0.25); },
    shutter() { const t = ctx.currentTime; for (let i = 0; i < 5; i++) { noise(t + i * 0.13, 0.05, 0.3, "highpass", 2500); } },
  };

  function fx(name, ...a) { if (!ctx || muted) return; try { sfx[name](...a); } catch (e) {} }

  function toggleMute() {
    muted = !muted;
    if (master) master.gain.value = muted ? 0 : 0.9;
    return muted;
  }

  return { init, play, stop, fx, toggleMute, get muted() { return muted; } };
})();
