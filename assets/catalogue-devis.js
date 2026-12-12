(function () {
  'use strict';
  const cutoff = Date.parse('2027-01-01T00:00:00+01:00');
  const promotion = {code:'FETES2026',endsAt:'2027-01-01T00:00:00+01:00',label:'31 décembre 2026 à 23 h 59 (heure de Paris)'};
  const promotionActive = (now=new Date()) => now.getTime() < cutoff;
  function timeRemaining(now=new Date()) {
    const seconds=Math.max(0,Math.ceil((cutoff-now.getTime())/1000));
    return {days:Math.floor(seconds/86400),hours:Math.floor(seconds%86400/3600),minutes:Math.floor(seconds%3600/60),seconds:seconds%60};
  }
  const money = n => new Intl.NumberFormat('fr-FR', {useGrouping:false,maximumFractionDigits:2}).format(n) + ' €';
  const products = [
    {id:'coeur',name:'Bronze · Cœur',tag:'Nouveau',description:'La machine motorisée avec sa paire de rouleaux Cœur en bronze, sans gravure.',image:'/assets/images/rouleaux/rouleau-bronze-coeur-v5-photo.png',price:2930,nextPrice:3260,forms:['Cœur']},
    {id:'perle',name:'Bronze Perle 15 mm',tag:'Petit budget · Bronze',description:'La machine motorisée et sa paire de rouleaux Perle Ø 15 mm.',image:'/assets/images/rouleaux/rouleaux-bronze-perle-15mm-photo.webp',price:2590,nextPrice:2930,forms:['Perle Ø 15 mm']},
    {id:'standard',name:'Bronze · Formes essentielles',tag:'Polyvalente',description:'Pour les bonbons au miel, le sucre cuit et la nougatine. Une paire de rouleaux incluse.',image:'/assets/images/machine-rouleaux-bronze.webp',price:2930,nextPrice:3260,forms:['Pastille','Hexagone','Carré environ 18 mm','Carré environ 27 mm','Pastille ovale','Œuf · H 15 mm · Ø 9,5 mm']},
    {id:'abeille',name:'Signature Abeille',tag:'Gravure Abeille',description:'La machine motorisée avec sa paire de rouleaux en bronze gravés Abeille.',image:'/assets/images/rouleaux/rouleaux-bronze-abeille-photo.webp',price:3260,nextPrice:3860,forms:['Signature Abeille']},
    {id:'creation',name:'Gravure & personnalisation',tag:'Votre identité',description:'Motif, logo ou forme personnalisée. Tarif final selon la complexité, après étude.',image:'/assets/images/rouleaux/rouleau-bronze-personnalise-cal.webp',price:3530,from:true,custom:true,forms:['Signature Feuille','Mon motif / mon logo','Ma forme sur mesure']},
    {id:'plastic',name:'Version plastique',tag:'Petites productions',description:'Même concept, matériaux moins nobles. Formes essentielles sans gravure, pour une production ciblée.',image:'/assets/images/plastique/machine-complete.png',contain:true,price:1790,forms:['Pastille ronde','Hexagone','Pastille ovale','Perle','Pastille triangulaire']},
    {id:'frame',name:'Bâti sur mesure',tag:'Votre cahier des charges',description:'Un bâti plus grand ou des exigences particulières ? Définissons la machine adaptée à votre atelier.',image:'/assets/images/machines-atelier-cal.webp',price:null,custom:true,forms:['Bâti selon mes exigences']},
    {id:'rollers-standard',kind:'rollers',name:'Paire bronze · Formes standard',tag:'Paire supplémentaire',description:'Une paire de rouleaux en bronze, sans machine. Choisissez une forme standard pour compléter votre équipement.',image:'/assets/images/rouleaux/rouleau-bronze-hexagone-photo.webp',price:1980,forms:['Cœur','Pastille','Hexagone','Carré environ 18 mm','Carré environ 27 mm','Pastille ovale','Œuf · H 15 mm · Ø 9,5 mm','Perle Ø 15 mm']},
    {id:'rollers-engraved',kind:'rollers',name:'Paire bronze · Avec gravure',tag:'Paire supplémentaire',description:'Une paire en bronze, avec gravure sur un rouleau. Collection Signature ou votre motif, sans machine.',image:'/assets/images/rouleaux/rouleaux-bronze-abeille-photo.webp',price:2580,forms:['Signature Abeille','Signature Feuille','Mon motif / mon logo']},
    {id:'rollers-plastic',kind:'rollers',name:'Paire de rouleaux plastique',tag:'Paire supplémentaire',description:'Une paire pour la version plastique. Formes essentielles sans gravure, sans machine.',price:300,forms:['Pastille ronde','Hexagone','Pastille ovale','Perle','Pastille triangulaire']},
    {id:'rollers-custom',kind:'rollers',name:'Paire bronze · Forme sur mesure',tag:'Paire supplémentaire',description:'Une paire de rouleaux en bronze pour votre forme sur mesure, sans machine.',price:2580,custom:true,forms:['Ma forme sur mesure']}
  ];
  const byId = Object.fromEntries(products.map(p=>[p.id,p]));
  const manufacturing={
    leadTime:'Délai de fabrication estimé : 8 à 12 semaines.',
    start:'Ce délai débute après confirmation de la commande, validation de la forme par le client et réception du règlement prévu à la commande.',
    delayNotice:'Tout retard, notamment lié à un aléa de fabrication ou de transport, sera communiqué au client.'
  };
  function quoteDescription(p,form){
    if(p.id==='frame')return ['Bâti à cylindres sur mesure selon vos exigences.','Dimensions, équipement et montant à confirmer après étude du cahier des charges.'];
    if(p.kind==='rollers'){
      const details=[p.id==='rollers-plastic'?'Une paire de rouleaux interchangeables en plastique (POM).':'Une paire de rouleaux interchangeables en bronze.','Paire supplémentaire seule, sans machine.'];
      if(p.id==='rollers-engraved')details.push('Gravure sur un rouleau de la paire.');
      if(['rollers-standard','rollers-plastic'].includes(p.id))details.push('Forme sans gravure.');
      if(p.custom)details.push('Forme à valider avec Atelier Cal avant fabrication.');
      return details;
    }
    if(p.id==='plastic')return ['Bâti à cylindres motorisé - version plastique (POM).','Une paire de rouleaux en plastique (POM) incluse, interchangeable sur les axes.','Forme essentielle sans gravure, pour bonbons en sucre cuit ou au miel.'];
    const details=['Bâti à cylindres motorisé avec cadre en aluminium anodisé.','Une paire de rouleaux interchangeables en bronze incluse.'];
    if(p.id==='abeille'||(p.id==='creation'&&form!=='Ma forme sur mesure'))details.push('Gravure sur un rouleau de la paire.');
    if(['perle','standard','coeur'].includes(p.id))details.push('Forme sans gravure.');
    if(p.custom)details.push('Personnalisation et tarif définitif à confirmer après étude.');
    return details;
  }
  const familyOf = p => p.id==='plastic'||p.id==='rollers-plastic'?'plastique':'bronze';
  function shapeDimensions(p,form){
    if(familyOf(p)!=='bronze')return '';
    if(form.startsWith('Œuf'))return 'Hauteur 15 mm · Diamètre maximal 9,5 mm';
    return {'Cœur':'19 × 17 mm · Épaisseur 9,5 mm','Pastille':'20 × 12 mm · Épaisseur 10 mm','Hexagone':'Diamètre extérieur 18 mm','Carré environ 18 mm':'Côté environ 18 mm','Carré environ 27 mm':'Côté environ 27 mm','Pastille ovale':'23 × 18 mm · Épaisseur 9,5 mm'}[form]||'';
  }
  const familyProducts = version => ['bronze','plastique'].includes(version)?products.filter(p=>familyOf(p)===version):[];
  const priceAt = (p,now=new Date()) => now.getTime() >= cutoff && p.nextPrice ? p.nextPrice : p.price;
  const basePrice = p => p.nextPrice || p.price;
  const validQuantity = (p,n) => Number.isSafeInteger(n)&&n>=1&&(p.kind==='rollers'||n===1)&&Number.isSafeInteger(Math.round((basePrice(p)||1)*100)*n);
  const pairOffer={minimum:2,rate:0.05};
  const pairDiscountEligible = p => p.kind==='rollers' && familyOf(p)==='bronze';
  function toggleMachine(lines,id,form){
    const p=byId[id];
    if(!p||p.kind==='rollers'||!p.forms.includes(form))throw new Error('Machine invalide');
    const included=lines.find(line=>byId[line.id]?.kind!=='rollers');
    if(included){
      if(included.id!==id||included.form!==form)return {lines,blocked:true,included};
      return {lines:lines.filter(line=>byId[line.id].kind==='rollers'),blocked:false,selected:false};
    }
    if(lines.some(line=>familyOf(byId[line.id])!==familyOf(p)))throw new Error('Rouleaux incompatibles');
    return {lines:[{id,form,quantity:1},...lines],blocked:false,selected:true};
  }
  function extraForShape(machineId,form){
    const machine=byId[machineId];if(!machine||machine.kind==='rollers'||!machine.forms.includes(form)||machineId==='frame')return null;
    const id=machineId==='plastic'?'rollers-plastic':form==='Ma forme sur mesure'?'rollers-custom':['abeille','creation'].includes(machineId)?'rollers-engraved':'rollers-standard';
    const extraForm=form;
    return byId[id].forms.includes(extraForm)?{id,form:extraForm}:null;
  }
  function withExtraPair(lines,id,form,quantity){
    const p=byId[id], included=lines.find(line=>byId[line.id]?.kind!=='rollers');
    if(!p||p.kind!=='rollers'||!included||familyOf(p)!==familyOf(byId[included.id])||!p.forms.includes(form)||!validQuantity(p,quantity))throw new Error('Sélection de rouleaux invalide');
    const result=lines.map(line=>({...line})), existing=result.find(line=>line.id===id&&line.form===form);
    if(existing)existing.quantity+=quantity;else result.push({id,form,quantity});
    calculate(result);return result;
  }
  function calculate(lines,now=new Date()) {
    if(lines.filter(line=>byId[line.id]?.kind!=='rollers').length>1)throw new Error('Une seule machine par devis');
    let pricedExtraPairs=0;
    lines.forEach(line=>{
      const p=byId[line.id];
      if(!p || !validQuantity(p,line.quantity) || !p.forms.includes(line.form)) throw new Error('Sélection invalide');
      if(pairDiscountEligible(p)&&priceAt(p,now)!==null)pricedExtraPairs+=line.quantity;
    });
    const pairDiscountRate=pricedExtraPairs>=pairOffer.minimum?pairOffer.rate:0;
    const cents={subtotal:0,baseSubtotal:0,discount:0,machineDiscount:0,pairsDiscount:0};
    const result=lines.reduce((acc,line)=>{
      const p=byId[line.id],current=priceAt(p,now),baseCents=Math.round((basePrice(p)||0)*100),currentCents=Math.round((current||0)*100);
      const pairDiscountCents=pairDiscountEligible(p)?Math.round(currentCents*pairDiscountRate):0;
      const machineDiscountCents=p.kind==='rollers'?0:baseCents-currentCents;
      const netCents=currentCents-pairDiscountCents;
      if(current===null)acc.unknown++;
      else{
        cents.subtotal+=netCents*line.quantity;cents.baseSubtotal+=baseCents*line.quantity;
        cents.machineDiscount+=machineDiscountCents*line.quantity;cents.pairsDiscount+=pairDiscountCents*line.quantity;
        cents.discount+=(machineDiscountCents+pairDiscountCents)*line.quantity;
      }
      if(!Number.isSafeInteger(cents.baseSubtotal))throw new Error('Quantité trop élevée');
      acc.lineItems.push({...line,baseUnit:basePrice(p),unit:current===null?null:netCents/100,amount:current===null?null:netCents*line.quantity/100,discountUnit:(machineDiscountCents+pairDiscountCents)/100,machineDiscountUnit:machineDiscountCents/100,pairDiscountUnit:pairDiscountCents/100});
      acc.from ||= !!p.from;
      acc.custom ||= !!p.custom;
      return acc;
    },{unknown:0,from:false,custom:false,pricedExtraPairs,pairDiscountRate,lineItems:[]});
    return {...result,...Object.fromEntries(Object.entries(cents).map(([key,value])=>[key,value/100]))};
  }
  function quoteTotals(lines,country,now=new Date()){
    const material=calculate(lines,now), known=['FR','BE','CH','LU','DE','IT','ES','GB','OTHER'].includes(country);
    const discounted=country==='FR'&&promotionActive(now);
    const shipping={country,amount:lines.length?(known?(discounted?75:150):null):0,baseAmount:known?150:null,discount:lines.length&&discounted?75:0,carrier:'FedEx',insurance:'Vol et dommages'};
    return {...material,shipping,shippingMissing:lines.length>0&&shipping.amount===null,total:material.subtotal+(shipping.amount??0)};
  }
  // The same small pricing function is exercised by local checks.
  if(typeof module!=='undefined'&&module.exports) module.exports={products,calculate,quoteTotals,priceAt,basePrice,money,promotion,timeRemaining,promotionActive,familyOf,familyProducts,validQuantity,extraForShape,withExtraPair,toggleMachine,shapeDimensions,pairOffer,quoteDescription,manufacturing};
  if(typeof document==='undefined') return;
  const $=s=>document.querySelector(s);
  const el=(tag,text,className)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(className)n.className=className;return n;};
  let basket=[], review=null, lastPromotionActive=promotionActive();
  let sending=false;
  const pdfCache=new WeakMap();
  let currentVersion=null;
  const familyDrafts={bronze:[],plastique:[]};
  const ref='CAL-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'+crypto.randomUUID().slice(0,6).toUpperCase();
  const fields={nom:$('#client-nom'),entreprise:$('#client-entreprise'),email:$('#client-email'),telephone:$('#client-telephone'),pays:$('#client-pays'),autre_pays:$('#other-country'),adresse:$('#client-adresse'),code_postal:$('#client-cp'),ville:$('#client-ville'),commentaire:$('#client-message'),tva:$('#client-tva')};
  const unitLabel=p=>p.price===null?'Sur étude':(p.from?'À partir de ':'')+money(priceAt(p))+' HT';
  const totalLabel=t=>t.unknown||t.shippingMissing?(t.from?'Minimum chiffré HT':'Montant chiffré HT'):t.from?'Total HT à partir de':'Total HT';
  const totalAmount=t=>t.total?money(t.total):'Sur étude';
  function priceContent(p,holder,unit=priceAt(p),reference=null){
    holder.replaceChildren();if(p.from)holder.append(el('span','À partir de','price-from'));
    if(reference!==null&&reference>unit)holder.append(el('del',money(reference),'extra-base-price'));
    holder.append(el('span',unit===null?'Sur étude':money(unit)));if(unit!==null)holder.append(el('small',' HT'));
  }
  function renderPromotion(t,holder,withTimer=true){
    holder.replaceChildren();holder.hidden=t.discount<=0;if(holder.hidden)return;
    const badge=el('div',undefined,'promo-badge');badge.append(el('span','✓','promo-check'),el('strong',t.machineDiscount>0?promotion.code:'Remise paires −5 %'),el('span','Appliqué automatiquement'));holder.append(badge);
    const amounts=el('div',undefined,'promo-amounts');
    const base=el('div');base.append(el('span',t.from||t.unknown?'Base du matériel chiffré HT':'Prix de base matériel HT'),el('span',money(t.baseSubtotal)));
    amounts.append(base);
    if(t.machineDiscount>0){const discount=el('div',undefined,'promo-saving');discount.append(el('span','Remise de fin d’année · machines'),el('strong','−'+money(t.machineDiscount)));amounts.append(discount);}
    if(t.pairsDiscount>0){const discount=el('div',undefined,'promo-saving');discount.append(el('span','−5 % sur '+t.pricedExtraPairs+' paires supplémentaires'),el('strong','−'+money(t.pairsDiscount)));amounts.append(discount);}
    holder.append(amounts);
    holder.append(el('p','Vous économisez '+money(t.discount)+' HT.','promo-benefit'));
    if(t.machineDiscount>0)holder.append(el('p','Code '+promotion.code+' valable jusqu’au '+promotion.label+'.','promo-validity'));
    if(withTimer&&t.machineDiscount>0){const countdown=el('div',undefined,'promo-countdown');countdown.setAttribute('role','timer');countdown.setAttribute('aria-live','off');countdown.dataset.promoTimer='';holder.append(countdown);}
  }
  function updateCountdowns(now=new Date()){
    const remaining=timeRemaining(now), units=[['days','jours'],['hours','h'],['minutes','min'],['seconds','s']];
    document.querySelectorAll('[data-promo-timer]').forEach(timer=>{
      timer.replaceChildren();units.forEach(([key,label])=>{const cell=el('span');cell.append(el('strong',String(remaining[key]).padStart(2,'0')),el('small',label));timer.append(cell);});
      timer.setAttribute('aria-label','Temps restant : '+remaining.days+' jours, '+remaining.hours+' heures, '+remaining.minutes+' minutes et '+remaining.seconds+' secondes');
    });
  }
  function renderDetailsSummary(t){
    renderPromotion(t,$('#details-promo'));
    renderDelivery(t,$('#details-delivery'));
    $('#details-total-label').textContent=totalLabel(t);$('#details-total').textContent=totalAmount(t);
    $('#details-total-note').textContent=totalNote(t);
  }
  function totalNote(t){
    return (t.unknown?'Les éléments sur mesure seront chiffrés séparément. ':'')+(t.from?'Personnalisation à confirmer après étude. ':'')+(t.shippingMissing?'Livraison sur devis pour cette destination, non comprise dans ce montant.':'Livraison FedEx avec assurance vol et dommages incluse dans ce total.')+(fields.pays.value==='FR'?' TVA non applicable - article 293 B du CGI.':' TVA et taxes éventuelles selon le pays : à confirmer.');
  }
  function renderDelivery(t,holder){
    holder.replaceChildren();holder.hidden=!basket.length;if(holder.hidden)return;
    const material=el('div');material.append(el('span',t.from||t.unknown?'Matériel chiffré HT':'Matériel HT'),el('strong',t.subtotal?(t.from?'Dès ':'')+money(t.subtotal):'Sur étude'));
    const shipping=el('div'), price=el('strong',undefined,'delivery-price');if(t.shipping.discount)price.append(el('del',money(t.shipping.baseAmount)),el('span',money(t.shipping.amount)));else price.textContent=t.shipping.amount===null?'Sur devis':money(t.shipping.amount);shipping.append(el('span','Livraison FedEx HT'),price);holder.append(material,shipping);
    if(t.shipping.discount)holder.append(el('p','50 % des frais de livraison offerts · France métropolitaine','delivery-saving'));
    holder.append(el('p','Assurance vol et dommages · '+fields.pays.selectedOptions[0].textContent,'delivery-caption'));
  }
  function invalidate(){review=null;$('#confirm-quote').checked=false;$('#send-quote').disabled=true;$('#send-quote').textContent='Envoyer ma demande à Atelier Cal';$('#send-result').textContent='';}
  function show(stage) {
    $('#version-selection').hidden=stage!=='version';
    $('#selection-layout').hidden=stage!=='catalogue';$('#details-section').hidden=stage!=='details';$('#review-section').hidden=stage!=='review';
    const title=stage==='version'?'Choisissez votre machine.':stage==='catalogue'?'Choisissez vos formes.':stage==='details'?'Vos coordonnées.': 'Votre devis, en détail.';
    $('#journey-title').textContent=title;document.title=title+' · Atelier CAL';
    $('#journey-eyebrow').textContent=stage==='version'?'Votre atelier commence ici':currentVersion==='plastique'?'Version plastique · Petit budget':'Version bronze · Haut de gamme';
    $('#journey-lead').textContent=stage==='version'?'Deux versions, le même concept. Choisissez celle qui correspond à votre production, puis composez votre jeu de rouleaux.':stage==='catalogue'?'Votre machine motorisée avec 1 paire de rouleaux incluse. Ajoutez ensuite les paires supplémentaires de votre choix.':stage==='details'?'Votre sélection est prête. Ajoutez vos coordonnées et, si vous le souhaitez, un commentaire.':'Vérifiez votre sélection, les remises et la livraison avant de nous transmettre votre demande.';
    document.querySelectorAll('[data-step]').forEach(item=>{if(item.dataset.step===stage)item.setAttribute('aria-current','step');else item.removeAttribute('aria-current');});
    const target=stage==='version'?$('.quote-hero'):stage==='catalogue'?$('.quote-hero'):stage==='details'?$('#details-section'):$('#review-section');
    target.scrollIntoView({behavior:'instant',block:'start'});
    const heading=stage==='details'?$('#details-section h2'):stage==='review'?$('#quote-paper') : $('#journey-title');heading.tabIndex=-1;heading.focus({preventScroll:true});
  }
  function openVersion(version,push=true){
    if(currentVersion)familyDrafts[currentVersion]=basket;
    invalidate();
    if(!['bronze','plastique'].includes(version)){if(push)history.pushState({},'','/devis.html');show('version');return;}
    currentVersion=version;basket=familyDrafts[version];
    if(push)history.pushState({version},'','/configurateur-devis.html?version='+version);
    $('#selected-version-name').textContent=version==='bronze'?'Bronze · Haut de gamme':'Plastique · Petit budget';
    $('#selected-version-image').src=version==='bronze'?'/assets/images/machine-rouleaux-bronze.webp':'/assets/images/plastique/machine-complete.png';
    $('#selected-version-image').classList.toggle('plastic-thumb',version==='plastique');
    $('#custom-frame-option').hidden=version!=='bronze';
    $('.pairs-offer').hidden=version!=='bronze';
    renderProducts();renderBasket();show('catalogue');
  }
  function chooseMachine(p,form,button){
    if(familyOf(p)!==currentVersion||!p.forms.includes(form))return;
    document.querySelectorAll('[data-machine-feedback]').forEach(note=>{note.textContent='';note.hidden=true;});
    const next=toggleMachine(basket,p.id,form);
    if(next.blocked){
      const note=button.parentElement.querySelector('[data-machine-feedback]');
      note.hidden=false;note.textContent='Retirez d’abord la machine « '+next.included.form+' » pour choisir celle-ci.';
      $('#selection-feedback').textContent='';return;
    }
    basket=next.lines;invalidate();renderBasket();
    $('#selection-feedback').textContent=next.selected?'Machine choisie : '+form+'. Ajoutez vos paires supplémentaires directement sur les cartes.':'Machine retirée. Vous pouvez en choisir une autre.'+(basket.length?' Vos paires supplémentaires sont conservées.':'');
  }
  function shapeVisual(form,p){
    const box=el('div',undefined,'shape-photo');
    let src=null;
    if(p.id==='coeur'){
      const gallery=el('div',undefined,'heart-gallery');
      box.classList.add('heart-roller-photo');
      const img=el('img');img.src=p.image;img.alt='Rouleau en bronze avec empreintes Cœur';img.loading='lazy';box.append(img);
      const controls=el('div',undefined,'heart-gallery-actions');controls.setAttribute('role','group');controls.setAttribute('aria-label','Visuels du modèle Cœur');
      const roller=el('button','Le rouleau'),candy=el('button','Le bonbon · 3D');
      roller.type=candy.type='button';roller.setAttribute('aria-label','Voir le rouleau Cœur');candy.setAttribute('aria-label','Voir la forme du bonbon Cœur en 3D');
      const selectPhoto=showCandy=>{
        img.src=showCandy?'/assets/images/rouleaux/bonbon-coeur-19x17x9-5-apercu-3d.png':p.image;
        img.alt=showCandy?'Aperçu 3D de la forme du bonbon Cœur, 19 × 17 × 9,5 mm':'Rouleau en bronze avec empreintes Cœur';
        box.classList.toggle('heart-roller-photo',!showCandy);box.classList.toggle('heart-candy-photo',showCandy);
        roller.setAttribute('aria-pressed',String(!showCandy));candy.setAttribute('aria-pressed',String(showCandy));
      };
      roller.addEventListener('click',()=>selectPhoto(false));candy.addEventListener('click',()=>selectPhoto(true));
      selectPhoto(false);controls.append(roller,candy);gallery.append(box,controls);return gallery;
    }
    if(form==='Mon motif / mon logo'){
      const img=el('img');img.src='/assets/images/rouleaux/du-motif-au-bonbon.webp';img.alt=form;img.loading='lazy';
      box.classList.add('custom-design-photo');box.append(img);return box;
    }
    if(currentVersion==='plastique'){
      const candy={ 'Pastille ronde':['/modele-pastille.webp','306.81818%','-17.04545%','-34.09091%'],'Hexagone':['/modèle-hexagone.webp','308.57143%','-18.57143%','-28.57143%'],'Pastille ovale':['/modele-pastille-ovale.webp','317.64706%','-17.05882%','-41.17647%'],'Perle':['/modele-perle.webp','400%','-61.11111%','-57.40741%']}[form];
      if(candy){const crop=el('div',undefined,'candy-crop'),img=el('img');img.src=candy[0];img.alt=form;img.loading='lazy';[img.style.width,img.style.left,img.style.top]=candy.slice(1);crop.append(img);box.append(crop);return box;}
    }else{
      src=form==='Pastille'?'/photos/rouleauxpastille.webp':form==='Hexagone'?'/assets/images/rouleaux/rouleau-bronze-hexagone-photo.webp':form.startsWith('Carré')?'/assets/images/rouleaux/rouleau-bronze-carre-marbre.jpeg':form==='Pastille ovale'?'/assets/images/rouleaux/rouleau-bronze-pastille-ovale-photo.jpeg':form.startsWith('Œuf')?'/assets/images/rouleaux/rouleau-bronze-oeuf-15x9-5-photo.jpeg':form==='Signature Feuille'?'/assets/images/rouleaux/rouleau-bronze-feuille.webp':p.image;
    }
    if(src){const img=el('img');img.src=src;img.alt=form;img.loading='lazy';if(form==='Pastille ovale')box.classList.add('rotate-roller');if(form.startsWith('Carré')){box.classList.add('square-roller-photo');img.width=908;img.height=2016;}box.append(img);}else{box.append(el('span','Forme essentielle'),el('strong',form));box.classList.add('shape-text-visual');}
    return box;
  }
  const pairLabel=n=>n===1?'paire supplémentaire':'paires supplémentaires';
  function updateShapeSelection(){
    const included=basket.find(line=>byId[line.id].kind!=='rollers');
    document.querySelectorAll('[data-choose-machine]').forEach(button=>{
      const selected=!!included&&button.dataset.chooseMachine===included.id&&button.dataset.form===included.form;
      button.setAttribute('aria-pressed',String(selected));button.textContent=selected?'✓ Retirer cette machine':'Choisir cette machine';
      button.setAttribute('aria-label',(selected?'Retirer':'Choisir')+' la machine motorisée avec 1 paire '+button.dataset.form+' incluse');
      button.closest('.shape-tile').classList.toggle('is-included',selected);
    });
    document.querySelectorAll('[data-add]').forEach(button=>button.disabled=!included);
    document.querySelectorAll('[data-extra-status]').forEach(status=>{
      const line=basket.find(line=>line.id===status.dataset.extraStatus&&line.form===status.dataset.form);
      status.hidden=!line;status.textContent=line?line.quantity+' '+pairLabel(line.quantity)+' au panier':'';
    });
    $('#extras-help').hidden=!!included;
    $('#choose-custom-frame').classList.toggle('chosen',included?.id==='frame');
    $('#choose-custom-frame').setAttribute('aria-pressed',String(included?.id==='frame'));
    $('#choose-custom-frame').textContent=included?.id==='frame'?'Retirer le bâti sur mesure':'Choisir un bâti avec des dimensions particulières';
  }
  function renderProducts(){
    $('#product-grid').replaceChildren();
    familyProducts(currentVersion).filter(p=>p.kind!=='rollers'&&p.id!=='frame').forEach(p=>p.forms.forEach((form,i)=>{
      const card=el('article',undefined,'shape-tile');card.dataset.machineProduct=p.id;card.dataset.shapeForm=form;
      const titleId='shape-title-'+p.id+'-'+i;card.setAttribute('aria-labelledby',titleId);card.append(shapeVisual(form,p));
      const body=el('div',undefined,'shape-tile-body');if(p.id==='coeur')body.append(el('span','Nouveau','heart-new-label'));const title=el('h3',form.startsWith('Œuf')?'Œuf':form);title.id=titleId;body.append(title);const dimensions=shapeDimensions(p,form);if(dimensions)body.append(el('p',dimensions,'shape-dimensions'));
      const included=el('div',undefined,'tile-included'),machineLabel=el('strong','Machine motorisée','tile-price-label');
      machineLabel.append(el('span','+ 1 paire de rouleaux incluse'));
      const machinePrice=el('div',undefined,'shape-price');machinePrice.dataset.priceFor=p.id;priceContent(p,machinePrice,priceAt(p),p.id==='coeur'?basePrice(p):null);
      const choose=el('button','Choisir cette machine','btn tile-choose');choose.type='button';choose.dataset.chooseMachine=p.id;choose.dataset.form=form;
      choose.setAttribute('aria-label','Choisir la machine motorisée avec 1 paire '+form+' incluse');choose.setAttribute('aria-pressed','false');choose.addEventListener('click',()=>chooseMachine(p,form,choose));
      const note=el('p',undefined,'machine-selection-message');note.dataset.machineFeedback='';note.id='machine-message-'+p.id+'-'+i;note.hidden=true;note.setAttribute('role','alert');choose.setAttribute('aria-describedby',note.id);
      included.append(machineLabel,machinePrice,choose,note);body.append(included);
      const extra=extraForShape(p.id,form);
      if(extra){
        const product=byId[extra.id],extraBlock=el('div',undefined,'tile-extra');
        const extraHeading=el('div',undefined,'tile-extra-heading');extraHeading.append(el('strong','Paire supplémentaire seule'));
        const extraPrice=el('div',undefined,'extra-unit-price');extraPrice.dataset.priceFor=extra.id;extraPrice.dataset.extraPrice=extra.id;priceContent(product,extraPrice);extraHeading.append(extraPrice);extraBlock.append(extraHeading,el('p','Sans machine','tile-without-machine'));
        if(product.price===null)extraBlock.append(el('p','Tarif confirmé après étude.','tile-custom-note'));
        const controls=el('div',undefined,'tile-extra-controls'),quantity=el('input');quantity.type='number';quantity.min='1';quantity.step='1';quantity.value='1';quantity.required=true;quantity.id='extra-quantity-'+p.id+'-'+i;
        quantity.setAttribute('aria-label','Nombre de paires supplémentaires '+form);
        const qtyLabel=el('label','Quantité');qtyLabel.htmlFor=quantity.id;const qtyGroup=el('div');qtyGroup.append(qtyLabel,quantity);controls.append(qtyGroup);
        const add=el('button','+ Ajouter la paire','btn tile-add');add.type='button';add.dataset.add=extra.id;add.dataset.form=extra.form;add.setAttribute('aria-label','Ajouter des paires '+form+' supplémentaires');
        add.addEventListener('click',()=>{
          const count=Number(quantity.value);quantity.setCustomValidity(validQuantity(product,count)?'':'Indiquez un nombre entier de paires supérieur à zéro.');if(!quantity.reportValidity())return;
          if(!basket.some(line=>byId[line.id].kind!=='rollers'))return;
          try{basket=withExtraPair(basket,extra.id,extra.form,count);}catch{quantity.setCustomValidity('Quantité trop élevée.');quantity.reportValidity();return;}
          invalidate();renderBasket();$('#selection-feedback').textContent='Ajout au panier : '+count+' '+pairLabel(count)+' · '+form+'.';
          add.textContent='Ajouté ✓';setTimeout(()=>add.textContent='+ Ajouter la paire',1400);
        });
        controls.append(add);extraBlock.append(controls);const status=el('p',undefined,'tile-extra-status');status.dataset.extraStatus=extra.id;status.dataset.form=extra.form;status.hidden=true;extraBlock.append(status);body.append(extraBlock);
      }
      card.append(body);$('#product-grid').append(card);
    }));
  }
  function renderBasket(){
    const holder=$('#basket-lines');holder.replaceChildren();
    if(!basket.length)holder.append(el('div','Votre sélection apparaîtra ici.','basket-empty'));
    basket.forEach((line,i)=>{
      const p=byId[line.id], row=el('div',undefined,'basket-item');row.append(el('strong',p.kind==='rollers'?'Paire supplémentaire seule':p.id==='frame'?'Machine sur mesure':'Machine motorisée + 1 paire incluse','basket-kind'),el('h3',p.name),el('p',line.form));const dimensions=shapeDimensions(p,line.form);if(dimensions)row.append(el('small',dimensions,'basket-shape-dimensions'));
      row.dataset.lineProduct=line.id;row.dataset.lineForm=line.form;
      const controls=el('div',undefined,'basket-controls');
      if(p.kind==='rollers'){
        const quantity=el('input');quantity.type='number';quantity.min='1';quantity.step='1';quantity.value=line.quantity;quantity.id='qty-'+i;
        const label=el('label','Paires');label.htmlFor=quantity.id;quantity.setAttribute('aria-label','Nombre de paires '+line.form);
        quantity.addEventListener('input',()=>{
          const n=Number(quantity.value);quantity.setCustomValidity(validQuantity(p,n)?'':'Indiquez un nombre entier supérieur à zéro.');
          invalidate();if(!quantity.validity.valid){$('#to-details').disabled=true;return;}
          line.quantity=n;updateBasketSummary();
        });
        quantity.addEventListener('change',()=>quantity.reportValidity());controls.append(label,quantity);
      }else controls.append(el('span','1 machine','machine-fixed-quantity'));
      const remove=el('button','Retirer','remove-line');remove.type='button';remove.setAttribute('aria-label','Retirer '+p.name+' '+line.form);remove.addEventListener('click',()=>{
        if(p.kind!=='rollers'){chooseMachine(p,line.form,p.id==='frame'?$('#choose-custom-frame'):Array.from(document.querySelectorAll('[data-choose-machine]')).find(button=>button.dataset.chooseMachine===p.id&&button.dataset.form===line.form));return;}
        basket.splice(i,1);invalidate();renderBasket();
      });controls.append(remove);row.append(controls);
      const unit=priceAt(p), linePrice=el('div',undefined,'basket-line-price');
      if(unit!==null&&basePrice(p)>unit)linePrice.append(el('del',money(basePrice(p)*line.quantity)+' HT','basket-base-price'));
      linePrice.append(el('strong',unit===null?'Sur étude':(p.from?'À partir de ':'')+money(unit*line.quantity)+' HT'));row.append(linePrice);holder.append(row);
    });
    updateBasketSummary();
  }
  function updateBasketSummary(){
    const t=quoteTotals(basket,fields.pays.value);$('#basket-total-label').textContent=totalLabel(t);$('#basket-total').textContent=basket.length?totalAmount(t):'—';
    document.querySelectorAll('.basket-item').forEach((row,i)=>{const line=t.lineItems[i],p=byId[line.id],price=row.querySelector('.basket-line-price');price.replaceChildren();if(line.discountUnit>0)price.append(el('del',money(line.baseUnit*line.quantity)+' HT','basket-base-price'));price.append(el('strong',line.amount===null?'Sur étude':(p.from?'À partir de ':'')+money(line.amount)+' HT'));if(line.pairDiscountUnit>0)price.append(el('small','−5 % sur les paires supplémentaires','basket-pair-saving'));});
    document.querySelectorAll('[data-extra-price]').forEach(holder=>{const p=byId[holder.dataset.extraPrice],unit=priceAt(p),rate=pairDiscountEligible(p)?t.pairDiscountRate:0;priceContent(p,holder,unit===null?null:(Math.round(unit*100)-Math.round(unit*100*rate))/100,rate?unit:null);});
    const machines=basket.filter(l=>byId[l.id].kind!=='rollers').reduce((n,l)=>n+l.quantity,0),pairs=basket.filter(l=>byId[l.id].kind==='rollers').reduce((n,l)=>n+l.quantity,0);
    $('#basket-contents').hidden=!basket.length;$('#basket-contents').textContent=machines?'1 machine + 1 paire incluse'+(pairs?' + '+pairs+' '+pairLabel(pairs):''):'Choisissez votre machine · '+pairs+' '+pairLabel(pairs);
    $('#pairs-offer-status').textContent=t.pairsDiscount>0?'✓ Remise de 5 % appliquée sur vos '+t.pricedExtraPairs+' paires supplémentaires : −'+money(t.pairsDiscount)+' HT.':t.pricedExtraPairs===1?'Ajoutez encore 1 paire supplémentaire pour bénéficier de −5 % sur les deux paires.':'−5 % dès 2 paires supplémentaires, identiques ou différentes.';
    renderPromotion(t,$('#basket-promo'));renderDetailsSummary(t);updateCountdowns();
    renderDelivery(t,$('#basket-delivery'));$('#basket-destination').hidden=!basket.length;
    $('#basket-note').textContent=!basket.length?'Choisissez votre machine motorisée avec sa paire incluse.':totalNote(t);
    $('#to-details').disabled=!basket.some(line=>byId[line.id].kind!=='rollers')||Array.from(document.querySelectorAll('.basket input')).some(input=>!input.validity.valid);updateShapeSelection();
  }
  function countryChanged(){
    $('#basket-country').value=fields.pays.value;
    const fr=fields.pays.value==='FR';const other=fields.pays.value==='OTHER';$('#other-country-field').hidden=!other;fields.autre_pays.required=other;
    $('#client-vat-field').hidden=fr;fields.tva.disabled=fr;
    $('#client-vat-label').textContent=['BE','LU','DE','IT','ES'].includes(fields.pays.value)?'Numéro de TVA intracommunautaire (si disponible)':'Numéro de TVA / identifiant fiscal (si disponible)';
    fields.telephone.pattern=fr?'\\+33\\s?[67](?:\\s?[0-9]){8}':'\\+[1-9](?:[0-9 .()-]){6,24}';
    fields.telephone.title=fr?'Numéro mobile au format +33 6 ou +33 7, suivi de 8 chiffres.':'Numéro international commençant par + et l’indicatif du pays.';
    fields.telephone.placeholder=fr?'+33 6 77 84 54 35':'+…';$('#telephone-help').textContent=fr?'Exemple : +33 6 77 84 54 35. Mobile français en +33 6 ou +33 7.':'Indiquez le numéro avec son indicatif international.';
  }
  function data(){
    const d=Object.fromEntries(Object.entries(fields).map(([k,input])=>[k,input.value.trim()]));
    d.tva=d.pays==='FR'?'':d.tva.toUpperCase().replace(/\s/g,'');
    d.countryName=d.pays==='OTHER'?d.autre_pays:fields.pays.selectedOptions[0].textContent;return d;
  }
  function buildReview(){
    const now=new Date(), client=data(), totals=quoteTotals(basket,client.pays,now);
    review={ref,date:now.toISOString(),language:document.documentElement.lang,version:currentVersion,client,lines:totals.lineItems.map(l=>({...l,kind:byId[l.id].kind||'machine',name:byId[l.id].name,dimensions:shapeDimensions(byId[l.id],l.form),description:quoteDescription(byId[l.id],l.form),from:!!byId[l.id].from})),manufacturing:{...manufacturing},totals,promotion:totals.machineDiscount>0?{...promotion,discount:totals.machineDiscount}:null,pairOffer:totals.pairsDiscount>0?{...pairOffer,quantity:totals.pricedExtraPairs,discount:totals.pairsDiscount}:null,files:[],confirmed:false};
    const paper=$('#quote-paper');paper.replaceChildren();
    const header=el('div',undefined,'paper-header');const brand=el('div');brand.append(el('div','ATELIER CAL','paper-brand'),el('p','Bâtis à cylindres & rouleaux de confiserie'));
    const label=el('div',undefined,'paper-label');label.append(el('span','PROJET DE DEVIS · À CONFIRMER','paper-status'),el('div','Référence : '+ref),el('div','Date du devis : '+new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris'}).format(now)));header.append(brand,label);paper.append(header);
    const parties=el('div',undefined,'paper-parties');const seller=el('div');seller.append(el('h3','Votre interlocuteur'),el('p','Atelier Cal · Renaud Stevens\ncontact@atelier-cal.fr\n06 77 84 54 35\nSIRET : 897 494 407 00017'));
    const buyer=el('div');buyer.append(el('h3','Vos coordonnées / livraison'),el('p',[client.entreprise,client.nom,client.adresse,client.code_postal+' '+client.ville,client.countryName,client.email,client.telephone,client.tva?'TVA / identifiant fiscal : '+client.tva:''].filter(Boolean).join('\n')));parties.append(seller,buyer);paper.append(parties);
    const table=el('table',undefined,'quote-table'), head=el('thead'), tr=el('tr');['Désignation','Qté','Prix unitaire HT','Montant HT'].forEach(t=>tr.append(el('th',t)));head.append(tr);table.append(head);const tbody=el('tbody');
    review.lines.forEach(l=>{
      const row=el('tr'), designation=el('td');designation.append(el('strong',l.name),el('small',l.form));const dimensions=shapeDimensions(byId[l.id],l.form);if(dimensions)designation.append(el('small',dimensions));l.description.forEach(text=>designation.append(el('small',text)));
      const unit=el('td');if(l.discountUnit>0)unit.append(el('del',money(l.baseUnit),'quote-base-price'));
      unit.append(el('span',l.unit===null?'Sur étude':(l.from?'Dès ':'')+money(l.unit)));
      if(l.machineDiscountUnit>0)designation.append(el('small',promotion.code+' : −'+money(l.machineDiscountUnit)+' HT / machine'));
      if(l.pairDiscountUnit>0)designation.append(el('small','Remise paires −5 % : −'+money(l.pairDiscountUnit)+' HT / paire'));
      row.append(designation,el('td',String(l.quantity)),unit,el('td',l.amount===null?'À définir':(l.from?'Dès ':'')+money(l.amount)));tbody.append(row);
    });
    const delivery=el('tr'), deliveryName=el('td');deliveryName.append(el('strong','Livraison FedEx'),el('small','Assurance vol et dommages · '+client.countryName));
    const deliveryUnit=el('td');if(totals.shipping.discount){deliveryName.append(el('small','50 % des frais de livraison offerts'));deliveryUnit.append(el('del',money(totals.shipping.baseAmount),'quote-base-price'));}deliveryUnit.append(el('span',totals.shipping.amount===null?'Sur devis':money(totals.shipping.amount)));
    delivery.append(deliveryName,el('td','1'),deliveryUnit,el('td',totals.shipping.amount===null?'À définir':money(totals.shipping.amount)));tbody.append(delivery);
    tbody.querySelectorAll('tr').forEach(row=>Array.from(row.cells).forEach((cell,i)=>cell.dataset.columnLabel=['Désignation','Quantité','Prix unitaire HT','Montant HT'][i]));
    table.append(tbody);paper.append(table);
    if(totals.discount>0){const offer=el('div',undefined,'paper-promo');renderPromotion(totals,offer,false);paper.append(offer);}
    const total=el('div',undefined,'paper-total');total.append(el('span',totalLabel(totals)),el('strong',totalAmount(totals)));paper.append(total);
    const production=el('section',undefined,'paper-manufacturing');production.append(el('h3','Fabrication sur commande'),el('p',manufacturing.leadTime,'manufacturing-lead'),el('p',manufacturing.start),el('p',manufacturing.delayNotice));paper.append(production);
    const notes=el('div',undefined,'paper-notes');notes.append(el('p',totals.shippingMissing?'Livraison FedEx avec assurance vol et dommages : sur devis pour cette destination, non comprise dans le montant ci-dessus.':'Livraison FedEx avec assurance vol et dommages : '+money(totals.shipping.amount)+' HT par commande, comprise dans le total.'));
    if(client.tva)notes.append(el('p','Numéro de TVA communiqué par le client, à vérifier par Atelier Cal. Il ne valide pas automatiquement une exonération.'));
    if(client.pays==='FR')notes.append(el('p','TVA non applicable - article 293 B du CGI. France métropolitaine.'));else notes.append(el('p','Prix hors taxes. TVA et taxes éventuelles selon le pays : à confirmer avec Atelier Cal.'));
    if(totals.from||totals.unknown)notes.append(el('p','Les éléments sur mesure nécessitent une étude : leur prix définitif sera confirmé séparément.'));
    notes.append(el('p','Conditions de vente et montant définitif confirmés par Atelier Cal avant commande. Paiement par virement après confirmation ; modalités et RIB transmis avec les instructions de paiement.'));paper.append(notes);
    if(client.commentaire){const msg=el('div',undefined,'paper-message');msg.append(el('strong','Commentaire'),el('p',client.commentaire));paper.append(msg);}
    paper.append(el('p','Document de préparation à vérifier par Atelier Cal. Il ne confirme ni une commande ni une signature électronique.','small'));
    $('#confirm-quote').checked=false;$('#send-quote').disabled=true;$('#send-result').textContent='';
  }
  $('#to-details').addEventListener('click',()=>{if(!basket.some(line=>byId[line.id].kind!=='rollers'))return;for(const input of document.querySelectorAll('.basket input'))if(!input.reportValidity())return;show('details');});
  $('#back-catalogue').addEventListener('click',()=>{invalidate();show('catalogue');});$('#back-details').addEventListener('click',()=>{invalidate();show('details');});
  document.querySelectorAll('a[href="#catalogue"]').forEach(a=>a.addEventListener('click',event=>{event.preventDefault();invalidate();show('catalogue');}));
  document.querySelectorAll('[data-version]').forEach(link=>link.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey)return;event.preventDefault();openVersion(link.dataset.version);}));
  document.querySelectorAll('[data-start-link]').forEach(link=>link.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey)return;event.preventDefault();openVersion(null);}));
  $('#choose-custom-frame').addEventListener('click',event=>chooseMachine(byId.frame,byId.frame.forms[0],event.currentTarget));
  window.addEventListener('popstate',()=>openVersion(new URLSearchParams(location.search).get('version'),false));
  fields.pays.addEventListener('change',()=>{countryChanged();invalidate();renderBasket();});Object.values(fields).forEach(f=>f.addEventListener('input',invalidate));
  $('#basket-country').addEventListener('change',()=>{fields.pays.value=$('#basket-country').value;countryChanged();invalidate();renderBasket();});
  $('#quote-form').addEventListener('submit',event=>{event.preventDefault();Object.values(fields).forEach(f=>{if(f.tagName!=='SELECT')f.value=f.value.trim();});if(!basket.length||!$('#quote-form').reportValidity())return;buildReview();show('review');});
  function pdfFor(quote){
    if(!window.calQuoteDocument||!window.jspdf||!window.calQuoteFonts)throw new Error('Le générateur PDF n’est pas chargé. Rechargez la page après avoir conservé vos informations.');
    if(!pdfCache.has(quote))pdfCache.set(quote,new Blob([window.calQuoteDocument.createPdf(quote,window.jspdf.jsPDF,window.calQuoteFonts)],{type:'application/pdf'}));
    return pdfCache.get(quote);
  }
  function sendingState(value){
    sending=value;$('.quote-main').inert=value;$('.site-nav').inert=value;
    $('#send-quote').disabled=value||!review||!!review.sentAt||!$('#confirm-quote').checked;
    $('#send-quote').textContent=value?'Envoi en cours…':review?.sentAt?'Demande envoyée ✓':'Envoyer ma demande à Atelier Cal';
    $('#send-result').setAttribute('aria-busy',String(value));
  }
  $('#confirm-quote').addEventListener('change',()=>{$('#send-quote').disabled=sending||!$('#confirm-quote').checked||!review||!!review.sentAt;});
  $('#download-quote').addEventListener('click',()=>{
    refreshPromotion();if(!review)return;
    try{
      const url=URL.createObjectURL(pdfFor(review)),link=el('a');link.href=url;link.download=window.calQuoteDocument.filename(review);document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
    }catch(error){$('#send-result').textContent=error.message;$('#send-result').focus();}
  });
  $('#send-quote').addEventListener('click',async()=>{
    if(sending||refreshPromotion()||!review||review.sentAt||!$('#confirm-quote').checked)return;
    if(!basket.some(line=>byId[line.id].kind!=='rollers')||!$('#quote-form').checkValidity()){invalidate();show('details');$('#quote-form').reportValidity();return;}
    const submitted=review;
    sendingState(true);$('#send-result').textContent='Envoi de votre devis détaillé à Atelier Cal…';
    try{
      // The same reviewed selection supplies the email text and the downloadable PDF.
      // Free Formspree accepts text only; sending never depends on PDF generation.
      const snapshot={...submitted,confirmed:true,confirmedAt:new Date().toISOString()};
      const form=window.calQuoteSend.payload(snapshot,window.calQuoteDocument.plainText(snapshot));
      await window.calQuoteSend.send(form);
      submitted.confirmed=true;submitted.confirmedAt=snapshot.confirmedAt;submitted.sentAt=new Date().toISOString();
      $('#send-result').textContent='Votre demande '+submitted.ref+' et le détail complet de votre devis ont bien été transmis à Atelier Cal. Téléchargez votre copie avec le bouton « Télécharger mon devis PDF ». Pour ajouter une photo ou un croquis, envoyez-le à contact@atelier-cal.fr en indiquant cette référence. Atelier Cal vous contactera pour confirmer la commande et les modalités de paiement.';
    }catch(error){$('#send-result').textContent=error.message||'L’envoi n’a pas pu être confirmé. Votre devis est conservé.';}
    finally{sendingState(false);$('#send-result').focus();}
  });
  window.addEventListener('beforeunload',event=>{if(sending){event.preventDefault();event.returnValue='';}});
  // In-memory data for the request; no persistent storage of customer details.
  window.calQuotePreview={getSnapshot:()=>review?structuredClone(review):null};
  function refreshPromotion(){
    if(sending||review?.sentAt)return false;
    const active=promotionActive();
    if(active===lastPromotionActive){updateCountdowns();return false;}
    const hadReview=!!review, expired=lastPromotionActive&&!active, hadDiscount=calculate(basket,new Date(cutoff-1)).machineDiscount>0;
    lastPromotionActive=active;
    document.querySelectorAll('[data-price-for]').forEach(holder=>priceContent(byId[holder.dataset.priceFor],holder));
    document.querySelectorAll('[data-family-price]').forEach(holder=>holder.textContent=money(priceAt(byId[holder.dataset.familyPrice])));
    renderBasket();invalidate();if(hadReview)buildReview();
    if(expired&&hadDiscount){$('#pricing-update').hidden=false;$('#pricing-update').textContent='Le code FETES2026 a expiré. Les prix et le total ont été actualisés. Vérifiez votre devis avant de le valider.';}
    return true;
  }
  $('#quote-language').addEventListener('change',event=>{
    if(basket.length&&!window.confirm('Changer de langue recommence le devis. Continuer ?')){event.target.value=document.documentElement.lang;return;}
    const lang=event.target.value,prefix=lang==='fr'?'/':'/'+lang+'/';
    location.href=prefix+(currentVersion?'configurateur-devis.html?version='+currentVersion:'devis.html');
  });
  const defaultCountry=document.documentElement.dataset.quoteCountry;if(defaultCountry)fields.pays.value=defaultCountry;
  $('#basket-country').replaceChildren(...Array.from(fields.pays.options).map(option=>option.cloneNode(true)));
  document.querySelectorAll('[data-family-price]').forEach(holder=>holder.textContent=money(priceAt(byId[holder.dataset.familyPrice])));
  countryChanged();renderBasket();openVersion(new URLSearchParams(location.search).get('version'),false);
  setInterval(refreshPromotion,1000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshPromotion();});
  window.addEventListener('focus',refreshPromotion);
})();
