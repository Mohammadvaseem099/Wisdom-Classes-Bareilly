(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];

  // Mobile navigation
  const menu = $('.menu-toggle'), nav = $('.nav-links');
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(open));
      menu.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      menu.textContent = open ? '✕' : '☰';
    });
    $$('.nav-links a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.textContent = '☰';
    }));
  }

  // Active navigation link
  const page = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-links a').forEach(a => { if (a.getAttribute('href') === page) a.classList.add('active'); });

  // Shared enquiry modal
  const modal = $('#enquiryModal');
  const openModal = (course = '') => {
    if (!modal) return;
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false');
    const select = $('#modalCourse');
    if (select && course) select.value = course;
    const first = $('input[name="name"]', modal);
    if (first) setTimeout(() => first.focus(), 50);
  };
  const closeModal = () => { if (modal) { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); } };
  $$('[data-open-modal]').forEach(el => el.addEventListener('click', e => {
    e.preventDefault(); openModal(el.dataset.course || '');
  }));
  $$('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  if (modal) {
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  }

  // Filter cards (courses and results)
  $$('[data-filter-group]').forEach(group => {
    const buttons = $$('[data-filter]', group);
    const targetSelector = group.dataset.filterTarget;
    const cards = $$(targetSelector);
    buttons.forEach(btn => btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.toggle('active', b === btn));
      const filter = btn.dataset.filter;
      cards.forEach(card => card.hidden = !(filter === 'all' || card.dataset.category === filter));
    }));
  });
  $$('[data-course-enquire]').forEach(btn => btn.addEventListener('click', () => openModal(btn.dataset.courseEnquire)));

  // FAQ accordion
  $$('.faq-question').forEach(btn => btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const open = item.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  }));

  // Client-side form validation and confirmation (demo only; no backend connected)
  $$('form[data-enquiry-form]').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let valid = true;
      $$('[data-required]', form).forEach(field => {
        const error = $('[data-error-for="' + field.name + '"]', form);
        let message = '';
        if (!field.value.trim()) message = 'This field is required.';
        else if (field.name === 'phone' && !/^[6-9]\d{9}$/.test(field.value.replace(/\D/g, ''))) message = 'Enter a valid 10-digit Indian mobile number.';
        if (error) error.textContent = message;
        if (message) valid = false;
      });
      if (!valid) return;
      const success = $('.form-success', form);
      if (success) { success.textContent = 'Thank you! Your enquiry has been recorded in this demo. Please call us to confirm your visit.'; success.classList.add('show'); }
      form.reset();
    });
    $$('input,select,textarea', form).forEach(field => field.addEventListener('input', () => {
      const error = $('[data-error-for="' + field.name + '"]', form);
      if (error) error.textContent = '';
    }));
  });

  // Scroll reveal
  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    revealItems.forEach(el => observer.observe(el));
  } else revealItems.forEach(el => el.classList.add('visible'));
})();
