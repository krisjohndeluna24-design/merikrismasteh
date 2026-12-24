const openButton = document.getElementById('openButton');
const backButton = document.getElementById('backButton');
const intro = document.getElementById('intro');
const letterSection = document.getElementById('letterSection');
const envelope = document.getElementById('envelope');
const musicButton = document.getElementById('musicButton');
const videoWrap = document.getElementById('videoWrap');
const musicFrame = document.getElementById('musicFrame');

openButton.addEventListener('click', () => {
  envelope.classList.add('open');
  openButton.disabled = true;
  openButton.textContent = 'Opening your letter…';
  window.setTimeout(() => {
    intro.classList.add('hidden');
    letterSection.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 650);
});

backButton.addEventListener('click', () => {
  // Stop the music when returning to the cover.
  musicFrame.src = '';
  videoWrap.classList.add('hidden');
  musicButton.textContent = 'Play music ♫';
  letterSection.classList.add('hidden');
  intro.classList.remove('hidden');
  envelope.classList.remove('open');
  openButton.disabled = false;
  openButton.innerHTML = 'Open your Christmas letter <span>↗</span>';
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

musicButton.addEventListener('click', () => {
  if (videoWrap.classList.contains('hidden')) {
    // Official Lana Del Rey audio. Playback starts only after the visitor taps.
    musicFrame.src = 'https://www.youtube-nocookie.com/embed/-Fg-DcLJY4s?autoplay=1&rel=0';
    videoWrap.classList.remove('hidden');
    musicButton.textContent = 'Music is ready ♫';
  } else {
    videoWrap.classList.add('hidden');
    musicFrame.src = '';
    musicButton.textContent = 'Play music ♫';
  }
});
