(() => {
  'use strict';
  const menuToggle = document.querySelector('.mobile-toggle');
  const nav = document.getElementById('primary-nav');
  const intent = document.querySelector('.intent-menu');
  const intentSummary = intent.querySelector('summary');
  function closeNav() { nav.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded','false'); intent.open = false; }
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    if (!open) intent.open = false;
  });
  nav.addEventListener('click', e => { if (e.target.closest('a')) closeNav(); });
  document.addEventListener('click', e => { if (!intent.contains(e.target)) intent.open = false; });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && intent.open) { intent.open = false; intentSummary.focus(); }
    else if (e.key === 'Escape' && nav.classList.contains('is-open')) { closeNav(); menuToggle.focus(); }
  });
  const desktop = matchMedia('(min-width: 851px)');
  desktop.addEventListener('change', closeNav);
  const dialog = document.getElementById('interest-dialog');
  const form = document.getElementById('interest-form');
  const confirmation = document.getElementById('demo-confirmation');
  const title = document.getElementById('dialog-title');
  const preference = document.getElementById('sample-preference');
  const kinds = {
    'Garden interest': ['Growing vegetables and herbs', 'Learning to garden', 'Gardening with my household', 'Other garden interests'],
    'Volunteer interest': ['Building or preparing garden beds', 'Garden maintenance', 'Community outreach', 'Teaching or sharing skills', 'Helping wherever needed'],
    'Community partnership': ['Providing materials or supplies', 'Sharing resources or expertise', 'Food access collaboration', 'Community outreach', 'Other partnership ideas'],
    'Perennial Membership': ['Understanding recurring giving', 'Supporting garden supplies', 'Supporting accessibility and education', 'Helping the garden develop']
  };
  let previousFocus = null;
  function closeDialog() { dialog.close(); }
  function clearDemo() { form.reset(); form.hidden = false; confirmation.hidden = true; }
  document.querySelectorAll('[data-interest]').forEach(button => {
    button.addEventListener('click', () => {
      previousFocus = button; clearDemo();
      const kind = button.dataset.interest;
      title.textContent = kind;
      preference.replaceChildren(new Option('Choose an interest', '', true, true));
      preference.options[0].disabled = true;
      for (const value of kinds[kind] || []) preference.add(new Option(value, value));
      dialog.showModal();
      dialog.querySelector('.dialog-close').focus();
    });
  });
  dialog.querySelector('.dialog-close').addEventListener('click', closeDialog);
  dialog.querySelector('.close-confirmation').addEventListener('click', closeDialog);
  dialog.addEventListener('click', e => { if (e.target === dialog) closeDialog(); });
  dialog.addEventListener('close', () => { clearDemo(); previousFocus?.focus(); previousFocus = null; });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    form.reset(); form.hidden = true; confirmation.hidden = false;
    confirmation.querySelector('button').focus();
  });
  // Explicitly disable any network submission. The demo uses no analytics, storage or backend.
})();