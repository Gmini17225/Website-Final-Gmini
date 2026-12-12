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

const contactTrigger = document.querySelector('.nav-contact');
const contactPopover = document.querySelector('.contact-popover');
const contactClose = document.querySelector('.contact-popover-close');

function closeContactPopover({ restoreFocus = false } = {}) {
  if (!contactTrigger || !contactPopover) return;
  contactPopover.setAttribute('hidden', '');
  contactTrigger.setAttribute('aria-expanded', 'false');
  if (restoreFocus) contactTrigger.focus();
}

if (contactTrigger && contactPopover) {
  contactTrigger.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();

    const isOpen = !contactPopover.hasAttribute('hidden');
    if (isOpen) {
      closeContactPopover();
    } else {
      contactPopover.removeAttribute('hidden');
      contactTrigger.setAttribute('aria-expanded', 'true');
    }
  });

  contactClose?.addEventListener('click', (event) => {
    event.stopPropagation();
    closeContactPopover({ restoreFocus: true });
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-contact-wrap')) closeContactPopover();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !contactPopover.hasAttribute('hidden')) {
      closeContactPopover({ restoreFocus: true });
    }
  });
}
