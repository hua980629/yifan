(() => {
  const profile = window.profile || {};
  document.querySelectorAll('[data-link]').forEach(el => {
    const url = profile[el.dataset.link];
    if (!url || !/^https?:[/][/]/i.test(url)) return;
    el.href = url;
    (el.closest('[hidden]') || el).hidden = false;
  });
  if (profile.office) {
    const office = document.querySelector('#office');
    if (office) { office.textContent = profile.office; office.parentElement.hidden = false; }
  }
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
  const year = document.querySelector('#year'), tier = document.querySelector('#tier');
  if (year && tier) {
    const papers = [...document.querySelectorAll('[data-year]')];
    const filter = () => {
      papers.forEach(p => p.hidden = Boolean((year.value && p.dataset.year !== year.value) || (tier.value && p.dataset.tier !== tier.value)));
      document.querySelector('#no-papers').hidden = papers.some(p => !p.hidden);
    };
    year.addEventListener('change',filter);
    tier.addEventListener('change',filter);
    window.addEventListener('pageshow',filter);
    document.querySelector('#filters').hidden = false;
    filter();
  }
  const form = document.querySelector('#mail');
  if(form) {
    form.parentElement.hidden=false;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const address=document.querySelector('#email').getAttribute('href');
      location.href=address+'?subject='+encodeURIComponent(form.elements.topic.value)+'&body='+encodeURIComponent(form.elements.message.value);
    });
  }
})();
