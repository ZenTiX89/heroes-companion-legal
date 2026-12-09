// Gewählte Sprache merken, damit die Startseite nicht zurückspringt.
document.querySelectorAll('.lang-switch a[data-lang]').forEach((link) => {
  link.addEventListener('click', () => {
    try { localStorage.setItem('lang', link.dataset.lang); } catch (e) { /* ohne Speicher geht es auch */ }
  });
});
