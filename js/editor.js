'use strict';
/* Advanced project editor, loaded after the catalog studio. */
const editorWords={en:{projects:'My projects',project:'Project',pages:'Pages',pageName:'Page name',address:'Page address',addPage:'Add page',duplicatePage:'Duplicate page',deletePage:'Remove page',pageTemplate:'Page template',appearance:'Page appearance',images:'Cover image',imageURL:'Image URL (HTTPS)',imageAlt:'Image description',upload:'Upload image',position:'Vertical crop',font:'Typography',defaultFont:'Template font',blocks:'Page blocks',addBlock:'Add block',blockTitle:'Block title',blockText:'Block text',up:'Move up',down:'Move down',hide:'Hide / show',duplicate:'Duplicate',remove:'Remove',undo:'Undo',redo:'Redo',saved:'Project saved',saving:'Saving…',unsaved:'Export to keep your changes',exportSite:'Download site ZIP',backup:'Export project JSON',import:'Import project JSON',gallery:'Gallery images',addImage:'Add gallery image',projectHelp:'Images and pages are saved on this device. Use JSON to back up editable projects and ZIP to publish the website.',noProjects:'No saved projects yet.',open:'Open',newProject:'Start a new project',invalid:'Could not open this project. Use a valid bsystem’s project JSON.',imageError:'Use PNG, JPEG or WebP up to 5 MB, or an HTTPS image URL.',limit:'Project limit reached.',home:'Home',newPage:'New page',name:'Project name',slugError:'This page address is reserved or already exists.',cloudSave:'Save to server',cloudLoad:'Projects on server',cloudHelp:'Sign in on the Business page to use private server storage.',conflict:'A teammate saved a newer version. Open the server copy before saving again.',imageMissing:'The URL must use HTTPS.',allChanges:'Custom text stays as written when you switch language.',business:'Business management'},pt:{projects:'Meus projetos',project:'Projeto',pages:'Páginas',pageName:'Nome da página',address:'Endereço da página',addPage:'Adicionar página',duplicatePage:'Duplicar página',deletePage:'Remover página',pageTemplate:'Template da página',appearance:'Aparência da página',images:'Imagem de capa',imageURL:'URL da imagem (HTTPS)',imageAlt:'Descrição da imagem',upload:'Enviar imagem',position:'Recorte vertical',font:'Tipografia',defaultFont:'Fonte do template',blocks:'Blocos da página',addBlock:'Adicionar bloco',blockTitle:'Título do bloco',blockText:'Texto do bloco',up:'Mover para cima',down:'Mover para baixo',hide:'Ocultar / mostrar',duplicate:'Duplicar',remove:'Remover',undo:'Desfazer',redo:'Refazer',saved:'Projeto salvo',saving:'Salvando…',unsaved:'Exporte para manter suas alterações',exportSite:'Baixar site ZIP',backup:'Exportar projeto JSON',import:'Importar projeto JSON',gallery:'Imagens da galeria',addImage:'Adicionar imagem à galeria',projectHelp:'Imagens e páginas ficam salvas neste dispositivo. Use JSON para guardar o projeto editável e ZIP para publicar o site.',noProjects:'Nenhum projeto salvo ainda.',open:'Abrir',newProject:'Começar novo projeto',invalid:'Não foi possível abrir este projeto. Use um JSON de projeto válido da bsystem’s.',imageError:'Use PNG, JPEG ou WebP de até 5 MB, ou uma URL HTTPS de imagem.',limit:'Limite do projeto atingido.',home:'Início',newPage:'Nova página',name:'Nome do projeto',slugError:'Esse endereço é reservado ou já existe.',cloudSave:'Salvar no servidor',cloudLoad:'Projetos no servidor',cloudHelp:'Entre pela página Gestão para usar o armazenamento privado do servidor.',conflict:'Outra pessoa salvou uma versão mais recente. Abra a cópia do servidor antes de salvar novamente.',imageMissing:'A URL precisa usar HTTPS.',allChanges:'Textos personalizados são mantidos ao trocar o idioma.',business:'Gestão do negócio'}};
const ew=k=>editorWords[lang][k]||k;
const blockLabels={en:{hero:'Hero',services:'Services',story:'About',plans:'Plans',faq:'FAQ',contact:'Contact',business:'Interactive workspace',text:'Text',gallery:'Gallery',cta:'Call to action'},pt:{hero:'Capa',services:'Serviços',story:'Sobre',plans:'Planos',faq:'Perguntas frequentes',contact:'Contato',business:'Área interativa',text:'Texto',gallery:'Galeria',cta:'Chamada para ação'}};
let project=null,pageId='',blockId='',undoStack=[],redoStack=[],savingTimer,previewTimer,editorEpoch=0,cloudVersion=0;
const projectDB=new Promise((resolve,reject)=>{const request=indexedDB.open('bsystems-projects',1);request.onupgradeneeded=()=>{request.result.createObjectStore('documents',{keyPath:'id'});request.result.createObjectStore('headers',{keyPath:'id'})};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error)});projectDB.catch(()=>{});
async function projectRead(id){const db=await projectDB;return new Promise((resolve,reject)=>{const r=db.transaction('documents').objectStore('documents').get(id);r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function projectList(){const db=await projectDB;return new Promise((resolve,reject)=>{const r=db.transaction('headers').objectStore('headers').getAll();r.onsuccess=()=>resolve(r.result.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)));r.onerror=()=>reject(r.error)})}
async function projectWrite(doc){const db=await projectDB;return new Promise((resolve,reject)=>{const tx=db.transaction(['documents','headers'],'readwrite');tx.objectStore('documents').put(doc);tx.objectStore('headers').put({id:doc.id,name:doc.name,language:doc.language,templateId:doc.pages[0].templateId,updatedAt:doc.updatedAt});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
const currentPage=()=>project?.pages.find(p=>p.id===pageId)||project?.pages[0];
function snapshot(){if(!project)return;const state=JSON.stringify(project);if(undoStack.at(-1)!==state){undoStack.push(state);let size=undoStack.reduce((n,s)=>n+s.length,0);while(undoStack.length>1&&(undoStack.length>10||size>16000000))size-=undoStack.shift().length}redoStack=[]}
function changed(render=false) {
 if (!project) return;
 project.updatedAt = new Date().toISOString();
 project.language = lang;
 clearTimeout(previewTimer);
 previewTimer = setTimeout(refreshPreview,140);
 clearTimeout(savingTimer);
 savingTimer = setTimeout(saveCurrentProject,700);
 if (render) renderEditor();
 $('undoProject').disabled = !undoStack.length;
 $('redoProject').disabled = !redoStack.length;
 $('projectStatus').textContent = ew('saving');
}
async function saveCurrentProject() {
 if (!project) return;
 clearTimeout(savingTimer);
 savingTimer = null;
 const doc = JSON.parse(JSON.stringify(project));
 try {
  await projectWrite(doc);
  if (project?.id === doc.id && !savingTimer) $('projectStatus').textContent = ew('saved');
 } catch {
  if (project?.id === doc.id) $('projectStatus').textContent = ew('unsaved');
  toast(copy('storageError'));
 }
}
function loadDraft(){if(project)project.language=lang}
async function openPreview(x, generated){if(!x)return;const epoch=++editorEpoch;selected=x;let doc=generated;if(!doc)try{const saved=(await projectList()).find(p=>p.templateId===x.id&&p.language===lang);if(saved)doc=await projectRead(saved.id)}catch{}if(epoch!==editorEpoch)return;project=doc?BSProject.validate(doc,templates):BSProject.create(x,lang);if(!doc){try{const old=JSON.parse(readSetting('bs-draft-'+x.id+'-'+lang,'{}'));project.pages[0].options=BSProject.options(old);if(old.hidePlans)project.pages[0].blocks.find(b=>b.type==='plans').hidden=true}catch{}}pageId=project.pages[0].id;blockId='';undoStack=[];redoStack=[];cloudVersion=0;renderEditor();refreshPreview();openModal('previewModal');history.replaceState(null,'','#template='+x.id)}
function field(label,value,key,type='text',max=200){return `<label>${esc(label)}<input type="${type}" data-option="${key}" maxlength="${max}" value="${esc(value??'')}"></label>`}
function setEditorView(view) {
 $('previewModal').dataset.view = view;
 document.querySelectorAll('[data-view-target]').forEach(button => {
  button.setAttribute('aria-pressed', String(button.dataset.viewTarget === view));
 });
 if (view === 'preview' && previewTimer) refreshPreview();
}
document.querySelectorAll('[data-view-target]').forEach(button => {
 button.onclick = () => setEditorView(button.dataset.viewTarget);
});

const invalidPhone = 'Use o DDD e o número brasileiro, com ou sem +55.';
const invalidEmail = 'Informe um e-mail válido, como voce@empresa.com.br.';
function contactPanel(options) {
 return `<details open id="contactPanel">
  <summary>Contato da página</summary>
  <label>WhatsApp com DDD
   <input type="tel" data-option="whatsapp" maxlength="32" value="${esc(options.whatsapp)}" placeholder="(11) 98765-4321" aria-describedby="contactHint">
  </label>
  <label id="messageField" ${options.whatsapp ? '' : 'hidden'}>Mensagem inicial no WhatsApp
   <textarea data-option="whatsappMessage" maxlength="500" rows="2" placeholder="Olá! Gostaria de mais informações.">${esc(options.whatsappMessage)}</textarea>
  </label>
  <label>E-mail de contato
   <input type="email" data-option="email" maxlength="200" value="${esc(options.email)}" placeholder="voce@empresa.com.br" aria-describedby="contactHint">
  </label>
  <p id="contactHint" role="status"></p>
  ${field(copy('cta'),options.cta ?? copy('getStarted'),'cta')}
 </details>`;
}

function contactError(options) {
 if (options.whatsapp?.trim() && !whatsappNumber(options.whatsapp)) return invalidPhone;
 if (options.email?.trim() && !contactEmail(options.email)) return invalidEmail;
 return '';
}

function updateContactPanel(options) {
 const hasPhone = !!options.whatsapp?.trim();
 $('messageField').hidden = !hasPhone;
 const error = contactError(options);
 const hint = $('contactHint');
 hint.classList.toggle('contact-error', !!error);
 hint.textContent = error || (hasPhone
  ? 'Os botões abrem o WhatsApp. O visitante confirma o envio da mensagem.'
  : options.email?.trim() ? 'O botão de contato abre o aplicativo de e-mail.'
  : 'Preencha um canal para exibir os botões de contato. Os dados serão públicos.');
 for (const key of ['email', 'whatsapp']) {
  const input = document.querySelector(`[data-option="${key}"]`);
  const message = contactError({[key]:options[key]});
  input.setCustomValidity(message);
  input.setAttribute('aria-invalid',String(!!message));
 }
}

// Drafts can be incomplete. Point to the exact page and field before publication.
function readyToExport(pages) {
 const invalid = pages.find(p => contactError(p.options));
 if (!invalid) return true;
 if (invalid.id !== pageId) {
  pageId = invalid.id;
  blockId = '';
  renderEditor();
  refreshPreview();
 }
 setEditorView('edit');
 $('contactPanel').open = true;
 const field = $('contactPanel').querySelector('[aria-invalid="true"]');
 field.focus();
 field.reportValidity();
 return false;
}
function renderEditor(){if(!project)return;const page=currentPage(),x=templates.find(x=>x.id===page.templateId);selected=x;draft=page.options;project.language=lang;if(!page.blocks.some(b=>b.id===blockId))blockId=page.blocks[0]?.id||'';const block=page.blocks.find(b=>b.id===blockId);
 const container = $('editor');
 const sameProject = container.dataset.project === project.id;
 const panels = sameProject ? [...container.querySelectorAll('details')].map(panel => panel.open) : [];
 container.dataset.project = project.id;
 container.innerHTML=`<div class="editor-toolbar"><button id="undoProject" title="${ew('undo')}" ${undoStack.length?'':'disabled'}>↶ ${ew('undo')}</button><button id="redoProject" title="${ew('redo')}" ${redoStack.length?'':'disabled'}>↷ ${ew('redo')}</button><button id="showProjects">${ew('projects')}</button></div><p id="projectStatus" role="status">${ew('saved')}</p><label>${ew('name')}<input id="projectName" value="${esc(project.name)}" maxlength="120"></label>
 ${contactPanel(draft)}
 <details ${window.matchMedia?.('(min-width:821px)').matches ? 'open' : ''}><summary>${ew('pages')} <small>${project.pages.length}/30</small></summary><select id="pageSelector" aria-label="${ew('pages')}">${project.pages.map(p=>`<option value="${p.id}" ${p.id===page.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select><label>${ew('pageName')}<input id="pageName" maxlength="100" value="${esc(page.name)}"></label><label>${ew('address')}<input id="pageSlug" maxlength="60" value="${esc(page.slug)}" ${page===project.pages[0]?'disabled':''}></label><div class="editor-actions"><button id="addPage">${ew('addPage')}</button><button id="duplicatePage">${ew('duplicatePage')}</button>${project.pages.length>1?`<button id="deletePage">${ew('deletePage')}</button>`:''}</div><label>${ew('pageTemplate')}<select id="pageTemplate">${templates.map(t=>`<option value="${t.id}" ${t.id===x.id?'selected':''}>${esc(label(t)+' · '+styleNames[lang][t.styleIndex])}</option>`).join('')}</select></label></details><details><summary>${ew('appearance')}</summary>${field(copy('brand'),draft.brand??label(x),'brand')}${field(copy('headline'),draft.headline??(lang==='pt'?headlinePT(x):x.headline),'headline')}<label>${copy('description')}<textarea data-option="description" maxlength="600">${esc(draft.description||'')}</textarea></label>${field(copy('accent'),draft.accent||x.accent,'accent','color')}${field('SEO · '+copy('headline'),draft.seoTitle||'','seoTitle')}<label>${ew('font')}<select data-option="font"><option value="">${ew('defaultFont')}</option>${['sans','serif','mono'].map(f=>`<option value="${f}" ${draft.font===f?'selected':''}>${f}</option>`).join('')}</select></label></details><details><summary>${ew('images')}</summary>${field(ew('imageURL'),draft.image?.startsWith('data:')?'':draft.image||'','image','url',2000)}<label>${ew('upload')}<input id="coverUpload" type="file" accept="image/png,image/jpeg,image/webp"></label>${draft.image?`<img class="editor-image" src="${esc(draft.image)}" alt="${esc(draft.imageAlt||'')}"><button id="resetImage">${ew('remove')}</button>`:''}${field(ew('imageAlt'),draft.imageAlt||'','imageAlt')}<label>${ew('position')}<input data-option="imagePosition" type="range" min="0" max="100" value="${draft.imagePosition??50}"></label></details><details open><summary>${ew('blocks')}</summary><ol class="block-list">${page.blocks.map((b,i)=>`<li draggable="true" data-block-id="${b.id}" class="${b.id===blockId?'selected':''} ${b.hidden?'is-hidden':''}"><button class="block-select" data-select-block="${b.id}">${esc(b.title||blockLabels[lang][b.type])}</button><span><button data-move-block="${b.id}" data-direction="-1" title="${ew('up')}" aria-label="${ew('up')} ${esc(blockLabels[lang][b.type])}" ${i?'':'disabled'}>↑</button><button data-move-block="${b.id}" data-direction="1" title="${ew('down')}" aria-label="${ew('down')} ${esc(blockLabels[lang][b.type])}" ${i<page.blocks.length-1?'':'disabled'}>↓</button></span></li>`).join('')}</ol><div class="editor-actions"><select id="newBlockType" aria-label="${ew('addBlock')}">${['text','gallery','cta','services','story','plans','faq','contact'].map(type=>`<option value="${type}">${blockLabels[lang][type]}</option>`).join('')}</select><button id="addBlock" aria-label="${ew('addBlock')}">+</button></div>${block?`<div class="block-fields"><strong>${esc(blockLabels[lang][block.type])}</strong><label>${ew('blockTitle')}<input id="blockTitle" maxlength="200" value="${esc(block.title)}"></label><label>${ew('blockText')}<textarea id="blockText" maxlength="4000">${esc(block.text)}</textarea></label><div class="editor-actions"><button id="toggleBlock">${ew('hide')} ${block.hidden?'○':'●'}</button><button id="duplicateBlock" ${block.type==='business'?'disabled':''}>${ew('duplicate')}</button><button id="deleteBlock">${ew('remove')}</button></div>${block.type==='gallery'?`<h4>${ew('gallery')}</h4>${block.items.map((item,i)=>`<div class="gallery-item"><label>${ew('blockTitle')}<input data-gallery="${i}" data-key="title" value="${esc(item.title)}" maxlength="200"></label><label>${ew('imageURL')}<input data-gallery="${i}" data-key="image" value="${esc(item.image?.startsWith('data:')?'':item.image)}" type="url"></label><label>${ew('upload')}<input data-gallery-upload="${i}" type="file" accept="image/png,image/jpeg,image/webp"></label><label>${ew('imageAlt')}<input data-gallery="${i}" data-key="alt" value="${esc(item.alt||'')}" maxlength="200"></label>${item.image?`<img class="editor-image" src="${esc(item.image)}" alt="">`:''}<button data-gallery-remove="${i}">${ew('remove')}</button></div>`).join('')}<button id="addGalleryImage">${ew('addImage')}</button>`:''}</div>`:''}</details><button id="saveProject" class="primary">${copy('save')}</button><div class="editor-actions"><button id="backupProject">${ew('backup')}</button><label class="file-button">${ew('import')}<input id="importProject" type="file" accept="application/json,.json"></label></div><div class="editor-actions"><button id="saveServerProject">${ew('cloudSave')}</button><button id="showServerProjects">${ew('cloudLoad')}</button></div><p>${ew('projectHelp')}</p><p>${ew('allChanges')}</p>`;
 container.querySelectorAll('details').forEach((panel, index) => {
  if (panels[index] !== undefined) panel.open = panels[index];
 });
 if (!sameProject) container.scrollTop = 0;
 if (savingTimer) $('projectStatus').textContent = ew('saving');
 updateContactPanel(draft);
 bindEditor(page,block);
}
function bindEditor(page,block){
 const input=(id,fn)=>{const el=$(id);if(!el)return;el.onfocus=()=>snapshot();el.oninput=e=>{fn(e.target.value);changed()}};
 input('projectName',v=>project.name=v);input('pageName',v=>page.name=v);$('pageName').onchange=()=>{const option=[...$('pageSelector').options].find(o=>o.value===page.id);if(option)option.textContent=page.name};
 $('pageSlug').onchange=e=>{const value=BSProject.slug(e.target.value);if(project.pages.some(p=>p!==page&&p.slug===value)||['operations','404','index'].includes(value)){toast(ew('slugError'));e.target.value=page.slug;return}snapshot();page.slug=value;e.target.value=value;changed()};
 $('pageSelector').onchange=e=>{pageId=e.target.value;blockId='';renderEditor();refreshPreview()};
 $('pageTemplate').onchange=e=>{snapshot();page.templateId=e.target.value;changed(true)};
 document.querySelectorAll('[data-option]').forEach(el => {
  el.onfocus = () => snapshot();
  el.oninput = e => {
   const key = el.dataset.option, value = e.target.value;
   if (key === 'image' && value && !BSProject.imageURL(value)) return;
   page.options[key] = key === 'imagePosition' ? Number(value) : value;
   if (key === 'whatsapp' || key === 'email') updateContactPanel(page.options);
   changed();
  };
 });
 $('coverUpload').onchange=async e=>{try{const image=await readImage(e.target.files[0]);snapshot();page.options.image=image;changed(true)}catch{toast(ew('imageError'))}};
 if($('resetImage'))$('resetImage').onclick=()=>{snapshot();delete page.options.image;changed(true)};
 $('undoProject').onclick=()=>{if(!undoStack.length)return;redoStack.push(JSON.stringify(project));project=JSON.parse(undoStack.pop());changed(true)};
 $('redoProject').onclick=()=>{if(!redoStack.length)return;undoStack.push(JSON.stringify(project));project=JSON.parse(redoStack.pop());changed(true)};
 $('showProjects').onclick=()=>showProjects(false);$('showServerProjects').onclick=()=>showProjects(true);$('saveServerProject').onclick=saveServerProject;
 $('addPage').onclick=()=>{snapshot();try{const p=BSProject.addPage(project,selected,ew('newPage')+' '+(project.pages.length+1));pageId=p.id;blockId='';changed(true)}catch{toast(ew('limit'))}};
 $('duplicatePage').onclick=()=>{snapshot();try{const p=BSProject.addPage(project,selected,page.name+' 2');p.options=JSON.parse(JSON.stringify(page.options));p.blocks=JSON.parse(JSON.stringify(page.blocks));pageId=p.id;blockId='';changed(true)}catch{toast(ew('limit'))}};
 if($('deletePage'))$('deletePage').onclick=()=>{snapshot();project.pages=project.pages.filter(p=>p!==page);if(!project.pages.some(p=>p.slug==='index'))project.pages[0].slug='index';pageId=project.pages[0].id;blockId='';changed(true)};
 document.querySelectorAll('[data-select-block]').forEach(b=>b.onclick=()=>{blockId=b.dataset.selectBlock;renderEditor()});
 document.querySelectorAll('[data-move-block]').forEach(b=>b.onclick=()=>{snapshot();const at=page.blocks.findIndex(v=>v.id===b.dataset.moveBlock);BSProject.moveBlock(page,b.dataset.moveBlock,at+Number(b.dataset.direction));changed(true)});
 let dragged='';document.querySelectorAll('[data-block-id]').forEach(el=>{el.ondragstart=e=>{dragged=el.dataset.blockId;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',dragged)};el.ondragover=e=>e.preventDefault();el.ondrop=e=>{e.preventDefault();if(!dragged)return;snapshot();BSProject.moveBlock(page,dragged,page.blocks.findIndex(b=>b.id===el.dataset.blockId));dragged='';changed(true)}});
 $('addBlock').onclick=()=>{if(page.blocks.length>=40){toast(ew('limit'));return}snapshot();const type=$('newBlockType').value,b=BSProject.defaultBlocks(selected)[0];Object.assign(b,{id:BSProject.uid(),type,title:blockLabels[lang][type],text:'',items:[]});page.blocks.push(b);blockId=b.id;changed(true)};
 if(block){input('blockTitle',v=>block.title=v);input('blockText',v=>block.text=v);$('toggleBlock').onclick=()=>{snapshot();block.hidden=!block.hidden;changed(true)};$('deleteBlock').onclick=()=>{snapshot();page.blocks=page.blocks.filter(b=>b!==block);blockId='';changed(true)};$('duplicateBlock').onclick=()=>{if(page.blocks.length>=40)return;snapshot();const b=JSON.parse(JSON.stringify(block));b.id=BSProject.uid();page.blocks.splice(page.blocks.indexOf(block)+1,0,b);blockId=b.id;changed(true)};
 if($('addGalleryImage'))$('addGalleryImage').onclick=()=>{if(block.items.length>=12)return;snapshot();block.items.push({title:'',text:'',image:'',alt:''});changed(true)};
 document.querySelectorAll('[data-gallery]').forEach(el=>{el.onfocus=snapshot;el.oninput=e=>{const value=e.target.value;if(el.dataset.key==='image'&&value&&!BSProject.imageURL(value))return;block.items[Number(el.dataset.gallery)][el.dataset.key]=value;changed()}});
 document.querySelectorAll('[data-gallery-upload]').forEach(el=>el.onchange=async e=>{try{const value=await readImage(e.target.files[0]);snapshot();block.items[Number(el.dataset.galleryUpload)].image=value;changed(true)}catch{toast(ew('imageError'))}});
 document.querySelectorAll('[data-gallery-remove]').forEach(el=>el.onclick=()=>{snapshot();block.items.splice(Number(el.dataset.galleryRemove),1);changed(true)});
 }
 $('saveProject').onclick = saveCurrentProject;
 $('exportSite').onclick = exportSite;
 $('mobileBackup').onclick = $('backupProject').onclick = () => {
  downloadFile(BSProject.slug(project.name)+'.json',JSON.stringify(project,null,2),'application/json');
 };
 $('importProject').onchange = e => importProjectFile(e.target.files[0]);
}
async function readImage(file){if(!file||!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>5*1024*1024)throw Error();const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());const valid=bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71||bytes[0]===255&&bytes[1]===216||String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP';if(!valid)throw Error();const url=URL.createObjectURL(file);try{const image=new Image();image.src=url;await image.decode();if(image.width*image.height>40000000)throw Error();const ratio=Math.min(1,1600/Math.max(image.width,image.height)),canvas=document.createElement('canvas');canvas.width=Math.round(image.width*ratio);canvas.height=Math.round(image.height*ratio);canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);return canvas.toDataURL('image/webp',.85)}finally{URL.revokeObjectURL(url)}}
function pageHTML(doc,page,preview=false){const x=templates.find(x=>x.id===page.templateId);let html=templateHTML(x,{...page.options,blocks:page.blocks},doc.language);const nav=`<nav class="projectnav" aria-label="${doc.language==='pt'?'Páginas do site':'Website pages'}">${doc.pages.map(p=>`<a data-page="${p.id}" href="${p.slug}.html" ${p.id===page.id?'aria-current="page"':''}>${esc(p.name)}</a>`).join('')}</nav>`;html=html.replace('</header>','</header>'+nav);if(['pos','saas'].includes(x.cat))html=html.replace('<main>','<main><div class="business-link"><a href="operations.html" target="_blank" rel="noopener">'+(doc.language==='pt'?'Abrir gestão com servidor':'Open server-connected management')+' ↗</a></div>');if(preview)html=html.replace('</body>',scriptTag(`document.querySelectorAll('a[data-page]').forEach(a=>a.onclick=e=>{e.preventDefault();parent.postMessage({type:'bs-page',id:a.dataset.page},'*')})` )+'</body>');return html}
function refreshPreview() {
 clearTimeout(previewTimer);
 previewTimer = null;
 const page = currentPage();
 if (!page) return;
 selected = templates.find(x => x.id === page.templateId);
 $('previewName').textContent = project.name + ' / ' + page.name;
 $('previewFrame').srcdoc = pageHTML(project,page,true);
 if (downloadURL) URL.revokeObjectURL(downloadURL);
 downloadURL = URL.createObjectURL(new Blob([pageHTML(project,page)],{type:'text/html'}));
 $('downloadHtml').href = downloadURL;
 $('downloadHtml').download = page.slug + '.html';
}

// A tap immediately after editing must include the latest keystroke.
$('downloadHtml').onclick = event => {
 if (!readyToExport([currentPage()])) return event.preventDefault();
 if (previewTimer) refreshPreview();
};
$('copyHtml').onclick = async () => {
 const page = currentPage();
 if (!readyToExport([page])) return;
 try {
  await navigator.clipboard.writeText(pageHTML(project,page));
  toast(copy('copied'));
 } catch {
  toast(copy('copyError'));
 }
};
window.addEventListener('message',event=>{if(event.source!==$('previewFrame').contentWindow||event.data?.type!=='bs-page'||!project?.pages.some(p=>p.id===event.data.id))return;pageId=event.data.id;blockId='';renderEditor();refreshPreview()});
function downloadFile(name,value,mime){const url=URL.createObjectURL(new Blob([value],{type:mime})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}
async function importProjectFile(file){if(!file||file.size>20000000){toast(ew('invalid'));return}try{const doc=BSProject.validate(JSON.parse(await file.text()),templates);project=doc;doc.language='pt';lang='pt';pageId=doc.pages[0].id;blockId='';undoStack=[];redoStack=[];cloudVersion=0;applyTranslations();renderEditor();refreshPreview();await saveCurrentProject();openModal('previewModal')}catch{toast(ew('invalid'))}}
async function exportSite(){if(!readyToExport(project.pages))return;try{const doc=BSProject.validate(project,templates),files={};for(const page of doc.pages)files[page.slug+'.html']=pageHTML(doc,page);for(const path of ['operations.html','css/business.css','js/api.js','js/business.js','favicon.svg']){const response=await fetch(path);if(!response.ok)throw Error('Missing export asset');files[path]=await response.text()}files['README.txt']=doc.language==='pt'?'Publique todos os arquivos do ZIP no GitHub Pages. Imagens enviadas estão incorporadas ao HTML. Para editar novamente, exporte o projeto JSON separadamente no editor. A gestão usa um backend próprio; consulte o README do repositório.':'Publish all ZIP files on GitHub Pages. Uploaded images are embedded in HTML. Export the editable project JSON separately in the editor. Business management requires your own server; see the repository README.';downloadFile(BSProject.slug(doc.name)+'.zip',BSProject.zip(files),'application/zip')}catch(e){toast(ew('invalid'))}}
async function showProjects(remote){if(savingTimer)await saveCurrentProject();let list=[];try{list=remote?await BSApi.request('/projects'):await projectList()}catch{toast(remote?ew('cloudHelp'):copy('storageError'));return}const panel=$('projectLibrary');panel.innerHTML=`<div class="library-head"><h3>${remote?ew('cloudLoad'):ew('projects')}</h3><button id="closeLibrary">${copy('closeLabel')}</button></div>${list.length?list.map(p=>`<article><div><strong>${esc(p.name)}</strong><p>${esc(p.updatedAt||p.updated_at||'')}</p></div><button data-open-project="${p.id}">${ew('open')}</button></article>`).join(''):`<p>${ew('noProjects')}</p>`}<button id="newProject">${ew('newProject')}</button>`;panel.hidden=false;$('closeLibrary').onclick=()=>panel.hidden=true;panel.querySelectorAll('[data-open-project]').forEach(b=>b.onclick=async()=>{try{const record=remote?await BSApi.request('/projects/'+b.dataset.openProject):await projectRead(b.dataset.openProject);project=BSProject.validate(remote?record.document:record,templates);cloudVersion=remote?record.version:0;project.language='pt';lang='pt';pageId=project.pages[0].id;blockId='';undoStack=[];redoStack=[];panel.hidden=true;applyTranslations();renderEditor();refreshPreview();openModal('previewModal')}catch{toast(ew('invalid'))}});$('newProject').onclick=()=>{project=BSProject.create(selected||templates[0],lang);pageId=project.pages[0].id;blockId='';cloudVersion=0;undoStack=[];redoStack=[];panel.hidden=true;renderEditor();refreshPreview();openModal('previewModal')}}
async function saveServerProject(){try{const doc=BSProject.validate(project,templates);const result=await BSApi.request('/projects/'+doc.id,{method:'POST',body:{name:doc.name,document:doc,version:cloudVersion}});cloudVersion=result.version;toast(ew('saved'))}catch(e){toast(e.code==='version_conflict'?ew('conflict'):ew('cloudHelp'))}}
$('projectsBtn').onclick=()=>showProjects(false);$('heroProjects').onclick=()=>showProjects(false);if(linked)openPreview(linked);

const briefGoals = {
 contact: 'Entre em contato',
 quote: 'Peça um orçamento',
 booking: 'Solicite um agendamento',
 info: 'Peça mais informações'
};
const briefMessages = {
 contact: 'Olá! Vi o site e gostaria de falar com vocês.',
 quote: 'Olá! Vi o site e gostaria de pedir um orçamento.',
 booking: 'Olá! Gostaria de agendar um horário. Quais são as opções disponíveis?',
 info: 'Olá! Vi o site e gostaria de mais informações.'
};
function updateBriefMessage() {
 const phone = $('briefWhatsapp').value.trim();
 const message = $('briefMessage');
 message.hidden = !phone;
 message.labels[0].hidden = !phone;
 if (!message.dataset.edited) message.value = briefMessages[$('briefGoal').value];
}
$('briefMessage').oninput = () => { $('briefMessage').dataset.edited = 'true'; };
$('briefGoal').addEventListener('change',updateBriefMessage);
for (const field of [$('briefWhatsapp'), $('briefEmail')]) {
 field.addEventListener('input', () => {
  $('briefWhatsapp').setCustomValidity('');
  $('briefEmail').setCustomValidity('');
  updateBriefMessage();
 });
}
updateBriefMessage();

function readBriefContact() {
 const whatsapp = $('briefWhatsapp').value.trim();
 const email = $('briefEmail').value.trim();
 const error = contactError({whatsapp,email}) || (!whatsapp && !email && 'Informe seu WhatsApp ou e-mail de contato.');
 if (error) {
  const input = error === invalidEmail ? $('briefEmail') : $('briefWhatsapp');
  input.setCustomValidity(error);
  input.reportValidity();
  return null;
 }
 return {email, whatsapp, whatsappMessage:whatsapp ? $('briefMessage').value.trim() : ''};
}
$('sectors').replaceChildren(...Array.from(sectorOffers.keys(), name => new Option(name, name)));
function listBriefBusinesses() {
 const category = $('briefCategory').value;
 const businesses = templates.filter(item => item.cat === category && item.styleIndex === 0);
 $('briefBusiness').replaceChildren(...businesses.map(item => new Option(item.ptName, item.nicheIndex)));
 if (['websites','landing'].includes(category)) $('briefBusiness').add(new Option('Outro ramo — digitar atividade', 'custom'));
 updateSector();
}
$('briefStyle').replaceChildren(...styleNames.pt.map((name, index) => new Option(name, index)));
$('briefCategory').addEventListener('change', listBriefBusinesses);
listBriefBusinesses();
$('siteBrief').addEventListener('submit', async event => {
 event.preventDefault();
 const name = $('briefName').value.trim();
 if (!name) {
  $('briefName').focus();
  return;
 }
 const sector = $('sector').hidden ? '' : $('sector').value.trim();
 if (!$('sector').hidden && !sector) return $('sector').focus();
 const niche = sector ? [...sector].reduce((sum,c)=>sum + c.codePointAt(0),0) % 13 : Number($('briefBusiness').value);
 const template = templates.find(item => item.cat === $('briefCategory').value &&
  item.nicheIndex === niche && item.styleIndex === Number($('briefStyle').value));
 if (!template) return;
 const contact = readBriefContact();
 if (!contact) return;
 const goal = briefGoals[$('briefGoal').value];
 const generated = BSProject.create(template, 'pt');
 generated.name = name;
 generated.pages[0].options = BSProject.options({
  brand: name, sector, headline: $('briefHeadline').value.trim() || (sector ? name + ' · ' + sector : headlinePT(template)), cta: goal,
  description: $('briefDescription').value.trim(),
  ...contact, accent: $('briefColor').value
 });
 if (savingTimer) await saveCurrentProject();
 await openPreview(template, generated);
 await saveCurrentProject();
});

function updateSector() {
 const custom = $('briefBusiness').value === 'custom';
 $('sector').hidden = $('sector').labels[0].hidden = !custom;
 $('sector').required = custom;
 $('proposal').hidden = true;
}
$('briefBusiness').addEventListener('change', updateSector);
$('anySector').onclick = () => {
 $('briefCategory').value = 'websites';
 listBriefBusinesses();
 $('briefBusiness').value = 'custom';
 updateSector();
 $('sector').value = $('search').value.trim().slice(0,100);
 $('sector').focus();
};

function assistantBrief() {
 return {
  sector: $('sector').hidden ? $('briefBusiness').selectedOptions[0].text : $('sector').value.trim(),
  goal: briefGoals[$('briefGoal').value],
  details: $('briefDescription').value.trim()
 };
}
$('siteBrief').addEventListener('input', () => {
 $('proposal').hidden = true;
 $('aiStatus').textContent = '';
});
$('suggest').onclick = async () => {
 const brief = assistantBrief();
 const status = $('aiStatus');
 if (!brief.sector) {
  status.textContent = 'Informe seu ramo de atuação.';
  return $('sector').focus();
 }
 $('suggest').disabled = true;
 $('proposal').hidden = true;
 status.textContent = 'Preparando uma sugestão…';
 const local = ['localhost','127.0.0.1'].includes(location.hostname);
 const configured = document.querySelector('meta[name=studio-api]').content;
 const base = local ? location.protocol + '//' + location.hostname + ':9000' : configured;
 try {
  const response = await fetch(base + '/studio/suggest', {
   method:'POST', headers:{'Content-Type':'application/json'},
   body:JSON.stringify(brief), signal:AbortSignal.timeout(20000), redirect:'error'
  });
  if (response.status === 429) {
   status.textContent = 'Aguarde um minuto antes de tentar novamente.';
   return;
  }
  if (!response.ok) throw Error();
  const {headline, description} = await response.json();
  if (!headline || !description) throw Error();
  status.textContent = '';
  if (JSON.stringify(brief) !== JSON.stringify(assistantBrief())) return;
  $('proposal').querySelector('strong').textContent = headline;
  $('proposal').querySelector('p').textContent = description;
  $('proposal').hidden = false;
  $('acceptCopy').onclick = () => {
   $('briefHeadline').value = headline;
   $('briefDescription').value = description;
   $('proposal').hidden = true;
   status.textContent = 'Sugestão aplicada. Você pode editar os textos acima.';
  };
 } catch {
  status.textContent = 'Gemini indisponível. Continue com seus textos ou use os do modelo.';
 } finally {
  $('suggest').disabled = false;
 }
};
