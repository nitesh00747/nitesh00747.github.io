{
  // Page content lives in index.html. This file only adds behaviour:
  // the migration animation, the skill filter and the mobile menu.

  const $ = (s) => document.querySelector(s);
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Migration grid: legacy scripts turning into GT Framework tests ----

  const panel = $('.migration');
  const cells = [...document.querySelectorAll('#grid i')];
  const moved = $('#moved');
  const total = cells.length;

  const finish = () => {
    cells.forEach(c => c.classList.add('done'));
    moved.textContent = total + '+';
    panel.classList.add('migrated');
  };

  if (reduceMotion || !('IntersectionObserver' in window)) {
    finish();
  } else {
    // A shuffled order makes the conversion read as work spread across the suite.
    const order = cells.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    moved.textContent = '0';
    const duration = 2600;
    let start = null;
    let shown = 0;
    const step = (t) => {
      if (start === null) start = t;
      const k = Math.min(1, (t - start) / duration);
      const target = Math.round((1 - Math.pow(1 - k, 2)) * total);
      for (; shown < target; shown++) cells[order[shown]].classList.add('done');
      moved.textContent = shown;
      if (k < 1) requestAnimationFrame(step);
      else finish();
    };
    // Start when the panel is on screen, so phone visitors see it happen too.
    const startWhenSeen = new IntersectionObserver((entries) => {
      if (!entries.some(en => en.isIntersecting)) return;
      startWhenSeen.disconnect();
      setTimeout(() => requestAnimationFrame(step), 350);
    }, { threshold: 0.35 });
    startWhenSeen.observe(panel);
  }

  // ---- Skill filter: pick a chip to highlight work and projects that use it ----

  const note = $('#filter-note');
  const defaultNote = note.textContent;
  const targets = [...document.querySelectorAll('[data-tags]')];
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
  let active = null;

  document.addEventListener('click', (ev) => {
    const chip = ev.target.closest('.chip');
    if (!chip) return;
    const skill = chip.dataset.skill;
    active = active === skill ? null : skill;
    document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.skill === active)));
    const hits = { work: 0, project: 0 };
    targets.forEach(el => {
      const match = !!active && el.dataset.tags.split('|').includes(active);
      if (match) hits[el.dataset.kind]++;
      el.classList.toggle('match', match);
      el.classList.toggle('dim', !!active && !match);
    });
    if (!active) {
      note.textContent = defaultNote;
      return;
    }
    const parts = [];
    if (hits.work) parts.push(plural(hits.work, 'work highlight at Assurant', 'work highlights at Assurant'));
    if (hits.project) parts.push(plural(hits.project, 'public project', 'public projects'));
    note.textContent = `${active}: highlighted in ${parts.join(' and ')}. Pick it again to clear.`;
  });

  // ---- Mobile menu ----

  const menu = $('#menu');
  const links = $('#links');
  const closeMenu = () => {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
  };
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', (ev) => {
    if (ev.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape' && links.classList.contains('open')) {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('click', (ev) => {
    if (links.classList.contains('open') && !ev.target.closest('.nav')) closeMenu();
  });

  // ---- Highlight the nav link for the section on screen ----

  if ('IntersectionObserver' in window) {
    const navLinks = [...links.querySelectorAll('a')];
    const sectionWatch = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(s => sectionWatch.observe(s));
  }
}
