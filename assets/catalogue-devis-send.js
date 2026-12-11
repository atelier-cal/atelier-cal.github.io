(function(root){
  'use strict';
  const endpoint='https://formspree.io/f/xojaqvav';
  function payload(q,text){
    if(q.files?.length)throw new Error('Les fichiers doivent être envoyés séparément par e-mail, en indiquant la référence du devis.');
    if(typeof text!=='string'||!text.trim())throw new Error('Le détail du devis n’a pas pu être préparé.');
    const form=new FormData();
    const values={name:q.client.nom,email:q.client.email,telephone:q.client.telephone,entreprise:q.client.entreprise,tva_intracommunautaire:q.client.tva||'',langue:q.language||'fr',adresse:q.client.adresse,code_postal:q.client.code_postal,ville:q.client.ville,pays:q.client.countryName,subject:'Devis web '+q.ref+' - '+q.client.nom,source:'Configurateur de devis Atelier Cal',reference:q.ref,date_devis:q.date,statut:'Demande client à vérifier avant confirmation de commande',message:text,_gotcha:''};
    Object.entries(values).forEach(([key,value])=>form.append(key,value??''));
    return form;
  }
  async function send(form,{fetcher=root.fetch.bind(root),timeoutMs=45000}={}){
    if(!(form instanceof FormData)||Array.from(form.values()).some(value=>typeof value!=='string'))throw new Error('Ce formulaire accepte uniquement le devis détaillé, sans pièce jointe.');
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),timeoutMs);
    try{
      const response=await fetcher(endpoint,{method:'POST',body:form,headers:{Accept:'application/json'},signal:controller.signal,credentials:'omit',redirect:'error'});
      let body;try{body=await response.json();}catch{throw new Error('La confirmation d’envoi n’a pas pu être lue. Votre devis est conservé. Contactez Atelier Cal avec sa référence avant de réessayer.');}
      if(!response.ok||body.ok===false||body.errors?.length){
        const detail=JSON.stringify(body.errors||body.error||'');
        if(/captcha/i.test(detail))throw new Error('La vérification anti-spam de Formspree doit être configurée pour ce formulaire. Votre devis est conservé. Vous pouvez télécharger le PDF et contacter Atelier Cal.');
        if(response.status===429)throw new Error('Le service reçoit trop de demandes. Patientez avant de réessayer ; votre devis est conservé.');
        throw new Error('L’envoi n’a pas été accepté par Formspree. Vérifiez vos coordonnées ou réessayez plus tard. Votre devis est conservé ; vous pouvez télécharger le PDF et contacter Atelier Cal.');
      }
      if(body.ok!==true&&!(typeof body.next==='string'&&body.next))throw new Error('Le service n’a pas confirmé la réception. Votre devis est conservé. Contactez Atelier Cal avec sa référence avant de réessayer.');
      return {accepted:true};
    }catch(error){
      if(error.name==='AbortError'||error instanceof TypeError)throw new Error('La réception n’a pas pu être confirmée à cause de la connexion. Votre devis est conservé. Contactez Atelier Cal avec sa référence avant de réessayer pour éviter un doublon.');
      throw error;
    }finally{clearTimeout(timer);}
  }
  const api={endpoint,payload,send};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.calQuoteSend=api;
})(typeof window!=='undefined'?window:globalThis);
