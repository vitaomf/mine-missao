const themeButton = document.querySelector('#theme');
function applyTheme(light) { document.documentElement.dataset.theme = light ? 'light' : 'dark'; if (!themeButton) return; themeButton.textContent = light ? '☾' : '☼'; themeButton.setAttribute('aria-label', light ? 'Ativar tema escuro' : 'Ativar tema claro'); }
let storedTheme; try { storedTheme = localStorage.getItem('mine-theme'); } catch {}
applyTheme(storedTheme === 'light');
themeButton?.addEventListener('click', () => { const light = document.documentElement.dataset.theme !== 'light'; applyTheme(light); try { localStorage.setItem('mine-theme', light ? 'light' : 'dark'); } catch {} });
let toastTimer; document.querySelectorAll('.pending').forEach(button => button.addEventListener('click', () => { const toast = document.querySelector('#toast'); toast.textContent = button.dataset.message; toast.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => { toast.hidden = true; }, 6500); }));

document.querySelectorAll('.copy-server').forEach(copyServer => copyServer.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(document.querySelector('#server-address').textContent); copyServer.textContent = 'Endereço copiado'; }
  catch { copyServer.textContent = 'Selecione e copie'; }
  setTimeout(() => { copyServer.textContent = 'Copiar endereço'; }, 4000);
}));

const sendPc = document.querySelector('#send-pc');
sendPc.addEventListener('click', async () => {
  const url = location.origin + location.pathname;
  try {
    if (navigator.share) { await navigator.share({ title: 'Campo de Marte', url }); return; }
    await navigator.clipboard.writeText(url); sendPc.textContent = 'Link copiado';
  } catch (error) {
    if (error.name === 'AbortError') return;
    sendPc.textContent = 'Copie o link na barra do navegador';
  }
  setTimeout(() => { sendPc.textContent = 'Enviar link para o PC'; }, 4000);
});

const music = document.querySelector('#music'), song = document.querySelector('#theme-song');
const syncMusic = () => { music.setAttribute('aria-pressed', String(!song.paused)); };
music.addEventListener('click', () => { if (song.paused) song.play().catch(syncMusic); else song.pause(); });
song.addEventListener('play', syncMusic);
song.addEventListener('pause', syncMusic);

// Trilho arrastável embaixo de uma fila que desliza: avião nas fotos, barquinho nos vídeos.
function ride(track, noun) {
  const route = track.parentElement.querySelector('.route'), pilot = route.querySelector('input'), items = [...track.children];
  const glide = left => track.scrollTo({ left, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  const spot = item => item.offsetLeft - items[0].offsetLeft;
  const nearest = () => items.reduce((best, item, i) => Math.abs(spot(item) - track.scrollLeft) < Math.abs(spot(items[best]) - track.scrollLeft) ? i : best, 0);
  // goal: para onde já está indo, para cliques seguidos somarem em vez de se perderem no meio do deslize.
  let landing, settle, goal = null;
  const move = step => { goal = Math.max(0, Math.min(items.length - 1, (goal ?? nearest()) + step)); glide(spot(items[goal])); };
  const sync = () => {
    const progress = Math.min(1, track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth));
    const current = Math.round(progress * (items.length - 1)) + 1;
    route.style.setProperty('--at', progress);
    route.lastElementChild.textContent = current + ' / ' + items.length;
    pilot.setAttribute('aria-valuetext', noun + ' ' + current + ' de ' + items.length);
    if (!pilot.matches(':active')) pilot.value = progress;
  };
  track.addEventListener('scroll', () => { sync(); clearTimeout(settle); settle = setTimeout(() => { goal = null; }, 150); }, { passive: true });
  addEventListener('resize', sync);
  // O encaixe sai enquanto o trilho é arrastado e volta quando para no item mais próximo.
  pilot.addEventListener('input', () => {
    clearTimeout(landing);
    goal = null;
    track.style.scrollSnapType = 'none';
    track.scrollLeft = pilot.value * (track.scrollWidth - track.clientWidth);
  });
  pilot.addEventListener('change', () => {
    move(0);
    landing = setTimeout(() => { track.style.scrollSnapType = ''; sync(); }, 600);
  });
  pilot.addEventListener('keydown', event => {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    move(step);
  });
  sync();
  return move;
}
const track = document.querySelector('.gallery-track'), steps = document.querySelectorAll('.gallery-nav button');
const movePhotos = ride(track, 'Foto');
ride(document.querySelector('.videos .world-grid'), 'Vídeo');
const syncSteps = () => { steps[0].disabled = track.scrollLeft < 8; steps[1].disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8; };
steps.forEach(button => button.addEventListener('click', () => movePhotos(Number(button.dataset.step))));
track.addEventListener('scroll', syncSteps, { passive: true });
addEventListener('resize', syncSteps);
syncSteps();
