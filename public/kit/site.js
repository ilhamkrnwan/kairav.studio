// Kairav Studio page behaviour shared by every page: theme switch and the nav bar.
  // ponytail: theme follows the system until the visitor picks one; the pick is kept in localStorage.
  // The switch opens as a circle from the button (View Transitions); without it, colours fade for .45s.
  document.querySelector('[data-theme-toggle]').addEventListener('click', e => {
    const el = document.documentElement;
    const dark = el.dataset.theme ? el.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const apply = () => {
      el.dataset.theme = dark ? 'light' : 'dark';
      el.classList.add('kv-theme-spin'); setTimeout(() => el.classList.remove('kv-theme-spin'), 520);
      try { localStorage.setItem('kairav-theme', el.dataset.theme) } catch (err) {}
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    if (!document.startViewTransition) { el.classList.add('kv-theme-fade'); apply(); return setTimeout(() => el.classList.remove('kv-theme-fade'), 500); }
    const r = e.currentTarget.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => el.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.2, .8, .2, 1)', pseudoElement: '::view-transition-new(root)' }));
  });
  // nav: pill once the page moves, away while reading down (back on any scroll up); a pill follows the pointer and rests on the current page
  (() => {
    const root = document.documentElement, nav = document.querySelector('.nav');
    let lastY = scrollY;
    function onScroll() {
      const y = scrollY;
      root.classList.toggle('is-scrolled', y > 16);
      if (!nav.classList.contains('is-open')) root.classList.toggle('nav-away', y > 640 && y > lastY + 2 ? true : y < lastY - 2 ? false : root.classList.contains('nav-away'));
      lastY = y;
    }
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
    nav.addEventListener('focusin', () => root.classList.remove('nav-away'));
    const toggle = nav.querySelector('.nav__toggle'); let passing = false;
    const closeSoftly = e => {
      if (passing || !nav.classList.contains('is-open') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault(); e.stopImmediatePropagation();
      if (nav.classList.contains('is-closing')) return;
      nav.classList.add('is-closing');
      setTimeout(() => { nav.classList.remove('is-closing'); passing = true; toggle.click(); passing = false; }, 300);
    };
    toggle.addEventListener('click', closeSoftly, true);

    const bar = nav.querySelector('.nav__links'), ind = nav.querySelector('.nav__ind');
    const links = [...bar.querySelectorAll('.nav__link')], current = links.find(a => a.getAttribute('aria-current') === 'page');
    const place = (a, instant = false) => {
      links.forEach(l => l.classList.toggle('is-hot', l === a));
      if (!a) return ind.classList.remove('is-on');
      if (instant) ind.style.transition = 'none';
      const r = a.getBoundingClientRect(), b = bar.getBoundingClientRect();
      ind.style.left = (r.left - b.left) + 'px'; ind.style.width = r.width + 'px';
      ind.classList.toggle('is-current', a === current); ind.classList.add('is-on');
      if (instant) { void ind.offsetWidth; ind.style.transition = ''; }
    };
    links.forEach(a => { a.addEventListener('pointerenter', () => place(a)); a.addEventListener('focus', () => place(a)); });
    bar.addEventListener('pointerleave', () => place(current));
    bar.addEventListener('focusout', e => { if (!bar.contains(e.relatedTarget)) place(current); });
    addEventListener('resize', () => place(current, true));
    place(current, true);
    document.fonts?.ready.then(() => place(current, true));
    requestAnimationFrame(() => requestAnimationFrame(() => {
      onScroll();
      place(current, true);
      root.classList.remove('nav-boot');
      root.classList.add('kv-ready');
    }));
  })();
