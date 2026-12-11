(() => {
  'use strict';

  const measurementId = 'G-K4502PGZ0X';
  const storageKey = 'atelier_cal_analytics_consent_v1';
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  let analyticsLoaded = false;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });

  const readChoice = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (!saved || !['granted', 'denied'].includes(saved.choice) || !Number.isFinite(saved.at) || saved.at > Date.now() || Date.now() - saved.at >= lifetime) {
        localStorage.removeItem(storageKey);
        return null;
      }
      return saved.choice;
    } catch (error) {
      return null;
    }
  };

  const saveChoice = (choice) => {
    try { localStorage.setItem(storageKey, JSON.stringify({ choice, at: Date.now() })); } catch (error) {}
  };

  const enableAnalytics = () => {
    window['ga-disable-' + measurementId] = false;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    if (analyticsLoaded) return;
    analyticsLoaded = true;
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { send_page_view: true, anonymize_ip: true });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.appendChild(script);
  };

  const disableAnalytics = () => {
    window['ga-disable-' + measurementId] = true;
    window.gtag('consent', 'update', { analytics_storage: 'denied' });
  };

  const style = document.createElement('style');
  style.textContent = `
    html.cal-consent-open{overflow:hidden}
    .cal-consent{box-sizing:border-box;position:fixed;inset:0;width:min(560px,calc(100% - 32px));max-width:none;max-height:calc(100dvh - 32px);overflow:auto;margin:auto;padding:28px;border:1px solid rgba(213,171,91,.6);border-radius:18px;background:#141516;color:#fff;box-shadow:0 18px 55px rgba(0,0,0,.4);font:500 16px/1.6 Arial,sans-serif}
    .cal-consent:not([open]){display:none!important}.cal-consent::backdrop{background:rgba(0,0,0,.72);backdrop-filter:blur(4px)}
    .cal-consent strong{display:block;margin:0 0 12px;font-size:23px;line-height:1.3}.cal-consent p{margin:0;color:rgba(255,255,255,.82)}.cal-consent a{color:#e6bd6b;text-decoration:underline}
    .cal-consent-actions{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:24px}.cal-consent button{min-height:48px;padding:12px;border:1px solid #d9ae5b;border-radius:10px;background:transparent;color:#fff;font:700 16px Arial,sans-serif;cursor:pointer}.cal-consent .cal-accept{background:#d9ae5b;color:#151515}.cal-consent :focus-visible{outline:3px solid #fff;outline-offset:3px}
    .cal-cookie-settings{flex-basis:100%;width:100%;box-sizing:border-box;padding:16px;text-align:center}.cal-cookie-manage{position:static;display:inline-block;border:0;background:transparent;color:inherit;padding:8px;font:inherit;font-size:13px;text-decoration:underline;cursor:pointer;min-height:44px}
    @media(max-width:600px){.cal-consent{width:calc(100% - 24px);padding:22px}.cal-consent strong{font-size:21px}}
  `;
  document.head.appendChild(style);

  const banner = document.createElement('dialog');
  banner.className = 'cal-consent';
  banner.setAttribute('aria-modal', 'true');
  banner.setAttribute('aria-label', 'Choix des cookies de mesure d’audience');
  banner.innerHTML = '<strong>Votre choix concernant les cookies</strong><p>Avec votre accord, Google Analytics nous aide à mesurer les visites et à améliorer le site. Vous pouvez accepter ou refuser sans conséquence sur votre navigation. <a href="/confidentialite.html">En savoir plus</a>.</p><div class="cal-consent-actions"><button type="button" class="cal-accept">Accepter</button><button type="button" class="cal-refuse">Refuser</button></div>';
  banner.querySelector('p').id = 'cal-consent-description';
  banner.setAttribute('aria-describedby', 'cal-consent-description');
  const manage = document.createElement('button');
  manage.type = 'button';
  manage.className = 'cal-cookie-manage';
  manage.textContent = 'Gérer les cookies';
  const settings = document.createElement('div');
  settings.className = 'cal-cookie-settings';
  settings.append(manage);
  document.body.append(banner);
  (document.querySelector('footer') || document.body).append(settings);

  let choice = readChoice();
  let previousFocus = null;
  const applyChoice = (value) => {
    value === 'granted' ? enableAnalytics() : disableAnalytics();
    window.dispatchEvent(new CustomEvent('atelier-cal-consent-set', { detail: { choice: value } }));
  };
  const openChoices = () => {
    if (banner.open) return;
    previousFocus = document.activeElement;
    document.documentElement.classList.add('cal-consent-open');
    banner.showModal();
    banner.querySelector('.cal-accept').focus();
  };
  const choose = (value) => {
    choice = value;
    saveChoice(value);
    applyChoice(value);
    banner.close();
  };
  banner.addEventListener('close', () => {
    document.documentElement.classList.remove('cal-consent-open');
    if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
  });
  banner.addEventListener('cancel', (event) => {
    if (!choice) event.preventDefault();
  });
  banner.querySelector('.cal-accept').addEventListener('click', () => choose('granted'));
  banner.querySelector('.cal-refuse').addEventListener('click', () => choose('denied'));
  manage.addEventListener('click', openChoices);
  // Reading the stored choice must not restart its six-month lifetime.
  if (choice) applyChoice(choice);
  // The privacy notice remains readable before making a choice.
  else if (!/\/confidentialite(?:\.html)?\/?$/.test(location.pathname)) openChoices();
})();
