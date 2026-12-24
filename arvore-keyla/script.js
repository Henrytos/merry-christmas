// TROQUE AQUI
const NOME = "Feliz Natal, Keyla! 🎄✨";
const MENSAGEM = "Foi uma bênção te conhecer este ano. Que venha 2027 com muita amizade!";

document.getElementById('n').textContent = NOME;
document.getElementById('m').textContent = MENSAGEM;
const c = document.getElementById('c'), x = c.getContext('2d'), msg = document.getElementById('msg');
const R = Math.random, T = Math.PI * 2, P = [];
// ponto: posição, cor, tamanho e o instante em que aparece (segundos)
const add = (px, py, pz, cor, s, t) => P.push({x:px, y:py, z:pz, cor, s, t});
const raio = y => 1.05 * (1 - y / 2.6);

// folhagem, em camadas
for (let i = 0; i < 4200; i++) {
  const y = R() * 2.55, camada = 1 - ((y * 3.2) % 1) * .28;
  const r = raio(y) * camada * Math.sqrt(.35 + R() * .65), a = R() * T;
  add(r*Math.cos(a), y, r*Math.sin(a), `hsl(${125+R()*20} 65% ${18+R()*30}%)`, 2.4, y * 1.2);
}
// neve no chão
for (let i = 0; i < 900; i++) {
  const r = 1.5 * Math.sqrt(R()), a = R() * T;
  add(r*Math.cos(a), -.22, r*Math.sin(a), `hsl(205 30% ${65+R()*30}%)`, 2.2, R() * 1.5);
}
// presentes
['#d8323c'].forEach((cor, i) => {
  const cx = 1.1, cz = 0, l = .2 + R()*.1, h = .2 + R()*.12;
  for (let k = 0; k < 260; k++) {
    let u = R()-.5, v = R(), w = R()-.5;
    const f = k % 3; if (f == 0) u = u<0?-.5:.5; else if (f == 1) w = w<0?-.5:.5; else v = 1;
    const fita = Math.abs(u) < .08 || Math.abs(w) < .08;
    add(cx+u*l, -.2+v*h, cz+w*l, fita ? '#ffd86b' : cor, 2.4, 4 + i*.25);
  }
  for (let j = P.length - 260, k = 0; j < P.length; j++, k++) { P[j].g = i; P[j].tampa = k % 3 == 2; }
  for (let bx = -.15; bx <= .15; bx += .022) for (let by = 0; by <= .2; by += .022) {
    const borda = Math.abs(bx) > .12 || by > .17;
    add(cx, -.2 + h + by - .03, cz, borda ? '#ffc928' : (by > .07 && by < .11 ? '#d8323c' : '#fff1cf'), 3, 0);
    Object.assign(P[P.length-1], {g:i, vale:true, bx});
  }
});
// fita em espiral
for (let i = 0; i < 900; i++) {
  const p = i / 900, y = .15 + p * 2.15, a = p * T * 5, r = raio(y) * 1.03;
  add(r*Math.cos(a), y + Math.sin(a*4)*.02, r*Math.sin(a), '#e23b3b', 2.6, 5.5 + p*2);
}
// enfeites
const cores = ['#ff4d55','#ffb52e','#4aa3ff','#ff7fc1','#f4f4f4'];
for (let i = 0; i < 90; i++) {
  const y = .1 + R()*2.1, a = R()*T, r = raio(y), cor = cores[i%5];
  for (let k = 0; k < 22; k++) {
    const u = R()*2-1, b = R()*T, q = Math.sqrt(1-u*u) * .055;
    add(r*Math.cos(a)+q*Math.cos(b), y+u*.055, r*Math.sin(a)+q*Math.sin(b), cor, 2.4, 7.5 + i*.05);
  }
}
// estrela
for (let i = 0; i < 600; i++) {
  const a = R()*T, ponta = Math.abs(((a / T * 5) % 1) - .5) * 2;
  const r = Math.sqrt(R()) * (.08 + .13 * ponta ** 2);
  add(r*Math.sin(a), 2.66 + r*Math.cos(a), (R()-.5)*.05, R()<.3 ? '#fff6c2' : '#ffc928', 2.6, 3.2);
}

const neve = Array.from({length:220}, () => ({x:R(), y:R(), v:.01+R()*.03, s:R()*2+.5}));
let W, H, ang = 0, ini = performance.now(), antes = ini, arr = null, mov = 0;
let audio, mudo = false;
const musicaMp3 = new Audio('assets/music/merry-cristmas-initial.mp3');
const vooMp3 = new Audio('assets/music/papai-noel-voando.mp3');
const aberturaMp3 = new Audio('assets/music/papai-noel-abrindo-o-presente.mp3');
const faixasMp3 = [musicaMp3, vooMp3, aberturaMp3];
faixasMp3.forEach(faixa => { faixa.preload = 'auto'; });
let musicaIniciada = false, fallbackMusicaAtiva = false, fallbackMusicaTocando = false;
function nota(freq, quando, dur, vol = .12, tipo = 'triangle') {
  if (!audio) return;
  const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + quando;
  o.type = tipo; o.frequency.value = freq;
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(audio.destination); o.start(t); o.stop(t + dur);
}
// Jingle Bells: [nota, tempos]
const MELODIA = "E1 E1 E2 E1 E1 E2 E1 G1 C1.5 D.5 E4 F1 F1 F1.5 F.5 F1 E1 E1 E.5 E.5 E1 D1 D1 E1 D2 G2"
  .split(' ').map(n => [{C:523,D:587,E:659,F:698,G:784}[n[0]], +n.slice(1)]);
function musicaDeFundo() {
  let quando = .1;
  for (const [f, d] of MELODIA) { nota(f, quando, d*.32, .08); nota(f*2, quando, .12, .02, 'sine'); quando += d*.3; }
  setTimeout(musicaDeFundo, (quando + 1.5) * 1000);
}
function tocarFaixa(faixa, fallback) {
  faixa.play()?.catch(fallback);
}
function iniciarFallbackMusica() {
  fallbackMusicaAtiva = true;
  if (!audio || mudo || fallbackMusicaTocando) return;
  fallbackMusicaTocando = true;
  musicaDeFundo();
}
function repetirMusica() {
  if (!musicaIniciada || fallbackMusicaAtiva) return;
  musicaMp3.currentTime = 50;
  if (!mudo) tocarFaixa(musicaMp3, iniciarFallbackMusica);
}
musicaMp3.addEventListener('ended', repetirMusica);
musicaMp3.addEventListener('error', iniciarFallbackMusica);
function iniciarMusica() {
  musicaIniciada = true;
  if (fallbackMusicaAtiva) {
    iniciarFallbackMusica();
    return;
  }
  const comecarNoPontoEscolhido = () => {
    musicaMp3.currentTime = 50;
    if (!mudo) tocarFaixa(musicaMp3, iniciarFallbackMusica);
  };
  if (musicaMp3.readyState >= HTMLMediaElement.HAVE_METADATA) comecarNoPontoEscolhido();
  else musicaMp3.addEventListener('loadedmetadata', comecarNoPontoEscolhido, {once:true});
}
function tocarEfeito(faixa, fallback) {
  faixa.currentTime = 0;
  tocarFaixa(faixa, fallback);
}
const guizos = seg => { for (let t = 0; t < seg; t += .16) for (const f of [2600,3400,4200]) nota(f + Math.random()*200, t, .09, .018, 'square'); };
// "HO HO HO": usa hoho.mp3 se existir na pasta; senão, gera uma voz grave
const gravado = new Audio('hoho.mp3');
function vozHo(quando) {
  if (!audio) return;
  const t = audio.currentTime + quando, o = audio.createOscillator(), g = audio.createGain();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(95, t + .35);
  g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.7, t + .07); g.gain.exponentialRampToValueAtTime(.001, t + .42);
  for (const f of [480, 850]) { // formantes da vogal "o"
    const b = audio.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 6;
    o.connect(b).connect(g);
  }
  g.connect(audio.destination); o.start(t); o.stop(t + .45);
}
const hohoho = seg => setTimeout(() => {
  if (mudo) return;
  gravado.play().catch(() => [0,.5,1].forEach(vozHo));
}, seg * 1000);
const magia = quando => [523,659,784,1047,1319,1568].forEach((f,i) => nota(f, quando + i*.08, .7, .14, 'sine'));
function fallbackVoo() {
  if (mudo || !ativo?.vooTocado || ativo.aberturaTocada) return;
  guizos(4); hohoho(0);
}
function ligarSom() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (AC) { audio = new AC(); audio.resume(); }
  iniciarMusica();
  const b = document.createElement('button');
  b.textContent = '🔊'; b.setAttribute('aria-label', 'Ligar ou desligar o som');
  b.style.cssText = 'position:fixed;left:12px;top:calc(12px + env(safe-area-inset-top,0px));font-size:1.4rem;background:#222;border:0;border-radius:50%;width:44px;height:44px';
  b.onclick = () => {
    mudo = !mudo; b.textContent = mudo ? '🔇' : '🔊';
    faixasMp3.forEach(faixa => { faixa.muted = mudo; });
    gravado.muted = mudo;
    if (audio) mudo ? audio.suspend() : audio.resume();
    if (!mudo && fallbackMusicaAtiva) iniciarFallbackMusica();
    else if (!mudo && musicaIniciada) tocarFaixa(musicaMp3, iniciarFallbackMusica);
  };
  document.body.append(b);
}

// TROQUE AS SURPRESAS AQUI (uma por presente)
const SURPRESAS = ["🎬 VALE CINEMA 🍿\nUm cinema por minha conta, no dia que você quiser em 2027."];
const CORES = ['#d8323c','#2f6fd6','#2f9e57','#8b4fc4','#ffd86b'];
const alvos = [{x:1.1, z:0, cor:CORES[0]}];
const caixa = document.getElementById('surpresa');
let presenteAberto = false;
let aberto = false, ativo = null, jaVeioNoel = false;
document.getElementById('abrir').onclick = e => {
  aberto = true; ini = performance.now(); e.currentTarget.remove();
  ligarSom();
};

// desenha uma figura e a transforma em pontinhos, no mesmo estilo da árvore
function pontilhar(w, h, desenho) {
  const t = document.createElement('canvas'); t.width = w; t.height = h;
  const g = t.getContext('2d');
  const el = (cor,cx,cy,rx,ry) => { g.fillStyle = cor; g.beginPath(); g.ellipse(cx,cy,rx,ry,0,0,T); g.fill(); };
  const li = (cor,l,...p) => { g.strokeStyle = cor; g.lineWidth = l; g.lineCap = 'round'; g.beginPath(); g.moveTo(p[0],p[1]); for (let i=2;i<p.length;i+=2) g.lineTo(p[i],p[i+1]); g.stroke(); };
  desenho(el, li);
  const d = g.getImageData(0,0,w,h).data, pts = [];
  for (let y=0;y<h;y+=3) for (let px=0;px<w;px+=3) {
    const i = (y*w+px)*4;
    if (d[i+3] > 128) pts.push([px-w/2+R(), y-h/2+R(), `rgb(${d[i]},${d[i+1]},${d[i+2]})`]);
  }
  return pts;
}
const TRENO = pontilhar(300, 90, (el,li) => {
  for (const x0 of [10,75,140]) {
    el('#b9824a',x0+28,50,20,10); el('#b9824a',x0+8,36,9,7); el('#ff4d55',x0,37,3,3);
    li('#b9824a',7,x0+13,39,x0+20,48);
    li('#e8d3a0',3,x0+10,30,x0+14,14,x0+24,8); li('#e8d3a0',3,x0+13,20,x0+4,10);
    li('#b9824a',4,x0+18,56,x0+8,70,x0+2,78); li('#b9824a',4,x0+42,54,x0+52,68,x0+62,72);
  }
  li('#ffd86b',2,20,45,225,52);
  el('#d8323c',250,58,32,16); li('#d8323c',9,276,56,286,32);
  li('#ffd86b',4,215,62,222,78,290,78,296,70);
  el('#d8323c',250,36,13,14); el('#ffd9b8',245,22,7,7); el('#fff',243,29,9,7);
  el('#d8323c',250,14,8,7); el('#fff',259,11,4,4); el('#2f9e57',274,36,14,14);
});
const NOEL = pontilhar(120, 170, (el,li) => {
  li('#222',16,45,135,42,158); li('#222',16,75,135,78,158);
  el('#d8323c',60,105,34,40); li('#222',9,30,118,90,118); el('#ffd86b',60,118,7,6);
  li('#d8323c',15,35,85,14,104); li('#d8323c',15,85,85,106,104);
  el('#fff',12,108,9,9); el('#fff',108,108,9,9);
  el('#ffd9b8',60,52,19,18); el('#fff',60,74,23,18); el('#222',53,48,3,3); el('#222',67,48,3,3); el('#ff8a80',60,56,4,4);
  li('#d8323c',20,48,30,66,18,90,26); li('#fff',10,40,36,80,36); el('#fff',93,29,8,8);
});

const suave = v => { v = Math.min(Math.max(v,0),1); return v*v*(3-2*v); };
const sprite = (pts,cx,cy,e,tam) => { for (const p of pts) { x.fillStyle = p[2]; x.fillRect(cx+p[0]*e, cy+p[1]*e, tam, tam); } };

function tocou(px, py) {
  if (ativo) { if (ativo.s > ativo.fim) { presenteAberto = true; ativo = null; caixa.hidden = true; } return; }
  const i = alvos.findIndex(a => a.sx !== undefined && Math.hypot(a.sx-px, a.sy-py) < 30);
  if (i < 0) return;
  const noel = !jaVeioNoel && !calmo;
  jaVeioNoel = true;
  ativo = {i, noel, ini:performance.now(), s:0, abre: noel?5.6:1, fim: noel?6.4:1.7, de:[alvos[i].sx, alvos[i].sy], vooTocado:false, aberturaTocada:false};
}

// atrás da árvore: lua, rastro e trenó (só na primeira vez)
function fundo() {
  if (!ativo?.noel) return;
  const s = ativo.s, some = 1 - suave((s-4)/1.5);
  x.globalAlpha = suave(s) * some;
  x.fillStyle = '#4fc8f0';
  for (let i=0;i<700;i++) { const r = Math.sqrt(i/700)*Math.min(W,H)*.13, a = i*2.4; x.fillRect(W*.7+r*Math.cos(a), H*.17+r*Math.sin(a), 3, 3); }
  x.globalAlpha = 1;
  if (s > 4) return;
  const e = Math.min(W/420, 1.6), cx = W+170*e - (W+340*e)*(s/4), cy = H*.2 + Math.sin(s*2.5)*18;
  x.fillStyle = '#ffe9a0';
  for (let i=0;i<90;i++) x.fillRect(cx+150*e+i*3, cy+25*e+Math.sin(i*.4+s*6)*8+(i%5)*3, i%9?2:4, i%9?2:4);
  sprite(TRENO, cx, cy, e, 3*e);
}

// na frente: Noel, presente abrindo e brilhos
function frente(agora) {
  if (!ativo) return;
  const s = ativo.s = (agora - ativo.ini)/1000 + (calmo ? 9 : 0);
  const {noel, abre, de, i} = ativo, cor = alvos[i].cor;
  if (noel && s > 3 && !ativo.vooTocado) {
    ativo.vooTocado = true;
    tocarEfeito(vooMp3, fallbackVoo);
  }
  if (s >= abre && !ativo.aberturaTocada) {
    ativo.aberturaTocada = true;
    vooMp3.pause(); vooMp3.currentTime = 0;
    tocarEfeito(aberturaMp3, () => { if (!mudo) magia(0); });
  }
  const vai = suave(noel ? (s-4.3)/1 : s/.5), u = Math.min(W,H)*.22;
  x.globalAlpha = .6*vai; x.fillStyle = '#000'; x.fillRect(0,0,W,H); x.globalAlpha = 1;
  const bx = de[0] + (W/2-de[0])*vai, by = de[1] + (H*.6-de[1])*vai;
  if (noel && s > 3) { const d = suave((s-3)/1.3), e = u/80*(.4+.6*d); sprite(NOEL, W*1.05 - W*.55*d, -100 + (H*.6-u*.9+100)*d, e, 3.2*e); }
  const lado = 20 + (u-20)*vai, treme = s < abre && s > abre-.6 ? Math.sin(s*60)*6 : 0;
  const k = suave((s-abre)/.7);
  if (k) { // raios de luz e confete
    x.save(); x.translate(bx, by-lado/2); x.rotate(s*.4);
    x.fillStyle = '#ffd86b';
    for (let r=0;r<12;r++) { x.rotate(T/12); x.globalAlpha = .18*k; x.beginPath(); x.moveTo(0,0); x.lineTo(u*2.4,-u*.2); x.lineTo(u*2.4,u*.2); x.fill(); }
    x.restore();
    const q = s - abre;
    for (let n=0;n<120;n++) { const a = n*2.4, v = u*(.6+(n%7)*.25); x.globalAlpha = Math.max(1-q/2.5,0); x.fillStyle = CORES[n%5]; x.fillRect(bx+Math.cos(a)*v*suave(q), by-lado/2+Math.sin(a)*v*suave(q)+q*q*30, 4, 4); }
    x.globalAlpha = 1;
  }
  const passo = Math.max(lado/18, 3);
  const bloco = (ox,oy,w,h) => { for (let a=0;a<w;a+=passo) for (let b=0;b<h;b+=passo) { x.fillStyle = Math.abs(a-w/2) < w*.09 ? '#ffd86b' : cor; x.fillRect(ox+a, oy+b, passo*.85, passo*.85); } };
  bloco(bx-lado/2+treme, by-lado*.7, lado, lado*.7);
  x.save(); x.translate(bx+treme + k*lado*.7, by-lado*.85 - k*lado*1.1); x.rotate(k*.9);
  bloco(-lado*.58, -lado*.11, lado*1.16, lado*.22); x.restore();
  if (s > ativo.fim && caixa.hidden) {
    const [titulo, ...linhas] = SURPRESAS[i].split('\n');
    const cabecalho = document.createElement('h2');
    cabecalho.className = 'surpresa-titulo';
    cabecalho.textContent = titulo;
    const mensagem = document.createElement('p');
    mensagem.className = 'surpresa-mensagem';
    mensagem.textContent = linhas.join(' ');
    const dica = document.createElement('small');
    dica.className = 'surpresa-dica';
    dica.textContent = 'Toque para fechar';
    caixa.replaceChildren(cabecalho, mensagem, dica);
    caixa.hidden = false;
  }
}
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
function tam() {
  const d = Math.min(devicePixelRatio || 1, 2);
  W = innerWidth; H = innerHeight; c.width = W*d; c.height = H*d; x.setTransform(d,0,0,d,0,0);
}
addEventListener('resize', tam); tam();
let incl = .22, alvoIncl = .22, arrY = 0;
c.onpointerdown = e => { arrY = e.clientY; arr = e.clientX; mov = 0; c.setPointerCapture(e.pointerId); };
c.onpointermove = e => { if (arr !== null) { ang += (e.clientX-arr)*.008; mov += Math.abs(e.clientX-arr) + Math.abs(e.clientY-arrY); arr = e.clientX;
  alvoIncl = Math.min(Math.max(alvoIncl + (e.clientY-arrY)*.003, -.2), .65); arrY = e.clientY; } };
c.onpointerup = e => { if (mov < 8) tocou(e.clientX, e.clientY); arr = null; };
c.onpointercancel = () => arr = null;

function quadro(agora) {
  const t = !aberto ? 0 : calmo ? 99 : (agora - ini) / 1000, dt = Math.min((agora - antes) / 1000, .05);
  antes = agora;
  incl += (alvoIncl - incl) * Math.min(dt*4, 1);
  if (arr === null && !calmo && !ativo) ang += dt * .35;
  x.fillStyle = '#000'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#9fb4c8';
  for (const n of neve) { if (!calmo) n.y = (n.y + n.v*dt) % 1; x.fillRect(n.x*W, n.y*H, n.s, n.s); }
  const esc = Math.min(W / 3.3, H / 5.2), cos = Math.cos(ang), sin = Math.sin(ang);
  fundo();
  const vis = [];
  for (const p of P) {
    const e = Math.min(Math.max((t - p.t) / .8, 0), 1);
    if (!e || (ativo && p.g === ativo.i)) continue;
    const s = 1 - (1 - e) ** 3;
    if (p.vale && !presenteAberto) continue;
    const solta = p.tampa && presenteAberto; // tampa caída ao lado da caixa
    const rx = p.x*cos - p.z*sin + (p.bx || 0) + (solta ? .24 : 0), rz = p.x*sin + p.z*cos, k = 5 / (5 + rz);
    vis.push([rz, W/2 + rx*esc*k, H*.43 - (p.y - (solta ? .2 : 0) - 1.25 + (1-s)*.6 - rz*incl)*esc*k, p, k, e]);
  }
  vis.sort((a, b) => b[0] - a[0]);
  for (const [rz, sx, sy, p, k, e] of vis) {
    const d = p.s * k * Math.max(esc / 170, .7);
    x.globalAlpha = e * (rz > .3 ? .6 : 1);
    x.fillStyle = p.cor; x.fillRect(sx, sy, d, d);
  }
  x.globalAlpha = 1;
  alvos.forEach((a, i) => {
    const rz = a.x*sin + a.z*cos, k = 5 / (5 + rz);
    a.sx = undefined;
    if (t < 9 || rz > .4 || ativo) return;
    a.sx = W/2 + (a.x*cos - a.z*sin)*esc*k;
    a.sy = H*.43 - (-1.25 - rz*incl)*esc*k;
    x.strokeStyle = '#fff6c2'; x.lineWidth = 2;
    x.beginPath(); x.arc(a.sx, a.sy, 13 + Math.sin(agora/250)*3, 0, T); x.stroke();
  });
  frente(agora);
  msg.style.opacity = t > 9 ? 1 : 0;
  requestAnimationFrame(quadro);
}
requestAnimationFrame(quadro);
