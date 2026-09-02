export function initInteractions() {
  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();

  const nodes = [...document.querySelectorAll('[data-reveal]:not(.is-visible)')];
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .12 });
    nodes.forEach((node, i) => { node.style.transitionDelay = `${Math.min(i * 55, 280)}ms`; observer.observe(node); });
  } else nodes.forEach(n => n.classList.add('is-visible'));

  const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

  // Galería de variantes oficiales del logo DKTore.
  const logoLayers = [...document.querySelectorAll('[data-logo-layer]')];
  const logoDots = [...document.querySelectorAll('[data-logo-target]')];
  const logoStage = document.querySelector('.brand-logo-stage');

  if (logoLayers.length && logoDots.length) {
    let activeLogo = 0;
    let logoTimer = null;

    const setLogo = (index) => {
      activeLogo = Number(index) % logoLayers.length;
      logoLayers.forEach((layer, i) => layer.classList.toggle('is-active', i === activeLogo));
      logoDots.forEach((dot, i) => {
        dot.classList.toggle('is-active', i === activeLogo);
        dot.setAttribute('aria-pressed', i === activeLogo ? 'true' : 'false');
      });
    };

    const startLogoRotation = () => {
      if (reduced) return;
      clearInterval(logoTimer);
      logoTimer = setInterval(() => setLogo((activeLogo + 1) % logoLayers.length), 5200);
    };

    logoDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        setLogo(Number(dot.dataset.logoTarget));
        startLogoRotation();
      });
    });

    logoStage?.addEventListener('mouseenter', () => clearInterval(logoTimer));
    logoStage?.addEventListener('mouseleave', startLogoRotation);
    logoStage?.addEventListener('focusin', () => clearInterval(logoTimer));
    logoStage?.addEventListener('focusout', startLogoRotation);

    setLogo(0);
    startLogoRotation();
  }

  if (finePointer && !reduced) {
    document.querySelectorAll('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height;
        card.style.setProperty('--x', `${x*100}%`);
        card.style.setProperty('--y', `${y*100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5-y)*2.5}deg) rotateY(${(x-0.5)*3}deg) translateY(-2px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }
}
