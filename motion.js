(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const pointerMotion = matchMedia('(hover: hover) and (pointer: fine)');
  document.querySelectorAll('.project-card:has(.project-visual)').forEach((card) => {
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      card.style.removeProperty('--project-x');
      card.style.removeProperty('--project-y');
    };
    card.addEventListener('pointermove', (event) => {
      if (reducedMotion.matches || !pointerMotion.matches) return;
      const bounds = card.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, 2 * (event.clientX - bounds.left) / bounds.width - 1));
      const y = Math.max(-1, Math.min(1, 2 * (event.clientY - bounds.top) / bounds.height - 1));
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        card.style.setProperty('--project-x', x);
        card.style.setProperty('--project-y', y);
      });
    });
    card.addEventListener('pointerleave', reset);
    card.addEventListener('pointercancel', reset);
    pointerMotion.addEventListener('change', reset);
    reducedMotion.addEventListener('change', reset);
    window.addEventListener('blur', reset);
  });

  const timeline = document.querySelector('.experience');
  if (!timeline) return;
  const stages = [...timeline.querySelectorAll('article')];
  let visible = false;
  let frame = 0;
  const update = () => {
    frame = 0;
    if (reducedMotion.matches) {
      timeline.classList.remove('timeline-motion');
      return;
    }
    // Measure the marker centers, including responsive sizes and translated text.
    const positions = stages.map((stage) => {
      const marker = getComputedStyle(stage, '::before');
      return stage.offsetTop + parseFloat(marker.top) + parseFloat(marker.height) / 2;
    });
    const start = positions[0];
    const length = positions.at(-1) - start;
    const cursor = innerHeight * .72 - timeline.getBoundingClientRect().top;
    const progress = Math.max(0, Math.min(1, (cursor - start) / Math.max(1, length)));
    timeline.style.setProperty('--line-top', `${start}px`);
    timeline.style.setProperty('--line-height', `${length}px`);
    timeline.style.setProperty('--timeline-progress', progress);
    timeline.classList.add('timeline-motion');
    stages.forEach((stage, i) => stage.classList.toggle('is-reached', cursor >= positions[i]));
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }, { rootMargin: '100px' });
  observer.observe(timeline);
  window.addEventListener('scroll', () => { if (visible && !reducedMotion.matches) schedule(); }, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  new ResizeObserver(schedule).observe(timeline);
  reducedMotion.addEventListener('change', schedule);
  schedule();
})();
