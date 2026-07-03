// Fetch navigation items from backend and insert into site nav
fetch('/nav-items')
  .then(res => res.json())
  .then(items => {
    // prefer existing `.nav-links` (used by site) but also support a <nav><ul> structure
    const navList = document.querySelector('nav.nav-links');
    const navUl = document.querySelector('nav ul');
    if (navList) {
      // insert links at the start without removing existing CTA
      const existing = navList.innerHTML || '';
      const fetched = items.map(item => `<a href="${item.href}">${item.name}</a>`).join('');
      navList.innerHTML = fetched + existing;
      return;
    }

    if (navUl) {
      navUl.innerHTML = items.map(item => `\n<li style="margin:0 20px;">\n  <a href="${item.href}" class="nav-link" style="color:#fff; text-decoration:none;">${item.name}</a>\n</li>`).join('');
    }
  })
  .catch(err => { console.warn('Failed to load nav items:', err); });
