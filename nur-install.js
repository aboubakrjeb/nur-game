/* Nūr: offline support and "Install app".
   - Registers sw.js so the game opens offline once it has been opened online.
   - Android and desktop Chrome/Edge: shows an "Install app" bar that opens the browser's own install prompt.
   - iPhone and iPad: shows how to add the game to the Home Screen (Share, then Add to Home Screen).
   - Hidden inside the installed app, inside the Android/iOS app (Capacitor), on #admin, and for 14 days after "Not now".
   Other scripts can call NurInstall.open() (for example from a menu) and check NurInstall.canInstall(). */
(function () {
  var native = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  if (!native && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }

  var T = {
    en: { title: 'Install Nūr', body: 'Play full screen from your home screen, even offline.', install: 'Install', later: 'Not now',
      iosBody: 'Tap the Share button {share} at the bottom of Safari, then “Add to Home Screen”.', ok: 'Got it', done: 'Nūr is installed. Open it from your home screen.' },
    ar: { title: 'ثبّت لعبة نور', body: 'العب بملء الشاشة من الشاشة الرئيسية، حتى بدون إنترنت.', install: 'تثبيت', later: 'ليس الآن',
      iosBody: 'اضغط زر المشاركة {share} أسفل سفاري، ثم «إضافة إلى الشاشة الرئيسية».', ok: 'حسنًا', done: 'تم تثبيت نور. افتحها من الشاشة الرئيسية.' },
    nl: { title: 'Installeer Nūr', body: 'Speel schermvullend vanaf je beginscherm, ook offline.', install: 'Installeren', later: 'Niet nu',
      iosBody: 'Tik op de Deel-knop {share} onderaan in Safari en kies “Zet op beginscherm”.', ok: 'Begrepen', done: 'Nūr is geïnstalleerd. Open het vanaf je beginscherm.' }
  };
  var lang = function () { var l = (document.documentElement.lang || '').slice(0, 2); return T[l] ? l : 'en'; };
  var t = function (k) { return T[lang()][k]; };

  var KEY = 'nur-install-later', WAIT = 14 * 864e5;
  var standalone = function () { return native || navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches; };
  var ua = navigator.userAgent;
  var ios = /iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var snoozed = function () { try { return Date.now() - (+localStorage.getItem(KEY) || 0) < WAIT; } catch (e) { return false; } };
  var deferred = null, bar = null;

  var css = '#nurInstall{position:fixed;inset-inline:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:9000;max-width:460px;margin:0 auto;display:flex;gap:12px;align-items:center;padding:12px 14px;border-radius:var(--r-lg,16px);border:1px solid var(--line-strong,#c08f3a99);background:var(--surface-glass,#0b1430e0);color:var(--ink,#f1e6c9);box-shadow:var(--shadow-2,0 24px 60px #000a);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-family:var(--font-ui,system-ui,sans-serif);animation:nurInUp .35s var(--ease,ease) both}'
    + '#nurInstall img{width:44px;height:44px;border-radius:10px;flex:none}'
    + '#nurInstall .ni-t{flex:1;min-width:0}#nurInstall b{display:block;font-size:15px}#nurInstall p{margin:2px 0 0;font-size:13px;line-height:1.4;color:var(--ink-soft,#d9d2bd)}'
    + '#nurInstall .ni-b{display:flex;flex-direction:column;gap:6px;flex:none}#nurInstall button{font:inherit;font-size:13px;padding:7px 12px;border-radius:var(--r-pill,999px);cursor:pointer;border:1px solid var(--line-strong,#c08f3a99);background:transparent;color:inherit;min-height:34px}'
    + '#nurInstall button.ni-go{background:linear-gradient(180deg,var(--gold-hi,#ffd98a),var(--gold,#e2ac46));color:var(--gold-ink,#1a1206);border-color:transparent;font-weight:600}'
    + '#nurInstall svg{width:16px;height:16px;vertical-align:-3px;margin:0 2px}'
    + '@keyframes nurInUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}'
    + '@media (prefers-reduced-motion:reduce){#nurInstall{animation:none}}';
  var shareIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Share"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';

  function close(snooze) {
    if (snooze) try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
    if (bar) { bar.remove(); bar = null; }
  }

  function show(force) {
    if (bar || standalone() || location.hash === '#admin') return false;
    if (!force && snoozed()) return false;
    if (!deferred && !ios) return false;
    if (!document.getElementById('nurInstallCss')) {
      var s = document.createElement('style'); s.id = 'nurInstallCss'; s.textContent = css; document.head.appendChild(s);
    }
    bar = document.createElement('div');
    bar.id = 'nurInstall'; bar.setAttribute('role', 'dialog'); bar.setAttribute('aria-label', t('title'));
    bar.dir = lang() === 'ar' ? 'rtl' : 'ltr';
    var body = deferred ? t('body') : t('iosBody').replace('{share}', shareIcon);
    bar.innerHTML = '<img src="icon-192.png" alt=""><div class="ni-t"><b></b><p></p></div><div class="ni-b">'
      + (deferred ? '<button type="button" class="ni-go"></button>' : '') + '<button type="button" class="ni-no"></button></div>';
    bar.querySelector('b').textContent = t('title');
    bar.querySelector('p').innerHTML = body;
    var go = bar.querySelector('.ni-go'), no = bar.querySelector('.ni-no');
    no.textContent = deferred ? t('later') : t('ok');
    no.onclick = function () { close(true); };
    if (go) {
      go.textContent = t('install');
      go.onclick = function () {
        var d = deferred; deferred = null; close(false);
        d.prompt();
        d.userChoice.then(function (c) { if (c.outcome !== 'accepted') close(true); }).catch(function () {});
      };
    }
    document.body.appendChild(bar);
    return true;
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    // Give players a moment with the game before asking.
    setTimeout(function () { show(false); }, 25000);
  });
  window.addEventListener('appinstalled', function () { deferred = null; close(false); });
  if (ios && !standalone()) setTimeout(function () { show(false); }, 25000);

  window.NurInstall = {
    canInstall: function () { return !standalone() && (!!deferred || ios); },
    installed: standalone,
    open: function () { return show(true); }
  };
})();
