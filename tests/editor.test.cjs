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
