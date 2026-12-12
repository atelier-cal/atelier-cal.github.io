/* Christmas welcome: fixed campaign deadline, once per tab session, after cookie choices. */
(() => {
  'use strict';
  const end = Date.parse('2027-01-01T00:00:00+01:00');
  const storageKey = 'atelier_cal_holiday_2026_seen';
  if (Date.now() >= end || typeof HTMLDialogElement === 'undefined') return;
  const seen = () => { try { return sessionStorage.getItem(storageKey) === '1'; } catch (_) { return false; } };
  if (seen()) return;
  const copy = {
    fr: { greeting:'Joyeuses fêtes', signoff:'De belles créations pour vos fêtes.', kicker:'Nouveau · Votre devis en ligne', title:'Les remises se terminent le 31 décembre.', description:'Choisissez votre machine et vos rouleaux, obtenez votre chiffrage et envoyez-nous votre demande directement sur le site.', deadline:'Jusqu’au 31 décembre 2026 à 23h59 · Heure de Paris', quote:'Composer mon devis', next:'OK, continuer sur le site', mail:'Vous préférez nous écrire ? Demander un devis', subject:'Demande de devis — offres de fin d’année', close:'Fermer et continuer sur le site', alt:'Gros plan des rouleaux en bronze avec gravure Abeille sur la machine Atelier CAL', language:'' },
    en: { greeting:'Season’s greetings', signoff:'Beautiful creations for the festive season.', kicker:'New · Your quote online', title:'The discounts end on 31 December.', description:'Choose your machine and rollers, see your price and send us your request directly through the website.', deadline:'Until 31 December 2026, 23:59 · Paris time', quote:'Build my quote', next:'OK, continue to the website', mail:'Prefer to write to us? Request a quote', subject:'Quote request — year-end offers', close:'Close and continue to the website', alt:'Close-up of bronze rollers with Bee engraving on the Atelier CAL machine', language:'' },
    it: { greeting:'Buone feste', signoff:'Splendide creazioni per le vostre feste.', kicker:'Novità · Il preventivo online', title:'Gli sconti terminano il 31 dicembre.', description:'Scegliete la macchina e i rulli, visualizzate il prezzo e inviateci la richiesta direttamente dal sito.', deadline:'Fino al 31 dicembre 2026, ore 23:59 · Ora di Parigi', quote:'Componi il mio preventivo', next:'OK, continua sul sito', mail:'Preferite scriverci? Richiedete un preventivo', subject:'Richiesta di preventivo — offerte di fine anno', close:'Chiudi e continua sul sito', alt:'Dettaglio dei rulli in bronzo con incisione Ape sulla macchina Atelier CAL', language:'' },
    es: { greeting:'Felices fiestas', signoff:'Hermosas creaciones para estas fiestas.', kicker:'Nuevo · Su presupuesto online', title:'Los descuentos terminan el 31 de diciembre.', description:'Elija su máquina y sus rodillos, consulte el precio y envíenos su solicitud directamente desde el sitio web.', deadline:'Hasta el 31 de diciembre de 2026, 23:59 · Hora de París', quote:'Preparar mi presupuesto', next:'OK, continuar en el sitio', mail:'¿Prefiere escribirnos? Solicite un presupuesto', subject:'Solicitud de presupuesto — ofertas de fin de año', close:'Cerrar y continuar en el sitio', alt:'Detalle de los rodillos de bronce con grabado de Abeja en la máquina Atelier CAL', language:'' },
    de: { greeting:'Frohe Festtage', signoff:'Besondere Kreationen für die Festtage.', kicker:'Neu · Ihr Angebot online', title:'Die Rabatte enden am 31. Dezember.', description:'Wählen Sie Ihre Maschine und Walzen, sehen Sie den Preis und senden Sie uns Ihre Anfrage direkt über die Website.', deadline:'Bis 31. Dezember 2026, 23:59 Uhr · Pariser Zeit', quote:'Mein Angebot zusammenstellen', next:'OK, weiter zur Website', mail:'Lieber per E-Mail? Angebot anfordern', subject:'Angebotsanfrage — Jahresendangebote', close:'Schließen und zur Website', alt:'Nahaufnahme der Bronzewalzen mit Bienengravur in der Maschine von Atelier CAL', language:'' }
  };
  const lang = document.documentElement.lang.split('-')[0];
  const t = copy[lang] || copy.fr;
  const quotePath = (lang !== 'fr' && copy[lang] ? '/' + lang : '') + '/devis.html';
  const dialog = document.createElement('dialog');
  dialog.className = 'cal-holiday';
  dialog.setAttribute('aria-labelledby', 'cal-holiday-title');
  dialog.setAttribute('aria-describedby', 'cal-holiday-description');
  dialog.innerHTML = `<button type="button" class="cal-holiday-close" aria-label="${t.close}">×</button>
    <div class="cal-holiday-layout"><div class="cal-holiday-art">
      <div class="cal-holiday-ornaments" aria-hidden="true"><i></i><i></i></div>
      <p class="cal-holiday-brand">Atelier CAL</p><p class="cal-holiday-greeting">${t.greeting}</p>
      <img class="cal-holiday-photo" src="/assets/images/machine-bronze-abeille-detail.webp" width="1800" height="1200" alt="${t.alt}">
      <p class="cal-holiday-signoff">${t.signoff}</p></div>
    <div class="cal-holiday-copy"><p class="cal-holiday-kicker">${t.kicker}</p>
      <h2 class="cal-holiday-title" id="cal-holiday-title">${t.title}</h2>
      <p class="cal-holiday-description" id="cal-holiday-description">${t.description}</p>
      <div class="cal-holiday-deadline">${t.deadline}</div>
      <div class="cal-holiday-actions"><a class="cal-holiday-primary" href="${quotePath}">${t.quote} <span aria-hidden="true">&nbsp;→</span></a><button type="button" class="cal-holiday-continue">${t.next}</button></div>
      ${t.language ? `<small class="cal-holiday-language">${t.language}</small>` : ''}
      <p class="cal-holiday-mail"><a href="mailto:contact@atelier-cal.fr?subject=${encodeURIComponent(t.subject)}">${t.mail}</a></p>
    </div></div>`;
  document.body.append(dialog);
  let shown = false;
  let previousFocus;
  let expiryTimer;
  const remember = () => { try { sessionStorage.setItem(storageKey, '1'); } catch (_) {} };
  const dismiss = () => { remember(); dialog.close(); };
  dialog.querySelector('.cal-holiday-close').addEventListener('click', dismiss);
  dialog.querySelector('.cal-holiday-continue').addEventListener('click', dismiss);
  dialog.querySelectorAll('a').forEach(link => link.addEventListener('click', dismiss));
  dialog.addEventListener('cancel', remember);
  dialog.addEventListener('close', () => {
    clearTimeout(expiryTimer);
    document.documentElement.classList.remove('cal-holiday-open');
    if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
  });
  const checkExpiry = () => {
    if (Date.now() < end) return;
    if (dialog.open) dialog.close();
    dialog.remove();
  };
  const showWelcome = (delayElapsed = false) => {
    if (Date.now() >= end) { checkExpiry(); return; }
    if (shown || seen()) return;
    // Give visitors 4.5 seconds on the homepage after any cookie choice.
    const blockingDialog = document.querySelector('dialog[open]');
    if (blockingDialog) { blockingDialog.addEventListener('close', () => showWelcome(), {once:true}); return; }
    if (!delayElapsed) { setTimeout(() => showWelcome(true), 4500); return; }
    shown = true;
    previousFocus = document.activeElement;
    dialog.showModal();
    document.documentElement.classList.add('cal-holiday-open');
    dialog.querySelector('.cal-holiday-primary').focus({preventScroll:true});
    expiryTimer = setTimeout(checkExpiry, Math.min(end - Date.now(), 2147483647));
  };
  document.addEventListener('visibilitychange', checkExpiry);
  window.addEventListener('pageshow', checkExpiry);
  showWelcome();
})();
