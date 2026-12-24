/* Project document and ZIP export. No runtime dependencies. */
(function(root){
'use strict';
const types=['hero','services','story','plans','faq','contact','business','text','gallery','cta'];
const orders=[['services','story','plans','faq'],['story','services','faq','plans'],['services','plans','story','faq'],['faq','story','services','plans'],['services','faq','story','plans'],['plans','services','faq','story'],['story','plans','services','faq'],['services','story','faq','plans']];
const uid=()=>typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():'p-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
const text=(v,n=500)=>typeof v==='string'?v.slice(0,n):'';
function imageURL(v){if(typeof v!=='string'||v.length>6500000)return '';if(/^data:image\/(png|jpeg|webp);base64,[A-Za-z\d+/=]+$/.test(v))return v;try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
function slug(v){return text(v,60).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'page'}
function normalizeBlock(b){if(!b||!types.includes(b.type))throw Error('Invalid block type');return {id:text(b.id,80).replace(/[^a-zA-Z0-9-]/g,'')||uid(),type:b.type,hidden:!!b.hidden,title:text(b.title,200),text:text(b.text,4000),image:imageURL(b.image),alt:text(b.alt,200),items:Array.isArray(b.items)?b.items.slice(0,12).map(i=>({title:text(i.title,200),text:text(i.text,2000),image:imageURL(i.image),alt:text(i.alt,200)})):[]}}
function defaultBlocks(x){return (x.sectionOrder || ['hero',...(['pos','saas'].includes(x.cat)?['business']:[]),...orders[x.styleIndex],'contact']).map(type=>({id:type,type,hidden:false,title:'',text:'',image:'',alt:'',items:[]}))}
function options(raw={}) {
 const o={};
 const limits={sector:100, brand:200, headline:200, description:600, email:200, cta:200,
  imageAlt:200, seoTitle:200, whatsapp:32, whatsappMessage:500};
 for(const [key,max] of Object.entries(limits)) {
  if(typeof raw[key]==='string')o[key]=text(raw[key],max);
 }
 if(/^#[a-f\d]{6}$/i.test(raw.accent))o.accent=raw.accent;
 o.image=imageURL(raw.image);
 o.imagePosition=Math.min(100,Math.max(0,Number(raw.imagePosition)||50));
 if(['sans','serif','mono'].includes(raw.font))o.font=raw.font;
 return o;
}
function create(x,language='pt'){return {version:2,id:uid(),name:language==='pt'?x.ptName:x.name,language,pages:[{id:uid(),name:language==='pt'?'Início':'Home',slug:'index',templateId:x.id,options:{},blocks:defaultBlocks(x)}],updatedAt:new Date().toISOString()}}
function validate(value,catalog){if(!value||value.version!==2||!Array.isArray(value.pages)||!value.pages.length||value.pages.length>30)throw Error('Invalid project');const seen=new Set(),ids=new Set();const pages=value.pages.map((p,i)=>{const template=catalog.find(x=>x.id===p.templateId);if(!template||!Array.isArray(p.blocks)||p.blocks.length>40)throw Error('Invalid page');const pageSlug=i===0?'index':slug(p.slug);if(['operations','404'].includes(pageSlug)||seen.has(pageSlug))throw Error('Duplicate or reserved page address');seen.add(pageSlug);const id=text(p.id,80).replace(/[^a-zA-Z0-9-]/g,'')||uid();if(ids.has(id))throw Error('Duplicate page ID');ids.add(id);const blockIds=new Set();const blocks=p.blocks.map(normalizeBlock);for(const b of blocks){if(blockIds.has(b.id))throw Error('Duplicate block ID');blockIds.add(b.id)}return {id,name:text(p.name,100)||pageSlug,slug:pageSlug,templateId:template.id,options:options(p.options),blocks}});return {version:2,id:text(value.id,80).replace(/[^a-zA-Z0-9-]/g,'')||uid(),name:text(value.name,120)||'Website',language:value.language==='pt'?'pt':'en',updatedAt:new Date().toISOString(),pages}}
function addPage(project,x,name){if(project.pages.length>=30)throw Error('Maximum 30 pages');const base=slug(name),used=new Set(project.pages.map(p=>p.slug));let s=base,n=2;while(used.has(s)||['operations','index','404'].includes(s))s=base+'-'+n++;const p={id:uid(),name:text(name,100)||s,slug:s,templateId:x.id,options:{...project.pages[0].options},blocks:defaultBlocks(x)};project.pages.push(p);return p}
function moveBlock(page,id,to){const at=page.blocks.findIndex(b=>b.id===id);if(at<0)return;const b=page.blocks.splice(at,1)[0];page.blocks.splice(Math.max(0,Math.min(to,page.blocks.length)),0,b)}
const encoder=new TextEncoder();
function crc32(bytes){let c=0xffffffff;for(const b of bytes){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0}
function zip(files){const locals=[],central=[];let offset=0;for(const [name,value]of Object.entries(files)){if(!/^[a-zA-Z0-9_./-]+$/.test(name)||name.includes('..')||name.startsWith('/'))throw Error('Invalid ZIP filename');const data=typeof value==='string'?encoder.encode(value):value,n=encoder.encode(name),crc=crc32(data),a=new Uint8Array(30+n.length+data.length),v=new DataView(a.buffer);v.setUint32(0,0x04034b50,true);v.setUint16(4,20,true);v.setUint16(6,0x800,true);v.setUint32(14,crc,true);v.setUint32(18,data.length,true);v.setUint32(22,data.length,true);v.setUint16(26,n.length,true);a.set(n,30);a.set(data,30+n.length);locals.push(a);const c=new Uint8Array(46+n.length),d=new DataView(c.buffer);d.setUint32(0,0x02014b50,true);d.setUint16(4,20,true);d.setUint16(6,20,true);d.setUint16(8,0x800,true);d.setUint32(16,crc,true);d.setUint32(20,data.length,true);d.setUint32(24,data.length,true);d.setUint16(28,n.length,true);d.setUint32(42,offset,true);c.set(n,46);central.push(c);offset+=a.length}const size=central.reduce((n,a)=>n+a.length,0),end=new Uint8Array(22),view=new DataView(end.buffer);view.setUint32(0,0x06054b50,true);view.setUint16(8,central.length,true);view.setUint16(10,central.length,true);view.setUint32(12,size,true);view.setUint32(16,offset,true);const out=new Uint8Array(offset+size+22);let at=0;for(const a of [...locals,...central,end]){out.set(a,at);at+=a.length}return out}
const api={uid,types,slug,imageURL,options,defaultBlocks,create,validate,addPage,moveBlock,zip};root.BSProject=api;if(typeof module!=='undefined')module.exports=api;
})(typeof globalThis!=='undefined'?globalThis:this);
