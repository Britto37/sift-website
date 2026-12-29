// The phone illustration: folder filters and the three tabs.
{
  const pills = [...document.querySelectorAll('.pills button')];
  const rows = [...document.querySelectorAll('.rows li')];
  for (const p of pills) p.addEventListener('click', () => {
    for (const q of pills) q.setAttribute('aria-pressed', q === p);
    for (const r of rows) r.hidden = p.dataset.f !== 'all' && r.dataset.f !== p.dataset.f;
    p.parentElement.scrollTo({ left: p.offsetLeft - 60, behavior: 'auto' });
  });

  const tabs = [...document.querySelectorAll('[role=tab]')];
  const show = tab => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    }
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t));
    t.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      const next = tabs[(i + step + tabs.length) % tabs.length];
      show(next);
      next.focus();
    });
  });
}
