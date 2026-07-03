// Fetch navigation items from backend and insert into site nav
fetch('/nav-items')
  .then(res => res.json())
  .then(items => {
    const navContainer = document.querySelector('nav.nav-links');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const activePath = currentPage === '' ? 'index.html' : currentPage;
    const links = items.map(item => {
      const classes = [/apply/i.test(item.name) ? 'nav-cta' : '', item.href === activePath ? 'active' : ''].filter(Boolean).join(' ');
      return `<a href="${item.href}"${classes ? ` class="${classes}"` : ''}>${item.name}</a>`;
    }).join('');

    if (navContainer) {
      navContainer.innerHTML = links;
      return;
    }

    // fallback: find a <nav> and insert a ul
    const navEl = document.querySelector('nav');
    if (navEl) {
      const ul = document.createElement('ul');
      ul.style.display = 'flex';
      ul.style.gap = '20px';
      ul.style.alignItems = 'center';
      ul.innerHTML = items.map(item => `\n<li style="list-style:none; margin:0 12px;">\n  <a href="${item.href}" class="nav-link" style="color:#fff; text-decoration:none;">${item.name}</a>\n</li>`).join('');
      navEl.appendChild(ul);
    }
  })
  .catch(err => { console.warn('Failed to load nav items:', err); });
