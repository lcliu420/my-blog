(() => {
  const layout = document.querySelector('.chapter-reading');
  const article = layout?.querySelector('main');
  const sidebar = layout?.querySelector('.chapter-outline');
  const list = sidebar?.querySelector('ol');
  const toggle = document.querySelector('.chapter-outline-toggle');
  if (!article || !sidebar || !list || !toggle) return;

  const headings = [...article.querySelectorAll(':scope > ' + article.dataset.outlineHeadings)];
  if (article.hasAttribute('data-outline-skip-title')) headings.shift();
  if (headings.length === 0) return;

  const links = new Map();
  const generated = new Set();
  for (const heading of headings) {
    const text = heading.textContent.trim().replace(/\s+/g, ' ');
    if (!text) continue;
    if (!heading.id) {
      const slug = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
      const prefix = 'chapter-section-' + (slug || 'section');
      let id = prefix;
      let suffix = 2;
      while (document.getElementById(id)) id = prefix + '-' + suffix++;
      heading.id = id;
      generated.add(id);
    }
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = '#' + encodeURIComponent(heading.id);
    link.textContent = text;
    item.append(link);
    list.append(item);
    links.set(heading.id, link);
  }
  if (links.size === 0) return;

  const desktop = window.matchMedia('(min-width: 960px)');
  const preference = { desktop: true, mobile: false };

  for (const mode of Object.keys(preference)) {
    try {
      const stored = localStorage.getItem('blog:chapter-outline:' + mode);
      if (stored === 'open' || stored === 'closed') preference[mode] = stored === 'open';
    } catch {
      // This tab keeps its preference even when storage is unavailable.
    }
  }

  const currentMode = () => desktop.matches ? 'desktop' : 'mobile';

  function showOutline(open) {
    sidebar.hidden = !open;
    layout.classList.toggle('is-outline-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? '收起目录' : '展开目录';
  }

  toggle.addEventListener('click', () => {
    const mode = currentMode();
    const open = !preference[mode];
    preference[mode] = open;
    showOutline(open);
    try {
      localStorage.setItem('blog:chapter-outline:' + mode, open ? 'open' : 'closed');
    } catch {
      // The toggle still works for this page.
    }
  });

  showOutline(preference[currentMode()]);
  desktop.addEventListener('change', () => showOutline(preference[currentMode()]));
  toggle.hidden = false;

  function currentFragment() {
    try {
      return decodeURIComponent(location.hash.slice(1));
    } catch {
      return '';
    }
  }

  function markCurrent() {
    const fragment = currentFragment();
    for (const [id, link] of links) {
      if (id === fragment) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  window.addEventListener('hashchange', markCurrent);
  markCurrent();
  const initialFragment = currentFragment();
  if (generated.has(initialFragment)) {
    requestAnimationFrame(() => document.getElementById(initialFragment)?.scrollIntoView());
  }
})();
