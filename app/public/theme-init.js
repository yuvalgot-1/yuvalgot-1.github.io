// Runs before the page is drawn (a file, since the page's security policy allows no inline
// script): applies the visitor's light/dark choice, so the app never flashes in the other look.
// The loading screen is the same green in both looks. The app keeps the choice under the same
// key (maslulim:theme) and sets the browser bar colour once it shows.
(function () {
  try {
    if (JSON.parse(localStorage.getItem('maslulim:theme')) === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) { /* no storage: light look */ }
})();
