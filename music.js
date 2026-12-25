(() => {
 const audio = document.getElementById('background-music');
 const button = document.getElementById('music-toggle');
 let attempted = false;
 audio.volume = 0.65;
 function sync() {
  const playing = !audio.paused && !audio.ended;
  button.setAttribute('aria-pressed', String(playing));
  button.setAttribute('aria-label', playing ? 'Jeda musik' : 'Putar musik');
  button.querySelector('span').textContent = playing ? 'Musik on' : 'Musik off';
 }
 function play() {
  if (audio.ended) audio.currentTime = 0;
  audio.play().catch(sync);
 }
 function firstInteraction(event) {
  if (attempted || !event.isTrusted || button.contains(event.target)) return;
  attempted = true;
  play();
 }
 document.addEventListener('click', firstInteraction);
 document.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') firstInteraction(event);
 });
 button.addEventListener('click', () => {
  attempted = true;
  if (audio.paused || audio.ended) play(); else audio.pause();
 });
 ['play','pause','ended','error'].forEach(event => audio.addEventListener(event,sync));
 sync();
})();
