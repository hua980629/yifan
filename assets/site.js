(() => {
  const profile = window.profile || {};
  document.querySelectorAll('[data-link]').forEach(el => {
    const url = profile[el.dataset.link];
    if (!url || !/^https?:[/][/]/i.test(url)) return;
    el.href = url;
    (el.closest('[hidden]') || el).hidden = false;
  });
  document.documentElement.classList.add('js');
  document.querySelectorAll('button[aria-controls]').forEach(button => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    button.hidden = false;
    function toggle(open) {
      button.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('open',open);
    }
    button.addEventListener('click', () => toggle(!panel.classList.contains('open')));
    document.addEventListener('click', e => {
      if (!button.contains(e.target) && !panel.contains(e.target)) toggle(false);
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && panel.classList.contains('open')) {
        toggle(false);
        button.focus();
      }
    });
  });
})();
