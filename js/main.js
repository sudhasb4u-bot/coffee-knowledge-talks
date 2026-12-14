/* Coffee Knowledge Talks — interactions */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', links.classList.contains('open'));
    });
  }

  document.querySelectorAll('.acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.acc-item');
      const wasOpen = item.classList.contains('open');
      // Optional: close siblings in same accordion
      const parent = item.parentElement;
      if (parent?.classList.contains('accordion-exclusive')) {
        parent.querySelectorAll('.acc-item.open').forEach((el) => {
          if (el !== item) {
            el.classList.remove('open');
            el.querySelector('.acc-btn')?.setAttribute('aria-expanded', 'false');
          }
        });
      }
      item.classList.toggle('open', !wasOpen);
      btn.setAttribute('aria-expanded', String(!wasOpen));
    });
  });

  // Highlight active nav link
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((a) => {
    const href = a.getAttribute('href') || '';
    if (
      href === path ||
      (path === '' && href.includes('index')) ||
      (path === 'index.html' && href.includes('index'))
    ) {
      a.classList.add('active');
    }
  });
});
