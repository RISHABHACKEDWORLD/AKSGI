// Fetch navigation items from backend and insert into site nav
fetch('/nav-items')
  .then(res => res.json())
  .then(items => {
    const navContainer = document.querySelector('nav.nav-links');
    // build link markup, marking Apply specially as CTA
    const links = items.map(item => {
      if (/apply/i.test(item.name)) return `<a href="${item.href}" class="nav-cta">${item.name}</a>`;
      return `<a href="${item.href}">${item.name}</a>`;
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
