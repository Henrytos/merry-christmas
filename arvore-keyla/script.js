// TROQUE AQUI
const NOME = "Feliz Natal, Keyla! 🎄✨";
const MENSAGEM =
  "Foi uma bênção te conhecer este ano. Que venha 2027 com muita amizade!";

document.getElementById("n").textContent = NOME;
document.getElementById("m").textContent = MENSAGEM;
const c = document.getElementById("c"),
  x = c.getContext("2d"),
  msg = document.getElementById("msg");
const R = Math.random,
  T = Math.PI * 2,
  P = [];
// ponto: posição, cor, tamanho e o instante em que aparece (segundos)
const add = (px, py, pz, cor, s, t) =>
  P.push({ x: px, y: py, z: pz, cor, s, t });
const raio = (y) => 1.05 * (1 - y / 2.6);

// folhagem, em camadas
for (let i = 0; i < 4200; i++) {
  const y = R() * 2.55,
    camada = 1 - ((y * 3.2) % 1) * 0.28;
  const r = raio(y) * camada * Math.sqrt(0.35 + R() * 0.65),
    a = R() * T;
  add(
    r * Math.cos(a),
    y,
    r * Math.sin(a),
    `hsl(${125 + R() * 20} 65% ${18 + R() * 30}%)`,
    2.4,
    y * 1.2,
  );
}
// neve no chão
for (let i = 0; i < 900; i++) {
  const r = 1.5 * Math.sqrt(R()),
    a = R() * T;
  add(
    r * Math.cos(a),
    -0.22,
    r * Math.sin(a),
    `hsl(205 30% ${65 + R() * 30}%)`,
    2.2,
    R() * 1.5,
  );
}
// presentes
[
  "#d8323c",
  "#2f6fd6",
  "#2f9e57",
  "#8b4fc4",
  "#d8323c",
  "#2f6fd6",
  "#e0a22b",
].forEach((cor, i) => {
  const a = (i / 7) * T,
    cx = 1.1 * Math.cos(a),
    cz = 1.1 * Math.sin(a),
    l = 0.2 + R() * 0.1,
    h = 0.2 + R() * 0.12;
  for (let k = 0; k < 260; k++) {
    let u = R() - 0.5,
      v = R(),
      w = R() - 0.5;
    const f = k % 3;
    if (f == 0) u = u < 0 ? -0.5 : 0.5;
    else if (f == 1) w = w < 0 ? -0.5 : 0.5;
    else v = 1;
    const fita = Math.abs(u) < 0.08 || Math.abs(w) < 0.08;
    add(
      cx + u * l,
      -0.2 + v * h,
      cz + w * l,
      fita ? "#ffd86b" : cor,
      2.4,
      4 + i * 0.25,
    );
  }
});
// fita em espiral
for (let i = 0; i < 900; i++) {
  const p = i / 900,
    y = 0.15 + p * 2.15,
    a = p * T * 5,
    r = raio(y) * 1.03;
  add(
    r * Math.cos(a),
    y + Math.sin(a * 4) * 0.02,
    r * Math.sin(a),
    "#e23b3b",
    2.6,
    5.5 + p * 2,
  );
}
// enfeites
const cores = ["#ff4d55", "#ffb52e", "#4aa3ff", "#ff7fc1", "#f4f4f4"];
for (let i = 0; i < 90; i++) {
  const y = 0.1 + R() * 2.1,
    a = R() * T,
    r = raio(y),
    cor = cores[i % 5];
  for (let k = 0; k < 22; k++) {
    const u = R() * 2 - 1,
      b = R() * T,
      q = Math.sqrt(1 - u * u) * 0.055;
    add(
      r * Math.cos(a) + q * Math.cos(b),
      y + u * 0.055,
      r * Math.sin(a) + q * Math.sin(b),
      cor,
      2.4,
      7.5 + i * 0.05,
    );
  }
}
// estrela
for (let i = 0; i < 600; i++) {
  const a = R() * T,
    ponta = Math.abs((((a / T) * 5) % 1) - 0.5) * 2;
  const r = Math.sqrt(R()) * (0.08 + 0.13 * ponta ** 2);
  add(
    r * Math.sin(a),
    2.66 + r * Math.cos(a),
    (R() - 0.5) * 0.05,
    R() < 0.3 ? "#fff6c2" : "#ffc928",
    2.6,
    3.2,
  );
}

const neve = Array.from({ length: 220 }, () => ({
  x: R(),
  y: R(),
  v: 0.01 + R() * 0.03,
  s: R() * 2 + 0.5,
}));
let W,
  H,
  ang = 0,
  ini = performance.now(),
  antes = ini,
  arr = null,
  mov = 0;
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
function tam() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth;
  H = innerHeight;
  c.width = W * d;
  c.height = H * d;
  x.setTransform(d, 0, 0, d, 0, 0);
}
addEventListener("resize", tam);
tam();
c.onpointerdown = (e) => {
  arr = e.clientX;
  mov = 0;
  c.setPointerCapture(e.pointerId);
};
c.onpointermove = (e) => {
  if (arr !== null) {
    ang += (e.clientX - arr) * 0.008;
    mov += Math.abs(e.clientX - arr);
    arr = e.clientX;
  }
};
c.onpointerup = () => {
  if (mov < 5) ini = performance.now();
  arr = null;
};
c.onpointercancel = () => (arr = null);

function quadro(agora) {
  const t = calmo ? 99 : (agora - ini) / 1000,
    dt = Math.min((agora - antes) / 1000, 0.05);
  antes = agora;
  if (arr === null && !calmo) ang += dt * 0.35;
  x.fillStyle = "#000";
  x.fillRect(0, 0, W, H);
  x.fillStyle = "#9fb4c8";
  for (const n of neve) {
    if (!calmo) n.y = (n.y + n.v * dt) % 1;
    x.fillRect(n.x * W, n.y * H, n.s, n.s);
  }
  const esc = Math.min(W / 3.3, H / 5.2),
    cos = Math.cos(ang),
    sin = Math.sin(ang);
  const vis = [];
  for (const p of P) {
    const e = Math.min(Math.max((t - p.t) / 0.8, 0), 1);
    if (!e) continue;
    const s = 1 - (1 - e) ** 3;
    const rx = p.x * cos - p.z * sin,
      rz = p.x * sin + p.z * cos,
      k = 5 / (5 + rz);
    vis.push([
      rz,
      W / 2 + rx * esc * k,
      H * 0.43 - (p.y - 1.25 + (1 - s) * 0.6 - rz * 0.22) * esc * k,
      p,
      k,
      e,
    ]);
  }
  vis.sort((a, b) => b[0] - a[0]);
  for (const [rz, sx, sy, p, k, e] of vis) {
    const d = p.s * k * Math.max(esc / 170, 0.7);
    x.globalAlpha = e * (rz > 0.3 ? 0.6 : 1);
    x.fillStyle = p.cor;
    x.fillRect(sx, sy, d, d);
  }
  x.globalAlpha = 1;
  msg.style.opacity = t > 9 ? 1 : 0;
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
