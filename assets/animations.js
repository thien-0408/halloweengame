// Short, optional effects. The pages remain usable without Anime.js.
window.studyMotion = (() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const active = new Map();
  let enabled = true;

  function stop() {
    for (const [animation, restore] of active) {
      animation.pause();
      restore();
    }
  }
  reduced.addEventListener('change', stop);

  function play(selector, properties, gap = 0) {
    if (!enabled || reduced.matches || !window.anime) return;
    const targets = [...document.querySelectorAll(selector)];
    if (!targets.length) return;
    const original = targets.map(el => [el.style.opacity, el.style.transform]);
    const animation = anime({
      targets, ...properties, delay: anime.stagger(gap),
      duration: 320, easing: 'easeOutCubic', complete: restore
    });
    function restore() {
      targets.forEach((el, i) => {
        [el.style.opacity, el.style.transform] = original[i];
      });
      active.delete(animation);
    }
    active.set(animation, restore);
  }

  return {
    stop,
    enable(value) {
      enabled = value;
      if (!value) stop();
    },
    reveal(selector, gap = 55) {
      play(selector, {opacity: [0.35, 1], translateY: [10, 0]}, gap);
    },
    pop(selector) {
      play(selector, {scale: [0.86, 1.06, 1]}, 50);
    }
  };
})();
