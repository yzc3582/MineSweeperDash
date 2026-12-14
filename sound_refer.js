const SOUND = {
  QUESTION_ON:  { wave:'triangle', seq:[880],        dur:40,  vol:1 },
  FLAG_SET:     { wave:'square',   seq:[1046,1568],  dur:35,  vol:1 },
  LINE_CLEAR:   { wave:'square',   seq:[1318],       dur:60,  vol:1 },
  MINE_HIT:     { wave:'square',   seq:[220,110],    dur:80,  vol:1 },
  LEVEL_UP:     { wave:'square',   seq:[784,988,1175],dur:50, vol:1 },
  GAME_OVER:    { wave:'triangle', seq:[392,330,262],dur:90,  vol:1 }
};
function beep(key, pitchMul = 1, extraDrops = 0) {
  if (!actx || actx.state !== 'running') return;
  const s = SOUND[key]; if (!s) return;
  const seq = key === 'RUSH'
    ? Array.from({length: 1 + extraDrops}, (_, i) => 1568 * Math.pow(2, i/12) * pitchMul)
    : s.seq.map(f => f * pitchMul);
  let t = actx.currentTime;
  for (const f of seq) {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = s.wave; o.frequency.value = f;
    g.gain.setValueAtTime(0.05 * s.vol, t);
    g.gain.linearRampToValueAtTime(0, t + s.dur / 1000);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + s.dur / 1000);
    t += s.dur / 1000;                 // 连滴紧挨，无间隙拖尾
  }
}