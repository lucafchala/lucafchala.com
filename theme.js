(function () {
    var d = document.documentElement;
    function saved() { var m = document.cookie.match(/(?:^|; )lf_theme=(light|dark)/); return m && m[1]; }
    function paint(t) {
        d.dataset.theme = t;
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = t === 'light' ? '#f4efe6' : '#0d0c0a';
    }
    var t = saved();
    if (!t) { try { t = localStorage.getItem('theme'); } catch (e) {} }
    if (t !== 'light' && t !== 'dark') {
        t = window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    paint(t);
    d.classList.add('js');

    // The page can come back to the screen as it was, without running this again:
    // the Back button (bfcache), or a tab left open. Follow a choice made
    // meanwhile on any *.lucafchala.com page. (The language: app.js.)
    function follow() { var s = saved(); if (s) paint(s); }
    addEventListener('pageshow', function (e) { if (e.persisted) follow(); });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) follow(); });
})();
