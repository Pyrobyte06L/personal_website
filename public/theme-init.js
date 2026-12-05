// Applies the saved colour theme before the page is painted (avoids a flash of the wrong theme).
(function () {
  var theme = 'dark';
  try {
    var saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch (e) { /* storage blocked: keep default */ }
  document.documentElement.setAttribute('data-theme', theme);
})();
