(() => {
  // Restoring a deep link should never replay the hero entrance off-screen.
  if (scrollY < 100 && (!location.hash || location.hash === '#top')) {
    document.documentElement.classList.add('intro-ready');
    setTimeout(() => document.documentElement.classList.remove('intro-ready'), 1500);
  }

  const header = document.querySelector('.site-header');
  const links = [...header.querySelectorAll('nav a')];
  const sections = links.map(link => document.querySelector(link.getAttribute('href')));
  header.classList.add('scroll-nav');
  let previousY = Math.max(0, scrollY);
  let direction = 0;
  let travel = 0;
  let frame = 0;
  const update = () => {
    frame = 0;
    const y = Math.max(0, scrollY);
    const delta = y - previousY;
    const nextDirection = Math.sign(delta);
    if (nextDirection && nextDirection !== direction) { travel = 0; direction = nextDirection; }
    travel += Math.abs(delta);
    if (y < 100) {
      header.classList.remove('is-compact', 'is-hidden');
    } else {
      header.classList.add('is-compact');
      if (travel > 12) header.classList.toggle('is-hidden', direction > 0);
    }
    previousY = y;
    let active = -1;
    const threshold = Math.max(140, innerHeight * .3);
    sections.forEach((section, i) => { if (section.getBoundingClientRect().top <= threshold) active = i; });
    links.forEach((link, i) => {
      if (i === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  document.addEventListener('portfolio:languagechange', schedule);
  update();
})();
