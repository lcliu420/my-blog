(() => {
  const layout = document.querySelector('.chapter-reading');
  const article = layout?.querySelector('main');
  const sidebar = layout?.querySelector('.chapter-outline');
  const disclosure = sidebar?.querySelector('details');
  const list = disclosure?.querySelector('ol');
  if (!article || !sidebar || !disclosure || !list) return;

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
  const updateDisclosure = () => { disclosure.open = desktop.matches; };
  updateDisclosure();
  desktop.addEventListener('change', updateDisclosure);
  sidebar.hidden = false;
  layout.classList.add('has-outline');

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
