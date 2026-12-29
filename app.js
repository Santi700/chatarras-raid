
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=n=>(Math.round(n*100)/100).toLocaleString('es-ES',{maximumFractionDigits:0})+' €';
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);

const IC={coches:'<path d="M3 15v-3l2-5h10l4 5h2v3z"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="17" cy="16.5" r="2"/>',info:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',ajustes:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',mas:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',raid:'<path d="M3 20l6-14 4 8 3-5 5 11z"/>',roadbook:'<path d="M5 3h11l3 3v15H5z"/><path d="M9 9h6M9 13h6M9 17h4"/>',tareas:'<path d="M4 6l2 2 4-4M4 13l2 2 4-4M13 6h7M13 13h7M4 20h16"/>',gastos:'<circle cx="12" cy="12" r="9"/><path d="M15 8.5a4 4 0 1 0 0 7M7 11h6M7 13.5h6"/>',material:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',turnos:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M4.5 16.5l5.4-3M19.5 16.5l-5.4-3"/>',mecanica:'<path d="M14.5 6.5a4 4 0 0 0-5.3 5.2L3.5 17.4l3.1 3.1 5.7-5.7a4 4 0 0 0 5.2-5.3l-2.6 2.6-2.4-.6-.6-2.4z"/>',extras:'<path d="M4 7h16M4 12h16M4 17h16"/>'};
const TABS=[['raid','Inicio'],['info','El raid'],['roadbook','Roadbook'],['tareas','Tareas'],['material','Material'],['gastos','Gastos'],['turnos','Pilotos'],['coches','Coches'],['mecanica','Mecánica'],['extras','Olvidos'],['ajustes','Ajustes'],['mas','Más']];
const MOBILE=['raid','roadbook','tareas','material','mas'];
const TCATS=['Inscripción','Coche','Documentación','Material','Logística','Formación','Solidario'];
const GGRPS=['Obligatorio','Recuperación','Coche','Navegación','Camping','Personal','Solidario'];
const STATES=['Falta','Comprar','Tenemos','Cargado'];
const ECATS=['Coche','Inscripción','Preparación','Combustible','Geolocalizador','Peajes','Recambios','Material','Solidario','Alojamiento','Comidas','Seguros','Imprevistos','Otros'];
const DEFBUD={Coche:0,'Inscripción':2940,'Preparación':2000,Combustible:700,Geolocalizador:100,Peajes:50,Recambios:200,Material:400,Solidario:200,Alojamiento:600,Comidas:900,Seguros:0,Imprevistos:500,Otros:0};

const FACTS=[
 ['Fechas','29 oct al 5 nov de 2027. La vuelta del ferry es abierta.'],
 ['Precio','2.190 € el coche con 2 personas. Si fuerais 3, la tercera suma 750 €.'],
 ['Incluye','Ferry de ida y vuelta, vivacs, seguro de RC y de viaje, asistencia mecánica en pista y médica.'],
 ['No incluye','Comidas, gasoil, peajes, material de acampada y el geolocalizador (unos 100 €).'],
 ['Coche','Turismo o furgoneta matriculado antes del 31/12/2009. Todoterreno, antes del 31/12/2005.'],
 ['Plaza','La web dice "completo", pero se puede reservar con 100 € o entrar en lista de espera. Confirmadlo en info@chatarrasraid.com.']
];
const STAGES=[
 ['Día 0','29 oct','Cádiz → Tánger','Verificaciones, entrega de alimentos y ferry. Las salidas fueron en Castellar (2024) y Conil (2025).',['Asfalto','Frontera']],
 ['Etapa 1','30 oct','Tánger → Atlas Medio','Por la zona de Ifrane y El Hajeb. Es sobre todo carretera y algo de pista. De noche se baja a 0 °C.',['Carretera','Frío']],
 ['Etapa 2','31 oct','Atlas Medio → Erg Chebbi','Bajada por Midelt hacia el desierto. Es una etapa larga, así que conviene llenar el depósito en cada ciudad.',['Pista','Largo']],
 ['Etapa 3','1 nov','Zona de Merzouga','Dunas, arena blanda, la Ciudad de Orión y la Escalera Celeste. Hay que bajar la presión de las ruedas y llevar las planchas a mano.',['Dunas','Arena']],
 ['Etapa 4','2 nov','Merzouga → hacia el oeste','Pistas de piedra y oueds (ríos secos). Es la etapa con más pinchazos, así que hay que ir despacio en la piedra.',['Piedra','Oueds']],
 ['Etapa 5','3 nov','→ Valle del Draa (Tansikht)','Palmerales y pistas rotas. Es una buena etapa para usar el ProRaid opcional (navegación por CAP).',['Pista','Navegación']],
 ['Etapa 6','4 nov','Tansikht → Ouarzazate → Marrakech','En 2024 la meta fue en Ouarzazate y los trofeos se dieron en Marrakech. Se cruza el Tizi n\'Tichka, a 2.260 m.',['Puerto','Meta']],
 ['Vuelta','5 nov →','Marrakech → Tánger → casa','Son unos 600 km hasta Tánger por autopista. El billete de vuelta es abierto.',['Autopista']]
];
const LOGI=[
 ['Documentos de cada persona',['Pasaporte en vigor, mejor con al menos 6 meses de validez.','Carné de conducir. El permiso internacional es barato y evita líos.','Tarjeta sanitaria europea (allí no sirve, pero sí a la vuelta) y el seguro de viaje del raid.']],
 ['Documentos del coche',['Permiso de circulación, ficha técnica con las plazas e ITV en vigor.','Seguro con cobertura en Marruecos ("MA" en la carta verde) y grúa en asfalto.','Si el coche no está a vuestro nombre, una cesión validada por el consulado marroquí.']],
 ['Frontera',['La importación temporal del coche queda registrada en el pasaporte del conductor.','El coche tiene que salir con vosotros aunque esté roto. No se puede abandonar.','Se puede rellenar el formulario D16TER antes de llegar. No llevéis dron, porque se requisa.']],
 ['Dinero y comunicaciones',['Llevad efectivo en euros y cambiadlo a dírhams allí. Hay cajeros en las ciudades, no en el desierto.','Marruecos no tiene roaming europeo: comprad una SIM marroquí (Maroc Telecom o Orange) en el puerto.','Ojo con iPhone: la organización pide dos dispositivos con su app y dice Android 10 o superior. Preguntadles si ya hay versión para iPhone; si no, comprad una tablet Android barata (recomiendan tablet). Y un mapa Michelin en papel.']]
];
const ROLES=[
 ['Piloto','Conduce, decide la línea en la pista y vigila temperatura y ruidos. No mira el móvil.'],
 ['Navegante','Lleva el roadbook y la app, canta las distancias y los CAP, apunta los km y avisa con 200 m de antelación.'],
 ['Libre','Fotos y vídeo, agua y comida, abre las cancelas, guía en las dunas y lleva el diario. Es quien releva si alguien está cansado.']
];
const MECH=[
 ['Pinchazo en pista',['Aparca en firme y pon el triángulo o la luz de emergencia.','Si es un agujero pequeño en la banda, repáralo con mechas o tacos sin desmontar la rueda e infla con el compresor.','Si el corte es lateral, cambia la rueda: no se puede reparar. Te quedan 2 de repuesto, así que reparad la rota en el siguiente pueblo (gomero).','En la arena, pon una plancha o una tabla debajo del gato.']],
 ['Atascado en arena',['No aceleres: así solo te hundes más.','Baja las ruedas a 1,2–1,5 bar (anota la presión normal antes de salir).','Saca la arena de delante de las ruedas con la pala, pon las planchas y sal en 1ª o 2ª corta, sin parar.','Vuelve a inflar al llegar a la pista dura.']],
 ['Se calienta el motor',['Para con el motor al ralentí y la calefacción a tope. No lo apagues de golpe.','No abras el tapón del radiador en caliente.','Mira si hay fugas en los manguitos o el radiador, y si la correa y el ventilador funcionan.','Rellena con agua si no llevas anticongelante. El tapafugas de radiador sirve para fugas pequeñas.']],
 ['Manguito o tubo roto',['Limpia y seca la zona.','Envuelve el corte con cinta autovulcanizante bien tensa y ponle bridas metálicas encima.','Si se puede, recórtalo y empálmalo con un tubo y dos abrazaderas.']],
 ['Golpe en el cárter o el depósito',['Para y mira si gotea aceite o gasoil. Por eso el cubrecárter es obligatorio.','Para una fisura pequeña, usa masilla epoxi metálica (tipo Pattex Nural 21) sobre la zona limpia y seca.','Revisa el nivel de aceite antes de seguir.']],
 ['Agua o suciedad en el gasoil',['Síntomas: el coche tironea, pierde potencia o se para.','Purga el decantador del filtro de gasoil.','Cambia el filtro si llevas otro de repuesto y ceba el circuito.','Reposta en gasolineras grandes (Afriquia, Shell, TotalEnergies).']],
 ['No arranca',['Si la batería está baja, usa las pinzas o un arrancador portátil.','En un manual, se puede arrancar empujando en 2ª con el contacto puesto.','Mira los fusibles y los bornes de la batería, que con el polvo y las vibraciones se aflojan.']],
 ['Correa rota',['Sin la correa auxiliar no carga la batería y puede que no funcione la bomba de agua.','Cámbiala por la de repuesto. Haced una foto del recorrido antes de salir de casa.','Si no tienes repuesto, avanza a tramos cortos vigilando la temperatura y pide la asistencia.']],
 ['Algo se suelta o vibra',['Revisa tornillos de ruedas, escape, cubrecárter y baca cada mañana.','Usa bridas, alambre y cinta americana para salir del paso.','Hay que reapretar las tuercas de las ruedas tras cambiarlas y otra vez a los 50 km.']],
 ['Avería grave',['Pulsa el botón de ayuda del geolocalizador y espera al coche escoba con mecánicos.','En asfalto, llama a la grúa de tu seguro: la organización no puede parar.','Recuerda que el coche tiene que salir de Marruecos.']]
];
const KIT=[
 ['Herramientas',['Juego de llaves fijas y de vaso con carraca','Destornilladores, alicates y mordaza','Llave de ruedas en cruz y gato hidráulico o de botella','Compresor 12 V y manómetro','Kit de mechas para neumáticos','Pinzas de arranque o arrancador','Linterna frontal y guantes','Multímetro sencillo']],
 ['Recambios y consumibles',['Filtros de gasoil, aire y aceite','Correa auxiliar','Aceite de motor (2–3 L) y anticongelante','Líquido de frenos','Fusibles y bombillas','Manguito universal y abrazaderas','Cinta autovulcanizante y americana','Bridas de plástico y metálicas','Masilla epoxi y tapafugas de radiador','Alambre y un bote de WD-40']],
 ['Antes de salir, revisad',['Distribución: si no hay factura, cambiadla','Frenos, rótulas y silentblocks','Amortiguadores','Radiador y manguitos','Batería de menos de 3 años','Neumáticos all terrain y llantas sin golpes','Cambio de aceite y filtros justo antes de salir']]
];
const TIPS=[
 ['Patrocinio','Vinilos con logos de empresas de vuestro pueblo a cambio de 100–300 € cada uno. Puede pagar la inscripción.'],
 ['Redes sociales','Un Instagram del equipo ayuda a encontrar patrocinadores y a dar visibilidad a lo solidario.'],
 ['Practicar antes','Un día de arena en una playa permitida o en una escuela 4x4, y otro de leer un roadbook con CAP y km parciales.'],
 ['Revisión médica','Medicación personal para dos semanas, suero oral, protector solar, cacao y antidiarreico. No hace falta ninguna vacuna obligatoria.'],
 ['Polvo y arena','Buff o pañuelo, gafas de sol, bolsas zip para el móvil y la cámara, y un filtro de aire de repuesto.'],
 ['Frío nocturno','En noviembre, en el Atlas y en el desierto se baja a 0–5 °C de noche. Sacos de 0 °C y forros polares.'],
 ['Agua de sobra','Son 10 L obligatorios. Llevad 15–30 L entre todos: beber, refrigerar el motor y lavarse.'],
 ['Carga y orden','Todo atado con cinchas: en una pista rota, un bidón suelto es un proyectil. Lo pesado, abajo y entre los ejes.'],
 ['Energía','Un inversor o un power bank grande, cables de repuesto y un soporte firme para la tablet de navegación.'],
 ['Donaciones','10 kg de alimentos y 10 kg de material escolar como mínimo. Pelotas y ropa infantil se agradecen mucho. Repartid siempre con la organización.'],
 ['Respeto','En los pueblos, pedid permiso antes de hacer fotos a la gente. No repartáis caramelos desde el coche.'],
 ['Hora','Marruecos va a la misma hora que la España peninsular en noviembre (UTC+1).'],
 ['A la vuelta','Lavad bien los bajos, cambiad el filtro de aire y el aceite, y revisad los frenos. La arena se mete en todo.'],
 ['Fondo común','Un bote en efectivo para gasoil, peajes y comidas, apuntado aquí en Gastos. Evita discusiones.']
];

// ---------- state ----------
let db=null, cfg={names:['Persona 1','Persona 2','Persona 3'],active:null,car:'',carId:'',budgets:{}}, cfgVer=null;
let tasks=[], exps=[], gear=[];
let tF='Pendientes', mF='Todo';

// ---------- static render ----------
$('tabs').innerHTML=TABS.map(([h,l])=>`<a href="#${h}" data-h="${h}" class="${h==='mas'?'m':MOBILE.includes(h)?'':'x'}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[h]}</svg>${l}</a>`).join('');
$('facts').innerHTML=FACTS.map(([t,d])=>`<div class="card"><h3>${t}</h3>${d}</div>`).join('');
$('stages').innerHTML=STAGES.map(([n,d,r,txt,tags])=>`<div class="stage"><div><div class="n">${n}</div><div class="d">${d}</div></div><div><b>${r}</b><br>${txt}<br>${tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></div>`).join('');
$('logi').innerHTML=LOGI.map(([t,l])=>`<div class="card"><h3>${t}</h3><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
$('roles').innerHTML=ROLES.map(([t,d])=>`<div class="card"><h3>${t}</h3>${d}</div>`).join('');
$('mech').innerHTML=MECH.map(([t,l])=>`<details><summary>${t}</summary><ol>${l.map(x=>`<li>${x}</li>`).join('')}</ol></details>`).join('');
$('kit').innerHTML=KIT.map(([t,l])=>`<div class="card"><h3>${t}</h3><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
$('tips').innerHTML=TIPS.map(([t,d])=>`<div class="card"><h3>${t}</h3>${d}</div>`).join('');
$('tCat').innerHTML=TCATS.map(c=>`<option>${c}</option>`).join('');
$('gGrp').innerHTML=GGRPS.map(c=>`<option>${c}</option>`).join('');
$('eCat').innerHTML=ECATS.map(c=>`<option>${c}</option>`).join('');

function countdown(){
  const d=new Date(2027,9,29,8,0,0)-new Date();
  const days=Math.max(0,Math.floor(d/864e5));
  const done=tasks.filter(t=>t.done).length;
  const now=new Date(),ym=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  const nx=tasks.filter(t=>!t.done).sort((a,b)=>String(a.due||'9').localeCompare(String(b.due||'9'))).slice(0,3);
  if($('next'))$('next').innerHTML=nx.length?'<ul>'+nx.map(t=>`<li><span>${esc(t.title)}</span><span class="tag" style="${t.due&&t.due<ym?'color:var(--bad)':''}">${t.due?esc(fmtMonth(t.due)):'Sin fecha'}</span></li>`).join('')+'</ul><a class="more" href="#tareas">Ver todas las tareas</a>':'<p class="note">No hay tareas pendientes. Entra con tu cuenta para ver las del equipo.</p>';
  $('count').innerHTML=`<div><b>${days}</b><span>días para salir</span></div><div><b>${done}/${tasks.length}</b><span>tareas hechas</span></div><div><b>${gear.filter(g=>g.state==='Cargado'||g.state==='Tenemos').length}/${gear.length}</b><span>material listo</span></div>`;
}
function route(){
  const h=(location.hash||'#raid').slice(1);
  const ok=TABS.some(t=>t[0]===h)?h:'raid';
  if(h.startsWith('raid-'))setTimeout(()=>document.getElementById(h)?.scrollIntoView(),0);
  document.body.dataset.tab=ok;
  document.querySelectorAll('main section').forEach(s=>s.classList.toggle('on',s.id===ok));
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.dataset.h===ok||(a.dataset.h==='mas'&&!MOBILE.includes(ok)&&innerWidth<=760)));
}
addEventListener('hashchange',()=>{route();const h=location.hash.slice(1);if(!h.startsWith('raid-'))setTimeout(()=>scrollTo(0,innerWidth>760?document.querySelector('nav').offsetTop:0),0)});route();if(location.hash&&!location.hash.startsWith('#raid-'))setTimeout(()=>scrollTo(0,0),0);

// pilotos activos: por defecto los 3; si aún no se ha elegido y están Santi y Pablo, solo ellos
function actFlags(){if(cfg.active)return cfg.active;const n=cfg.names.map(x=>String(x).toLowerCase());
  if(n.some(x=>/santi/.test(x))&&n.some(x=>/pablo/.test(x)))return n.map(x=>/santi|pablo/.test(x));return [true,true,true]}
const actIdx=()=>[0,1,2].filter(i=>actFlags()[i]);
const actNames=()=>actIdx().map(i=>cfg.names[i]);
const NP=()=>Math.max(1,actIdx().length);
function whoOpts(sel,withAll){
  const o=(withAll?['Todos']:[]).concat(actNames());if(sel&&sel!=='Todos'&&!o.includes(sel))o.push(sel);
  return o.map(n=>`<option${n===sel?' selected':''}>${esc(n)}</option>`).join('');
}
function renderNames(){
  $('tWho').innerHTML=whoOpts('Todos',true);
  $('eWho').innerHTML=whoOpts(cfg.names[0],false);
  cfg.names.forEach((n,i)=>{if(document.activeElement!==$('n'+i))$('n'+i).value=n;$('a'+i).checked=!!actFlags()[i]});
  const np=NP();document.querySelectorAll('.npil').forEach(e=>e.textContent=np===2?'los 2':np===1?'tú':'los 3');
  $('carName').textContent=cfg.car||'sin decidir';
  renderRota();renderCars();
}

// ---------- tasks ----------
function renderTasks(){
  const f=['Pendientes','Hechas','Todas',...TCATS];
  $('tFilt').innerHTML=f.map(x=>`<button type="button" class="${x===tF?'on':''}" data-f="${x}">${x}</button>`).join('');
  let l=[...tasks].sort((a,b)=>(a.done-b.done)||String(a.due||'9').localeCompare(String(b.due||'9')));
  if(tF==='Pendientes')l=l.filter(t=>!t.done);else if(tF==='Hechas')l=l.filter(t=>t.done);else if(tF!=='Todas')l=l.filter(t=>t.cat===tF);
  const now=new Date(),ym=now.getFullYear()+'-'+String(now.getMonth()+1).padStart(2,'0');
  $('tSum').textContent=`${tasks.filter(t=>!t.done).length} pendientes de ${tasks.length}.`;
  $('tList').innerHTML=l.length?l.map(t=>`<div class="row${t.done?' done':''}" data-id="${esc(t.id)}">
    <input type="checkbox" data-act="done" ${t.done?'checked':''} aria-label="Hecha">
    <div class="t">${esc(t.title)}<br><span class="tag">${esc(t.cat)}</span>${t.due?`<span class="tag" style="${!t.done&&t.due<ym?'color:var(--bad)':''}">Antes de ${esc(fmtMonth(t.due))}</span>`:''}</div>
    <select data-act="who" aria-label="Responsable">${whoOpts(t.who||'Todos',true)}</select>
    <button class="ghost" data-act="del" aria-label="Borrar">Borrar</button></div>`).join(''):'<p class="note">No hay tareas en esta vista.</p>';
  countdown();
}
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
function fmtMonth(s){const [y,m]=String(s).split('-');return (MES[+m-1]||'')+' '+y}
$('tFilt').addEventListener('click',e=>{const b=e.target.closest('button');if(b){tF=b.dataset.f;renderTasks()}});
$('tList').addEventListener('change',e=>{const r=e.target.closest('.row');if(!r)return;const t=tasks.find(x=>x.id===r.dataset.id);if(!t)return;
  if(e.target.dataset.act==='done')save('tasks',t.id,{done:e.target.checked});
  if(e.target.dataset.act==='who')save('tasks',t.id,{who:e.target.value});});
$('tList').addEventListener('click',e=>{if(e.target.dataset.act!=='del')return;const r=e.target.closest('.row');askDel('tasks',r.dataset.id,e.target)});
$('fTask').addEventListener('submit',e=>{e.preventDefault();const id=uid();
  save('tasks',id,{title:$('tTitle').value.trim(),cat:$('tCat').value,who:$('tWho').value,due:$('tDue').value||'',done:false,created:Date.now()},true);
  $('tTitle').value='';$('tDue').value='';});

// ---------- gastos ----------
function budgets(){const n=NP(),d=Object.assign({},DEFBUD,{'Inscripción':2190+750*Math.max(0,n-2),Alojamiento:200*n,Comidas:300*n});return Object.assign(d,cfg.budgets||{})}
function renderExp(){
  const B=budgets(),by={};exps.forEach(x=>by[x.cat]=(by[x.cat]||0)+(+x.amount||0));
  const spent=exps.reduce((s,x)=>s+(+x.amount||0),0),tot=Object.values(B).reduce((s,v)=>s+(+v||0),0);
  $('gSpent').textContent=eur(spent);$('gOf').textContent=`de ${eur(tot)} presupuestados${B.Coche?'':' (sin contar el coche)'}`;
  const np=NP(),AN=actNames();
  $('gPer').textContent=eur(spent/np);$('gPerB').textContent=`Presupuesto: ${eur(tot/np)} por persona, entre ${np}`;
  const paid={};AN.forEach(n=>paid[n]=0);exps.forEach(x=>{if(x.who in paid)paid[x.who]+=+x.amount||0;else if(x.who&&cfg.names.includes(x.who))paid[x.who]=(paid[x.who]||0)+(+x.amount||0)});
  const share=spent/np,bal=Object.keys(paid).map(n=>[n,paid[n]-(AN.includes(n)?share:0)]);
  const deb=bal.filter(b=>b[1]<-0.5).map(b=>[b[0],-b[1]]),cre=bal.filter(b=>b[1]>0.5).map(b=>[b[0],b[1]]);
  const out=[];let i=0,j=0;while(i<deb.length&&j<cre.length){const m=Math.min(deb[i][1],cre[j][1]);out.push(`${esc(deb[i][0])} paga ${eur(m)} a ${esc(cre[j][0])}`);deb[i][1]-=m;cre[j][1]-=m;if(deb[i][1]<0.5)i++;if(cre[j][1]<0.5)j++}
  $('gBal').innerHTML=(out.length?out.join('<br>'):'Estáis en paz.')+'<br><br>'+Object.keys(paid).map(n=>`${esc(n)} ha pagado ${eur(paid[n])}`).join('<br>');
  $('gCats').innerHTML=ECATS.map(c=>{const b=+B[c]||0,s=by[c]||0;if(!b&&!s)return '';const p=b?Math.min(100,s/b*100):100;
    return `<div style="margin:10px 0"><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><b>${c}</b><span>${eur(s)} de <button class="ghost" data-bud="${c}" aria-label="Cambiar presupuesto de ${c}">${b?eur(b):'sin presupuesto'}</button></span></div><div class="bar"><i class="${s>b&&b?'over':''}" style="width:${p}%"></i></div></div>`}).join('')+
    `<p class="note">${ECATS.filter(c=>!(+B[c])&&!by[c]).length?'Partidas sin presupuesto: '+ECATS.filter(c=>!(+B[c])&&!by[c]).map(c=>`<button class="ghost" data-bud="${c}">${c}</button>`).join(' '):''}</p>`;
  $('eList').innerHTML=[...exps].sort((a,b)=>(b.created||0)-(a.created||0)).map(x=>`<tr data-id="${esc(x.id)}"><td>${new Date(x.created||Date.now()).toLocaleDateString('es-ES')}</td><td>${esc(x.title)}</td><td>${esc(x.cat)}</td><td>${esc(x.who)}</td><td><b>${eur(+x.amount||0)}</b></td><td><button class="ghost" data-act="del">Borrar</button></td></tr>`).join('')||'<tr><td colspan="6" class="note">Aún no hay gastos apuntados.</td></tr>';
}
$('gCats').addEventListener('click',e=>{const c=e.target.dataset.bud;if(!c)return;
  const b=e.target,inp=document.createElement('input');inp.type='number';inp.min='0';inp.value=budgets()[c]||'';inp.style.width='120px';inp.setAttribute('aria-label','Presupuesto '+c);
  b.replaceWith(inp);inp.focus();const done=()=>{const v=Math.max(0,+inp.value||0);const nb=Object.assign({},cfg.budgets||{},{[c]:v});saveCfg({budgets:nb})};
  inp.addEventListener('blur',done);inp.addEventListener('keydown',k=>{if(k.key==='Enter')inp.blur()});});
$('eList').addEventListener('click',e=>{if(e.target.dataset.act!=='del')return;askDel('expenses',e.target.closest('tr').dataset.id,e.target)});
$('fExp').addEventListener('submit',e=>{e.preventDefault();
  save('expenses',uid(),{title:$('eTitle').value.trim(),amount:+$('eAmt').value||0,cat:$('eCat').value,who:$('eWho').value,created:Date.now()},true);
  $('eTitle').value='';$('eAmt').value='';});

// ---------- material ----------
let mP='';
const PCODES=()=>[['','Nadie aún'],...[0,1,2].map(i=>['p'+i,cfg.names[i]+(actFlags()[i]?'':' (fuera)'),actFlags()[i]]),['all','Cada uno el suyo']];
const legacyWho=g=>{const i=cfg.names.indexOf(g.who);return i>=0?'p'+i:''};
const gHas=g=>g.has!==undefined?g.has:legacyWho(g);
const gCar=g=>g.carries||'';
const pName=c=>(PCODES().find(x=>x[0]===c)||['',''])[1];
function pSel(act,val,label){return `<label class="psel"><span>${label}</span><select data-act="${act}" aria-label="${label}">${PCODES().filter(x=>x[2]!==false||x[0]===val).map(([c,n])=>`<option value="${c}"${c===val?' selected':''}>${esc(n)}</option>`).join('')}</select></label>`}
function renderGear(){
  const f=['Todo','Por conseguir',...GGRPS];
  $('mFilt').innerHTML=f.map(x=>`<button type="button" class="${x===mF?'on':''}" data-f="${x}">${x}</button>`).join('');
  $('mPers').innerHTML=[['','Todos'],...actIdx().map(i=>['p'+i,cfg.names[i]])].map(([c,n])=>`<button type="button" class="${c===mP?'on':''}" data-p="${c}">${esc(n)}</button>`).join('');
  let l=[...gear].sort((a,b)=>GGRPS.indexOf(a.grp)-GGRPS.indexOf(b.grp)||String(a.name).localeCompare(b.name));
  if(mF==='Por conseguir')l=l.filter(g=>g.state==='Falta'||g.state==='Comprar');else if(mF!=='Todo')l=l.filter(g=>g.grp===mF);
  if(mP)l=l.filter(g=>[gHas(g),gCar(g)].some(v=>v===mP||v==='all'));
  const pend=gear.filter(g=>g.state==='Falta'||g.state==='Comprar');
  let sum=`${pend.length} cosas por conseguir, con un coste estimado de ${eur(pend.reduce((s,g)=>s+(+g.cost||0),0))}.`;
  if(mP){const n=pName(mP);sum=`${n} tiene ${gear.filter(g=>gHas(g)===mP).length} cosas y lleva ${gear.filter(g=>gCar(g)===mP).length} en su equipaje o coche.`}
  $('mSum').textContent=sum;
  $('mList').innerHTML=l.map(g=>`<div class="row" data-id="${esc(g.id)}"><div class="t">${esc(g.name)}<br><span class="tag">${esc(g.grp)}</span>${g.cost?`<span class="tag">${eur(+g.cost)}</span>`:''}</div>
    <label class="psel"><span>Estado</span><select data-act="state" aria-label="Estado" style="${g.state==='Falta'?'color:var(--bad)':g.state==='Cargado'?'color:var(--ok)':''}">${STATES.map(s=>`<option${s===g.state?' selected':''}>${s}</option>`).join('')}</select></label>
    ${pSel('has',gHas(g),'Quién lo tiene')}
    ${pSel('carries',gCar(g),'Quién lo lleva')}
    <button class="ghost" data-act="del">Borrar</button></div>`).join('')||'<p class="note">Nada en esta vista.</p>';
  countdown();
}
$('mFilt').addEventListener('click',e=>{const b=e.target.closest('button');if(b){mF=b.dataset.f;renderGear()}});
$('mPers').addEventListener('click',e=>{const b=e.target.closest('button');if(b){mP=b.dataset.p;renderGear()}});
$('mList').addEventListener('change',e=>{const r=e.target.closest('.row');if(!r)return;const a=e.target.dataset.act;if(a==='state'||a==='has'||a==='carries')save('gear',r.dataset.id,{[a]:e.target.value})});
$('mList').addEventListener('click',e=>{if(e.target.dataset.act!=='del')return;askDel('gear',e.target.closest('.row').dataset.id,e.target)});
$('fGear').addEventListener('submit',e=>{e.preventDefault();
  save('gear',uid(),{name:$('gName').value.trim(),grp:$('gGrp').value,cost:+$('gCost').value||0,state:'Falta',has:'',carries:''},true);
  $('gName').value='';$('gCost').value='';});

// ---------- turnos ----------
function renderRota(){
  const N=actNames(),m=N.length,rows=[];let k=0;
  STAGES.slice(1,7).forEach(([n,d,r])=>{['Mañana','Tarde'].forEach(p=>{rows.push([n+' · '+p,r,...N.map((_,j)=>N[(k+j)%m])]);k++})});
  const H=['Piloto','Navegante','Libre'].slice(0,Math.max(1,m));
  $('rota').innerHTML='<thead><tr><th>Tramo</th><th>Recorrido</th>'+H.map(x=>`<th>${x}</th>`).join('')+'</tr></thead><tbody>'+rows.map(r=>`<tr><td><b>${r[0]}</b></td><td>${esc(r[1])}</td>`+r.slice(2,2+H.length).map(x=>`<td>${esc(x)}</td>`).join('')+'</tr>').join('')+'</tbody>';
  $('rotaTxt').textContent=m===2?'Cada etapa se parte en mañana y tarde. Os turnáis: quien pilota por la mañana navega por la tarde, y así los 2 hacéis 6 tramos de cada.':m===3?'Cada etapa se parte en mañana y tarde. Así cada uno pilota, navega y va de copiloto libre el mismo número de veces, y nadie navega dos tramos seguidos.':'Marca al menos a dos pilotos.';
  $('roles').innerHTML=ROLES.slice(0,m===2?2:3).map(([t,d])=>`<div class="card"><h3>${t}</h3>${d}</div>`).join('')+(m===2?'<div class="card"><h3>Siendo 2</h3>El navegante hace también de fotógrafo y se ocupa del agua y la comida. En las dunas, quien navega baja a guiar.</div>':'');
}
$('fNames').addEventListener('submit',e=>{e.preventDefault();const n=[0,1,2].map(i=>$('n'+i).value.trim()||('Persona '+(i+1)));const act=[0,1,2].map(i=>$('a'+i).checked);saveCfg({names:n,active:act})});

// ---------- coches candidatos ----------
let cars=[];
// Búsquedas de YouTube afinadas al coche: marca y modelo entre comillas, motor exacto, año o generación
// y exclusión de modelos modernos, para que no salgan vídeos de otras versiones.
const YQ=[['Averías comunes','averías comunes'],['Problemas típicos','problemas fallos'],['Distribución','correa distribución'],['Mantenimiento','mantenimiento'],['Gasoil e inyectores','inyectores'],['Off road y 4x4','off road'],['En inglés','common problems']];
const ENG=/\b(\d[.,]\d)\s*(?:l\s*)?((?:td[iv]?\d?|hdi|tdci|crdi|dci|did|di-d|d-4d|cdi|jtd|tdv6|tdv8|td|d|tdi|vvt-?i|16v|8v|turbo)\b)?/i;
function carQ(c,topic){
  let m=String(c.model||'').replace(/\b([35])\s*p(uertas)?\b|\bcorto\b|\blargo\b|\b(19|20)\d\d\b/gi,' ').replace(/\s+/g,' ').trim();
  const e=m.match(ENG);let base=m,eng='';
  if(e){base=m.slice(0,e.index).trim();eng=(e[1].replace(',','.')+(e[2]?' '+e[2]:'')).trim();}
  const parts=[];if(base)parts.push('"'+base+'"');if(eng)parts.push('"'+eng+'"');
  if(c.gen)parts.push('"'+String(c.gen).trim()+'"');else if(+c.year)parts.push(String(c.year));
  parts.push(topic);
  const y=+c.year;if(y&&y<=2012){const ex=[];for(let k=2015;k<=2026;k+=3)ex.push('-'+k);parts.push(...ex,'-hybrid','-híbrido','-mild')}
  return parts.join(' ');
}
const ytLink=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
function rule(c){const y=+c.year;if(!y)return ['','Pon el año de 1ª matriculación para comprobar la norma.'];const lim=c.kind==='4x4'?2005:2009;
  return y<=lim?['ok',`Cumple la norma: ${c.kind==='4x4'?'todoterreno':'turismo o furgoneta'} matriculado en ${y} (límite ${lim}).`]:['bad',`No cumple: un ${c.kind==='4x4'?'todoterreno':'turismo'} tiene que estar matriculado en ${lim} o antes.`]}
function renderCars(){
  if(!$('carList'))return;
  if($('carList').contains(document.activeElement)&&/TEXTAREA|INPUT/.test(document.activeElement.tagName)){fetchVideos();return}
  const l=[...cars].sort((a,b)=>(b.id===cfg.carId)-(a.id===cfg.carId)||(b.created||0)-(a.created||0));
  $('carList').innerHTML=l.length?l.map(c=>{const [k,t]=rule(c),chosen=c.id===cfg.carId;
    const vids=Array.isArray(c.videos)&&c.videos.length?`<div class="vids">${c.videos.slice(0,6).map(v=>`<a href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener"><img alt="" src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/mqdefault.jpg" loading="lazy"><span>${esc(v.title)}</span></a>`).join('')}</div>`:'';
    return `<div class="card car${chosen?' chosen':''}" data-id="${esc(c.id)}">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;align-items:baseline"><h3 style="margin:0">${esc(c.model)}</h3>${chosen?'<span class="tag" style="background:var(--fire);color:#fff;border-color:var(--fire)">Nuestro coche</span>':''}</div>
      <p class="note" style="margin:.3em 0">${[c.year?'Año '+esc(c.year):'',c.gen?esc(c.gen):'',c.kind==='4x4'?'Todoterreno':'Turismo o furgoneta',c.price?eur(+c.price):''].filter(Boolean).join(' · ')}${c.url&&/^https:\/\//.test(c.url)?` · <a href="${esc(c.url)}" target="_blank" rel="noopener">Ver anuncio</a>`:''}</p>
      <p style="margin:.3em 0;color:${k==='ok'?'var(--ok)':k==='bad'?'var(--bad)':'var(--mute)'}"><b>${esc(t)}</b></p>
      <h3 style="font-size:18px">Vídeos de averías y soluciones</h3>
      ${vids}<div class="ylinks">${YQ.map(([lab,q])=>`<a href="${ytLink(carQ(c,q))}" target="_blank" rel="noopener">${lab}</a>`).join('')}</div><p class="note" style="margin:6px 0 0">Busca: ${esc(carQ(c,'…'))}</p><div></div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px"><label class="psel" style="flex:1 1 160px"><span>Generación o código (afina los vídeos)</span><input data-act="gen" value="${esc(c.gen||'')}" placeholder="ej. 1ª generación, ET/TA, J20"></label><label class="psel" style="width:130px"><span>Año</span><input data-act="year" inputmode="numeric" maxlength="4" value="${esc(c.year||'')}"></label></div>
      <label class="psel" style="margin-top:12px"><span>Notas de este coche (averías vistas, dudas, precio pactado…)</span><textarea data-act="notes" rows="3">${esc(c.notes||'')}</textarea></label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">${chosen?'<button type="button" class="ghost" data-act="unchoose">Ya no es el elegido</button>':'<button type="button" data-act="choose">Es el nuestro</button>'}<button type="button" class="ghost" data-act="del">Borrar</button></div>
    </div>`}).join(''):'<p class="note">Aún no hay coches. Apunta el primero arriba.</p>';
  fetchVideos();
}
$('fCarAdd').addEventListener('submit',e=>{e.preventDefault();const m=$('cModel').value.trim();if(!m)return;
  save('cars',uid(),{model:m,gen:$('cGen').value.trim(),year:$('cYear').value.trim(),kind:$('cKind').value,price:+$('cPrice').value||0,url:$('cUrl').value.trim(),notes:'',created:Date.now()},true);
  ['cModel','cGen','cYear','cPrice','cUrl'].forEach(i=>$(i).value='');});
$('carList').addEventListener('click',e=>{const a=e.target.dataset.act;if(!a)return;const id=e.target.closest('.car').dataset.id,c=cars.find(x=>x.id===id);if(!c)return;
  if(a==='choose')saveCfg({carId:id,car:c.model});if(a==='unchoose')saveCfg({carId:'',car:''});
  if(a==='del'){if(e.target.dataset.sure&&cfg.carId===id)saveCfg({carId:'',car:''});askDel('cars',id,e.target)}});
$('carList').addEventListener('change',e=>{const k=e.target.dataset.act;if(!['notes','gen','year'].includes(k))return;const p={[k]:e.target.value.trim()};if(k!=='notes'&&(window.RAID_CONFIG||{}).youtubeKey)p.videos=null;save('cars',e.target.closest('.car').dataset.id,p)});
// Vídeos con miniatura: solo si config.js tiene una clave gratis de YouTube. Se buscan una vez por coche y se guardan.
const ytBusy=new Set();
async function fetchVideos(){const key=(window.RAID_CONFIG||{}).youtubeKey;if(!key||!online()||!session)return;
  for(const c of cars){if(Array.isArray(c.videos)||ytBusy.has(c.id))continue;ytBusy.add(c.id);
    try{const r=await fetch('https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=6&relevanceLanguage=es&q='+encodeURIComponent(carQ(c,'averías'))+'&key='+encodeURIComponent(key));
      const j=await r.json();if(!r.ok)throw new Error(j.error&&j.error.message||r.status);
      save('cars',c.id,{videos:(j.items||[]).map(it=>({id:it.id&&it.id.videoId,title:it.snippet&&it.snippet.title||''})).filter(v=>v.id)})}
    catch(err){st('No se pudieron buscar vídeos: '+(err&&err.message||err))}}}

// ---------- delete confirm (in-page) ----------
function askDel(col,id,btn){
  if(btn.dataset.sure){remove(col,id);return}
  btn.dataset.sure='1';btn.textContent='¿Seguro?';btn.style.color='var(--bad)';
  setTimeout(()=>{if(btn.isConnected){delete btn.dataset.sure;btn.textContent='Borrar';btn.style.color=''}},3000);
}



// ---------- roadbook ----------
let rb=[];
const STG=STAGES.map(s=>s[0]);
$('rbStage').innerHTML=['General',...STG].map(s=>`<option>${s}</option>`).join('');
$('rnStage').innerHTML=STG.map(s=>`<option>${s}</option>`).join('');
// archivos guardados en el móvil (IndexedDB) para verlos sin cobertura
const IDB=new Promise((res,rej)=>{try{const r=indexedDB.open('raid-files',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}});
const idb=(mode,fn)=>IDB.then(d=>new Promise((res,rej)=>{const t=d.transaction('files',mode);const q=fn(t.objectStore('files'));t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
const getBlob=p=>idb('readonly',s=>s.get(p)).catch(()=>null);
const putBlob=(p,b)=>idb('readwrite',s=>s.put(b,p)).catch(()=>null);
const delBlob=p=>idb('readwrite',s=>s.delete(p)).catch(()=>null);
const urls=new Map();
async function blobUrl(p){if(urls.has(p))return urls.get(p);const b=await getBlob(p);if(!b)return null;const u=URL.createObjectURL(b);urls.set(p,u);return u}
let syncing=false;
async function syncFiles(){
  if(syncing||!online()||!session)return;syncing=true;
  try{for(const r of rb.filter(x=>x.kind==='file'&&x.path)){if(await getBlob(r.path))continue;
    const {data,error}=await SB.storage.from('roadbook').download(r.path);if(!error&&data){await putBlob(r.path,data);renderRb()}}}
  finally{syncing=false}
}
function renderRb(){
  const files=rb.filter(r=>r.kind==='file');
  $('rbInfo').style.display=files.length?'none':'';
  const groups=['General',...STG].map(s=>[s,rb.filter(r=>(r.stage||'General')===s).sort((a,b)=>(a.created||0)-(b.created||0))]).filter(g=>g[1].length);
  $('rbList').innerHTML=groups.length?groups.map(([s,l])=>`<h3>${esc(s)}</h3>`+l.map(r=>{
    const del=`<button class="ghost" data-del="${esc(r.id)}">Borrar</button>`;
    if(r.kind==='note')return `<div class="row"><div class="t">${esc(r.text)}</div>${del}</div>`;
    const isImg=/^image\//.test(r.type||'');
    return `<div class="card" style="margin:8px 0" data-path="${esc(r.path)}" data-img="${isImg?1:0}"><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;justify-content:space-between"><b>${esc(r.title||'Roadbook')}</b><span><a class="open" target="_blank" rel="noopener">Descargando…</a> ${del}</span></div>${isImg?`<img alt="${esc(r.title||'Página del roadbook')}" style="width:100%;margin-top:10px;border-radius:4px;display:none">`:''}</div>`}).join('')).join(''):'<p class="note">Aún no hay nada subido.</p>';
  document.querySelectorAll('#rbList [data-path]').forEach(async c=>{const u=await blobUrl(c.dataset.path);const a=c.querySelector('a.open');
    if(u){a.href=u;a.textContent=c.dataset.img==='1'?'Abrir imagen':'Abrir PDF';a.insertAdjacentHTML('afterend',' <span class="tag">Sin cobertura OK</span>');const im=c.querySelector('img');if(im){im.src=u;im.style.display=''}}
    else a.textContent=online()?'Descargando…':'Se descargará con cobertura'});
}
$('rbList').addEventListener('click',async e=>{const id=e.target.dataset.del;if(!id)return;const b=e.target;
  if(!b.dataset.sure){b.dataset.sure='1';b.textContent='¿Seguro?';b.style.color='var(--bad)';setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent='Borrar';b.style.color=''}},3000);return}
  const r=rb.find(x=>x.id===id);await remove('roadbook',id);if(r&&r.path){delBlob(r.path);if(online())SB.storage.from('roadbook').remove([r.path])}});
$('fRb').addEventListener('submit',async e=>{e.preventDefault();
  if(!online()||!session){$('rbMsg').textContent='Para subir archivos necesitas cobertura y haber entrado con tu email.';return}
  const fs=[...$('rbFile').files];if(!fs.length)return;$('rbBtn').disabled=true;
  let n=0;for(const f of fs){$('rbMsg').textContent=`Subiendo ${++n} de ${fs.length}: ${f.name}…`;
    const path=uid()+'-'+f.name.replace(/[^\w.\-]+/g,'_').slice(-80);
    const {error}=await SB.storage.from('roadbook').upload(path,f,{contentType:f.type||undefined});
    if(error){$('rbMsg').textContent='No se pudo subir '+f.name+': '+error.message;$('rbBtn').disabled=false;return}
    await putBlob(path,f);
    await save('roadbook',uid(),{kind:'file',stage:$('rbStage').value,title:($('rbTitle').value.trim()||f.name)+(fs.length>1?` (${n})`:''),path,type:f.type||'',created:Date.now()},true)}
  $('rbMsg').textContent='Subido. Ya lo tiene todo el equipo.';$('rbBtn').disabled=false;$('rbFile').value='';$('rbTitle').value='';});
$('fRn').addEventListener('submit',e=>{e.preventDefault();save('roadbook',uid(),{kind:'note',stage:$('rnStage').value,text:$('rnText').value.trim(),created:Date.now()},true);$('rnText').value='';});

// ---------- apariencia ----------
const ACC=[['#e2461c','Naranja rally'],['#c8102e','Rojo'],['#e8a24a','Arena'],['#1f6feb','Azul'],['#1d9a6c','Verde'],['#7b3fe4','Morado'],['#16120e','Negro']];
let theme=lsGet0('raid-theme',{mode:'dark',accent:ACC[0][0]});
function lsGet0(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(_){return d}}
function applyTheme(){const r=document.documentElement;
  if(theme.mode==='light')r.dataset.theme='light';else delete r.dataset.theme;
  let acc=theme.accent;if(acc==='#16120e'&&theme.mode!=='light')acc='#f5ede2';
  r.style.setProperty('--fire',acc);r.style.setProperty('--blue',acc);
  try{localStorage.setItem('raid-theme',JSON.stringify(theme))}catch(_){}
  document.querySelector('meta[name=theme-color]')?.setAttribute('content',theme.mode==='light'?'#ffffff':'#100e0c');
  document.querySelectorAll('#modeSeg button').forEach(b=>b.classList.toggle('on',b.dataset.mode===(theme.mode||'dark')));
  $('accSw').innerHTML=ACC.map(([c,n])=>`<button type="button" data-acc="${c}" aria-label="${n}" title="${n}" class="${c===theme.accent?'on':''}" style="background:${c}"></button>`).join('');
  $('accName').textContent='Color: '+((ACC.find(x=>x[0]===theme.accent)||ACC[0])[1]);
}
$('modeSeg').addEventListener('click',e=>{const m=e.target.dataset.mode;if(m){theme.mode=m;applyTheme()}});
$('accSw').addEventListener('click',e=>{const c=e.target.dataset.acc;if(c){theme.accent=c;applyTheme()}});
$('themeBtn').addEventListener('click',()=>{theme.mode=theme.mode==='light'?'dark':'light';applyTheme()});
applyTheme();

// ---------- datos (Supabase + caché en el móvil) ----------
const st=t=>$('status').textContent=t;
const online=()=>navigator.onLine!==false;
const CFG=window.RAID_CONFIG||{};
const SB=(CFG.url&&CFG.key&&window.supabase)?window.supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}}):null;
let session=null;
const rows=new Map();
const LS='raid-cache-v1',LQ='raid-pending-v1';
const lsGet=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(_){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(_){}};
let pending=lsGet(LQ,{});
lsGet(LS,[]).forEach(r=>rows.set(r.id,r));
Object.entries(pending).forEach(([k,r])=>{if(r)rows.set(k,r);else rows.delete(k)});
const cache=()=>lsSet(LS,[...rows.values()]);
const byCol=c=>[...rows.values()].filter(r=>r.col===c).map(r=>Object.assign({},r.data,{id:r.id.slice(c.length+1)}));
function apply(){
  tasks=byCol('tasks');exps=byCol('expenses');gear=byCol('gear');rb=byCol('roadbook');cars=byCol('cars');
  const c=rows.get('config/main');if(c&&c.data){const d=c.data;cfg={names:(d.names&&d.names.length===3)?[...d.names]:cfg.names,active:Array.isArray(d.active)&&d.active.length===3?[...d.active]:null,car:d.car||'',carId:d.carId||'',budgets:Object.assign({},d.budgets||{})}}
  renderNames();renderTasks();renderExp();renderGear();renderRb();
}
async function push(key,row){
  if(!SB||!session||!online())return false;
  const {error}=row?await SB.from('items').upsert({id:key,col:row.col,data:row.data,updated_at:new Date().toISOString()}):await SB.from('items').delete().eq('id',key);
  if(error){st('No se pudo guardar: '+error.message);return false}
  delete pending[key];lsSet(LQ,pending);return true;
}
async function flush(){for(const [k,r] of Object.entries(pending))if(!await push(k,r))break;if(!Object.keys(pending).length&&session)st(onlineMsg())}
function queue(key,row){pending[key]=row;lsSet(LQ,pending);cache();apply();
  push(key,row).then(ok=>{if(!ok)st('Sin cobertura: el cambio está guardado en el móvil y se subirá solo cuando vuelva la conexión.')})}
function save(col,id,data,isNew){const key=col+'/'+id,prev=rows.get(key);const row={id:key,col,data:isNew?data:Object.assign({},prev&&prev.data,data)};rows.set(key,row);return queue(key,row)}
function remove(col,id){const key=col+'/'+id;rows.delete(key);return queue(key,null)}
function saveCfg(p){cfg=Object.assign({},cfg,p);return save('config','main',cfg,true)}
const onlineMsg=()=>'Conectado: los cambios se ven al momento en los móviles de todo el equipo.';

async function start(){
  st('Cargando datos del equipo…');
  const {data,error}=await SB.from('items').select('id,col,data');
  if(error){st('Error al leer los datos: '+error.message);return}
  if(!data.length){const m=await SB.from('members').select('email').limit(1);if(!m.data||!m.data.length){st('Tu email no está en la lista del equipo. Pide que lo añadan en Supabase (tabla members).');return}}
  rows.clear();data.forEach(r=>rows.set(r.id,r));Object.entries(pending).forEach(([k,r])=>{if(r)rows.set(k,r);else rows.delete(k)});
  cache();apply();st(onlineMsg());flush();syncFiles();
  SB.channel('items').on('postgres_changes',{event:'*',schema:'public',table:'items'},p=>{
    if(p.eventType==='DELETE'){if(p.old&&p.old.id)rows.delete(p.old.id)}else if(p.new&&p.new.id&&!pending[p.new.id])rows.set(p.new.id,{id:p.new.id,col:p.new.col,data:p.new.data});
    cache();apply();syncFiles()}).subscribe();
}
// ---------- login con email y contraseña ----------
function showLogin(v){$('login').hidden=!v}
$('fLogin').addEventListener('submit',async e=>{e.preventDefault();
  if(!SB)return;
  if(!online()){$('lMsg').textContent='Necesitas cobertura para entrar la primera vez.';return}
  const b=$('lBtn');b.disabled=true;$('lMsg').textContent='Entrando…';
  const {data,error}=await SB.auth.signInWithPassword({email:$('lEmail').value.trim().toLowerCase(),password:$('lPass').value});
  b.disabled=false;
  if(error){$('lMsg').textContent='No se pudo entrar: '+(/invalid/i.test(error.message)?'email o contraseña incorrectos.':error.message);return}
  $('lPass').value='';$('lMsg').textContent='';
  session=data.session;showLogin(false);start();
});
$('fPass').addEventListener('submit',async e=>{e.preventDefault();
  if(!SB||!session||!online()){$('pMsg').textContent='Necesitas cobertura y haber entrado para cambiarla.';return}
  const {error}=await SB.auth.updateUser({password:$('pNew').value});
  $('pMsg').textContent=error?'No se pudo cambiar: '+error.message:'Contraseña cambiada.';if(!error)$('pNew').value='';
});
$('logout').addEventListener('click',async()=>{if(SB)await SB.auth.signOut();session=null;showLogin(true)});

addEventListener('online',()=>{st('Vuelve la cobertura: sincronizando…');if(session){flush();syncFiles()}});
addEventListener('offline',()=>st('Sin cobertura: ves lo último guardado en el móvil. Los cambios se subirán al volver la conexión.'));

apply();
(async()=>{
  if(!SB){st('Falta configurar Supabase en config.js.');return}
  const {data}=await SB.auth.getSession();session=data.session;
  SB.auth.onAuthStateChange((ev,s)=>{session=s});
  if(!session){if(online())showLogin(true);else st('Sin cobertura: ves lo último guardado en el móvil.');return}
  if(online())start();else st('Sin cobertura: ves lo último guardado en el móvil.');
})();
setInterval(countdown,60000);
