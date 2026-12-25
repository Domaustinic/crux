// Loaded before the page paints, so the wrong theme never flashes.
(() => {
  const root = document.documentElement, system = matchMedia('(prefers-color-scheme: light)');
  const read = (k, ok, d) => { try { const v = localStorage.getItem(k); return ok.includes(v) ? v : d; } catch { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* applies for this visit only */ } };
  const look = {
    get theme() { return look._t ?? read('crux.theme', ['dark', 'light', 'auto'], 'dark'); },
    set theme(v) { look._t = v; write('crux.theme', v); apply(); },
    get grades() { return look._g ?? read('crux.grades', ['color', 'plain'], 'color'); },
    set grades(v) { look._g = v; write('crux.grades', v); apply(); },
    get shown() { return root.dataset.theme; },
  };
  const apply = () => {
    root.dataset.theme = look.theme === 'auto' ? (system.matches ? 'light' : 'dark') : look.theme;
    root.dataset.grades = look.grades;
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', root.dataset.theme === 'light' ? '#f3f4f0' : '#121312');
  };
  system.addEventListener('change', apply);
  apply();
  window.cruxLook = look;
})();
