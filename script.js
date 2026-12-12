{
  // ---- Content: edit these lists to update the page ----

  const skills = [
    { group: 'Test automation', items: ['Playwright', 'Selenium', 'Reqnroll', 'NUnit', 'Page Object Model'] },
    { group: 'Languages', items: ['TypeScript', 'JavaScript', 'C#'] },
    { group: 'AI in testing', items: ['MCP servers', 'Claude Code', 'Playwright test agents', 'AI agents'] },
    { group: 'Testing practice', items: ['Flaky test analysis', 'Test impact analysis', 'Test data management'] },
    { group: 'CI and tooling', items: ['GitHub Actions', 'Azure DevOps', 'Node.js', 'Vite'] }
  ];

  const projects = [
    {
      name: 'Flake Forensics',
      url: 'https://github.com/nitesh00747/flake-forensics',
      meta: 'Claude Code plugin and CLI · 2026',
      text: 'Finds tests that pass and fail on the same commit, proves why from CI history (timing, selectors, test data, test order, environment) and proposes a real fix instead of a sleep, retry or bigger timeout.',
      proof: ['11', 'test frameworks it reads results from, including Playwright, Selenium C# and Reqnroll'],
      tags: ['Flaky test analysis', 'TypeScript', 'Claude Code', 'GitHub Actions', 'Azure DevOps', 'Playwright', 'Selenium', 'Reqnroll']
    },
    {
      name: 'Smart test selection',
      url: 'https://github.com/nitesh00747/smart-test-selection',
      meta: 'Test impact analysis for Playwright · 2026',
      text: 'Records which lines each UI test runs, reads your git diff, and runs only the tests a change can affect. When it is unsure, it runs more, not less.',
      proof: ['0 of 93', 'planted bugs got past selection, while running 48% of tests on average'],
      tags: ['Test impact analysis', 'Playwright', 'TypeScript', 'GitHub Actions', 'Node.js']
    },
    {
      name: 'test-data-mcp',
      url: 'https://github.com/nitesh00747/test-data-mcp',
      meta: 'MCP server · 2026',
      text: 'Fresh, isolated test data on request for Playwright tests and AI agents. Ask for a user with two items in the cart and an expired card, and get one through the API with its own login and automatic cleanup.',
      proof: ['3 ms vs 447 ms', 'to build a 3-item cart through the API instead of the UI'],
      tags: ['MCP servers', 'Test data management', 'Playwright', 'TypeScript', 'Claude Code', 'AI agents']
    },
    {
      name: 'Prompt-driven automation',
      url: 'https://github.com/nitesh00747/PromtDrivenAutomation_JavaScript',
      meta: 'Playwright framework with AI agents · 2026',
      text: 'Describe a test in plain English. Agents check it is not already covered, plan it, write it with page objects and fixtures, and repair it when it breaks. A person approves every plan and reviews every pull request.',
      proof: ['3', 'browsers every test runs on, with no retries hiding flaky tests'],
      tags: ['Playwright test agents', 'Playwright', 'TypeScript', 'JavaScript', 'Page Object Model', 'AI agents', 'Claude Code', 'GitHub Actions']
    },
    {
      name: 'Snake',
      url: 'https://github.com/nitesh00747/snake-game',
      meta: 'Browser game · 2026',
      text: 'A small Snake game for the browser with keyboard and swipe controls. Built for fun.',
      proof: null,
      tags: ['TypeScript', 'Vite']
    }
  ];

  // A "todo" value shows as a dashed placeholder until you replace it.
  const todo = (label) => `<span class="todo">${label}</span>`;

  const experience = [
    {
      when: 'Now',
      now: true,
      title: 'Lead IT QA',
      org: 'Assurant · January 2026 to present',
      text: 'Software quality and test automation.'
    },
    {
      when: '2026',
      title: 'Open-source testing projects',
      org: 'GitHub, on my own time',
      text: 'Published Flake Forensics, smart test selection, test-data-mcp and a prompt-driven Playwright framework.'
    },
    {
      when: '2018 to 2025',
      title: 'Contractor at Assurant',
      org: 'Capgemini · April 2018 to 2025',
      text: 'Tested Assurant software as a Capgemini contractor. Moved into test automation around 2019, with Selenium and C# with Reqnroll, then JavaScript and TypeScript with Playwright.'
    },
    {
      when: '2010',
      title: 'Started in software testing',
      org: 'Patni Computer Systems, which became part of iGate in 2011 and Capgemini in 2015',
      text: 'Manual and functional testing, where I learned how software really breaks.'
    }
  ];

  const reach = [
    { k: 'GitHub', v: 'github.com/nitesh00747', href: 'https://github.com/nitesh00747' },
    { k: 'LinkedIn', v: 'linkedin.com/in/nitesh-guleria', href: 'https://www.linkedin.com/in/nitesh-guleria/' },
    { k: 'Email', v: 'niteshguleria@gmail.com', href: 'mailto:niteshguleria@gmail.com' },
    { k: 'Based in', v: 'Miami area, Florida' }
  ];

  // ---- Rendering ----

  const $ = (s) => document.querySelector(s);

  $('#skill-groups').innerHTML = skills.map(g => `
    <div class="group">
      <h3>${g.group}</h3>
      <div class="chips">${g.items.map(s => `<button class="chip" type="button" aria-pressed="false" data-skill="${s}">${s}</button>`).join('')}</div>
    </div>`).join('');

  $('#cards').innerHTML = projects.map(p => `
    <article class="card" data-tags="${p.tags.join('|')}">
      <div>
        <h3>${p.name}</h3>
        <p class="meta">${p.meta}</p>
      </div>
      <p>${p.text}</p>
      ${p.proof ? `<div class="proof"><b>${p.proof[0]}</b><span>${p.proof[1]}</span></div>` : ''}
      <ul class="tags">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>
      <a class="go" href="${p.url}">View on GitHub</a>
    </article>`).join('');

  $('#timeline').innerHTML = experience.map(e => `
    <li class="${e.now ? 'now' : ''}">
      <div class="when">${e.when}</div>
      <div class="what">
        <h3>${e.title}</h3>
        <span class="org">${e.org}</span>
        <p>${e.text}</p>
      </div>
    </li>`).join('');

  $('#reach').innerHTML = reach.map(r => `
    <li><span class="k">${r.k}</span>${r.href ? `<a href="${r.href}">${r.v}</a>` : `<span class="v">${r.v}</span>`}</li>`).join('');

  $('#year').textContent = new Date().getFullYear();

  // ---- Skill filter: pick a chip to highlight projects that use it ----

  const note = $('#filter-note');
  const defaultNote = note.textContent;
  let active = null;

  document.addEventListener('click', (ev) => {
    const chip = ev.target.closest('.chip');
    if (!chip) return;
    const skill = chip.dataset.skill;
    active = active === skill ? null : skill;
    document.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.skill === active)));
    let hits = 0;
    document.querySelectorAll('.card').forEach(card => {
      const match = !!active && card.dataset.tags.split('|').includes(active);
      if (match) hits++;
      card.classList.toggle('match', match);
      card.classList.toggle('dim', !!active && !match);
    });
    note.textContent = active
      ? `${hits} ${hits === 1 ? 'project uses' : 'projects use'} ${active}. Pick it again to clear.`
      : defaultNote;
    if (active && hits) document.querySelector('.card.match').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' });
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
