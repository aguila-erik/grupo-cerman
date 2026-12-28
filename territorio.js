const serviceNames={
  cumplimiento:['Cumplimiento','Compliance'],estudios:['Estudios','Studies'],
  sustentabilidad:['Sustentabilidad','Sustainability'],sistemas:['Seguridad y calidad','Safety & quality']
};
const clientWork={
  iberdrola:['sustentabilidad','cumplimiento'],santiago:['sustentabilidad'],
  cuetzalan:['cumplimiento','sustentabilidad'],alchemist:['estudios','cumplimiento','sustentabilidad'],
  cfe:['sustentabilidad'],'santa-catarina':['estudios']
};
function chip(slug,lang,link=false){
 const text=serviceNames[slug][lang==='es'?0:1];
 const attr='class="area-tag area-'+slug+'"';
 return link?'<a '+attr+' href="#/'+lang+'/servicios" data-route="'+slug+'">'+text+'</a>':'<span '+attr+'>'+text+'</span>';
}
function tags(id,lang){
 const areas=clientWork[id];
 return areas?'<div class="area-tags">'+areas.map(k=>chip(k,lang,true)).join('')+'</div>':'';
}
function applicationLink(data,es){
 const lines=[data.name,data.email,data.role,'CV: '+data.cv,'',data.message];
 const subject=(es?'Postulación':'Application')+' · '+data.role+' · '+data.name;
 return 'mailto:contacto@grupocerman.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\r\n'));
}
function bindCareers(lang){
 const form=document.querySelector('#career-form');if(!form)return;
 const es=lang==='es',cv=form.elements.cv;
 cv.addEventListener('input',()=>cv.setCustomValidity(''));
 form.addEventListener('submit',event=>{
   event.preventDefault();
   const data=Object.fromEntries(new FormData(form));
   let url;
   try{url=new URL(data.cv)}catch{}
   if(!url||url.protocol!=='https:'||url.username||url.password||!url.hostname.includes('.')){
     cv.setCustomValidity(es?'Escribe un enlace público que empiece con https://':'Enter a public link starting with https://');
     cv.reportValidity();return;
   }
   form.querySelector('[role=status]').textContent=es?'Revisa el correo y pulsa Enviar. Si tu aplicación no se abrió, escribe a contacto@grupocerman.com con el enlace a tu CV.':'Review the email and press Send. If your email app did not open, send your CV link to contacto@grupocerman.com.';
   location.href=applicationLink(data,es);
 });
}
// Registro editorial. Las referencias, alcances y límites figuran en docs/SDD.md.
const fieldNotes = [
  {
    id:'santiago', client:'Iberdrola Renovables', service:'sustentabilidad', photo:'restoration',
    es:{
      sector:'Energía', label:'Santiago · 2022–2025', title:'Después del rescate, ¿qué pasa con las plantas?',
      lead:'Trasladar una planta es apenas el primer paso. Saber si se adapta al nuevo suelo exige volver.',
      text:'En los proyectos PE Santiago y LTE-FV Santiago, CERMAN trabajó bajo dos contratos de 36 meses. El trabajo abarcó el rescate de fauna durante el desbroce y el seguimiento de la vegetación reubicada. En campo, el equipo revisó la supervivencia de las plantas, atendió plagas y realizó labores de riego y reposición.',
      value:'Los informes mensuales de fauna dejaron constancia de los rescates y las reubicaciones. El seguimiento de la flora permitió identificar qué ejemplares necesitaban atención.',
      alt:'Trabajador con una planta entre dos carretillas de vivero.'
    },
    en:{
      sector:'Energy', label:'Santiago · 2022–2025', title:'What happens to plants after relocation?',
      lead:'Moving a plant is only the first step. Finding out whether it takes root means coming back.',
      text:'CERMAN worked under two 36-month contracts for PE Santiago and LTE-FV Santiago. The work included wildlife rescue during clearing and follow-up visits to relocated plants. Crews checked plant survival, addressed pests, watered the plants and replaced specimens as needed.',
      value:'Monthly reports documented wildlife rescues and relocations. Monitoring helped identify plants that needed care.',
      alt:'A worker holds a seedling between two wheelbarrows.'
    }
  },
  {
    id:'cuetzalan',client:'Maracero', service:'cumplimiento',photo:'forest-work',
    es:{
      sector:'Infraestructura', label:'Cuetzalan · Puebla',title:'Lo que hay debajo de una línea de transmisión',
      lead:'En el trazo de una línea eléctrica también hay plantas, animales y suelo que proteger mientras avanza la obra.',
      text:'En la novena fase del proyecto Sur-Peninsular, el tramo de Cuetzalan enlazó la supervisión ambiental con el trabajo de las cuadrillas. CERMAN dio seguimiento a las condiciones de la autorización ambiental y trabajó en el rescate y la reubicación de flora y fauna incluidas en la NOM-059-SEMARNAT-2010.',
      value:'La supervisión también cubrió los residuos de la obra y un programa de conservación, manejo y restauración del suelo. Así, las medidas de protección se extendieron al terreno intervenido.',
      alt:'Una cuadrilla con cascos y chalecos entre árboles.'
    },
    en:{
      sector:'Infrastructure', label:'Cuetzalan · Puebla', title:'What lies beneath a transmission line',
      lead:'The route of a power line also crosses habitats. Plants, wildlife and soil need protection as construction advances.',
      text:'During the ninth phase of the Sur-Peninsular project, the Cuetzalan section brought environmental oversight into the field. CERMAN monitored permit conditions and worked on the rescue and relocation of plants and animals listed under NOM-059-SEMARNAT-2010.',
      value:'Supervision also covered construction waste and a soil conservation, management and restoration programme. Protection extended to the ground disturbed by the work.',
      alt:'A crew in hard hats and safety vests among trees.'
    }
  },
  {
    id:'alchemist',client:'Alchemist Chemical',service:'estudios',photo:'field-survey',
    es:{
      sector:'Industria',label:'Procesos industriales',title:'Una segunda oportunidad para el agua de proceso',
      lead:'¿Qué parte del agua residual podría volver a utilizarse en una planta industrial? Para responder, primero hay que entender cómo opera.',
      text:'En Alchemist Chemical, CERMAN evaluó los impactos de los procesos y estudió el reciclaje de aguas residuales, el manejo de residuos y la recuperación de residuos de hidrocarburos. El trabajo incluyó capacitación en las obligaciones ambientales aplicables a la planta.',
      value:'La evaluación dio lugar a medidas adicionales de prevención y mitigación. Los estudios identificaron opciones para el manejo del agua y los residuos.',
      alt:'Técnica con un instrumento de medición sobre un trípode.'
    },
    en:{
      sector:'Industry',label:'Industrial processes',title:'A second use for process water',
      lead:'How much wastewater could a plant reuse? Answering that question starts with understanding its operations.',
      text:'At Alchemist Chemical, CERMAN assessed process impacts and studied wastewater recycling, waste management and recovery of hydrocarbon residues. The work included training on the environmental requirements that applied to the facility.',
      value:'The assessment led to additional prevention and mitigation measures. The studies identified options for managing water and waste.',
      alt:'A technician using a tripod-mounted instrument.'
    }
  }
];

function fieldJournal(lang) {
  const es=lang==='es';
  const links=fieldNotes.map((item,i)=>`<a href="#nota-${item.id}"><span>0${i+1}</span> ${item[lang].sector}</a>`).join('');
  const notes=fieldNotes.map((item,i)=>{
    const d=item[lang];
    const variants=`srcset="assets/${item.photo}-editorial-768.webp 768w, assets/${item.photo}-editorial-1536.webp 1536w" sizes="(max-width:820px) 90vw, (min-width:1600px) 640px, 42vw"`;
    return `<article class="field-story" tabindex="-1" id="nota-${item.id}" aria-labelledby="title-${item.id}">
      <figure class="field-shot reveal">
        <img loading="lazy" decoding="async" src="assets/${item.photo}-editorial-1536.webp" ${variants} width="1536" height="1024" alt="${d.alt}">
        
      </figure>
      <div class="field-text">
        <p class="field-byline">0${i+1} &nbsp; / &nbsp; ${item.client}</p><p class="field-place">${d.label}</p>
        ${tags(item.id,lang)}<h3 id="title-${item.id}">${d.title}</h3>
        <p class="field-lead">${d.lead}</p><p>${d.text}</p>
        <p class="field-value"><strong>${es?'En la práctica':'In practice'}</strong>${d.value}</p>
        <a class="pill" href="#lead" data-interest="${item.service}">${es?'Consultar un proyecto similar':'Discuss a similar project'}</a>
      </div>
    </article>`;
  }).join('');
  return `<section class="wrap sales-section case-studies field-journal" aria-labelledby="journal-title">
    <div class="journal-nav"><h2 id="journal-title">${es?'Bitácora de campo':'Field journal'}</h2>
    <nav aria-label="${es?'Casos por sector':'Cases by sector'}">${links}</nav></div>${notes}</section>`;
}

function installTerritory(lang) {
  const es=lang==='es';
  const footer=document.querySelector('footer');
  const address=footer.querySelector('a[href*="google.com/maps"]');
  const panel=document.createElement('section');
  panel.className='field-location';
  panel.setAttribute('aria-labelledby','location-title');
  panel.innerHTML=`<div class="wrap">
    <div><p class="field-byline">${es?'Oficina de Puebla':'Puebla office'}</p>
    <h2 id="location-title">El Carmen</h2><p>${address.textContent}</p>
    <div class="location-actions"><a class="pill" href="${address.href}" target="_blank" rel="noopener noreferrer">${es?'Abrir en Google Maps':'Open in Google Maps'}</a></div></div>
    <div id="location-map"></div></div>`;
  const map=document.createElement('iframe');
  map.title=es?'Mapa de la oficina en Puebla':'Puebla office map';
  map.loading='lazy';map.referrerPolicy='no-referrer-when-downgrade';
  map.src='https://maps.google.com/maps?'+new URLSearchParams({q:new URL(address.href).searchParams.get('query'),hl:lang,z:16,output:'embed'});
  panel.querySelector('#location-map').append(map);
  document.querySelector('.field-location')?.remove();
  footer.before(panel);
}

document.addEventListener('click',event=>{
  const link=event.target.closest('a[data-interest]');
  if(!link || event.ctrlKey || event.metaKey || event.shiftKey)return;
  const select=document.querySelector('#contact-form select[name=service]');
  if(select && !select.value){
    select.value=link.dataset.interest;
    select.dispatchEvent(new Event('change',{bubbles:true}));
  }
});
