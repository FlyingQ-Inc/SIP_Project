// Shared navigation across portfolio pages; academic evidence links retain their URLs.
const pages = [
  ['index.html', 'Home'],
  ['sitetrac.html', 'SiteTrac'],
  ['skythread.html', 'Skythread'],
  ['projects.html', 'Field Work'],
  ['academic.html', 'Academic Portfolio'],
  ['contact.html', 'Contact'],
];
const current = location.pathname.split('/').pop() || 'index.html';
const nav = document.querySelector('header nav');
if (nav) {
  const list = document.createElement('ul');
  nav.setAttribute('aria-label', 'Main navigation');
  for (const [path, label] of pages) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = path;
    link.textContent = label;
    if (path === current) link.setAttribute('aria-current', 'page');
    item.append(link);
    list.append(item);
  }
  nav.replaceChildren(list);
}

// Keep standard same-tab navigation for internal and external links.
