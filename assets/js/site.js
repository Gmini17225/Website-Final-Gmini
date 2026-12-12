const stage = document.querySelector('#svgStage');
const control = document.querySelector('#pauseAnimation');

if (stage && control) {
  control.addEventListener('click', () => {
    const paused = stage.classList.toggle('paused');
    control.setAttribute('aria-pressed', String(paused));
    control.querySelector('span').textContent = paused ? '▶' : 'Ⅱ';
    control.querySelector('b').textContent = paused ? 'Play motion' : 'Pause motion';
  });
}

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach((link) => {
  if (link.getAttribute('href') === '#') {
    link.addEventListener('click', (event) => event.preventDefault());
  }
});
