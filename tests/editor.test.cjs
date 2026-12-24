const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),{JSDOM}=require('jsdom'),{IDBFactory,IDBKeyRange}=require('fake-indexeddb');
const tick=()=>new Promise(r=>setTimeout(r,40));
function studio(){const dom=new JSDOM(fs.readFileSync('index.html','utf8'),{url:'https://studio.example.test/',runScripts:'outside-only',pretendToBeVisual:true});const w=dom.window,downloads=[],blobs=new Map(),errors=[];w.indexedDB=new IDBFactory();w.IDBKeyRange=IDBKeyRange;w.structuredClone=structuredClone;w.TextEncoder=TextEncoder;w.TextDecoder=TextDecoder;w.Blob=Blob;w.URL.createObjectURL=b=>{const key='blob:'+blobs.size;blobs.set(key,b);return key};w.URL.revokeObjectURL=()=>{};w.HTMLAnchorElement.prototype.click=function(){downloads.push({name:this.download,url:this.href})};w.fetch=async path=>({ok:true,text:async()=>fs.readFileSync(path.split('?')[0],'utf8')});w.navigator.clipboard={writeText:async value=>{w.copied=value}};w.addEventListener('error',e=>errors.push(e.error));for(const path of ['project','api','catalog','templates','studio','editor'])vm.runInContext(fs.readFileSync('js/'+path+'.js','utf8'),dom.getInternalVMContext(),{filename:path+'.js'});return {dom,w,downloads,blobs,errors,run:s=>vm.runInContext(s,dom.getInternalVMContext())}}
function input(w,selector,value,event='input'){const el=w.document.querySelector(selector);assert.ok(el,selector);el.value=value;el.dispatchEvent(new w.Event(event,{bubbles:true}));}
test('editor workflow: customize image, add and navigate pages, reorder blocks, save and export full site',async()=>{const s=studio(),{w}=s;await s.run('openPreview(templates[0])');input(w,'[data-option="image"]','https://example.test/cover.webp');input(w,'[data-option="brand"]','Test brand');w.document.querySelector('#addPage').click();assert.equal(w.document.querySelector('#pageSelector').options.length,2);input(w,'#pageName','About','input');input(w,'#pageName','About','change');input(w,'#pageSlug','about','change');input(w,'#newBlockType','text','change');w.document.querySelector('#addBlock').click();input(w,'#blockTitle','Our story');input(w,'#blockText','Built for people.');const page=s.run('currentPage()');const added=page.blocks.at(-1).id;const firstUp=w.document.querySelector(`[data-move-block="${added}"][data-direction="-1"]`);firstUp.click();assert.notEqual(s.run('currentPage().blocks.at(-1).id'),added);await s.run('saveCurrentProject()');assert.equal((await s.run('projectList()')).length,1);const html=s.run('pageHTML(project,currentPage())');assert.match(html,/href="index.html"/);assert.match(html,/href="about.html" aria-current/);assert.match(html,/Our story/);assert.match(html,/cover.webp/);await s.run('exportSite()');const zip=s.downloads.find(d=>d.name.endsWith('.zip'));assert.ok(zip);const bytes=new Uint8Array(await s.blobs.get(zip.url).arrayBuffer());assert.equal(new DataView(bytes.buffer).getUint32(0,true),0x04034b50);assert.ok(!Buffer.from(bytes).includes(Buffer.from('project.json')),'Editable drafts must not be published in the site ZIP');assert.deepEqual(s.errors,[]);s.dom.window.close();});
test('undo and redo restore page mutations; gallery images export with safe URLs',async()=>{const s=studio(),{w}=s;await s.run('openPreview(templates[0])');w.document.querySelector('#addPage').click();assert.equal(s.run('project.pages.length'),2);w.document.querySelector('#undoProject').click();assert.equal(s.run('project.pages.length'),1);w.document.querySelector('#redoProject').click();assert.equal(s.run('project.pages.length'),2);input(w,'#newBlockType','gallery','change');w.document.querySelector('#addBlock').click();w.document.querySelector('#addGalleryImage').click();input(w,'[data-gallery="0"][data-key="title"]','A real image');input(w,'[data-gallery="0"][data-key="image"]','https://example.test/photo.jpg');assert.match(s.run('pageHTML(project,currentPage())'),/A real image/);assert.match(s.run('pageHTML(project,currentPage())'),/photo.jpg/);assert.deepEqual(s.errors,[]);s.dom.window.close()});
test('unsaved projects can be exported and restored without losing uploaded raster data',async()=>{const s=studio();await s.run('openPreview(templates[0])');s.run("project.pages[0].options.image='data:image/png;base64,AAAA'; project.name='Restore test'");const doc=JSON.stringify(s.run('project'));await s.run('importProjectFile')({size:doc.length,text:async()=>doc});assert.equal(s.run('project.name'),'Restore test');assert.equal(s.run('project.pages[0].options.image'),'data:image/png;base64,AAAA');s.dom.window.close()});

test('briefing cria um novo projeto editável com nicho, estilo, cor e contato',async()=>{
 const s=studio(),{w}=s;
 input(w,'#briefCategory','landing','change');
 input(w,'#briefBusiness','2','change');
 input(w,'#briefStyle','4','change');
 input(w,'#briefName','Estúdio Horizonte');
 input(w,'#briefColor','#123456');
 input(w,'#briefGoal','quote','change');
 input(w,'#briefEmail','oi@example.com');
 input(w,'#briefDescription','Identidade visual em Recife.');
 w.document.querySelector('#siteBrief button').click();
 await tick();
 assert.equal(w.document.querySelector('#previewModal.open #projectName').value,'Estúdio Horizonte');
 assert.equal(s.run('currentPage().templateId'),'landing-021');
 assert.equal(s.run('currentPage().options.accent'),'#123456');
 const html=s.run('pageHTML(project,currentPage())');
 assert.match(html,/Peça um orçamento/);
 assert.match(html,/mailto:oi@example.com/);
 assert.match(html,/Identidade visual em Recife/);
 assert.equal((await s.run('projectList()')).length,1);
 assert.deepEqual(s.errors,[]);
 s.dom.window.close();
});

test('catálogo não inventa um destinatário e a exportação inclui a última edição',async t=>{
 const s=studio(),{w,blobs,downloads}=s;
 t.after(()=>w.close());
 await s.run('openPreview(templates[0])');
 const email=w.document.querySelector('[data-option="email"]');
 const htmlLink=w.document.querySelector('#downloadHtml');
 assert.equal(email.value,'');
 assert.doesNotMatch(await blobs.get(htmlLink.getAttribute('href')).text(),/mailto:|hello@example.com|brunnodev.store|wa\.me\//);
 await s.run('exportSite()');
 const zip=await blobs.get(downloads[0].url).arrayBuffer();
 assert.doesNotMatch(Buffer.from(zip).toString(),/mailto:|hello@example.com|brunnodev.store/);
 input(w,'[data-option=email]','loja+site@example.org');
 // A click before the debounced preview must not download the previous HTML.
 htmlLink.onclick(new w.Event('click'));
 assert.match(await blobs.get(htmlLink.getAttribute('href')).text(),/href="mailto:loja\+site@example\.org"/);
 input(w,'[data-option=email]','');
 await w.document.querySelector('#copyHtml').onclick();
 assert.doesNotMatch(w.copied,/mailto:|brunnodev.store/);
 assert.deepEqual(s.errors,[]);
});

test('briefing aceita só WhatsApp e mantém a mensagem editada ao trocar o objetivo',async t=>{
 const s=studio(),{w}=s;
 t.after(()=>w.close());
 const q=selector=>w.document.querySelector(selector);
 input(w,'#briefName','Café do Pátio');
 q('#siteBrief button').click();
 assert.ok(q('#briefWhatsapp').validationMessage);
 assert.equal(s.run('project'),null);
 input(w,'#briefWhatsapp','123');
 q('#siteBrief button').click();
 assert.match(q('#briefWhatsapp').validationMessage,/DDD/);
 input(w,'#briefWhatsapp','+55 (81) 98765-4321');
 input(w,'#briefGoal','booking','change');
 assert.match(q('#briefMessage').value,/agendar/);
 const custom='Olá! Café & pão + suco? 🍊 #1';
 input(w,'#briefMessage',custom);
 input(w,'#briefGoal','quote','change');
 assert.equal(q('#briefMessage').value,custom);
 q('#siteBrief button').click();
 await tick();
 assert.equal((await s.run('projectList()')).length,1);
 const url='https://wa.me/5581987654321?text='+encodeURIComponent(custom);
 const html=s.run('pageHTML(project,currentPage())');
 assert.ok(html.includes('href="'+url+'" target="_blank" rel="noopener noreferrer"'));
 assert.doesNotMatch(html,/mailto:/);
 assert.equal(q('[data-option=whatsappMessage]').value,custom);
 const restored=s.run('BSProject.validate(JSON.parse(JSON.stringify(project)),templates)');
 assert.equal(restored.pages[0].options.whatsappMessage,custom);
 assert.equal(restored.pages[0].options.whatsapp,'+55 (81) 98765-4321');
 assert.deepEqual(s.errors,[]);
});

test('modos móveis compartilham o rascunho e preservam os dois canais no ZIP',async t=>{
 const s=studio(),{w,blobs,downloads}=s;
 t.after(()=>w.close());
 await s.run('openPreview(templates[0])');
 const q=selector=>w.document.querySelector(selector);
 const switchTo=view=>{
  const button=q('[data-view-target='+view+']');
  button.click();
  assert.equal(button.getAttribute('aria-pressed'),'true');
  assert.equal(q('#previewModal').dataset.view,view);
  assert.equal(w.document.querySelectorAll('[data-view-target][aria-pressed=true]').length,1);
 };
 switchTo('edit');
 input(w,'[data-option=email]','oi@example.org');
 input(w,'[data-option=whatsapp]','(55) 91234-5678');
 input(w,'[data-option=whatsappMessage]','Café?');
 switchTo('preview');
 const url='https://wa.me/5555912345678?text=Caf%C3%A9%3F';
 assert.ok(q('#previewFrame').srcdoc.includes(url));
 assert.match(q('#previewFrame').srcdoc,/mailto:oi@example.org/);
 switchTo('export');
 await s.run('exportSite()');
 const zip=Buffer.from(await blobs.get(downloads[0].url).arrayBuffer());
 assert.ok(zip.includes(Buffer.from(url)));
 assert.ok(zip.includes(Buffer.from('mailto:oi@example.org')));
 switchTo('edit');
 input(w,'[data-option=whatsapp]','');
 switchTo('preview');
 assert.doesNotMatch(q('#previewFrame').srcdoc,/wa\.me\//);
 assert.match(q('#previewFrame').srcdoc,/mailto:oi@example.org/);
 assert.deepEqual(s.errors,[]);
});

test('um contato inválido em outra página interrompe o ZIP e mostra o campo',async t=>{
 const s=studio(),{w}=s;
 t.after(()=>w.close());
 await s.run('openPreview(templates[0])');
 const q=selector=>w.document.querySelector(selector);
 q('#addPage').click();
 input(w,'[data-option=email]','incorreto');
 input(w,'#pageSelector',s.run('project.pages[0].id'),'change');
 q('[data-view-target=export]').click();
 await s.run('exportSite()');
 assert.equal(s.downloads.length,0);
 assert.equal(q('#previewModal').dataset.view,'edit');
 assert.equal(q('[data-option=email]').value,'incorreto');
 assert.equal(q('[data-option=email]').getAttribute('aria-invalid'),'true');
 assert.equal(q('#contactPanel').open,true);
 assert.deepEqual(s.errors,[]);
});

test('ramo livre e sugestão revisada sem enviar dados de contato', async t=>{
 const s=studio(), {w}=s;
 t.after(()=>w.close());
 const q=id=>w.document.getElementById(id);
 input(w,'#briefName','Ateliê Lua');
 input(w,'#briefEmail','privado@example.org');
 input(w,'#briefBusiness','custom','change');
 input(w,'#sector','Cerâmica artística');
 input(w,'#briefDescription','Técnicas tradicionais');
 w.fetch=async (url,request)=>{
  assert.equal(url,'/studio/suggest');
  assert.deepEqual(Object.keys(JSON.parse(request.body)),['sector','goal','details']);
  assert.doesNotMatch(request.body,/privado|Ateliê Lua/);
  return {ok:true,json:async()=>({headline:'Barro & fogo',description:'Peças <autorais>'})};
 };
 await q('suggest').onclick();
 assert.equal(q('briefDescription').value,'Técnicas tradicionais');
 assert.equal(q('proposal').hidden,false);
 q('acceptCopy').click();
 q('siteBrief').querySelector('[type=submit]').click();
 await tick();
 const html=s.run('pageHTML(project,currentPage())');
 assert.match(html,/Cerâmica artística/);
 assert.match(html,/Barro &amp; fogo/);
 assert.match(html,/Peças &lt;autorais&gt;/);
 assert.doesNotMatch(html,/Barbearia|Corte de precisão/);
});

test('Pages usa a origem do Worker e mantém o formulário após limite de uso',async t=>{
 const s=studio(), {w}=s;
 t.after(()=>w.close());
 w.document.querySelector('meta[name=studio-api]').content='https://studio.example.workers.dev';
 let url;
 w.fetch=async target=>{url=target; return {status:429}};
 input(w,'#briefDescription','Texto original');
 await w.document.getElementById('suggest').onclick();
 assert.equal(url,'https://studio.example.workers.dev/studio/suggest');
 assert.match(w.document.getElementById('aiStatus').textContent,/minuto/);
 assert.equal(w.document.getElementById('briefDescription').value,'Texto original');
});
