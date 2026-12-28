// Keep links usable when scripting is unavailable.
const menu = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const setMenu = open => menu.setAttribute('aria-expanded', String(open));
menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', event => {
  if (!nav.contains(event.target) || event.target.closest('a')) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target)) setMenu(false);
});
nav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

function revealSections() {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('arriving');
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('[data-reveal], main .content-section, main .cta, .prose > h2, .guide-card')
    .forEach(section => observer.observe(section));
}

// The HTML is a complete, unpinned sequence. Reuse its three unique screens
// on larger viewports, keeping one moving mask across all three form steps.
function checkInTour(sequence) {
  const steps = [...sequence.querySelectorAll('li')];
  const stage = document.createElement('div');
  stage.className = 'stage';
  const dots = document.createElement('nav');
  dots.className = 'dots';
  dots.setAttribute('aria-label', 'Daily check-in steps');
  const screen = document.createElement('div');
  screen.className = 'screen';
  const images = new Map();
  const slides = steps.map(step => {
    const image = step.querySelector('img');
    if (!images.has(image.src)) {
      const copy = image.cloneNode();
      images.set(image.src, copy);
      screen.append(copy);
    }
    const link = document.createElement('a');
    link.href = '#' + step.id;
    link.setAttribute('aria-label', step.querySelector('h3').textContent);
    dots.append(link);
    return { step, link, image: images.get(image.src), focus: step.querySelector('.mask')?.dataset.focus };
  });
  const mask = document.createElement('span');
  mask.className = 'mask';
  mask.dataset.focus = 'phase';
  screen.append(mask);
  stage.append(dots, screen);
  sequence.prepend(stage);
  sequence.classList.add('pinned');

  function show(current) {
    for (const slide of slides) {
      const selected = slide === current;
      slide.step.classList.toggle('active', selected);
      if (selected) slide.link.setAttribute('aria-current', 'step');
      else slide.link.removeAttribute('aria-current');
    }
    for (const image of images.values()) {
      image.classList.toggle('active', image === current.image);
      image.setAttribute('aria-hidden', String(image !== current.image));
    }
    mask.classList.toggle('spotlight', Boolean(current.focus));
    if (current.focus) mask.dataset.focus = current.focus;
    current.image.alt = current.step.querySelector('img').alt;
  }

  // A narrow observation band through the center of the pinned phone.
  let observer;
  function observeSteps() {
    observer?.disconnect();
    const middle = (window.innerHeight + 96) / 2;
    const closest = slides.find(({step}) => step.getBoundingClientRect().bottom > middle);
    show(closest || slides[slides.length - 1]);
    observer = new IntersectionObserver(entries => {
      const visible = entries.find(entry => entry.isIntersecting);
      if (visible) show(slides.find(slide => slide.step === visible.target));
    }, { rootMargin: (1 - middle) + 'px 0px ' + (middle + 1 - window.innerHeight) + 'px 0px' });
    steps.forEach(step => observer.observe(step));
  }
  observeSteps();
  window.addEventListener('resize', observeSteps);
  return () => {
    observer.disconnect();
    window.removeEventListener('resize', observeSteps);
    sequence.classList.remove('pinned');
    stage.remove();
  };
}

if ('IntersectionObserver' in window) {
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches) revealSections();
  const sequence = document.querySelector('.sequence');
  if (sequence) {
    const large = matchMedia('screen and (min-width: 841px) and (min-height: 540px) and (prefers-reduced-motion: no-preference)');
    let unpin;
    function adapt() {
      unpin?.();
      unpin = large.matches ? checkInTour(sequence) : null;
    }
    large.addEventListener('change', adapt);
    adapt();
  }
}
