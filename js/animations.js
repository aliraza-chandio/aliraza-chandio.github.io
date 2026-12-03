(() => {
  document.documentElement.classList.add('js');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !window.gsap) {
    document.querySelectorAll('.reveal-up,.reveal-scale').forEach(el => { el.style.opacity = 1; el.style.transform = 'none'; });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  const lenis = window.Lenis ? new Lenis({ duration:1.05, smoothWheel:true, wheelMultiplier:.9 }) : null;
  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const heroTl = gsap.timeline({ defaults:{ ease:'power3.out' } });
  heroTl.from('.hero-line', { yPercent:110, opacity:0, duration:1, stagger:.11 })
        .to('.reveal-up', { y:0, opacity:1, duration:.75, stagger:.08 }, '-=.55')
        .to('.reveal-scale', { scale:1, opacity:1, duration:.9, ease:'expo.out' }, '-=.7');

  if (document.querySelector('.project-card')) {
    gsap.from('.project-card', { y:30, opacity:0, duration:.55, stagger:.04, ease:'power3.out' });
  }

  gsap.utils.toArray('.section-title,.display-title,.profile-title').forEach(el => {
    gsap.from(el, { scrollTrigger:{ trigger:el, start:'top 86%' }, y:50, opacity:0, duration:.85, ease:'power3.out' });
  });

  gsap.utils.toArray('.service-card,.tech-card,.experience-card,.education-card,.certification-card').forEach((el, i) => {
    gsap.from(el, { scrollTrigger:{ trigger:el, start:'top 92%' }, y:30, opacity:0, duration:.55, delay:(i%3)*.04, ease:'power3.out' });
  });

  document.addEventListener('portfolio:projects-rendered', () => {
    gsap.from('.project-card', { y:30, opacity:0, duration:.55, stagger:.04, ease:'power3.out' });
    ScrollTrigger.refresh();
  });
})();
