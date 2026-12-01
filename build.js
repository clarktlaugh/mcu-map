const fs = require('fs');
const P = require('./data/patches.js');
const T = [...require('./data/titles.js'), ...require('./data/titles2.js')];
const C = [...require('./data/chars1.js'), ...require('./data/chars2.js'), ...require('./data/chars3.js'), ...require('./data/chars4.js'), ...require('./data/chars5.js'), ...require('./data/chars6.js'), ...require('./data/chars7.js')];
const E = require('./data/enrich.js');
const M = require('./data/misc.js');
const err = [];
const titles = T.map(([id, n, kind, rel, phase, year, u, syn]) => ({ id, n, kind, rel, phase, year, u, syn }));
for (const [k,v] of Object.entries(P.titles)) { const t=titles.find(t=>t.id===k); if(!t) err.push('patch title '+k); else Object.assign(t,v); }
const tId = new Set(titles.map(t => t.id));
const cId = new Set();
for (const c of C) { if (cId.has(c.id)) err.push('dup char ' + c.id); cId.add(c.id); Object.assign(c, E[c.id] || {}); }
delete C.homes;
for (const [k,m] of Object.entries(E.apadd)) Object.assign(C.find(c=>c.id===k).ap, m);
for (const [k,a] of Object.entries(E.affadd)) { const c=C.find(c=>c.id===k); a.forEach(x=>c.aff.includes(x)||c.aff.push(x)); }
for (const [k,v] of Object.entries(P.chars)) { const c=C.find(c=>c.id===k); if(!c) err.push('patch char '+k); else { const {vr,...rest}=v; Object.assign(c,rest); if(vr) c.vr=[...(c.vr||[]),...vr]; } }
for (const [k,m] of Object.entries(P.apadd)) { const c=C.find(c=>c.id===k); if(!c) err.push('patch ap '+k); else Object.assign(c.ap,m); }
for (const [k,a] of Object.entries(P.affadd)) { const c=C.find(c=>c.id===k); if(!c){err.push('patch aff '+k);continue;} a.forEach(x=>c.aff.includes(x)||c.aff.push(x)); }
for (const [k,u] of Object.entries(P.homes)) { const c=C.find(c=>c.id===k); if(!c) err.push('patch home '+k); else c.home=u; }
for (const [k,u] of Object.entries(E.homes)) { if(!cId.has(k)) err.push('home '+k); C.find(c=>c.id===k).home=u; }
for (const k of Object.keys(E)) if (!['homes','apadd','affadd'].includes(k) && !cId.has(k)) err.push('enrich unknown ' + k);
const sp = new Set(M.species.map(s => s[0])), og = new Set(M.orgs.map(o => o[0])), un = new Set(M.universes.map(u => u[0]));
for (const t of titles) if (!un.has(t.u)) err.push('title univ ' + t.id);
for (const c of C) {
  c.sp.forEach(s => sp.has(s) || err.push(`sp ${c.id} ${s}`));
  c.aff.forEach(s => og.has(s) || err.push(`aff ${c.id} ${s}`));
  Object.keys(c.ap).forEach(s => tId.has(s) || err.push(`ap ${c.id} ${s}`));
  (c.vr || []).forEach(v => { un.has(v[0]) || err.push(`vr u ${c.id} ${v[0]}`); v[3].forEach(s => tId.has(s) || err.push(`vr t ${c.id} ${s}`)); });
}
for (const e of M.events) { e[3].forEach(s => tId.has(s) || err.push(`ev t ${e[0]} ${s}`)); e[4].forEach(s => cId.has(s) || err.push(`ev c ${e[0]} ${s}`)); un.has(e[6]) || err.push('ev u ' + e[0]); }
for (const i of M.items) { i[3].forEach(s => tId.has(s) || err.push(`it t ${i[0]} ${s}`)); i[4].forEach(s => cId.has(s) || err.push(`it c ${i[0]} ${s}`)); }
const evId=new Set(M.events.map(e=>e[0]));
for (const p of M.places) { un.has(p[2])||err.push('pl u '+p[0]); p[5].forEach(s=>tId.has(s)||err.push(`pl t ${p[0]} ${s}`)); p[6].forEach(s=>evId.has(s)||err.push(`pl e ${p[0]} ${s}`)); }
for (const r of M.relations) [r[0], r[1]].forEach(s => cId.has(s) || err.push('rel ' + s));
const pre={t:tId,c:cId,ev:evId,o:og,s:sp,i:new Set(M.items.map(i=>i[0])),p:new Set(M.places.map(p=>p[0])),u:un};
for (const a of M.assoc) for (const x of [a[0],a[1]]) { const [k,...r]=x.split('-'); if(!pre[k]||!pre[k].has(r.join('-'))) err.push('assoc '+x); }
if (err.length) { console.error(err.join('\n')); process.exit(1); }
const out = { titles, chars: C, species: M.species, orgs: M.orgs, universes: M.universes, events: M.events, items: M.items, relations: M.relations, places: M.places, assoc: M.assoc };
fs.writeFileSync('site/data.json', JSON.stringify(out));
console.log('titles', titles.length, 'chars', C.length, 'events', M.events.length, 'bytes', fs.statSync('site/data.json').size);
