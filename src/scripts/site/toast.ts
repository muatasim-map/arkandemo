import { T } from './i18n';

/**
 * Dummy controls (data-todo) look and behave like the real thing, then say
 * plainly that the feature is not live yet. Wire each one before launch.
 */
export function initToasts() {
  const toast = document.getElementById('toast');
  if (!toast) return;
  let timer = 0;
  document.addEventListener('click', (e) => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-todo]');
    if (!t) return;
    e.preventDefault();
    toast.textContent = `${T(t.dataset.todo ?? '')}: ${T('coming soon')}.`;
    toast.classList.add('is-on');
    clearTimeout(timer);
    timer = window.setTimeout(() => toast.classList.remove('is-on'), 2400);
  });
}
