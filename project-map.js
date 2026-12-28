/* Project geography is deliberately distinct from client headquarters. */
const projectMapData = [
 {id:'hermosillo',region:'sonora',brand:'iberdrola',point:[29.06,-110.77],ref:'hermosillo'},
 {id:'santiago-eolico',region:'guanajuato',brand:'iberdrola',point:[21.7134,-101.2441],ref:'santiago-eolico'},
 {id:'venta',region:'puebla',brand:'iberdrola',point:[19.5848,-97.5922],ref:'venta'},
 {id:'cuetzalan',region:'puebla',point:[20.02,-97.52],name:'Maracero · LAT Cuetzalan',areas:['cumplimiento','sustentabilidad'],es:['Cuetzalan, Puebla, México','Supervisión de condicionantes ambientales, rescate y reubicación de flora y fauna, manejo de residuos y conservación del suelo.'],en:['Cuetzalan, Puebla, Mexico','Environmental permit oversight, flora and wildlife rescue and relocation, waste management and soil conservation.']},
 {id:'alchemist',region:'puebla',brand:'alchemist',point:[19.10,-98.15],name:'Alchemist Chemical',areas:['estudios','cumplimiento','sustentabilidad'],es:['Puebla, Puebla, México','Evaluación de impactos, reciclaje de aguas residuales, gestión de residuos y capacitación en obligaciones ambientales.'],en:['Puebla, Puebla, Mexico','Impact assessment, wastewater recycling, waste management and environmental training.']},
 {id:'cerro',region:'puebla',point:[18.8461,-97.4681],ref:'cerro'},
 {id:'santa-catarina',region:'puebla',brand:'santa-catarina',point:[18.6171,-98.0796],name:'Puente · Santa Catarina Tlaltempan',areas:['estudios'],es:['Santa Catarina Tlaltempan, Puebla, México','Manifestación de impacto ambiental particular para la construcción del puente carretero.'],en:['Santa Catarina Tlaltempan, Puebla, Mexico','Project-specific environmental impact assessment for bridge construction.']},
 {id:'cfe',region:'puebla',brand:'cfe',point:[18.46,-97.39],name:'CFE · Centro Tehuacán',areas:['sustentabilidad'],es:['Tehuacán, Puebla, México · 2021','Poda, jardinería, conservación de áreas operativas, limpieza y retiro de residuos.'],en:['Tehuacán, Puebla, Mexico · 2021','Pruning, landscaping, maintenance of operating areas, cleaning and waste removal.']},
 {id:'pier',region:'puebla',brand:'iberdrola',point:[18.8721,-97.3957],ref:'pier',es:['Esperanza, Puebla, México · 2021-2023','Producción de planta en vivero, reforestación, mantenimiento y seguimiento de medidas ambientales.'],en:['Esperanza, Puebla, Mexico · 2021-2023','Nursery plant production, reforestation, maintenance and monitoring of environmental measures.']},
 {id:'santiago-lte',region:'unknown',brand:'iberdrola',name:'LTE-FV Santiago',areas:['sustentabilidad'],es:['México','Rescate de fauna durante el desbroce y seguimiento de vegetación reubicada, según la cartera de experiencia.'],en:['Mexico','Wildlife rescue during clearing and monitoring relocated vegetation, as documented in the portfolio.']},
 {id:'ocean',region:'unknown',ref:'ocean'}
];
function projectMap(lang) {
 const es=lang==='es',t=(a,b)=>es?a:b;
 const projects=projectMapData.map(p=>({...projectReferences.find(r=>r.id===p.ref),...p}));
 const regions=[{id:'sonora',label:'Sonora',point:[29.06,-110.77]},{id:'guanajuato',label:'Guanajuato',point:[21.7134,-101.2441]},{id:'puebla',label:'Puebla',point:[19.07,-97.7]}];
 const xy=([lat,lon])=>[(lon+118)/32*100,(33.5-lat)/20*100];
 return `<section class="project-atlas" id="proyectos"><div class="wrap atlas-inner"><div class="atlas-heading"><h2>${t('Nuestra experiencia en México','Our experience across Mexico')}</h2><p>${t('Explora los proyectos por región. Selecciona un punto para conocer el alcance del trabajo.','Explore projects by region. Select a point to learn about the scope of work.')}</p></div><div class="atlas-layout"><div><div class="atlas-map" aria-label="${t('Mapa de proyectos en México','Mexico project map')}"><img src="assets/mexico-map.svg" alt="${t('Silueta geográfica de México','Geographic outline of Mexico')}" width="768" height="520" loading="lazy">${regions.map(r=>{const [x,y]=xy(r.point);return `<button type="button" class="atlas-pin" style="--x:${x}%;--y:${y}%" data-atlas-region="${r.id}" aria-pressed="false" aria-label="${r.label}, ${projects.filter(p=>p.region===r.id).length} ${t('proyectos','projects')}"><span>${projects.filter(p=>p.region===r.id).length}</span><b>${r.label}</b></button>`}).join('')}</div><div class="atlas-local" hidden><div class="atlas-local-label">${t('Acercamiento · Puebla','Close-up · Puebla')}</div><div class="atlas-local-grid" aria-label="${t('Puntos de proyectos en Puebla','Project points in Puebla')}"></div></div></div><div class="atlas-picker"><h3>${t('Selecciona un proyecto','Select a project')}</h3><div class="atlas-regions" role="group" aria-label="${t('Regiones','Regions')}">${[...regions,{id:'unknown',label:t('Otras referencias','Other references')}].map(r=>`<button type="button" data-atlas-region="${r.id}" aria-pressed="false">${r.label}</button>`).join('')}</div><div class="atlas-projects" role="group" aria-label="${t('Proyectos','Projects')}"></div></div></div><div class="atlas-detail" aria-live="polite" aria-atomic="true"></div><p class="atlas-note">${t('Los puntos indican zonas de referencia; no representan límites ni ubicaciones exactas de las obras.','Pins indicate reference areas, not boundaries or exact worksite locations.')}</p></div></section>`;
}
function bindProjectMap(lang,clientBrands,esc){
 const root=document.querySelector('.project-atlas');if(!root)return;
 const es=lang==='es',t=(a,b)=>es?a:b;
 const projects=projectMapData.map(p=>({...projectReferences.find(r=>r.id===p.ref),...p}));
 const list=root.querySelector('.atlas-projects'),detail=root.querySelector('.atlas-detail');
 function select(p){
  root.querySelectorAll('[data-project]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.project===p.id)));
  const brand=clientBrands.find(b=>b.slug===p.brand),description=p[lang];
  const precision=p.region==='unknown'?t('Ubicación específica no publicada','Specific location not published'):!p.point?t('Referencia estatal','State-level reference'):t('Ubicación de referencia','Reference location');
  detail.innerHTML=`<div class="atlas-brand">${brand?`<img src="${brand.logo}" alt="${brand.name}" loading="lazy">`:`<span>${esc(p.name.split(' · ')[0])}</span>`}</div><div class="atlas-info"><p class="atlas-place">${esc(description[0])} · ${precision}</p><h3>${esc(p.name)}</h3><div class="area-tags">${p.areas.map(a=>chip(a,lang,true)).join('')}</div><p>${esc(description[1])}</p><a class="pill" href="#lead" data-interest="${p.areas[0]}">${t('Solicitar una propuesta similar','Request a similar proposal')}</a></div>`;
 }
 function region(id){
  root.querySelectorAll('[data-atlas-region]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.atlasRegion===id)));
  const matches=projects.filter(p=>p.region===id);
  const local=root.querySelector('.atlas-local');local.hidden=id!=='puebla';
  if(id==='puebla')local.querySelector('.atlas-local-grid').innerHTML=matches.map((p,i)=>p.point?`<button type="button" class="atlas-local-pin" style="--x:${(p.point[1]+98.5)/1.5*100+(p.id==='pier'?8:0)}%;--y:${(20.25-p.point[0])/2*100-(p.id==='pier'?8:0)}%" data-project="${p.id}" aria-label="${esc(p.name)}" aria-pressed="false">${i+1}</button>`:'').join('');
  list.innerHTML=matches.map((p,i)=>`<button type="button" data-project="${p.id}" aria-pressed="false"><span class="atlas-number">${String(i+1).padStart(2,'0')}</span><span>${esc(p.name)}</span><span aria-hidden="true">›</span></button>`).join('');
  select(matches[0]);
 }
 root.addEventListener('click',e=>{const r=e.target.closest('[data-atlas-region]'),p=e.target.closest('[data-project]');if(r)region(r.dataset.atlasRegion);if(p){select(projects.find(x=>x.id===p.dataset.project));if(matchMedia('(max-width:800px)').matches)detail.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}});
 region('puebla');
}
