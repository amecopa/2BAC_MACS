(function () {
  'use strict';
  const root = document.querySelector('[data-study-unit]');
  if (!root) return;
  const cards = [...root.querySelectorAll('[data-session-card]')];
  const filter = root.querySelector('[data-session-filter]');
  const unit = root.dataset.studyUnit;
  const key = 'macs2.reviewed.' + unit;
  let reviewed = [];
  try { const saved = JSON.parse(localStorage.getItem(key) || '[]'); if (Array.isArray(saved)) reviewed = saved.filter(id => cards.some(c => c.dataset.sessionCard === id)); } catch (_) {}
  function refresh() {
    cards.forEach(card => {
      const done = reviewed.includes(card.dataset.sessionCard);
      card.classList.toggle('is-reviewed', done);
      card.querySelector('[data-reviewed]').checked = done;
      card.hidden = filter.value === 'pending' && done || filter.value === 'reviewed' && !done;
    });
    root.querySelector('[data-review-count]').textContent = `${reviewed.length} de ${cards.length} sesiones revisadas`;
    root.querySelector('progress').value = reviewed.length;
    root.querySelector('[data-empty-list]').hidden = cards.some(c => !c.hidden);
    const next = cards.find(c => !reviewed.includes(c.dataset.sessionCard));
    const resume = root.querySelector('[data-resume]');
    resume.href = next ? next.querySelector('[data-open-theory]').getAttribute('href') : '#sesiones';
    resume.textContent = next ? `Continuar por ${next.dataset.sessionCard} →` : 'Todas revisadas: vuelve a los puntos difíciles';
  }
  cards.forEach(card => card.querySelector('[data-reviewed]').addEventListener('change', e => {
    const id = card.dataset.sessionCard;
    reviewed = e.target.checked ? [...new Set([...reviewed, id])] : reviewed.filter(x => x !== id);
    try { localStorage.setItem(key, JSON.stringify(reviewed)); } catch (_) { root.querySelector('[data-storage-note]').textContent = 'El navegador no permite guardar el progreso. Las marcas se mantienen durante esta visita.'; }
    refresh();
  }));
  filter.addEventListener('change', refresh);
  refresh();
  const E = window.CalendarEngine, D = window.COURSE_DATA;
  if (E && D) {
    const plan = E.plan(D);
    const dateFormat = new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    for (const card of cards) {
      const event = plan.events.find(s => s.id === card.dataset.sessionCard);
      const el = card.querySelector('[data-session-date]');
      el.textContent = event ? dateFormat.format(E.parse(event.date)) + ' · planificación docente' : 'Fecha pendiente de programación';
      if (event) el.setAttribute('datetime', event.date);
    }
    const dates = plan.events.filter(s => s.themeId === unit).map(s => s.date).sort();
    const range = root.querySelector('[data-unit-range]');
    range.textContent = dates.length ? `Planificación actual: ${dateFormat.format(E.parse(dates[0]))} – ${dateFormat.format(E.parse(dates.at(-1)))}.` : 'Las sesiones se pueden estudiar sin una fecha asignada.';
  }
})();
