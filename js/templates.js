'use strict';
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const nicheServices={
websites:[
[['Precision cut','Corte de precisão'],['Beard ritual','Ritual de barba'],['Cut & care','Corte e cuidado']],
[['Specialty coffee','Café especial'],['Brunch table','Mesa de brunch'],['Seasonal menu','Menu da estação']],
[['Prevention','Prevenção'],['Restorative care','Restauração'],['Smile planning','Planejamento do sorriso']],
[['Strength coaching','Treino de força'],['Small groups','Pequenos grupos'],['Personal plan','Plano individual']],
[['Sourdough','Fermentação natural'],['Morning pastries','Doces da manhã'],['Celebration cakes','Bolos para celebrar']],
[['Business counsel','Consultoria empresarial'],['Civil matters','Questões cíveis'],['Contract review','Revisão de contratos']],
[['Considered rooms','Quartos acolhedores'],['Local experiences','Experiências locais'],['Breakfast included','Café da manhã incluído']],
[['Wellness visits','Consultas preventivas'],['Vaccinations','Vacinação'],['Everyday guidance','Orientação cotidiana']],
[['Color consultation','Consultoria de cor'],['Signature cut','Corte exclusivo'],['Hair treatment','Tratamento capilar']],
[['Residential design','Projetos residenciais'],['Interior spaces','Interiores'],['Project delivery','Entrega do projeto']],
[['Custom artwork','Arte exclusiva'],['Cover-up planning','Planejamento de cobertura'],['Aftercare','Cuidados posteriores']],
[['Seasonal bouquets','Buquês da estação'],['Wedding flowers','Flores para casamento'],['Weekly arrangements','Arranjos semanais']],
[['Portrait sessions','Ensaios de retrato'],['Brand stories','Histórias de marcas'],['Event coverage','Cobertura de eventos']]
],landing:[
[['Practical lessons','Aulas práticas'],['Guided exercises','Exercícios guiados'],['Project portfolio','Portfólio de projetos']],
[['Considered materials','Materiais selecionados'],['Everyday utility','Utilidade cotidiana'],['Product details','Detalhes do produto']],
[['Daily movement','Movimento diário'],['Seasonal food','Alimentação da estação'],['Time to unwind','Tempo para relaxar']],
[['Keynote sessions','Palestras'],['Hands-on workshops','Oficinas práticas'],['Meet the community','Encontre a comunidade']],
[['Early access','Acesso antecipado'],['Product updates','Novidades do produto'],['Shape the roadmap','Ajude a definir o produto']],
[['Latest episode','Último episódio'],['Meet the hosts','Conheça os apresentadores'],['Behind the story','Por trás da história']],
[['The mission','A missão'],['Where funds go','Destino dos recursos'],['Community impact','Impacto na comunidade']],
[['Brand strategy','Estratégia de marca'],['Digital experiences','Experiências digitais'],['Selected work','Trabalhos selecionados']],
[['The ceremony','A cerimônia'],['The celebration','A celebração'],['Travel & stay','Viagem e hospedagem']],
[['Floor plans','Plantas'],['The neighborhood','O bairro'],['Book a visit','Agende uma visita']],
[['Weekly insights','Ideias semanais'],['Practical resources','Recursos práticos'],['From the archive','Do arquivo']],
[['Training schedule','Agenda de treinos'],['Coaching support','Apoio profissional'],['Progress journal','Diário de evolução']],
[['The new record','O novo álbum'],['Track notes','Notas das faixas'],['Live sessions','Apresentações ao vivo']]
],saas:[
[['Customer pipeline','Funil de clientes'],['Contact history','Histórico de contatos'],['Follow-up tasks','Tarefas de acompanhamento']],
[['Revenue trends','Tendências de receita'],['Saved reports','Relatórios salvos'],['Metric explorer','Explorador de métricas']],
[['Draft invoices','Faturas em rascunho'],['Due dates','Vencimentos'],['Payment overview','Visão de pagamentos']],
[['Open tickets','Chamados abertos'],['Team assignments','Responsáveis'],['Response queue','Fila de respostas']],
[['Available slots','Horários disponíveis'],['Calendar overview','Visão do calendário'],['Appointment list','Lista de agendamentos']],
[['Team directory','Diretório da equipe'],['Onboarding checklist','Lista de integração'],['Time-off requests','Pedidos de folga']],
[['Stock overview','Visão do estoque'],['Reorder alerts','Alertas de reposição'],['Product catalog','Catálogo de produtos']],
[['Project boards','Quadros de projetos'],['Milestones','Marcos'],['Team workload','Carga de trabalho']],
[['Campaign drafts','Rascunhos de campanhas'],['Audience segments','Segmentos de público'],['Delivery overview','Visão de entregas']],
[['Product catalog','Catálogo de produtos'],['Sales overview','Visão de vendas'],['Daily close','Fechamento diário']],
[['Course library','Biblioteca de cursos'],['Learning paths','Trilhas de aprendizagem'],['Progress overview','Visão do progresso']],
[['Appointment list','Lista de consultas'],['Care schedules','Agenda de atendimento'],['Team availability','Disponibilidade da equipe']],
[['Writing drafts','Rascunhos de escrita'],['Revision checklist','Lista de revisão'],['Document library','Biblioteca de documentos']]
]};
const posProducts=[
[['Haircut','Corte',45],['Beard','Barba',30],['Cut + beard','Corte + barba',65],['Pomade','Pomada',28]],
[['Espresso','Expresso',8],['Cappuccino','Capuccino',14],['Croissant','Croissant',12],['Cold brew','Café gelado',16]],
[['T-shirt','Camiseta',59],['Denim','Calça jeans',139],['Cap','Boné',45],['Bag','Bolsa',89]],
[['Sourdough loaf','Pão artesanal',18],['Cinnamon roll','Rolinho de canela',12],['Coffee','Café',7],['Cake slice','Fatia de bolo',15]],
[['Pet food','Ração',55],['Toy','Brinquedo',22],['Shampoo','Xampu',29],['Collar','Coleira',35]],
[['Haircut','Corte',60],['Treatment','Tratamento',85],['Blow-dry','Escova',45],['Conditioner','Condicionador',39]],
[['Bouquet','Buquê',85],['Rose','Rosa',15],['Vase','Vaso',45],['Gift card','Cartão presente',8]],
[['Novel','Romance',49],['Notebook','Caderno',25],['Pen set','Kit de canetas',18],['Bookmark','Marcador',7]]
];
// A page can be rendered outside the editor, including from an imported project.
function contactEmail(value) {
 const email = typeof value === 'string' ? value.trim() : '';
 const valid = /^[a-z0-9_+\-]+(?:\.[a-z0-9_+\-]+)*@[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)+$/i;
 return email.length <= 200 && valid.test(email) ? email : '';
}

function whatsappNumber(value) {
 const raw = typeof value === 'string' ? value.trim() : '';
 if (!/^\+?[0-9().\s-]+$/.test(raw)) return '';
 let digits = raw.replace(/\D/g, '');
 // A local DDD can itself be 55. Only strip the DDI on full numbers.
 if (raw.startsWith('+') || digits.length > 11) {
  if (!/^55\d{10,11}$/.test(digits)) return '';
  digits = digits.slice(2);
 }
 return /^[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/.test(digits) ? '55' + digits : '';
}

function whatsappLink(options) {
 const phone = whatsappNumber(options.whatsapp);
 if (!phone) return '';
 const message = typeof options.whatsappMessage === 'string' ? options.whatsappMessage.trim() : '';
 // Malformed Unicode in an imported draft must not interrupt rendering.
 const safe = message.slice(0, 500).replace(/[\uD800-\uDFFF]/gu, '\uFFFD');
 return 'https://wa.me/' + phone + (safe ? '?text=' + encodeURIComponent(safe) : '');
}

function accentTextColor(hex) {
 const channels = hex.slice(1).match(/../g).map(pair => parseInt(pair, 16) / 255)
  .map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
 const luminance = .2126 * channels[0] + .7152 * channels[1] + .0722 * channels[2];
 return luminance > .24 ? '#14231b' : luminance > .179 ? '#000' : '#fff';
}

function templateHTML(x, options={}, language='pt', interactive=true){
 const pt=language==='pt',L=(a,b)=>pt?b:a,opts=options||{},sector=['websites','landing'].includes(x.cat) && opts.sector,
 originalName=sector || (pt?x.ptName:x.name);
 const name=opts.brand||originalName,headline=opts.headline||sector||(pt?headlinePT(x):x.headline);
 const idx=x.nicheIndex,services=sector ? sectorOffers.get(sector) || [sector, 'Atendimento personalizado', 'Orçamentos'] : (nicheServices[x.cat]?.[idx]||posProducts[idx].map(p=>[p[0],p[1]] )).map(p=>p[pt?1:0]);
 const description=opts.description||(sector ? `Fale com a equipe de ${name} sobre ${sector}. Vamos entender o que você precisa e combinar os próximos passos.` : '')||(pt?`${services.slice(0,2).join(', ')} e ${services.at(-1).toLowerCase()}. Uma experiência pensada para facilitar seu dia.`:x.description);
 const accent=/^#[\da-f]{6}$/i.test(opts.accent)?opts.accent:x.accent,style=x.styleIndex;
 const email = contactEmail(opts.email);
 const whatsapp = whatsappLink(opts);
 const cta = opts.cta || L('Get started','Começar agora');
 const defaultOrder = x.sectionOrder.filter(k => !(opts.hidePlans && k === 'plans'));
 const blocks = Array.isArray(opts.blocks) ? opts.blocks.slice(0,40) : defaultOrder.map(type => ({id:type,type}));
 const hasContact = blocks.some(b => b && !b.hidden && b.type === 'contact' && b.id === 'contact');
 const emailHref = email ? 'mailto:' + email : '';
 const destination = whatsapp || (hasContact && (email || !interactive) ? '#contact' : emailHref);
 const contactIcon = whatsapp
  ? '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 17a9.5 9.5 0 1 1 3 3l-5 1.5Z"/><path fill="currentColor" stroke="none" d="M8 6.5c-1 0-1.7 1.6-1.4 3.1.6 3.2 4.6 7.2 7.8 7.8 1.5.3 3.1-.4 3.1-1.4v-1.7l-3.4-1.6-1.3 1.4a8.1 8.1 0 0 1-3-3l1.4-1.3L9.7 6.5Z"/></svg>'
  : '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 19 19 5M6 5h13v13"/></svg>';
 function contactAction(label, primary=true) {
  if (!destination) return '';
  const external = whatsapp ? ' target="_blank" rel="noopener noreferrer"' : '';
  const channel = whatsapp ? ' aria-label="' + esc(label) + ' (WhatsApp)"' : '';
  return `<a${primary?' class="button"':''} href="${esc(destination)}"${external}${channel}>${esc(label)} ${contactIcon}</a>`;
 }
 const accentText = accentTextColor(accent);
 const variant=idx%13;
 const signature=(idx*37+style*19+({websites:0,landing:11,saas:23,pos:31}[x.cat]||0))%360;
 const silhouette=['arch','stripe','frame','round','offset','column','mask','stack','cut','outline','tilt','pill','grid'][variant];
 const dark=style===3,bg=dark?'#101716':style===6?'#f4eade':style===4?'#edf5f7':variant===2?'#eef2f6':variant===4?'#f8f0ec':'#f6f7f2',ink=dark?'#edf4f0':'#16241e';
 const mainImage=templateImage(opts.image)||(sector ? 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82' : x.photo);
 const photo=`<img class="photo" src="${esc(mainImage)}" alt="${esc(opts.imageAlt||originalName)}" style="object-position:center ${Math.min(100,Math.max(0,Number(opts.imagePosition)||50))}%" loading="lazy">`;
 const button=contactAction(cta);
 const intro=`<div class="intro"><p class="kicker">${esc(sector || name)} / ${styleNames[language][style]}</p><h1>${esc(headline)}</h1><p class="description">${esc(description)}</p>${button}</div>`;
 const heads=[`<div class="hero split">${intro}${photo}</div>`,`<div class="hero editorial">${photo}${intro}<span class="edition">01 — ${L('THE COLLECTION','A COLEÇÃO')}</span></div>`,`<div class="hero poster">${intro}${photo}<div class="ticker">${services.map(esc).join(' · ')} ↗</div></div>`,`<div class="hero cinematic">${photo}${intro}</div>`,`<div class="hero centered">${intro}${photo}</div>`,`<div class="hero mosaic">${intro}<div class="mosaic-photo">${photo}<div class="note">${esc(services[0])}<br>↗</div></div></div>`,`<div class="hero warm">${photo}${intro}</div>`,`<div class="hero typographic">${intro}<div class="index-list">${services.map((v,i)=>`<p><small>0${i+1}</small> ${esc(v)} ↗</p>`).join('')}</div>${photo}</div>`];
 const cards=services.map((v,i)=>`<article class="service"><span class="ordinal">0${i+1}</span><h3>${esc(v)}</h3><p>${esc(L(`Explore our ${v.toLowerCase()} offering. Get in touch for availability and details.`,`Conheça nossa proposta de ${v.toLowerCase()}. Entre em contato para consultar detalhes e disponibilidade.`))}</p>${contactAction(L('Explore','Conhecer'),false)}</article>`).join('');
 const sections={
 services:`<section id="services" class="section"><p class="kicker">${L('WHAT WE OFFER','O QUE OFERECEMOS')}</p><h2>${L('Designed around your day.','Pensado para o seu dia.')}</h2><div class="service-grid">${cards}</div></section>`,
 story:`<section id="about" class="section story"><div><p class="kicker">${L('THE APPROACH','NOSSA ABORDAGEM')}</p><h2>${L('Small details.<br>A lasting difference.','Pequenos detalhes.<br>Uma grande diferença.')}</h2></div><div><p class="description">${esc(description)}</p><p>${L('Tell us what you need. We will help you choose a next step, explain the details, and keep the process straightforward.','Conte o que você precisa. Ajudamos a escolher o próximo passo, explicamos os detalhes e simplificamos cada etapa.')}</p>${contactAction(L('Meet the team','Conheça a equipe'),false)}</div></section>`,
 plans:`<section id="plans" class="section"><p class="kicker">${L('YOUR NEXT STEP','SEU PRÓXIMO PASSO')}</p><h2>${x.cat==='landing'?L('Everything you need to know.','Tudo que você precisa saber.'):L('Find your fit.','Encontre sua opção.')}</h2><div class="service-grid">${services.map((v,i)=>`<article class="plan"><span class="ordinal">${i+1} / 3</span><h3>${esc(v)}</h3><p>${L('Flexible options, clear guidance and attention to every detail.','Opções flexíveis, orientação clara e atenção a cada detalhe.')}</p><b>${L('Ask for details','Consulte os detalhes')}</b>${button}</article>`).join('')}</div></section>`,
 faq:`<section id="faq" class="section faq"><p class="kicker">FAQ</p><h2>${L('A few good questions.','Algumas boas perguntas.')}</h2>${[[L('How do I get started?','Como começar?'),L('Contact us using the link below and describe what you need.','Entre em contato pelo link abaixo e conte o que você precisa.')],[L('Can I tailor this to my needs?','Posso personalizar para minha necessidade?'),L('Yes. Let us know your goals and we will discuss the available options.','Sim. Conte seus objetivos para conversarmos sobre as opções disponíveis.')],[L('Where can I find availability?','Onde consulto a disponibilidade?'),L('Reach out directly for the latest schedule and details.','Entre em contato diretamente para consultar a agenda e os detalhes.')]].map(([a,b])=>`<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</section>`
 };
 const functional=x.cat==='pos'?posModule(x,pt,interactive):x.cat==='saas'?dashboardModule(x,pt,services,interactive):'';
 const contact=`<section class="contact" id="contact"><p class="kicker">${L('LET’S TALK','VAMOS CONVERSAR')}</p><h2>${L('Make the next move.','Dê o próximo passo.')}</h2><p class="description">${esc(description)}</p>
 <div class="contact-actions">
  ${whatsapp ? contactAction(L('Chat on WhatsApp','Chamar no WhatsApp')) : ''}
  ${email ? `<a class="button" href="${esc(emailHref)}">${esc(whatsapp ? L('Send email','Enviar e-mail') : cta)}</a>` : ''}
 </div></section>`;
 const bodyContent=blocks.filter(b=>b&&!b.hidden).map(b=>{let html=b.type==='hero'?heads[style]:b.type==='business'?functional:b.type==='contact'?contact:sections[b.type]||customBlock(b,pt,contactAction);
 if(b.title)html=html.replace(b.type==='hero'?/<h1>[\s\S]*?<\/h1>/:/<h2>[\s\S]*?<\/h2>/,`<${b.type==='hero'?'h1':'h2'}>${esc(b.title)}</${b.type==='hero'?'h1':'h2'}>`);
 if(b.text&&['hero','services','story','plans','faq','contact'].includes(b.type)){if(b.type==='hero')html=html.replace(/<p class="description">[\s\S]*?<\/p>/,`<p class="description">${esc(b.text)}</p>`);else html=html.replace(/(<\/h2>)/,`$1<p class="description">${esc(b.text)}</p>`)}
 const image=templateImage(b.image);if(image&&b.type==='hero')html=html.replace(/src="[^"]+"/,`src="${esc(image)}"`).replace(/alt="[^"]*"/,`alt="${esc(b.alt||originalName)}"`);
 if(b.id&&b.id!==b.type)html=html.replace(/id="[^"]+"/,`id="block-${esc(String(b.id).replace(/[^a-zA-Z0-9-]/g,''))}"`);
 return `<div data-block="${esc(b.id||b.type)}">${html}</div>`}).join('');
 const navItems=blocks.filter(b=>!b.hidden&&['services','story','plans','faq','contact','text','gallery','cta'].includes(b.type)).slice(0,5).map(b=>{const anchors={story:'about'},titles={services:L('Explore','Explorar'),story:L('About','Sobre'),plans:L('Plans','Planos'),faq:'FAQ',contact:L('Contact','Contato'),text:L('Read','Leia'),gallery:L('Gallery','Galeria'),cta:L('Next step','Próximo passo')};return `<a href="#${b.id!==b.type?'block-'+esc(b.id):anchors[b.type]||b.type}">${esc(b.title||titles[b.type])}</a>`}).join('');
 const fontOverride={sans:'Arial,Helvetica,sans-serif',serif:'Georgia,serif',mono:'monospace'}[opts.font]||'';
 return `<!doctype html><html lang="${pt?'pt-BR':'en'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="${esc(description)}"><meta name="theme-color" content="${accent}"><title>${esc(opts.seoTitle||name)}</title><style>
 *{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:${bg};color:${ink};font-family:${style===1||style===4||style===6?'Georgia,serif':'Arial,Helvetica,sans-serif'};line-height:1.6}a{color:inherit}button,input,select{font:inherit}button{cursor:pointer}button:disabled{opacity:.4;cursor:default}a:focus-visible,button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid ${accent};outline-offset:3px}a{text-underline-offset:5px}.wrap{width:min(1180px,calc(100% - 72px));margin:auto}header{display:flex;gap:28px;align-items:center;justify-content:space-between;padding:24px 0;border-bottom:1px solid ${dark?'#ffffff30':'#16241e25'}}.brand{font-weight:800;font-size:20px;letter-spacing:-.05em;text-decoration:none;max-width:45%;line-height:1.2}nav{display:flex;gap:24px;font:13px Arial,sans-serif}nav a{text-decoration:none}.button,button.action{display:inline-flex;align-items:center;justify-content:space-between;gap:28px;background:${accent};color:${accentText};padding:14px 22px;border:0;border-radius:${[2,7].includes(style)?0:style===4?36:12}px;font:700 13px Arial,sans-serif;text-decoration:none}.kicker{text-transform:uppercase;letter-spacing:.16em;font:700 11px Arial,sans-serif;margin-bottom:24px}.hero{position:relative;padding:70px 0}h1{font-size:clamp(40px,5.8vw,82px);line-height:1.02;letter-spacing:-.065em;margin:20px 0 24px;font-weight:${style===1||style===4?400:800}}h2{font-size:clamp(30px,4vw,48px);line-height:1.12;letter-spacing:-.045em;margin:10px 0 32px}h3{font-size:22px;line-height:1.2;margin:18px 0}.description{font-size:16px;opacity:.74;max-width:580px;margin-bottom:28px}.photo{width:100%;height:470px;object-fit:cover;border-radius:18px}.split{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:55px}.editorial{display:grid;grid-template-columns:.85fr 1.15fr;align-items:center;gap:65px}.editorial .photo{height:550px;border-radius:46% 46% 0 0}.edition{position:absolute;bottom:25px;font:11px Arial,sans-serif;letter-spacing:.15em}.poster{padding-top:40px}.poster .intro{max-width:100%}.poster h1{font-size:clamp(44px,8vw,108px);max-width:920px;text-transform:uppercase}.poster .description{max-width:650px}.poster .photo{margin-top:35px;height:340px;border-radius:0}.ticker{background:${accent};color:${accentText};font-weight:800;text-transform:uppercase;padding:16px;text-align:center}.cinematic{height:650px;margin:25px -24px 0;color:#fff}.cinematic .photo{position:absolute;inset:0;height:100%;filter:brightness(.36);border-radius:0}.cinematic .intro{position:relative;padding:65px;max-width:760px}.cinematic h1{font-weight:400;font-family:Georgia,serif}.centered{text-align:center}.centered .intro{max-width:800px;margin:auto}.centered .description{margin:0 auto 25px}.centered .photo{margin-top:50px;height:400px;border-radius:190px 190px 14px 14px}.mosaic{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:50px}.mosaic-photo{position:relative;padding:0 0 70px 24px}.mosaic-photo .photo{border-radius:70px 0 70px 0}.note{position:absolute;bottom:0;left:0;background:${accent};color:${accentText};width:220px;padding:25px;border-radius:20px;font-size:28px;line-height:1.2}.warm{display:grid;grid-template-columns:.8fr 1.2fr;align-items:center;gap:75px}.warm .photo{height:510px;border-radius:45% 45% 45% 45%;transform:rotate(-5deg)}.warm h1{font-weight:400}.typographic{display:grid;grid-template-columns:1.3fr .7fr;gap:50px}.typographic .photo{grid-column:1/-1;height:290px;filter:grayscale(1);border-radius:0}.typographic h1{font-size:clamp(42px,6vw,86px)}.index-list{align-self:center}.index-list p{padding:15px 0;border-bottom:1px solid ${ink};font-size:20px}.index-list small{font:10px monospace;margin-right:15px}.section{padding:65px 0;border-top:1px solid ${dark?'#ffffff30':'#16241e25'}}.service-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.service,.plan{padding:${style===7?'24px 0':'30px'};border:${style===7?'0':'1px solid '+(dark?'#ffffff25':'#16241e25')};border-radius:${[2,7].includes(style)?0:16}px;background:${style===6?'#fffcf6':dark?'#19231f':'#ffffff70'}}.service p,.plan p{font:14px/1.7 Arial,sans-serif;opacity:.72}.service a{font:700 12px Arial,sans-serif}.ordinal{font:11px monospace;opacity:.6}.plan .button{display:flex;margin-top:24px}.plan:nth-child(2){border:2px solid ${accent}}.story{display:grid;grid-template-columns:1fr 1fr;gap:70px}.story>div:last-child{max-width:500px}.story p:not(.kicker){opacity:.75}.faq details{border-bottom:1px solid ${dark?'#ffffff30':'#16241e25'};padding:20px 0}.faq summary{cursor:pointer;font-weight:700}.faq details p{max-width:700px;opacity:.75}.contact{padding:65px 40px;margin:30px 0;background:${accent};color:${accentText};border-radius:${style===2?0:20}px}.contact .button{background:#14231b;color:#fff}footer{padding:35px 0;display:flex;justify-content:space-between;gap:20px;font:12px Arial,sans-serif;opacity:.7}.application{margin:30px 0;border:1px solid ${dark?'#ffffff30':'#16241e25'};padding:30px;border-radius:18px;background:${dark?'#19231f':'#fff'}}.app-title{display:flex;align-items:center;justify-content:space-between;gap:15px}.app-note{font:12px/1.6 Arial,sans-serif;opacity:.7}.products{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.product{border:1px solid #87968c50;border-radius:12px;padding:20px;background:transparent;color:inherit;text-align:left}.product span{display:block;font-size:12px;opacity:.7}.checkout{display:grid;grid-template-columns:1.3fr 1fr;gap:25px}.basket{padding:20px;border-radius:12px;background:${bg}}.basket ul{padding:0;list-style:none}.basket li{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid #87968c40}.basket li button{background:transparent;color:inherit;border:1px solid #87968c70;border-radius:5px}.total{font-size:25px;font-weight:bold}.dashboard{display:grid;grid-template-columns:180px 1fr;gap:24px}.dashboard aside{border-right:1px solid #87968c40;padding-right:20px}.dashboard aside p{font:12px/1.5 Arial,sans-serif;padding:12px 0}.dashboard aside p:first-child{font-weight:800;color:${dark?accent:'#16241e'}}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}.stats article{padding:20px;background:${bg};border-radius:10px;font-size:12px}.stats b{display:block;font-size:28px}.records{list-style:none;padding:0}.records li{display:flex;align-items:center;justify-content:space-between;gap:15px;padding:13px 0;border-bottom:1px solid #87968c40}.records label{flex:1;overflow-wrap:anywhere}.records input:checked+span{text-decoration:line-through;opacity:.5}.entry-form{display:flex;gap:8px;flex-wrap:wrap}.entry-form input{flex:1;min-width:120px;padding:12px;border:1px solid #87968c70;border-radius:8px;background:transparent;color:inherit}.bar-chart{display:flex;align-items:end;gap:10px;height:130px;padding:20px 0}.bar-chart i{background:${accent};display:block;flex:1;min-height:20px}.dashboard button,.basket button{white-space:normal}#receipt{white-space:pre-wrap;font:13px/1.7 monospace;margin-top:15px}#receipt:empty{display:none}@media(max-width:700px){.wrap{width:calc(100% - 36px)}header{padding:20px 0}header nav{display:none}.brand{font-size:17px}.hero{padding:35px 0;gap:26px}.split,.editorial,.mosaic,.warm,.typographic,.story,.checkout,.dashboard{grid-template-columns:1fr}.photo,.editorial .photo,.warm .photo{height:310px}.warm .photo{transform:none}.intro{order:0}.hero>.photo{order:1}.typographic .photo{grid-column:auto}.cinematic{height:auto;min-height:540px;margin:20px 0}.cinematic .photo{height:100%}.cinematic .intro{padding:35px 25px}.poster h1{font-size:48px}.centered .photo{height:270px}.service-grid{grid-template-columns:1fr}.section{padding:40px 0}.story{gap:10px}.contact{padding:35px 24px}.application{padding:18px}.dashboard aside{display:none}.stats{gap:5px}.stats article{padding:10px;font-size:10px}.stats b{font-size:22px}footer{flex-direction:column}.app-title{align-items:start;flex-direction:column}.mosaic-photo{padding-left:0}h1{overflow-wrap:anywhere}}@media print{header,nav,.hero,.section,.contact,footer,.products,.app-note,.basket button{display:none}.checkout{display:block}.application,.basket{border:0;padding:0}}
 ${fontOverride?`body,h1,h2,h3{font-family:${fontOverride}!important}`:""}
 .hero{isolation:isolate}.hero:before{content:"";position:absolute;z-index:-1;background:var(--signature);opacity:.36;inset:12% 3% auto auto;width:18%;aspect-ratio:1;border-radius:50%}.hero .photo{transition:filter .25s,transform .25s}.service-grid .service{position:relative}.service-grid .service:before{content:"";display:block;width:32px;height:3px;background:${accent};margin-bottom:18px}body[data-category="landing"] .hero .intro{max-width:610px}body[data-category="landing"] .contact{border-radius:0;text-align:center}body[data-category="saas"] .hero .intro{border-left:4px solid ${accent};padding-left:28px}body[data-category="saas"] .service{box-shadow:0 12px 40px #0000000a}body[data-category="pos"] .hero .photo{filter:saturate(1.35)}body[data-category="pos"] .service-grid{gap:8px}
 body[data-silhouette="arch"] .hero .photo{clip-path:polygon(0 0,100% 0,100% 84%,0 100%)}body[data-silhouette="stripe"] .hero .photo{border-radius:180px 180px 8px 8px}body[data-silhouette="frame"] .hero .photo{border:12px solid ${accent};border-radius:2px}body[data-silhouette="round"] .hero .photo{border-radius:48% 48% 4% 4%}body[data-silhouette="offset"] .hero .photo{transform:rotate(var(--angle));box-shadow:18px 18px 0 ${accent}}body[data-silhouette="column"] .hero .intro{border-top:10px solid ${accent};padding-top:25px}body[data-silhouette="mask"] .hero .photo{clip-path:polygon(10% 0,100% 0,90% 100%,0 100%)}body[data-silhouette="stack"] .hero .photo{box-shadow:12px 12px 0 var(--signature),24px 24px 0 ${accent}}body[data-silhouette="cut"] .hero .photo{clip-path:polygon(0 0,100% 0,100% 72%,72% 100%,0 100%)}body[data-silhouette="outline"] .hero .intro{outline:2px solid ${accent};outline-offset:12px}body[data-silhouette="tilt"] .hero .photo{transform:rotate(-3deg);border:10px solid var(--signature)}body[data-silhouette="pill"] .hero .photo{border-radius:220px}body[data-silhouette="grid"] .hero .photo{border:6px double ${accent};border-radius:0}
 body[data-niche="0"] .service-grid,body[data-niche="6"] .service-grid{grid-template-columns:1.4fr 1fr 1fr}body[data-niche="2"] h1,body[data-niche="8"] h1{text-transform:uppercase;font-weight:900}body[data-niche="3"] .hero .intro,body[data-niche="9"] .hero .intro{background:var(--signature);padding:28px}body[data-niche="4"] h1,body[data-niche="10"] h1{font-family:Georgia,serif;letter-spacing:-.045em}body[data-niche="5"] .service:nth-child(2),body[data-niche="11"] .service:nth-child(2){transform:translateY(22px)}body[data-niche="7"] .service{border-radius:0}body[data-niche="12"] .hero .intro{border-bottom:6px solid ${accent};padding-bottom:24px}
 @media(max-width:700px){body[data-niche] .service-grid{grid-template-columns:1fr}body[data-niche] .service:nth-child(2){transform:none}body[data-silhouette="offset"] .hero .photo,body[data-silhouette="tilt"] .hero .photo{transform:none}}
 .projectnav{display:flex;flex-wrap:wrap;gap:20px;padding:15px 0;border-bottom:1px solid #87968c40}.projectnav a{font:700 13px Arial,sans-serif;text-decoration:none}.projectnav a[aria-current=page]{text-decoration:underline}.block-gallery{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:20px}.block-gallery img{width:100%;height:230px;object-fit:cover;border-radius:12px}.block-gallery figure{margin:0}.block-text{white-space:pre-line}.business-link{padding:24px;border:1px solid #87968c50;margin:20px 0;border-radius:14px}
 .contact-actions{display:flex;align-items:center;flex-wrap:wrap;gap:12px}
 .contact-actions .button+.button{background:transparent;color:inherit;border:1px solid currentColor}
 body[data-category="landing"] .contact-actions{justify-content:center}
 .button,.brand,header nav a,.projectnav a{overflow-wrap:anywhere;min-width:0;max-width:100%}
 .button{min-height:44px}
 .button svg,.service a svg,.story a svg{flex:none;vertical-align:middle}
 header .button{gap:12px}
 @media(max-width:860px){header{gap:12px}header nav{gap:10px}header .button{padding:12px 14px;max-width:56%}}
 @media(max-width:480px){.contact-actions .button{width:100%;gap:8px;padding:14px}.contact-actions{align-items:stretch}}
 ${composition(x, variant, style)}
 </style></head><body data-layout="${x.layout}" data-category="${x.cat}" data-niche="${variant}" data-silhouette="${silhouette}" data-template="${x.id}" style="--signature:hsl(${signature} 34% ${dark?'32%':'86%'});--angle:${(idx%5)-2}deg"><div class="wrap"><header><a class="brand" href="#">${esc(name)}</a><nav>${navItems}</nav>${button}</header><main>${bodyContent}</main><footer><span>© ${new Date().getFullYear()} ${esc(name)}</span><a href="#">${L('Back to top','Voltar ao início')} ↑</a></footer></div></body></html>`;
}
function scriptTag(source){return '<script>'+source+'<'+ '/script>';}
function posModule(x,pt,interactive){
 const L=(a,b)=>pt?b:a,products=posProducts[x.nicheIndex].map((p,i)=>({id:i,name:p[pt?1:0],price:p[2]}));
 const html=`<section class="application" id="workspace"><div class="app-title"><h2>${L('The counter','O caixa')}</h2><span>${L('Local checkout','Caixa local')}</span></div><p class="app-note">${L('Example catalog · No payment processing or fiscal invoice. Export this page to keep sales on this browser.','Catálogo de exemplo · Sem processamento de pagamento ou nota fiscal. Exporte esta página para salvar vendas neste navegador.')}</p><div class="checkout"><div class="products">${products.map(p=>`<button class="product" data-product="${p.id}"><b>${esc(p.name)}</b><span>${pt?'R$':'$'} ${p.price.toFixed(2)}</span></button>`).join('')}</div><div class="basket"><h3>${L('Current order','Pedido atual')}</h3><ul id="cart"></ul><p class="total" id="total">${pt?'R$':'$'} 0.00</p><button class="action" id="complete" disabled>${L('Record sale','Registrar venda')}</button> <button id="clear">${L('Clear','Limpar')}</button><p id="salesCount" class="app-note"></p><output id="receipt" aria-live="polite"></output></div></div></section>`;
 if(!interactive)return html;
 return html+scriptTag(`(()=>{const products=${JSON.stringify(products)},key=${JSON.stringify('bs-pos-'+x.id)},cart=new Map();let sales=[];try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))sales=saved.filter(s=>s&&Number.isFinite(s.total)&&Array.isArray(s.items));}catch{}const money=n=>new Intl.NumberFormat('${pt?'pt-BR':'en-US'}',{style:'currency',currency:'${pt?'BRL':'USD'}'}).format(n);function render(){const ul=document.getElementById('cart');ul.replaceChildren();let total=0;for(const [id,qty]of cart){const p=products[id];total+=p.price*qty;const li=document.createElement('li'),label=document.createElement('span'),remove=document.createElement('button');label.textContent=qty+' × '+p.name+' · '+money(p.price*qty);remove.textContent='−';remove.setAttribute('aria-label',${JSON.stringify(L('Remove item','Remover item'))}+' '+p.name);remove.onclick=()=>{qty>1?cart.set(id,qty-1):cart.delete(id);render()};li.append(label,remove);ul.append(li)}document.getElementById('total').textContent=money(total);document.getElementById('complete').disabled=!cart.size;document.getElementById('salesCount').textContent=sales.length+' '+${JSON.stringify(L('sales recorded in this browser','vendas registradas neste navegador'))};return total;}document.querySelectorAll('[data-product]').forEach(b=>b.onclick=()=>{const id=Number(b.dataset.product);cart.set(id,(cart.get(id)||0)+1);render()});document.getElementById('clear').onclick=()=>{cart.clear();render()};document.getElementById('complete').onclick=()=>{if(!cart.size)return;const total=render(),items=[...cart].map(([id,qty])=>({name:products[id].name,qty,price:products[id].price})),sale={date:new Date().toISOString(),items,total};sales.push(sale);let stored=true;try{localStorage.setItem(key,JSON.stringify(sales))}catch{stored=false}document.getElementById('receipt').textContent=${JSON.stringify(L('SALE RECORD — NOT A FISCAL DOCUMENT','REGISTRO DE VENDA — SEM VALOR FISCAL'))}+'\\n'+new Date(sale.date).toLocaleString()+'\\n'+items.map(p=>p.qty+' × '+p.name+' — '+money(p.qty*p.price)).join('\\n')+'\\nTotal: '+money(total)+(stored?'':'\\n'+${JSON.stringify(L('Storage unavailable: copy this record before closing.','Armazenamento indisponível: copie o registro antes de fechar.'))});cart.clear();render()};render()})();`);
}
function dashboardModule(x,pt,services,interactive){
 const L=(a,b)=>pt?b:a;
 const html=`<section class="application"><div class="app-title"><h2>${L('Your workspace','Seu espaço de trabalho')}</h2><span>${L('Interactive starter','Base interativa')}</span></div><p class="app-note">${L('Sample data · Local task board. Connect your own backend for accounts, shared data and product-specific operations.','Dados de exemplo · Quadro de tarefas local. Conecte seu backend para contas, dados compartilhados e operações específicas do produto.')}</p><div class="dashboard"><aside>${services.map(v=>`<p>${esc(v)}</p>`).join('')}</aside><div><div class="stats"><article>${L('Items','Itens')}<b id="itemCount">3</b></article><article>${L('Completed','Concluídos')}<b id="doneCount">0</b></article><article>${L('Progress','Progresso')}<b id="progress">0%</b></article></div><div class="bar-chart" aria-label="${L('Example weekly activity','Atividade semanal de exemplo')}">${[35,65,45,85,60,95,75].map(n=>`<i style="height:${n}%"></i>`).join('')}</div><form id="entryForm" class="entry-form"><input id="newItem" maxlength="150" required aria-label="${L('New item','Novo item')}" placeholder="${L('Add your next task','Adicione sua próxima tarefa')}"><button class="action">${L('Add item','Adicionar item')}</button></form><ul class="records" id="records"></ul></div></div></section>`;
 if(!interactive)return html;
 return html+scriptTag(`(()=>{const key=${JSON.stringify('bs-board-'+x.id)},initial=${JSON.stringify(services.map((name,i)=>({name,done:false,id:i}))) };let rows=initial;try{const stored=JSON.parse(localStorage.getItem(key)||'null');if(Array.isArray(stored))rows=stored.filter(r=>r&&typeof r.name==='string'&&typeof r.done==='boolean').map((r,i)=>({...r,id:i}));}catch{}function save(){try{localStorage.setItem(key,JSON.stringify(rows))}catch{}}function render(){const list=document.getElementById('records');list.replaceChildren();for(const row of rows){const li=document.createElement('li'),label=document.createElement('label'),check=document.createElement('input'),text=document.createElement('span'),del=document.createElement('button');check.type='checkbox';check.checked=row.done;text.textContent=' '+row.name;check.onchange=()=>{row.done=check.checked;save();render()};del.textContent=${JSON.stringify(L('Remove','Remover'))};del.setAttribute('aria-label',del.textContent+' '+row.name);del.onclick=()=>{rows=rows.filter(r=>r!==row);save();render()};label.append(check,text);li.append(label,del);list.append(li)}const done=rows.filter(r=>r.done).length;document.getElementById('itemCount').textContent=rows.length;document.getElementById('doneCount').textContent=done;document.getElementById('progress').textContent=(rows.length?Math.round(done/rows.length*100):0)+'%'}document.getElementById('entryForm').onsubmit=e=>{e.preventDefault();const input=document.getElementById('newItem'),name=input.value.trim();if(!name)return;rows.push({name,done:false,id:Date.now()});input.value='';save();render()};render()})();`);
}
function templateImage(v){if(typeof v!=='string'||v.length>6500000)return '';if(/^data:image\/(png|jpeg|webp);base64,[A-Za-z\d+/=]+$/.test(v))return v;try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
function customBlock(b,pt,contactAction){const title=esc(b.title||({text:pt?'Sua história':'Your story',gallery:pt?'Galeria':'Gallery',cta:pt?'Vamos conversar':'Let’s talk'}[b.type]||'')),body=esc(b.text||'');if(b.type==='gallery')return `<section class="section" id="gallery"><h2>${title}</h2><p class="description block-text">${body}</p><div class="block-gallery">${(b.items||[]).slice(0,12).map(i=>`<figure>${templateImage(i.image)?`<img src="${esc(templateImage(i.image))}" alt="${esc(i.alt||i.title)}" loading="lazy">`:''}<figcaption><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p></figcaption></figure>`).join('')}</div></section>`;return `<section class="section ${b.type==='cta'?'contact':''}" id="${b.type==='cta'?'cta':'text'}"><h2>${title}</h2><p class="description block-text">${body}</p>${b.type==='cta'?contactAction(pt?'Entre em contato':'Get in touch'):''}</section>`}
// Grid areas keep the reading order intact while varying the visual hierarchy.
const serviceLayouts = [
 ['1fr 1fr', '"a b" "a c"'],
 ['1fr', '"a" "b" "c"'],
 ['1fr 1fr', '"a a" "b c"'],
 ['2fr 3fr 2fr', '"a b c"'],
 ['1fr 1fr', '"a b" "c c"'],
 ['1fr 1fr', '"a c" "b c"'],
 ['3fr 2fr 2fr', '"a b c"'],
 ['1fr 2fr', '"a b" "c c"'],
 ['1fr 1fr 1fr', '"a b b" "a c c"'],
 ['1fr 1fr 1fr', '"a a b" "c c b"'],
 ['2fr 2fr 3fr', '"a b c"'],
 ['1fr 1fr 1fr', '"a a a" "b c c"'],
 ['1fr 1fr 1fr', '"a a b" "c c c"']
];
function composition(x, variant, style) {
 const [columns, areas] = serviceLayouts[variant];
 const rhythm = ['0','1.5em','3em','0.5em','2em','0','1em','0'][style];
 const treatment = {
  websites: 'border-block-start:4px solid var(--signature)',
  landing: 'background:var(--signature);border:0',
  saas: 'border-inline-start:5px solid var(--signature);border-radius:0',
  pos: 'border:2px dashed currentColor;box-shadow:none'
 }[x.cat];
 return `
 .service,.plan,.intro{min-width:0;overflow-wrap:anywhere}
 #services .service{border-radius:${rhythm};${treatment}}
 @media screen and (min-width:860px){
   body[data-niche] #services .service-grid{grid-template-columns:${columns};grid-template-areas:${areas}}
   #services .service:nth-child(1){grid-area:a}
   #services .service:nth-child(2){grid-area:b;transform:none}
   #services .service:nth-child(3){grid-area:c}
   #services .service{display:flex;flex-direction:column;justify-content:center}
   #services h3{font-size:clamp(20px,${variant===1?'3.5':'2.1'}vw,48px);line-height:1.1}
 }`;
}
