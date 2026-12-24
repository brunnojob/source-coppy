const test = require('node:test');
const assert = require('node:assert/strict');
const worker = import('../worker/index.mjs');
const origin = 'https://brunnojob.github.io';
const brief = {sector:'Turismo', goal:'Contato', details:'Serra'};
const allow = {limit:async()=>({success:true})};
const env = {SITE_ORIGIN:origin, GeminiAPIKey:'fake-only', GEMINI_MODEL:'test',
 PER_IP:allow, PER_LOCATION:allow};

async function send(body=brief, config=env, headers={}, method='POST') {
 const request = new Request('https://test.workers.dev/studio/suggest', {
  method, headers:{Origin:origin,'Content-Type':'application/json',...headers},
  body:method==='POST'?JSON.stringify(body):undefined
 });
 return (await worker).default.fetch(request,config);
}

test('Worker aceita o preflight do Pages e recusa outras origens',async()=>{
 const res=await send(brief,env,{},'OPTIONS');
 assert.equal(res.status,204);
 assert.equal(res.headers.get('Access-Control-Allow-Origin'),origin);
 assert.equal((await send(brief,env,{Origin:origin+'.example.com'})).status,403);
 assert.equal((await send(brief,env,{},'GET')).status,405);
});

test('Worker restringe campos, tamanho e frequência',async()=>{
 assert.equal((await send({...brief,email:'teste@example.org'})).status,400);
 assert.equal((await send({...brief,details:'a'.repeat(9000)})).status,400);
 assert.equal((await send(brief,{...env,GeminiAPIKey:''})).status,503);
 for(const binding of ['PER_IP','PER_LOCATION']){
  const deny={limit:async()=>({success:false})};
  assert.equal((await send(brief,{...env,[binding]:deny})).status,429);
 }
});

test('Worker envia o briefing ao Google e retorna apenas textos validados',async t=>{
 const output={headline:'Aventura',description:'Explore a serra'};
 t.mock.method(global,'fetch',async(url,opts)=>{
  assert.equal(url,'https://generativelanguage.googleapis.com/v1beta/models/test:generateContent');
  assert.equal(opts.headers['x-goog-api-key'],env.GeminiAPIKey);
  assert.deepEqual(JSON.parse(JSON.parse(opts.body).contents[0].parts[0].text),brief);
  const text=JSON.stringify({...output,other:'discard'});
  return Response.json({candidates:[{content:{parts:[{text}]}}]});
 });
 assert.deepEqual(await (await send()).json(),output);
});

test('Worker oculta erros do provedor',async t=>{
 t.mock.method(global,'fetch',async()=>new Response('private',{status:500}));
 const res=await send();
 assert.equal(res.status,502);
 assert.equal(await res.text(),'');
});
