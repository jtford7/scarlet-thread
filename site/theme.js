/* Light and dark (Woven) themes. Loads in <head> so the page never flashes the wrong palette.
   Dark is the default; a stored choice (light) wins. Pages framed by the app follow the app. */
(() => {
  const KEY = 'st-theme', root = document.documentElement;
  const stored = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  let choice = stored();
  const current = () => choice === 'light' ? 'light' : 'dark';
  function apply() {
    const t = current();
    root.dataset.theme = t;
    document.querySelectorAll('.theme-toggle').forEach(b => {
      b.setAttribute('aria-label', t === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('aria-pressed', String(t === 'dark'));
    });
    document.querySelectorAll('iframe').forEach(send);
  }
  function send(f) { try { f.contentWindow.postMessage({ stTheme: current() }, '*'); } catch (e) {} }
  function set(t) { choice = t; try { localStorage.setItem(KEY, t); } catch (e) {} apply(); }
  addEventListener('storage', e => { if (e.key === KEY) { choice = e.newValue; apply(); } });
  addEventListener('message', e => { if (e.source === parent && e.data && /^(light|dark)$/.test(e.data.stTheme)) { choice = e.data.stTheme; apply(); } });
  document.addEventListener('load', e => { if (e.target.tagName === 'IFRAME') send(e.target); }, true);
  const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="moon" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg>';
  window.stTheme = {
    current, set, toggle: () => set(current() === 'dark' ? 'light' : 'dark'),
    button: () => `<button type="button" class="theme-toggle" onclick="stTheme.toggle()">${icon}</button>`,
    refresh: apply
  };
  apply();
})();
