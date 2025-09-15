(function() {
  /**
   * Theme toggler
   * - Reads current data-theme on <body>
   * - Toggles between 'light' and 'dark'
   * - Persists choice in localStorage as 'theme'
   */
  var root = document.body;
  var btn = document.querySelector('.theme-toggle');
  var header = document.querySelector('.site-header');
  if (!btn) return;

  // Initialize from localStorage if present
  var saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  } else if (!root.getAttribute('data-theme')) {
    root.setAttribute('data-theme', 'light');
  }

  function updateIcon() {
    var isDark = root.getAttribute('data-theme') === 'dark';
    btn.querySelector('.toggle-icon').textContent = isDark ? '☀' : '☾';
  }

  btn.addEventListener('click', function() {
    var current = root.getAttribute('data-theme') || 'light';
    var next = current === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateIcon();
  });

  updateIcon();

  // Sticky header surface on scroll
  function onScroll() {
    if (!header) return;
    var y = window.scrollY || document.documentElement.scrollTop;
    if (y > 8) {
      header.classList.add('is-stuck');
    } else {
      header.classList.remove('is-stuck');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


