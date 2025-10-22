// skills.js

document.addEventListener('DOMContentLoaded', function () {
  // animate bars based on CSS variable --pct
  function animateBars(container) {
    const fills = container.querySelectorAll('.bar-fill');
    fills.forEach(f => {
      const pct = getComputedStyle(f).getPropertyValue('--pct') || '0%';
      // small delay for smooth look
      setTimeout(() => {
        f.style.width = pct.trim();
      }, 120);
    });
  }

  // initial animate all
  animateBars(document);

  // filter buttons
  const filters = document.querySelectorAll('.filter-btn');
  const cols = document.querySelectorAll('.skill-col');

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      // active class
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      if (filter === 'all') {
        cols.forEach(c => c.style.display = '');
      } else {
        cols.forEach(c => {
          if (c.getAttribute('data-category') === filter) c.style.display = '';
          else c.style.display = 'none';
        });
      }

      // animate bars in visible columns
      setTimeout(() => {
        const visible = Array.from(cols).filter(c => c.style.display !== 'none');
        visible.forEach(v => animateBars(v));
      }, 40);
    });
  });
});
