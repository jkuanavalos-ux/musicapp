/* musicapp: cursos de música. Navegación por hash (#/c/curso/sección/...). */

/* ---------- Datos ---------- */
const COURSES = [
  { id: "guitarra-electrica", name: "Guitarra eléctrica", icon: "electric", ready: true },
  { id: "guitarra-clasica", name: "Guitarra clásica (acústica)", icon: "classical" },
  { id: "bajo", name: "Bajo", icon: "bass" },
  { id: "ukelele", name: "Ukelele", icon: "ukulele" },
  { id: "teclado", name: "Teclado", icon: "keyboard" },
  { id: "voz", name: "Voz", icon: "voice" },
  { id: "bateria", name: "Batería", icon: "drums" },
];

const SECTIONS = [
  { id: "teoria", name: "Teoría básica", icon: "theory", ready: true },
  { id: "escalas", name: "Escalas mayores y menores", sub: "CAGED", icon: "scales", ready: true },
  { id: "pentatonica", name: "Escala pentatónica", sub: "CAGED", icon: "penta", ready: true },
  { id: "acordes", name: "Acordes abiertos", icon: "chords" },
  { id: "ritmo", name: "Ritmo y rasgueo", icon: "rhythm" },
  { id: "bends", name: "Bends y vibrato", icon: "bend" },
];

/* Ejercicios: [cuerda, traste]. Cuerda 1 = Mi agudo (e), 6 = Mi grave (E). */
const CAGED = {
  escalas: {
    title: "Forma CAGED",
    lead: "Elige una nota y recorre sus cinco posiciones en el mástil.",
    dir: "escalas",
    modes: [["mayor", "Mayor"], ["menor", "Menor"]],
    exercises: [
      { title: "Escala de Do mayor", desc: "Posición abierta, de Do a Do.",
        notes: "C D E F G A B C",
        tab: [[5,3],[4,0],[4,2],[4,3],[3,0],[3,2],[2,0],[2,1]] },
      { title: "Escala de La menor natural", desc: "Posición abierta, de La a La.",
        notes: "A B C D E F G A",
        tab: [[5,0],[5,2],[5,3],[4,0],[4,2],[4,3],[3,0],[3,2]] },
    ],
  },
  pentatonica: {
    title: "Pentatónica",
    lead: "Cinco notas por octava: la base del rock y el blues. Elige una nota para ver sus posiciones.",
    dir: "pentatonica",
    modes: [["menor", "Menor"], ["mayor", "Mayor"]],
    exercises: [
      { title: "La menor pentatónica, posición 1", desc: "Alrededor del traste 5. Sube y baja con púa alternada.",
        notes: "A C D E G A C D E G A C",
        tab: [[6,5],[6,8],[5,5],[5,7],[4,5],[4,7],[3,5],[3,7],[2,5],[2,8],[1,5],[1,8]] },
      { title: "Mi menor pentatónica, posición abierta", desc: "Usa cuerdas al aire. Es el primer riff de muchos solos.",
        notes: "E G A B D E G A B D E G",
        tab: [[6,0],[6,3],[5,0],[5,2],[4,0],[4,2],[3,0],[3,2],[2,0],[2,3],[1,0],[1,3]] },
    ],
  },
};

const NOTES = ["A","Bb","B","C","Db","D","Eb","E","F","Gb","G","Ab"];
const SEMI = { A:9, Bb:10, B:11, C:0, Db:1, D:2, Eb:3, E:4, F:5, Gb:6, G:7, Ab:8 };
const SHAPE_ROOT = { C:0, A:9, G:7, E:4, D:2 };
const EXTS = ["png", "jpg", "jpeg", "webp"];

const pretty = n => (n.length === 2 ? n[0] + "♭" : n);
const cap1 = s => s[0].toUpperCase() + s.slice(1);

/* Orden de las formas CAGED de la más grave a la más aguda del mástil para una nota. */
function shapeOrder(note) {
  return Object.keys(SHAPE_ROOT)
    .map(shape => ({ shape, fret: (SEMI[note] - SHAPE_ROOT[shape] + 12) % 12 }))
    .sort((a, b) => a.fret - b.fret);
}

/* ---------- Utilidades de vista ---------- */
const app = document.getElementById("app");
let cleanup = null;

const bar = (title, back, id = "") =>
  `<header class="bar">${back ? `<a class="back" href="${back}" aria-label="Volver">${ICONS.back}</a>` : ""}<h1 tabindex="-1"${id ? ` id="${id}"` : ""}>${title}</h1></header>`;

function tile(o) {
  const inner = `<span class="name">${o.name}${o.sub ? `<small class="sub">${o.sub}</small>` : ""}</span>${ICONS[o.icon]}`;
  return o.ready
    ? `<a class="tile" href="${o.href}">${inner}</a>`
    : `<button class="tile" type="button" disabled><span class="name">${o.name}<small class="sub">Próximamente</small></span>${ICONS[o.icon]}</button>`;
}

function show(title, html) {
  document.title = `${title.replace(/<[^>]+>/g, "")} - musicapp`;
  app.innerHTML = html;
  window.scrollTo(0, 0);
  const h = app.querySelector("h1");
  if (h) h.focus({ preventScroll: true });
}

/* ---------- Vistas ---------- */
function home() {
  const items = COURSES.map(c => tile({ ...c, href: `#/c/${c.id}` }));
  show("Cursos", `${bar("Cursos")}
    <div class="row-wrap"><button class="arrow l" aria-label="Anterior" hidden>${ICONS.back}</button><div class="row">${items.slice(0, 4).join("")}</div><button class="arrow r" aria-label="Siguiente">${ICONS.next}</button></div>
    <div class="row-wrap"><button class="arrow l" aria-label="Anterior" hidden>${ICONS.back}</button><div class="row">${items.slice(4).join("")}</div><button class="arrow r" aria-label="Siguiente">${ICONS.next}</button></div>`);
  app.querySelectorAll(".row-wrap").forEach(wireRow);
}

function wireRow(wrap) {
  const row = wrap.querySelector(".row"), l = wrap.querySelector(".l"), r = wrap.querySelector(".r");
  const update = () => {
    l.hidden = row.scrollLeft < 8;
    r.hidden = row.scrollLeft + row.clientWidth >= row.scrollWidth - 8;
  };
  l.onclick = () => row.scrollBy({ left: -row.clientWidth * 0.8, behavior: "smooth" });
  r.onclick = () => row.scrollBy({ left: row.clientWidth * 0.8, behavior: "smooth" });
  row.addEventListener("scroll", update, { passive: true });
  update();
  const onResize = () => update();
  window.addEventListener("resize", onResize);
  const prev = cleanup;
  cleanup = () => { window.removeEventListener("resize", onResize); prev && prev(); };
}

function coursePage(course) {
  const items = SECTIONS.map(s => tile({ ...s, href: `#/c/${course.id}/${s.id}` }));
  show(course.name, `${bar(course.name, "#/")}<div class="grid">${items.join("")}</div>`);
}

/* Teoría básica */
const CHROM = ["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];
function fretRow(label, open) {
  let tds = "";
  for (let f = 0; f <= 12; f++) {
    const n = CHROM[(open + f) % 12];
    tds += `<td class="${n.length === 1 ? "nat" : ""}">${n}</td>`;
  }
  return `<tr><th scope="row">${label}</th>${tds}</tr>`;
}
function stringsSvg() {
  const names = ["1ª  Mi agudo (e)", "2ª  Si (B)", "3ª  Sol (G)", "4ª  Re (D)", "5ª  La (A)", "6ª  Mi grave (E)"];
  const w = [1.1, 1.5, 1.9, 2.5, 3.1, 3.8];
  const lines = names.map((n, i) => {
    const y = 18 + i * 22;
    return `<text x="4" y="${y + 4}" fill="#f3e3bd" font-size="13" font-family="Figtree,system-ui,sans-serif">${n}</text>
      <line x1="140" y1="${y}" x2="316" y2="${y}" stroke="#d9c9a3" stroke-width="${w[i]}" stroke-linecap="round"/>`;
  }).join("");
  return `<svg class="strings" viewBox="0 0 320 130" role="img" aria-label="Las seis cuerdas de la guitarra, de la más aguda a la más grave">${lines}</svg>`;
}
function theory(course) {
  const solfa = [["C","Do"],["D","Re"],["E","Mi"],["F","Fa"],["G","Sol"],["A","La"],["B","Si"]]
    .map(([l, n]) => `<span class="chip"><b>${l}</b>${n}</span>`).join("");
  show("Teoría básica", `${bar("Teoría básica", `#/c/${course.id}`)}
  <div class="theory">
    <section class="panel"><h2>Las cuerdas</h2>
      <p>La guitarra tiene seis cuerdas. De la más aguda (1ª) a la más grave (6ª) se afinan Mi, Si, Sol, Re, La, Mi.</p>
      ${stringsSvg()}
    </section>
    <section class="panel"><h2>Las notas</h2>
      <p>Usamos las letras del cifrado americano, el mismo de las tablaturas y de esta app:</p>
      <div class="chips">${solfa}</div>
      <p>Cada traste sube un semitono. Entre algunas notas hay una alteración: el sostenido (♯) sube un semitono y el bemol (♭) lo baja. Mi–Fa y Si–Do ya están a un semitono. En el traste 12 la nota se repite una octava más arriba.</p>
      <div class="scroll-x"><table class="fret">
        <thead><tr><th scope="col">Traste</th>${Array.from({ length: 13 }, (_, i) => `<th scope="col">${i}</th>`).join("")}</tr></thead>
        <tbody>${fretRow("6ª cuerda (E)", 4)}${fretRow("5ª cuerda (A)", 9)}</tbody>
      </table></div>
    </section>
    <section class="panel"><h2>Tonos y escalas</h2>
      <p>Una escala es una receta de tonos (T) y semitonos (S). Dos tonos son un traste de por medio.</p>
      <p><strong>Mayor:</strong> T T S T T T S. Ejemplo, Do mayor: C D E F G A B.</p>
      <p><strong>Menor natural:</strong> T S T T S T T. Ejemplo, La menor: A B C D E F G.</p>
    </section>
    <section class="panel"><h2>El sistema CAGED</h2>
      <p>Hay cinco formas de acorde abierto: C, A, G, E y D. Con una cejilla, cada forma se puede mover por el mástil y suena como otro acorde. Por ejemplo, la forma de E en el traste 5 es un acorde de A.</p>
      <p>Las formas se encadenan una tras otra y recorren todo el mástil:</p>
      <div class="cycle" aria-label="C, A, G, E, D y otra vez C"><span>C</span><i>›</i><span>A</span><i>›</i><span>G</span><i>›</i><span>E</span><i>›</i><span>D</span><i>›</i><span>C</span></div>
      <p>A cada forma le corresponde una posición de la escala. Si aprendes las cinco, tocas esa escala en cualquier zona del mástil.</p>
    </section>
    <section class="panel"><h2>Leer tablaturas</h2>
      <p>Cada línea es una cuerda, con la más aguda arriba. Cada número es el traste que se pulsa; el 0 es la cuerda al aire. Las encontrarás en los ejercicios.</p>
    </section>
  </div>`);
}

/* Cuadrícula de notas + ejercicios */
function cagedGrid(course, sec, mode) {
  const cfg = CAGED[sec];
  const base = `#/c/${course.id}/${sec}`;
  const seg = cfg.modes.map(([k, label]) => `<a href="${base}/${k}"${k === mode ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  const notes = NOTES.map(n => `<a class="note" href="${base}/${mode}/${n}" aria-label="${pretty(n)} ${mode}">${pretty(n)}</a>`).join("");
  const ex = cfg.exercises.map((e, i) =>
    `<li><a href="${base}/ejercicio/${i + 1}"><span><span class="t">Ejercicio ${i + 1}</span><span class="d">${e.title}</span></span>${ICONS.next}</a></li>`).join("");
  show(cfg.title, `${bar(cfg.title, `#/c/${course.id}`)}
    <p class="lead">${cfg.lead}</p>
    <nav class="seg" aria-label="Modo">${seg}</nav>
    <div class="notes">${notes}</div>
    <h2>Ejercicios</h2><ul class="lines">${ex}</ul>`);
}

/* Posiciones CAGED de una nota (carrusel) */
function ph(path) {
  let fr = "", st = "";
  for (let i = 0; i <= 6; i++) fr += `<line x1="${30 + i * 43}" y1="30" x2="${30 + i * 43}" y2="170" stroke="#8a6a3c" stroke-width="${i === 0 ? 5 : 2}"/>`;
  for (let i = 0; i < 6; i++) st += `<line x1="30" y1="${30 + i * 28}" x2="288" y2="${30 + i * 28}" stroke="#cdb48c" stroke-width="${1 + i * 0.35}"/>`;
  return `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="200" fill="#2d1610"/>${fr}${st}</svg>
    <p>Aquí irá la imagen de esta posición.<code>${path}.png</code></p>`;
}

function positions(course, sec, mode, note) {
  const cfg = CAGED[sec];
  const order = shapeOrder(note);
  const name = pretty(note);
  let i = 0, token = 0;

  show(`${name} ${mode}`, `${bar(`<span id="ttl"></span>`, `#/c/${course.id}/${sec}/${mode}`)}
    <p class="subtitle">${cfg.title}: ${cap1(mode)}</p>
    <div class="frame"><div class="stage" id="stage">
      <img id="pimg" alt="" hidden>
      <div class="ph" id="pph" hidden></div>
      <button class="nav prev" id="prev" type="button" aria-label="Posición anterior">${ICONS.back}</button>
      <button class="nav next" id="next" type="button" aria-label="Posición siguiente">${ICONS.next}</button>
    </div></div>
    <p class="cap" id="cap" aria-live="polite"></p>
    <div class="shapes" id="shapes">${order.map((o, k) => `<button type="button" data-i="${k}" aria-label="Forma de ${o.shape}">${o.shape}</button>`).join("")}</div>
    <p class="hint">Desliza la imagen o usa las flechas para cambiar de posición.</p>`);

  const $ = id => document.getElementById(id);
  const img = $("pimg"), phEl = $("pph");

  function go(n) {
    i = Math.max(0, Math.min(order.length - 1, n));
    const { shape, fret } = order[i];
    $("ttl").textContent = `${name} en forma de ${shape}`;
    document.title = `${name} en forma de ${shape} - musicapp`;
    $("cap").textContent = `Posición ${i + 1} de ${order.length}. ${fret === 0 ? "Forma abierta, sin cejilla." : `Forma de ${shape} con cejilla en el traste ${fret}.`}`;
    $("prev").disabled = i === 0;
    $("next").disabled = i === order.length - 1;
    $("shapes").querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-current", k === i ? "true" : "false"));

    const base = `img/${cfg.dir}/${mode}/${note}-${shape}`;
    const my = ++token;
    img.hidden = true; phEl.hidden = true;
    let k = 0;
    const probe = new Image();
    probe.onload = () => { if (my !== token) return; img.src = probe.src; img.alt = `${name} ${mode} en forma de ${shape}`; img.hidden = false; };
    probe.onerror = () => {
      if (my !== token) return;
      if (++k < EXTS.length) probe.src = `${base}.${EXTS[k]}`;
      else { phEl.innerHTML = ph(base); phEl.hidden = false; }
    };
    probe.src = `${base}.${EXTS[0]}`;
  }

  $("prev").onclick = () => go(i - 1);
  $("next").onclick = () => go(i + 1);
  $("shapes").onclick = e => { const b = e.target.closest("button"); if (b) go(+b.dataset.i); };

  let x0 = null;
  const stage = $("stage");
  stage.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
  });
  const onKey = e => { if (e.key === "ArrowLeft") go(i - 1); if (e.key === "ArrowRight") go(i + 1); };
  document.addEventListener("keydown", onKey);
  cleanup = () => document.removeEventListener("keydown", onKey);

  go(0);
}

/* Ejercicio en tablatura */
function tabText(ex) {
  const labels = ["e", "B", "G", "D", "A", "E"];
  const cell = f => ("-" + f).padEnd(4, "-");
  const lines = labels.map((l, idx) => {
    const str = idx + 1;
    return l + "|" + ex.tab.map(([s, f]) => (s === str ? cell(f) : "----")).join("") + "-|";
  });
  const notes = ex.notes.split(" ");
  lines.push(" " + " " + notes.map(n => (" " + n).padEnd(4, " ")).join(""));
  return lines.join("\n");
}
function exercise(course, sec, n) {
  const cfg = CAGED[sec];
  const ex = cfg.exercises[n - 1];
  const base = `#/c/${course.id}/${sec}`;
  if (!ex) return location.replace(base);
  const prev = n > 1 ? `<a href="${base}/ejercicio/${n - 1}">Anterior</a>` : `<a class="off" aria-hidden="true" tabindex="-1">Anterior</a>`;
  const next = n < cfg.exercises.length ? `<a href="${base}/ejercicio/${n + 1}">Siguiente</a>` : `<a class="off" aria-hidden="true" tabindex="-1">Siguiente</a>`;
  show(`Ejercicio ${n}`, `${bar(`Ejercicio ${n}`, base)}
    <p class="subtitle">${ex.title}</p>
    <div class="tabbox"><pre aria-label="Tablatura">${tabText(ex)}</pre></div>
    <section class="panel" style="margin-top:18px"><p>${ex.desc}</p>
      <p>Cada línea es una cuerda (la más aguda arriba) y cada número es el traste. Debajo de la tablatura está el nombre de cada nota.</p></section>
    <nav class="pager" aria-label="Ejercicios">${prev}${next}</nav>`);
}

/* ---------- Router ---------- */
function render() {
  if (cleanup) { cleanup(); cleanup = null; }
  const p = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  if (p[0] !== "c") return home();
  const course = COURSES.find(c => c.id === p[1] && c.ready);
  if (!course) return home();
  const [, , sec, a, b] = p;
  if (!sec) return coursePage(course);
  if (sec === "teoria") return theory(course);
  const cfg = CAGED[sec];
  if (!cfg) return coursePage(course);
  if (a === "ejercicio") return exercise(course, sec, +b);
  const mode = cfg.modes.some(m => m[0] === a) ? a : cfg.modes[0][0];
  if (a === mode && NOTES.includes(b)) return positions(course, sec, mode, b);
  return cagedGrid(course, sec, mode);
}
window.addEventListener("hashchange", render);
render();
