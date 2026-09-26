(() => {
  const portrait = document.querySelector('.portrait-depth');
  const scene = portrait?.querySelector('.portrait-scene');
  if (!scene) return;

  const motion = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let frame = 0;
  const reset = () => {
    cancelAnimationFrame(frame);
    scene.style.setProperty('--pointer-x', 0);
    scene.style.setProperty('--pointer-y', 0);
  };

  portrait.addEventListener('pointermove', (event) => {
    if (!motion.matches) return;
    const bounds = portrait.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - .5) * 2));
    const y = Math.max(-1, Math.min(1, ((event.clientY - bounds.top) / bounds.height - .5) * 2));
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      scene.style.setProperty('--pointer-x', x);
      scene.style.setProperty('--pointer-y', y);
    });
  });
  portrait.addEventListener('pointerleave', reset);
  portrait.addEventListener('pointercancel', reset);
  motion.addEventListener('change', reset);
  window.addEventListener('blur', reset);
})();
