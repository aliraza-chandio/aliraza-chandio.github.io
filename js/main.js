(() => {
  const cfg = window.siteConfig || {};
  document.documentElement.style.setProperty('--accent', cfg.accent || '#ff6638');
  document.querySelectorAll('[data-config="name"]').forEach(el => el.textContent = cfg.name || '');
  document.querySelectorAll('[data-config="email"]').forEach(el => el.textContent = cfg.email || '');
  document.querySelectorAll('[data-config="location"]').forEach(el => el.textContent = cfg.location || '');
  document.querySelectorAll('[data-config-href="email"]').forEach(el => el.href = cfg.email ? `mailto:${cfg.email}` : '#');
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const socialLinks = document.getElementById('socialLinks');
  if (socialLinks) {
    socialLinks.innerHTML = (cfg.socials || []).map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join('');
  }

  const serviceGrid = document.getElementById('serviceGrid');
  if (serviceGrid) {
    serviceGrid.innerHTML = (window.services || []).map(s => `
      <article class="service-card">
        <span class="service-no">${s.no}</span>
        <div><h3>${s.title}</h3></div>
        <span class="service-icon">↗</span>
      </article>`).join('');
  }

  const experienceGrid = document.getElementById('experienceGrid');
  if (experienceGrid) {
    experienceGrid.innerHTML = (window.experiences || []).map((item, index) => `
      <article class="experience-card">
        <span class="experience-no mono">${String(index + 1).padStart(2, '0')}</span>
        <div class="experience-main">
          <h3>${item.url ? `<a href="${item.url}" target="_blank" rel="noopener">${item.company}</a>` : item.company}</h3>
          <p>${item.role}</p>
        </div>
        <span class="experience-period mono">${item.period}</span>
      </article>`).join('');
  }

  const educationGrid = document.getElementById('educationGrid');
  if (educationGrid) {
    educationGrid.innerHTML = (window.education || []).map((item, index) => `
      <article class="education-card">
        <span class="education-no mono">${String(index + 1).padStart(2, '0')}</span>
        <div><h3>${item.course}</h3><p>${item.institution}</p></div>
        <span class="education-period mono">${item.period}</span>
      </article>`).join('');
  }

  const certificationGrid = document.getElementById('certificationGrid');
  if (certificationGrid) {
    certificationGrid.innerHTML = (window.certifications || []).map(item => `
      <article class="certification-card">
        <div class="certification-image"><img src="${item.image}" alt="${item.name}" loading="lazy"></div>
        <h3>${item.name}</h3>
      </article>`).join('');
  }

  const techGrid = document.getElementById('techGrid');
  if (techGrid) {
    techGrid.innerHTML = (window.technologies || []).map(t => `
      <article class="tech-card">
        <span class="tech-symbol">${t.name.slice(0, 3).toUpperCase()}</span>
        <div><h3>${t.name}</h3><p>${t.group}</p></div>
      </article>`).join('');
  }

  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';
    const start = performance.now();
    const duration = 1200;
    const tick = now => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = `${Math.floor(target * (1 - Math.pow(1 - p, 3)))}${suffix}`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    counterObserver.unobserve(el);
  }), { threshold: .5 });
  counters.forEach(c => counterObserver.observe(c));

  const progress = document.querySelector('.scroll-progress span');
  if (progress) {
    window.addEventListener('scroll', () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = `${max ? scrollY / max * 100 : 0}%`;
    }, { passive: true });
  }

  const stage = document.getElementById('systemStage');
  const cx = document.getElementById('coordX');
  const cy = document.getElementById('coordY');
  stage?.addEventListener('pointermove', e => {
    const r = stage.getBoundingClientRect();
    const x = Math.round(e.clientX - r.left);
    const y = Math.round(e.clientY - r.top);
    if (cx) cx.textContent = String(x).padStart(3, '0');
    if (cy) cy.textContent = String(y).padStart(3, '0');
    stage.querySelectorAll('.system-node').forEach((node, i) => {
      const mx = (x - r.width / 2) / (r.width / 2);
      const my = (y - r.height / 2) / (r.height / 2);
      const d = (i % 2 ? 1 : -1) * 8;
      node.style.transform = `translate(${mx * d}px, ${my * d}px)`;
    });
  });
  stage?.addEventListener('pointerleave', () => stage.querySelectorAll('.system-node').forEach(n => n.style.transform = ''));

  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  const ringLabel = ring?.querySelector('span');
  if (dot && ring && window.matchMedia('(pointer:fine)').matches) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
    }, { passive: true });
    const loop = () => {
      rx += (mx - rx) * .14;
      ry += (my - ry) * .14;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener('mouseover', e => {
      const project = e.target.closest('[data-cursor="project"]');
      ring.classList.toggle('is-project', !!project);
      if (ringLabel) ringLabel.textContent = project ? 'VIEW' : '';
    });
  }
})();
