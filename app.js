const STEPS = 16;
const TRACKS = [
  { name: "Bombo",  play: kick  },
  { name: "Caja",   play: snare },
  { name: "Hi-hat", play: hat   },
  { name: "Bajo",   play: bass  },
];
const pattern = TRACKS.map(() => Array(STEPS).fill(false));
// Patrón inicial
[0, 4, 8, 12].forEach(i => pattern[0][i] = true);
[4, 12].forEach(i => pattern[1][i] = true);
[0, 2, 4, 6, 8, 10, 12, 14].forEach(i => pattern[2][i] = true);
[0, 3, 6, 10].forEach(i => pattern[3][i] = true);

let ctx, playing = false, step = 0, nextTime = 0, timer = null;
const gridEl = document.getElementById("grid");
const cells = TRACKS.map(() => []);

TRACKS.forEach((t, r) => {
  const row = document.createElement("div");
  row.className = "row";
  row.setAttribute("role", "row");
  const name = document.createElement("span");
  name.className = "name";
  name.textContent = t.name;
  row.appendChild(name);
  for (let c = 0; c < STEPS; c++) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "cell";
    b.setAttribute("aria-label", `${t.name}, paso ${c + 1}`);
    b.setAttribute("aria-pressed", pattern[r][c]);
    b.addEventListener("click", () => {
      pattern[r][c] = !pattern[r][c];
      b.setAttribute("aria-pressed", pattern[r][c]);
      ensureCtx();
      if (pattern[r][c]) t.play(ctx.currentTime);
    });
    cells[r].push(b);
    row.appendChild(b);
  }
  gridEl.appendChild(row);
});

function ensureCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === "suspended") ctx.resume();
}

function env(gain, t, peak, dur) {
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(peak, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
}
function noiseBuffer() {
  const len = ctx.sampleRate * 0.3;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}
function kick(t) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(40, t + 0.15);
  env(g, t, 1, 0.3);
  o.connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + 0.35);
}
function snare(t) {
  const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  n.buffer = noiseBuffer(); f.type = "highpass"; f.frequency.value = 1500;
  env(g, t, 0.7, 0.18);
  n.connect(f).connect(g).connect(ctx.destination);
  n.start(t); n.stop(t + 0.25);
}
function hat(t) {
  const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  n.buffer = noiseBuffer(); f.type = "highpass"; f.frequency.value = 7000;
  env(g, t, 0.3, 0.05);
  n.connect(f).connect(g).connect(ctx.destination);
  n.start(t); n.stop(t + 0.08);
}
function bass(t) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = "sawtooth"; o.frequency.value = 55;
  const f = ctx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 300;
  env(g, t, 0.5, 0.25);
  o.connect(f).connect(g).connect(ctx.destination);
  o.start(t); o.stop(t + 0.3);
}

function highlight(s) {
  cells.forEach(r => r.forEach((c, i) => c.classList.toggle("now", i === s)));
}

function scheduler() {
  const tempo = +document.getElementById("tempo").value;
  const stepDur = 60 / tempo / 4;
  while (nextTime < ctx.currentTime + 0.1) {
    const s = step, when = nextTime;
    TRACKS.forEach((t, r) => { if (pattern[r][s]) t.play(when); });
    setTimeout(() => playing && highlight(s), Math.max(0, (when - ctx.currentTime) * 1000));
    nextTime += stepDur;
    step = (step + 1) % STEPS;
  }
}

const playBtn = document.getElementById("play");
playBtn.addEventListener("click", () => {
  ensureCtx();
  playing = !playing;
  playBtn.textContent = playing ? "Detener" : "Reproducir";
  if (playing) {
    step = 0; nextTime = ctx.currentTime + 0.05;
    timer = setInterval(scheduler, 25);
  } else {
    clearInterval(timer); highlight(-1);
  }
});

document.getElementById("clear").addEventListener("click", () => {
  pattern.forEach(r => r.fill(false));
  cells.forEach(r => r.forEach(c => c.setAttribute("aria-pressed", false)));
});

const tempo = document.getElementById("tempo");
tempo.addEventListener("input", () => document.getElementById("tempoOut").textContent = tempo.value);
