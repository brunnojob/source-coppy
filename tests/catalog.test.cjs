const test=require('node:test');const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const context=vm.createContext({});vm.runInContext(fs.readFileSync('js/catalog.js','utf8')+fs.readFileSync('js/templates.js','utf8'),context);
const run=s=>vm.runInContext(s,context);
test('376 unique template IDs across four directions',()=>{assert.equal(run('templates.length'),376);assert.equal(run('new Set(templates.map(x=>x.id)).size'),376);assert.equal(run("templates.filter(x=>x.cat==='pos').length"),64)});
test('every template generates a complete bilingual document with no unresolved data',()=>{for(const lang of ['en','pt']){const pages=run(`templates.map(x=>templateHTML(x,{},'${lang}'))`);assert.equal(new Set(pages).size,376);for(const html of pages){assert.match(html,/^<!doctype html>/);assert.match(html,lang==='pt'?/<html lang="pt-BR">/:/<html lang="en">/);assert.ok(!html.includes('undefined'));assert.match(html,/<\/html>$/);assert.match(html,/id="contact"/);for(const script of html.matchAll(/<script>([\s\S]*?)<\/script>/g))assert.doesNotThrow(()=>new vm.Script(script[1]));}}});
test('eight layouts have different hero structures and section orders',()=>{const values=run('templates.slice(0,8).map(x=>templateHTML(x,{},"en",false))');assert.equal(new Set(values.map(h=>h.match(/<div class="hero ([^"]+)/)[1])).size,8);assert.equal(new Set(values.map(h=>[...h.matchAll(/<section id="([^"]+)"/g)].map(m=>m[1]).join(','))).size,8)});
test('custom text is escaped and unsafe URLs/colors cannot enter exported markup',()=>{const html=run('templateHTML(templates[0],{brand:"<script>alert(1)</script>",email:"javascript:alert(1)",accent:"red;}</style><script>alert(1)</script>",hidePlans:true})');assert.ok(!html.includes('<script>alert(1)</script>'));assert.match(html,/&lt;script&gt;/);assert.ok(!html.includes('href="mailto:javascript:'));assert.ok(!html.includes('id="plans"'))});
test('POS and SaaS exports include their actual local functionality, thumbnails omit scripts',()=>{assert.match(run('templateHTML(templates.at(-1))'),/Registrar venda/);assert.match(run('templateHTML(templates.at(-1))'),/localStorage.setItem/);assert.match(run('templateHTML(templates[208])'),/entryForm/);assert.ok(!run('templateHTML(templates.at(-1),{},"en",false)').includes('<script>'))});

test('interactive preview permits form handlers while isolating the parent origin',()=>{const page=fs.readFileSync('index.html','utf8');assert.match(page,/sandbox="allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox" id="previewFrame"/);assert.ok(!page.includes('allow-same-origin'))});
test('modelos brasileiros apresentam composição por coleção, nicho e estilo',()=>{
 const htmls=run('templates.map(x=>templateHTML(x,{},"pt",false))');
 const design=htmls.map(h=>{const body=h.match(/<body[^>]+>/)[0];return [body.match(/data-category="([^"]+)"/)[1],body.match(/data-silhouette="([^"]+)"/)[1],body.match(/data-layout="([^"]+)"/)[1]].join(':')});
 assert.equal(new Set(design).size,376);
 assert.ok(htmls.every(h=>h.includes('lang="pt-BR"')));
 const page=fs.readFileSync('index.html','utf8');
 assert.match(page,/Editor gratuito, sem cadastro/);
 assert.match(page,/https:\/\/mpago\.la\/1iN25Xz/);
 assert.doesNotMatch(page,/donate\.stripe|buymeacoffee/i);
});

test('cada modelo tem uma combinação própria de capa e ordem real dos blocos',()=>{
 const pages=run('templates.map(x=>templateHTML(x,{},"pt",false))');
 const fingerprints=pages.map(html=>[
  html.match(/<div class="hero ([^"]+)/)[1],
  [...html.matchAll(/data-block="([^"]+)"/g)].map(match=>match[1]).join(',')
 ].join(':'));
 assert.equal(new Set(fingerprints).size,376);
 const page=fs.readFileSync('index.html','utf8');
 assert.equal((page.match(/R\$ 250/g)||[]).length,1);
 assert.ok(page.indexOf('id="catalog"')<page.indexOf('id="oferta"'));
});

test('contatos inválidos ou ausentes não geram links externos',()=>{
 for(const options of [
  {},{email:'invalido',whatsapp:'11 9876'},
  {email:'oi@example.org?cc=outro',whatsapp:'+55 (11) 98765-4321&text=outro'},
  {email:'a@b.com\r\nc@example.org',whatsapp:'123456789012345'},
  {email:'pessoa@example.org,segundo@example.org',whatsapp:'javascript:11987654321'}
 ]){
  const html=run(`templateHTML(templates[0],${JSON.stringify(options)})`);
  assert.doesNotMatch(html,/mailto:|wa\.me\/|brunnodev.store|hello@example.com/);
 }
});

test('número com ou sem DDI e mensagem vazia geram o mesmo endereço em todas as coleções',()=>{
 for(const value of ['(11) 3333-4444','551133334444','+55 (11) 3333-4444']){
  const documents=run(`templates.map(x=>templateHTML(x,{whatsapp:${JSON.stringify(value)}}))`);
  for(const html of documents)assert.match(html,/href="https:\/\/wa\.me\/551133334444"/);
 }
});

test('376 combinações visuais de capa e serviços sem depender de nomes ou fotos',()=>{
 const designs=run('templates.map(x=>x.layout+composition(x,x.nicheIndex,x.styleIndex))');
 assert.equal(new Set(designs).size,376);
});
test('os 40 ramos sugeridos usam suas próprias ofertas no HTML',()=>{
 const sectors=run('Array.from(sectorOffers.keys())');
 assert.equal(sectors.length,40);
 for(const sector of sectors){
  const html=run(`templateHTML(templates[0],{sector:${JSON.stringify(sector)},brand:"Exemplo"})`);
  for(const service of run(`sectorOffers.get(${JSON.stringify(sector)})`)){
   assert.ok(html.includes(service));
  }
  assert.doesNotMatch(html,/Corte de precisão/);
 }
});
