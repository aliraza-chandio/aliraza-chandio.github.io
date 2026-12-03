(() => {
  const grid = document.getElementById('projectGrid');
  const modal = document.getElementById('projectModal');
  const modalContent = document.getElementById('modalContent');
  const filterBtns = [...document.querySelectorAll('.filter-btn')];
  if (!grid) return;

  const escapeHtml = value => String(value || '').replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));

  function cardTemplate(project, index) {
    const sizeClass = index % 7 === 0 || index % 7 === 3 ? 'project-wide' : 'project-small';
    return `
      <article class="project-card ${sizeClass}" tabindex="0" data-project-id="${project.id}" data-cursor="project">
        <div class="project-media"><img src="${project.image}" alt="${escapeHtml(project.title)}" loading="lazy"><div class="project-overlay"></div></div>
        <div class="project-meta">
          <div class="project-meta-left">
            <span class="project-index">${String(index + 1).padStart(2, '0')}</span>
            <h3>${escapeHtml(project.title)}</h3>
            <div class="project-tags"><span>${escapeHtml(project.categoryLabel)}</span></div>
          </div>
          <span class="project-arrow">↗</span>
        </div>
      </article>`;
  }

  function render(filter = 'all') {
    const filtered = filter === 'all' ? window.projects : window.projects.filter(p => p.category === filter);
    grid.innerHTML = filtered.map(cardTemplate).join('');
    grid.querySelectorAll('.project-card').forEach(card => {
      const open = () => openModal(Number(card.dataset.projectId));
      card.addEventListener('click', open);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });
    document.dispatchEvent(new CustomEvent('portfolio:projects-rendered'));
  }

  function openModal(id) {
    const p = window.projects.find(item => item.id === id);
    if (!p || !modalContent || !modal) return;
    modalContent.innerHTML = `
      <div class="modal-hero"><img src="${p.image}" alt="${escapeHtml(p.title)}"></div>
      <div class="modal-grid">
        <div>
          <h2 id="modalTitle">${escapeHtml(p.title)}</h2>
          <div class="modal-meta">${escapeHtml(p.categoryLabel)}</div>
        </div>
        <div class="modal-sections">
          <a class="btn btn-primary" href="${p.link}" target="_blank" rel="noopener">View project <span>↗</span></a>
        </div>
      </div>`;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modal.querySelector('.modal-close')?.focus();
  }

  function closeModal() {
    modal?.classList.remove('open');
    modal?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));
    if (window.gsap) {
      gsap.to(grid, { opacity: 0, y: 12, duration: .18, onComplete: () => {
        render(btn.dataset.filter);
        gsap.to(grid, { opacity: 1, y: 0, duration: .32 });
      }});
    } else render(btn.dataset.filter);
  }));

  modal?.querySelectorAll('[data-modal-close]').forEach(el => el.addEventListener('click', closeModal));
  window.addEventListener('keydown', e => { if (e.key === 'Escape' && modal?.classList.contains('open')) closeModal(); });
  render();
})();
