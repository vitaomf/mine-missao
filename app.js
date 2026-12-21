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

const track = document.querySelector('.gallery-track'), steps = document.querySelectorAll('.gallery-nav button');
const route = document.querySelector('.route'), pilot = route.querySelector('input');
let landing;
const syncRoute = () => {
  const progress = track.scrollLeft / Math.max(1, track.scrollWidth - track.clientWidth), total = track.children.length;
  route.style.setProperty('--at', Math.min(1, progress));
  const photo = Math.round(progress * (total - 1)) + 1;
  route.lastElementChild.textContent = photo + ' / ' + total;
  pilot.setAttribute('aria-valuetext', 'Foto ' + photo + ' de ' + total);
  if (!pilot.matches(':active')) pilot.value = progress;
};
const syncSteps = () => { syncRoute(); steps[0].disabled = track.scrollLeft < 8; steps[1].disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8; };
steps.forEach(button => button.addEventListener('click', () => {
  const width = track.children[1].offsetLeft - track.children[0].offsetLeft;
  track.scrollBy({ left: width * Number(button.dataset.step), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}));
track.addEventListener('scroll', syncSteps, { passive: true });
// O encaixe das fotos sai enquanto o avião é arrastado e volta quando ele pousa na mais próxima.
pilot.addEventListener('input', () => {
  clearTimeout(landing);
  track.style.scrollSnapType = 'none';
  track.scrollLeft = pilot.value * (track.scrollWidth - track.clientWidth);
});
pilot.addEventListener('change', () => {
  const width = track.children[1].offsetLeft - track.children[0].offsetLeft;
  track.scrollTo({ left: Math.round(track.scrollLeft / width) * width, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  landing = setTimeout(() => { track.style.scrollSnapType = ''; syncRoute(); }, 600);
});
pilot.addEventListener('keydown', event => {
  const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  steps[step > 0 ? 1 : 0].click();
});
addEventListener('resize', syncSteps);
syncSteps();
