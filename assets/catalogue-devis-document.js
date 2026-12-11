(function(root){
  'use strict';
  const money=n=>new Intl.NumberFormat('fr-FR',{useGrouping:false,maximumFractionDigits:2}).format(n)+' €';
  const clean=value=>String(value??'').replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g,'').replace(/[\u2010-\u2015\u2212]/g,'-');
  const date=q=>new Intl.DateTimeFormat('fr-FR',{timeZone:'Europe/Paris'}).format(new Date(q.date));
  const filename=q=>'Devis-'+q.ref+'.pdf';
  const totalLabel=q=>q.totals.unknown||q.totals.shippingMissing?'Montant chiffré HT':q.totals.from?'Total HT à partir de':'Total HT';
  const notes=q=>[
    ...(q.totals.shipping.discount?['50 % des frais de livraison offerts : '+money(q.totals.shipping.amount)+' au lieu de '+money(q.totals.shipping.baseAmount)+' HT.']:[]),
    ...(q.client.tva?['Numéro de TVA communiqué par le client, à vérifier par Atelier Cal. Il ne valide pas automatiquement une exonération.']:[]),
    q.totals.shippingMissing?'Livraison FedEx avec assurance vol et dommages : sur devis pour cette destination, non comprise dans le montant ci-dessus.':'Livraison FedEx avec assurance vol et dommages : '+money(q.totals.shipping.amount)+' HT par commande, comprise dans le total.',
    q.client.pays==='FR'?'TVA non applicable - article 293 B du CGI. France métropolitaine.':'Prix hors taxes. TVA et taxes éventuelles selon le pays : à confirmer avec Atelier Cal.',
    ...(q.totals.from||q.totals.unknown?['Les éléments sur mesure nécessitent une étude : leur prix définitif sera confirmé séparément.']:[]),
    'Conditions de vente et montant définitif confirmés par Atelier Cal avant commande. Paiement par virement après confirmation ; modalités et RIB transmis avec les instructions de paiement.',
    'Document de préparation à vérifier par Atelier Cal. Il ne confirme ni une commande ni une signature électronique.'
  ];
  function plainText(q){
    return [
      'PROJET DE DEVIS CLIENT - À CONFIRMER PAR ATELIER CAL',
      'Référence : '+q.ref,'Date du devis : '+date(q),
      'Version : '+(q.version==='plastique'?'Version plastique':'Version bronze'),'',
      'CLIENT',q.client.entreprise,q.client.nom,q.client.email,q.client.telephone,
      q.client.adresse,q.client.code_postal+' '+q.client.ville,q.client.countryName,q.client.tva?'TVA / identifiant fiscal : '+q.client.tva:'','',
      'SÉLECTION',...q.lines.flatMap((l,i)=>[
        (i+1)+'. '+l.name+' - '+l.form,
        l.dimensions,...l.description,
        'Quantité : '+l.quantity+' | Prix unitaire HT : '+(l.unit===null?'Sur étude':(l.from?'À partir de ':'')+money(l.unit))+' | Montant HT : '+(l.amount===null?'À définir':(l.from?'À partir de ':'')+money(l.amount)),
        ...(l.discountUnit>0?['Prix de base unitaire : '+money(l.baseUnit)+' HT ; remise unitaire : '+money(l.discountUnit)+' HT']:[]),''
      ]),
      'Prix de base du matériel chiffré HT : '+money(q.totals.baseSubtotal),
      ...(q.promotion?['Code '+q.promotion.code+' : -'+money(q.totals.machineDiscount)+' HT ; valable jusqu’au '+q.promotion.label]:[]),
      ...(q.pairOffer?['Remise paires -5 % : -'+money(q.totals.pairsDiscount)+' HT sur '+q.pairOffer.quantity+' paires supplémentaires']:[]),
      'Livraison FedEx HT : '+(q.totals.shipping.amount===null?'Sur devis':money(q.totals.shipping.amount)),
      totalLabel(q)+' : '+(q.totals.total?money(q.totals.total):'Sur étude'),'',
      'FABRICATION SUR COMMANDE',q.manufacturing.leadTime,q.manufacturing.start,q.manufacturing.delayNotice,
      ...notes(q),'',q.client.commentaire?'COMMENTAIRE\n'+q.client.commentaire:'',
      q.files.length?'Fichiers client : '+q.files.map(f=>f.name).join(' ; '):'Aucun fichier client.',
      'Le client a vérifié ses coordonnées et sa sélection et souhaite transmettre cette demande à Atelier Cal.'
    ].filter(x=>x!==undefined&&x!==null).join('\n');
  }
  function createPdf(q,jsPDF,fonts){
    const doc=new jsPDF({unit:'pt',format:'a4',compress:true,putOnlyUsedFonts:true});
    for(const style of ['normal','bold']){doc.addFileToVFS('CAL-'+style+'.ttf',fonts[style]);doc.addFont('CAL-'+style+'.ttf','CAL',style);}
    doc.setProperties({title:'Projet de devis '+q.ref,author:'Atelier Cal',subject:'Sélection client à confirmer'});
    doc.setCreationDate(new Date(q.date));
    const left=40,right=555,width=515,bottom=792;
    let y=40;
    function font(size=9,style='normal',color='#282727'){doc.setFont('CAL',style);doc.setFontSize(size);doc.setTextColor(color);}
    function header(continued=false){
      font(22,'bold','#806338');doc.text('ATELIER CAL',left,44);
      font(8);doc.text('Bâtis à cylindres & rouleaux de confiserie',left,59);
      font(8,'bold');doc.text('PROJET DE DEVIS - À CONFIRMER',right,35,{align:'right'});
      font(8);doc.text(clean(q.ref)+(continued?' - suite':''),right,49,{align:'right'});doc.text('Date du devis : '+date(q),right,61,{align:'right'});
      doc.setDrawColor('#b99559');doc.setLineWidth(1);doc.line(left,73,right,73);y=94;
    }
    function ensure(height){if(y+height>bottom){doc.addPage();header(true);return true;}return false;}
    function paragraph(text,size=9,bold=false,color='#3f3d38',gap=4){
      font(size,bold?'bold':'normal',color);const lines=doc.splitTextToSize(clean(text),width),step=size*1.45;
      if(lines.length<=6)ensure(lines.length*step+gap);
      for(const line of lines){ensure(step);font(size,bold?'bold':'normal',color);doc.text(line,left,y);y+=step;}
      y+=gap;
    }
    function heading(text){ensure(45);y+=6;paragraph(text,11,true,'#806338',6);}
    function tableHead(){
      doc.setFillColor('#f2eee7');doc.rect(left,y-11,width,24,'F');font(8,'bold');
      doc.text('Désignation',left+7,y+4);doc.text('Qté',350,y+4,{align:'right'});doc.text('P.U. HT',452,y+4,{align:'right'});doc.text('Montant HT',right-7,y+4,{align:'right'});y+=31;
    }
    function row(name,details,quantity,unit,amount,base){
      font(10,'bold');const title=doc.splitTextToSize(clean(name),272);
      font(8.5);const description=details.filter(Boolean).flatMap(text=>doc.splitTextToSize(clean(text),272));
      font(9);const unitLines=doc.splitTextToSize(clean(unit),91),amountLines=doc.splitTextToSize(clean(amount),91),quantityLines=doc.splitTextToSize(String(quantity),29);
      const height=Math.max(title.length*14+description.length*12,unitLines.length*13+(base?16:0),amountLines.length*13,quantityLines.length*13)+12;
      if(ensure(height+10))tableHead();
      let yy=y;font(10,'bold');doc.text(title,left+7,yy);yy+=title.length*14;font(8.5);doc.text(description,left+7,yy,{lineHeightFactor:1.4});
      font(9);doc.text(quantityLines,350,y,{align:'right',lineHeightFactor:1.4});
      let uy=y;if(base){font(8,'normal','#777777');doc.text(base,452,uy,{align:'right'});doc.setDrawColor('#777777');doc.setLineWidth(.5);doc.line(452-doc.getTextWidth(base),uy-3,452,uy-3);uy+=16;}
      font(9);doc.text(unitLines,452,uy,{align:'right',lineHeightFactor:1.4});doc.text(amountLines,right-7,y,{align:'right',lineHeightFactor:1.4});
      y+=height;doc.setDrawColor('#ddd6ca');doc.setLineWidth(.5);doc.line(left,y-8,right,y-8);y+=5;
    }
    header();
    font(9,'bold');doc.text('VOTRE INTERLOCUTEUR',left,y);doc.text('VOS COORDONNÉES / LIVRAISON',310,y);y+=17;
    const seller=['Atelier Cal - Renaud Stevens','contact@atelier-cal.fr','06 77 84 54 35','SIRET : 897 494 407 00017'];
    font(9);const buyer=[q.client.entreprise,q.client.nom,q.client.adresse,q.client.code_postal+' '+q.client.ville,q.client.countryName,q.client.email,q.client.telephone,q.client.tva?'TVA / identifiant fiscal : '+q.client.tva:''].filter(Boolean).flatMap(t=>doc.splitTextToSize(clean(t),245));
    doc.text(seller,left,y,{lineHeightFactor:1.5});doc.text(buyer,310,y,{lineHeightFactor:1.5});y+=Math.max(seller.length,buyer.length)*13.5+14;
    ensure(80);tableHead();
    q.lines.forEach(l=>row(l.name,[l.form,l.dimensions,...l.description,...(l.machineDiscountUnit>0?['Code '+q.promotion.code+' : -'+money(l.machineDiscountUnit)+' HT / machine']:[]),...(l.pairDiscountUnit>0?['Remise paires -5 % : -'+money(l.pairDiscountUnit)+' HT / paire']:[])],l.quantity,l.unit===null?'Sur étude':(l.from?'Dès ':'')+money(l.unit),l.amount===null?'À définir':(l.from?'Dès ':'')+money(l.amount),l.discountUnit>0?money(l.baseUnit):null));
    row('Livraison FedEx',['Assurance vol et dommages',q.client.countryName,...(q.totals.shipping.discount?['50 % des frais de livraison offerts']:[])],1,q.totals.shipping.amount===null?'Sur devis':money(q.totals.shipping.amount),q.totals.shipping.amount===null?'À définir':money(q.totals.shipping.amount),q.totals.shipping.discount?money(q.totals.shipping.baseAmount):null);
    ensure(q.promotion?105:65);
    if(q.totals.discount>0){
      paragraph('Prix de base du matériel chiffré HT : '+money(q.totals.baseSubtotal),9);
      if(q.promotion)paragraph('Code '+q.promotion.code+' appliqué : -'+money(q.totals.machineDiscount)+' HT',9,true);
      if(q.pairOffer)paragraph('Remise de 5 % sur '+q.pairOffer.quantity+' paires supplémentaires : -'+money(q.totals.pairsDiscount)+' HT',9,true);
      if(q.promotion)paragraph('Code valable jusqu’au '+q.promotion.label+'.',8);
    }
    ensure(36);doc.setFillColor('#f2eee7');doc.rect(left,y-11,width,32,'F');font(12,'bold');doc.text(totalLabel(q),left+10,y+8);doc.text(q.totals.total?money(q.totals.total):'Sur étude',right-10,y+8,{align:'right'});y+=37;
    heading('Fabrication sur commande');paragraph(q.manufacturing.leadTime,10,true);paragraph(q.manufacturing.start);paragraph(q.manufacturing.delayNotice);
    heading('Conditions et informations');notes(q).forEach(n=>paragraph(n,8.5));
    if(q.client.commentaire){heading('Commentaire');paragraph(q.client.commentaire);}
    if(q.files.length){heading('Fichiers transmis par le client');q.files.forEach(f=>paragraph(f.name,8.5));}
    for(let page=1;page<=doc.getNumberOfPages();page++){doc.setPage(page);font(7,'normal','#777777');doc.text(q.ref+' - Projet de devis à confirmer',left,819);doc.text(page+' / '+doc.getNumberOfPages(),right,819,{align:'right'});}
    return doc.output('arraybuffer');
  }
  const api={createPdf,plainText,filename,notes};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.calQuoteDocument=api;
})(typeof window!=='undefined'?window:globalThis);
