{
  // ---- Content: edit these lists to update the page ----

  const skills = [
    { group: 'Guidewire and insurance', items: ['GT Framework', 'GT:API', 'PolicyCenter', 'BillingCenter', 'ClaimCenter', 'P&C insurance'] },
    { group: 'Test automation', items: ['Playwright', 'Selenium', 'Reqnroll', 'NUnit', 'API testing', 'Page Object Model'] },
    { group: 'AI in testing', items: ['AI agents', 'MCP servers', 'Claude Code', 'Playwright test agents'] },
    { group: 'Languages', items: ['TypeScript', 'JavaScript', 'C#'] },
    { group: 'Testing practice', items: ['Flaky test analysis', 'Test impact analysis', 'Test data management'] },
    { group: 'CI and tooling', items: ['GitHub Actions', 'Azure DevOps', 'Node.js'] }
  ];

  // Highlights from my day job. Tags link them to the skill filter.
  const work = [
    {
      title: 'AI-assisted framework migration',
      text: "Led the move of 650+ Guidewire automation scripts from an in-house framework to Guidewire's GT Framework. I designed and built AI agents that converted the legacy scripts, cutting migration effort by 72% compared with rewriting them by hand.",
      tags: ['GT Framework', 'AI agents', 'P&C insurance', 'PolicyCenter', 'BillingCenter', 'ClaimCenter']
    },
    {
      title: 'API test automation',
      text: 'Built API automation into the GT Framework (GT:API) to check PolicyCenter, BillingCenter and ClaimCenter services and integrations, so defects surface earlier and fewer checks depend on slow end-to-end UI tests.',
      tags: ['GT:API', 'API testing', 'GT Framework', 'PolicyCenter', 'BillingCenter', 'ClaimCenter']
    },
    {
      title: 'Core systems and customer portals in step',
      text: 'Maintain automation across Selenium with C# and Reqnroll for the core insurance systems, plus JavaScript automation for the digital customer portals, so both stay covered together.',
      tags: ['Selenium', 'C#', 'Reqnroll', 'JavaScript', 'P&C insurance']
    }
  ];

  const projects = [
    {
      name: 'Flake Forensics',
      url: 'https://github.com/nitesh00747/flake-forensics',
      meta: 'Claude Code plugin and CLI, 2026',
      text: 'Finds tests that pass and fail on the same commit, proves why from CI history (timing, selectors, test data, test order, environment) and proposes a real fix instead of a sleep, retry or bigger timeout.',
      proof: ['11', 'test frameworks it reads results from, including Playwright, Selenium C# and Reqnroll'],
      tags: ['Flaky test analysis', 'TypeScript', 'Claude Code', 'GitHub Actions', 'Azure DevOps', 'Playwright', 'Selenium', 'Reqnroll']
    },
    {
      name: 'Smart test selection',
      url: 'https://github.com/nitesh00747/smart-test-selection',
      meta: 'Test impact analysis for Playwright, 2026',
      text: 'Records which lines each UI test runs, reads your git diff, and runs only the tests a change can affect. When it is unsure, it runs more, not less.',
      proof: ['0 of 93', 'planted bugs got past selection, while running 48% of tests on average'],
      tags: ['Test impact analysis', 'Playwright', 'TypeScript', 'GitHub Actions', 'Node.js']
    },
    {
      name: 'test-data-mcp',
      url: 'https://github.com/nitesh00747/test-data-mcp',
      meta: 'MCP server, 2026',
      text: 'Fresh, isolated test data on request for Playwright tests and AI agents. Ask for a user with two items in the cart and an expired card, and get one through the API with its own login and automatic cleanup.',
      proof: ['3 ms vs 447 ms', 'to build a 3-item cart through the API instead of the UI'],
      tags: ['MCP servers', 'Test data management', 'Playwright', 'TypeScript', 'Claude Code', 'AI agents', 'API testing']
    },
    {
      name: 'Prompt-driven automation',
      url: 'https://github.com/nitesh00747/PromtDrivenAutomation_JavaScript',
      meta: 'Playwright framework with AI agents, 2026',
      text: 'Describe a test in plain English. Agents check it is not already covered, plan it, write it with page objects and fixtures, and repair it when it breaks. A person approves every plan and reviews every pull request.',
      proof: ['3', 'browsers every test runs on, with no retries hiding flaky tests'],
      tags: ['Playwright test agents', 'Playwright', 'TypeScript', 'JavaScript', 'Page Object Model', 'AI agents', 'Claude Code', 'GitHub Actions']
    }
  ];

  const experience = [
    {
      when: '2026 to now',
      now: true,
      title: 'Lead IT QA',
      org: 'Assurant, Miami (remote)',
      text: "Lead test automation for Assurant's Guidewire InsuranceSuite programs, moving legacy automation onto the GT Framework and using AI agents to speed up delivery."
    },
    {
      when: '2023 to 2025',
      title: 'Test Engineering Manager',
      org: 'Capgemini, Miami',
      text: "Test engineering for Assurant's programs as a Capgemini consultant, until joining Assurant directly in January 2026."
    },
    {
      when: '2020 to 2022',
      title: 'Senior Test Consultant',
      org: 'Capgemini, Miami',
      text: 'Test automation for Assurant with Selenium, C# and Reqnroll.'
    },
    {
      when: '2016 to 2019',
      title: 'Test Consultant',
      org: 'Capgemini, Pune, then Kansas City, then Miami',
      text: 'Joined Capgemini in Pune in 2016, worked in Kansas City, and moved to Miami to work with Assurant in April 2018. Moved into test automation in 2019.'
    },
    {
      when: '2012 to 2016',
      title: 'Senior Software Engineer, then Technical Lead',
      org: 'iGate, Pune',
      text: 'Grew from senior engineer to technical lead, and received iGate’s Value Innovation Award in 2012.'
    },
    {
      when: '2010 to 2012',
      title: 'Software Engineer',
      org: 'Patni Computer Systems, Gujarat',
      text: 'Started in manual and functional testing, where I learned how software really breaks.'
    }
  ];

  const certs = [
    { name: 'Professional Scrum Master I (PSM I)', by: 'Scrum.org', year: 2020 },
    { name: 'Selenium WebDriver with C#', by: 'Udemy', year: 2022 },
    { name: 'REST API testing and automation with Postman', by: 'Udemy', year: 2020 },
    { name: 'JMeter: performance and load testing', by: 'LinkedIn Learning', year: 2020 },
    { name: 'Agile testing', by: 'LinkedIn Learning', year: 2020 },
    { name: 'Value Innovation Award', by: 'iGate', year: 2012 }
  ];

  const activity = 'https://www.linkedin.com/in/nitesh-guleria/recent-activity/all/';
  const posts = [
    {
      title: 'Self-healing tests should read intent, not guess',
      text: 'Why healing a broken selector from the accessibility tree and the element’s role beats letting AI make blind guesses, and why every heal should be logged for the team.',
      url: activity
    },
    {
      title: 'From finding defects to predicting them',
      text: 'Using code churn, complexity and years of bug history to run the tests a change actually needs and flag risky pull requests before they merge.',
      url: activity
    },
    {
      title: 'Breaking the regression ceiling',
      text: 'How AI pushes automation past the happy path into complex functional flows and negative testing, and why risk coverage is the metric that matters.',
      url: activity
    }
  ];

  const reach = [
    { k: 'LinkedIn', v: 'linkedin.com/in/nitesh-guleria', href: 'https://www.linkedin.com/in/nitesh-guleria/' },
    { k: 'GitHub', v: 'github.com/nitesh00747', href: 'https://github.com/nitesh00747' },
    { k: 'Email', v: 'niteshguleria@gmail.com', href: 'mailto:niteshguleria@gmail.com' },
    { k: 'Based in', v: 'Miami area, Florida' }
  ];

  // ---- Rendering ----

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  $('#skill-groups').innerHTML = skills.map(g => `
    <div class="group">
      <h3>${g.group}</h3>
      <div class="chips">${g.items.map(s => `<button class="chip" type="button" aria-pressed="false" data-skill="${esc(s)}">${esc(s)}</button>`).join('')}</div>
    </div>`).join('');

  $('#work-list').innerHTML = work.map(w => `
    <li class="work-item" data-kind="work" data-tags="${esc(w.tags.join('|'))}">
      <h3>${w.title}</h3>
      <p>${w.text}</p>
    </li>`).join('');

  $('#cards').innerHTML = projects.map(p => `
    <article class="card" data-kind="project" data-tags="${esc(p.tags.join('|'))}">
      <div class="card-head">
        <h3>${p.name}</h3>
        <p class="meta">${p.meta}</p>
      </div>
      <p>${p.text}</p>
      ${p.proof ? `<p class="proof"><b>${p.proof[0]}</b> <span>${p.proof[1]}</span></p>` : ''}
      <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <a class="go" href="${p.url}" aria-label="View ${p.name} on GitHub">View on GitHub</a>
    </article>`).join('');

  $('#timeline').innerHTML = experience.map(e => `
    <li class="${e.now ? 'now' : ''}">
      <p class="when">${e.when}</p>
      <div class="what">
        <h3>${e.title}</h3>
        <p class="org">${e.org}</p>
        <p>${e.text}</p>
      </div>
    </li>`).join('');

  $('#certs').innerHTML = certs.map(c => `
    <li><span class="cert-name">${c.name}</span><span class="cert-by">${c.by}, ${c.year}</span></li>`).join('');

  $('#posts').innerHTML = posts.map(p => `
    <li>
      <a href="${p.url}">
        <h3>${p.title}</h3>
        <p>${p.text}</p>
        <span class="read">Read on LinkedIn</span>
      </a>
    </li>`).join('');

  $('#reach').innerHTML = reach.map(r => `
    <li><span class="k">${r.k}</span>${r.href ? `<a href="${r.href}">${r.v}</a>` : `<span class="v">${r.v}</span>`}</li>`).join('');

  $('#year').textContent = new Date().getFullYear();

  // ---- Migration grid: 650 legacy scripts turning into GT Framework tests ----

  const TOTAL = 650;
  const grid = $('#grid');
  const moved = $('#moved');
  // A shuffled order makes the conversion read as work spread across the suite.
  const order = Array.from({ length: TOTAL }, (_, i) => i);
  for (let i = TOTAL - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const cells = [];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < TOTAL; i++) {
    const c = document.createElement('i');
    frag.appendChild(c);
    cells.push(c);
  }
  grid.appendChild(frag);

  const finish = () => {
    cells.forEach(c => c.classList.add('done'));
    moved.textContent = TOTAL;
    document.body.classList.add('migrated');
  };

  if (reduceMotion) {
    finish();
  } else {
    moved.textContent = 0;
    const duration = 2600;
    let start = null;
    let shown = 0;
    const step = (t) => {
      if (start === null) start = t;
      const k = Math.min(1, (t - start) / duration);
      const target = Math.round((1 - Math.pow(1 - k, 2)) * TOTAL);
      for (; shown < target; shown++) cells[order[shown]].classList.add('done');
      moved.textContent = shown;
      if (k < 1) requestAnimationFrame(step);
      else finish();
    };
    // Start when the panel is on screen, so phone visitors see it happen too.
    const panel = $('.migration');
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
  let active = null;

  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  document.addEventListener('click', (ev) => {
    const chip = ev.target.closest('.chip');
    if (!chip) return;
    const skill = chip.dataset.skill;
    active = active === skill ? null : skill;
    document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.skill === active)));
    const hits = { work: 0, project: 0 };
    let first = null;
    document.querySelectorAll('[data-tags]').forEach(el => {
      const match = !!active && el.dataset.tags.split('|').includes(active);
      if (match) {
        hits[el.dataset.kind]++;
        first = first || el;
      }
      el.classList.toggle('match', match);
      el.classList.toggle('dim', !!active && !match);
    });
    if (!active) {
      note.textContent = defaultNote;
      return;
    }
    const parts = [];
    if (hits.work) parts.push(plural(hits.work, 'work highlight', 'work highlights'));
    if (hits.project) parts.push(plural(hits.project, 'public project', 'public projects'));
    note.textContent = parts.length
      ? `${active} shows up in ${parts.join(' and ')}. Pick it again to clear.`
      : `${active} isn't featured in the highlights on this page. Pick it again to clear.`;
    if (first) first.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
  });

  // ---- Mobile menu ----

  const menu = $('#menu');
  const links = $('#links');
  menu.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', (ev) => {
    if (ev.target.closest('a')) {
      links.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
    }
  });

  // ---- Highlight the nav link for the section on screen ----

  const navLinks = [...links.querySelectorAll('a')];
  const sectionWatch = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => sectionWatch.observe(s));
}
