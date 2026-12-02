/* Dark mode, set before the page draws (no light flash). The switch in the
   top bar (portfolio.js) stores the choice in localStorage "pfDark". */
(function () {
  try { if (localStorage.getItem('pfDark') === '1') document.documentElement.classList.add('pf-dark'); } catch (e) {}
})();
