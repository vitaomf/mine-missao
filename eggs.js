const secrets = { splash: 'Leitor de menu', logbook: 'Diário de bordo', plane: 'Piloto de acrobacia', ounce: 'Onça domada' };
let found = []; try { found = JSON.parse(localStorage.getItem('mine-secrets')) || []; } catch {}
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let secretTimer;
function unlock(id) {
  if (found.includes(id)) return;
  found.push(id);
  try { localStorage.setItem('mine-secrets', JSON.stringify(found)); } catch {}
  const total = Object.keys(secrets).length, toast = document.querySelector('#toast');
  const title = document.createElement('strong'), name = document.createElement('span'), count = document.createElement('small');
  title.textContent = 'Conquista desbloqueada!';
  name.textContent = secrets[id];
  count.textContent = found.length === total ? 'Tripulação completa: ' + total + ' de ' + total + ' segredos' : found.length + ' de ' + total + ' segredos';
  toast.hidden = false;
  toast.replaceChildren(title, name, count);
  clearTimeout(secretTimer);
  secretTimer = setTimeout(() => { toast.hidden = true; }, 5000);
}

const splash = document.querySelector('#splash');
const phrases = ['Seu próximo mundo!', '+400 mods a bordo!', 'Não cave pra baixo!', 'Cuidado com o boss!', 'Tem submarino!', 'Só mais uma obra...', 'Feito à mão!', '5 dimensões!', 'Leve comida!', 'Bloco também voa!'];
let phrase = 0;
splash.addEventListener('click', () => { phrase = (phrase + 1) % phrases.length; splash.textContent = phrases[phrase]; unlock('splash'); });

// Só fatos dos mods que estão no pacote (conferido no .mrpack em 21/12/2026).
const pages = [
  ['Dá para construir o próprio avião ou dirigível, bloco por bloco, e sair voando com ele.', 'Create Aeronautics'],
  ['Cansou do céu? Dá para montar um submarino e descer.', 'Create Submarine'],
  ['Os canhões são montados peça por peça. Mire para longe da sua base.', 'Create Big Cannons'],
  ['Existe montanha-russa. O cinto de segurança fica por sua conta.', 'Simulated Coasters'],
  ['Dá para fotografar com câmera de filme e revelar as fotos depois.', 'Exposure'],
  ['O Aether é uma dimensão de ilhas no céu. Cuidado com o passo em falso.', 'The Aether'],
  ['Aquela montanha lá no fundo existe mesmo. Dá para ir até ela.', 'Distant Horizons'],
];
const logbook = document.querySelector('#logbook');
let page = 0;
const showPage = () => {
  document.querySelector('#logbook-text').textContent = pages[page][0];
  document.querySelector('#logbook-mod').textContent = 'Mod: ' + pages[page][1] + ' · Página ' + (page + 1) + ' de ' + pages.length;
};
document.querySelector('#airship').addEventListener('click', () => { showPage(); logbook.showModal(); });
document.querySelector('#logbook-next').addEventListener('click', () => { page = (page + 1) % pages.length; showPage(); });
document.querySelector('#logbook-close').addEventListener('click', () => logbook.close());
logbook.addEventListener('click', event => { if (event.target === logbook) logbook.close(); });
logbook.addEventListener('close', () => unlock('logbook'));

// Motor dos aviões, sintetizado aqui. Toca com o som do site ligado ou ao tocar no avião.
const planes = [...document.querySelectorAll('.plane')], sky = document.querySelector('.sky-scene');
let engine, engineTimer, stuntUntil = 0;
function startEngine() {
  if (!engine) {
    const ctx = new AudioContext(), out = ctx.createGain(), pan = ctx.createStereoPanner();
    const tone = ctx.createBiquadFilter(), chop = ctx.createGain(), blades = ctx.createOscillator(), depth = ctx.createGain();
    out.gain.value = 0; tone.type = 'lowpass'; tone.frequency.value = 1100;
    chop.gain.value = .6; depth.gain.value = .4; blades.frequency.value = 19;
    blades.connect(depth).connect(chop.gain); blades.start();
    const voices = [46, 92, 139].map(pitch => { const voice = ctx.createOscillator(); voice.type = 'sawtooth'; voice.frequency.value = pitch; voice.connect(tone); voice.start(); return voice; });
    tone.connect(chop).connect(out).connect(pan).connect(ctx.destination);
    engine = { ctx, out, pan, voices };
  }
  engine.ctx.resume();
  engineTimer ||= setInterval(hearPlanes, 80);
}
function hearPlanes() {
  const { ctx, out, pan, voices } = engine, now = performance.now(), stunt = now < stuntUntil;
  let level = 0, place = 0, pitch = 0;
  if (stunt || (!song.paused && !sky.classList.contains('scene-paused'))) for (const plane of planes) {
    const box = plane.getBoundingClientRect(), x = (box.left + box.width / 2) / innerWidth * 2 - 1, near = 1 - Math.abs(x) / 1.4;
    if (!box.width || near <= level) continue;
    level = near; place = x; pitch = (plane.closest('.back') ? 1 : -1) * x * 90;
  }
  if (stunt) { level = 1; pitch += 350; }
  out.gain.setTargetAtTime(level * level * .11, ctx.currentTime, .12);
  pan.pan.setTargetAtTime(Math.max(-.7, Math.min(.7, place * .7)), ctx.currentTime, .12);
  voices.forEach(voice => voice.detune.setTargetAtTime(pitch, ctx.currentTime, .15));
  if (song.paused && now > stuntUntil + 700) { clearInterval(engineTimer); engineTimer = 0; ctx.suspend(); }
}
music.addEventListener('click', startEngine);

planes.forEach(plane => plane.addEventListener('click', () => {
  stuntUntil = performance.now() + 1200;
  startEngine();
  plane.classList.add('looping');
  setTimeout(() => plane.classList.remove('looping'), 1200);
  unlock('plane');
}));

const ounce = document.querySelector('#ounce');
ounce.addEventListener('click', () => {
  unlock('ounce');
  if (calm.matches) return;
  for (let i = 0; i < 6; i++) {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.style.cssText = 'left:' + (38 + Math.random() * 44) + '%;top:' + (28 + Math.random() * 14) + '%;animation-delay:' + i * 90 + 'ms';
    ounce.append(heart);
    setTimeout(() => heart.remove(), 1700);
  }
});
