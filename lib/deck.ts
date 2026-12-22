export type Card = { term: string; def: string };
export const SAMPLES: Record<string, { label: string; text: string }> = {
  spanish: { label: "Spanish basics", text: `hola: hello\ngracias: thank you\npor favor: please\nbuenos días: good morning\nla casa: the house\nel libro: the book\nagua: water\namigo: friend` },
  science: { label: "Science sprint", text: `Photosynthesis: plants turning light, water and CO2 into glucose and oxygen\nGravity: force pulling masses toward each other\nAtom: smallest unit of an element\nEvaporation: liquid turning into gas at the surface\nCell: smallest living unit of an organism\nEcosystem: living things interacting with their environment` },
  capitals: { label: "World capitals", text: `Japan — Tokyo\nBrazil — Brasília\nCanada — Ottawa\nEgypt — Cairo\nAustralia — Canberra\nGermany — Berlin\nIndia — New Delhi\nKenya — Nairobi` },
};
export function parseNotes(raw: string): Card[] {
  const seen = new Set<string>(); const out: Card[] = [];
  for (const line0 of raw.split(/\r?\n/)) {
    let line = line0.trim().replace(/^[-*•\d.)\s]+/, "").trim();
    if (!line || line.length < 3) continue;
    line = line.replace(/^Q:\s*/i, "").replace(/\s+A:\s*/i, ": ");
    const m = line.match(/^(.{1,80}?)\s*(?::|=|\t|—|–|\s-\s)\s*(.{1,240})$/);
    let term: string, def: string;
    if (m) { term = m[1].trim(); def = m[2].trim(); }
    else { const w = line.split(/\s+/); if (w.length < 4) continue; term = w.slice(0, 3).join(" ") + "…"; def = line; }
    const key = term.toLowerCase(); if (seen.has(key) || !term || !def) continue;
    seen.add(key); out.push({ term, def }); if (out.length >= 60) break;
  }
  return out;
}
// Deterministic shuffle: same seed -> same order on server and client (no hydration mismatch).
export function shuffle<T>(a: T[], seed = 1): T[] {
  let h = 2166136261 ^ seed;
  const rnd = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909); return ((h ^= h >>> 16) >>> 0) / 4294967296; };
  const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x;
}
export function exportHtml(cards: Card[], title: string): string {
  const data = JSON.stringify(cards).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
  const safeTitle = title.replace(/[<>&"]/g, "");
  const css = `*{box-sizing:border-box}body{margin:0;font-family:Georgia,serif;background:#07090f;color:#f4f1e8;padding:32px 20px 60px;max-width:960px;margin:auto}h1{font-size:36px;font-weight:400;margin:0 0 6px}h1 em{font-style:italic;text-decoration:underline;text-decoration-color:rgba(56,189,248,.75);text-underline-offset:.2em}p.sub{color:#9aa3b2;font-family:system-ui;margin:0 0 26px}.tabs{display:flex;gap:8px;border-bottom:1px solid rgba(244,241,232,.16);margin-bottom:8px}.tabs button{background:transparent;color:#9aa3b2;border:1px solid rgba(244,241,232,.16);border-bottom:0;border-radius:6px 6px 0 0;padding:12px 20px;min-height:44px;font-family:Georgia,serif;font-size:18px;cursor:pointer}.tabs button.on{background:#f4f1e8;color:#16181f}#msg{font-size:20px;font-style:italic;margin:18px 0;min-height:26px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}.card{background:repeating-linear-gradient(180deg,transparent 0 25px,rgba(90,110,160,.16) 25px 26px),linear-gradient(172deg,#f8f5ee,#f4f1e8 60%,#e9e4d6);color:#16181f;border:0;border-radius:6px;padding:22px 18px;min-height:96px;cursor:pointer;font-size:16px;font-family:Georgia,serif;display:flex;align-items:center;box-shadow:0 12px 24px rgba(0,0,0,.45);text-align:left}.card.sel{box-shadow:0 0 0 2px #38bdf8,0 0 22px rgba(56,189,248,.4)}.card.done{opacity:.42}.stairs{display:flex;align-items:flex-end;gap:6px;height:150px;margin:10px 0 22px}.st{flex:1;background:linear-gradient(172deg,#e3dcc9,#cfc6ad);border-bottom:3px solid #a99f83;border-radius:3px 3px 0 0;display:flex;align-items:flex-end;justify-content:center;padding-bottom:6px;font-family:monospace;font-size:11px;color:#555a63;position:relative}.st.lit{background:linear-gradient(172deg,#f8f5ee,#f4f1e8)}.st.here{box-shadow:0 0 0 2px #38bdf8}.st .flag{position:absolute;top:-24px;font-size:13px;font-style:italic;font-family:Georgia,serif;color:#f4f1e8}.q{font-size:26px;margin:0 0 20px}.flip{perspective:900px;padding:0;background:none;border:0;cursor:pointer;min-height:104px}.flip-in{position:relative;display:block;width:100%;height:100%;min-height:104px;transform-style:preserve-3d;transition:transform .48s cubic-bezier(.3,.7,.3,1)}.flip.show .flip-in{transform:rotateY(180deg)}.face{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:16px;border-radius:6px;backface-visibility:hidden;text-align:center}.back{background:repeating-linear-gradient(45deg,rgba(244,241,232,.055) 0 1px,transparent 1px 9px),repeating-linear-gradient(-45deg,rgba(244,241,232,.055) 0 1px,transparent 1px 9px),linear-gradient(160deg,#171d2e,#0b0f1c);border:1px solid rgba(244,241,232,.28);color:rgba(244,241,232,.72);font-style:italic;font-size:20px}.front{background:repeating-linear-gradient(180deg,transparent 0 25px,rgba(90,110,160,.16) 25px 26px),linear-gradient(172deg,#f8f5ee,#f4f1e8 60%,#e9e4d6);color:#16181f;font-size:16px;transform:rotateY(180deg)}.flip.done{opacity:.5}@media(prefers-reduced-motion:reduce){.flip-in{transition:none}}`;
  const js = `const cards=${data};const msg=document.getElementById('msg'),stage=document.getElementById('stage');
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function match(){stage.innerHTML='';let sel=null,done=0,miss=0;msg.textContent='Match: pick a card, then find its pair.';
const items=sh(cards.slice(0,8).flatMap((c,i)=>[{t:c.term,i,k:'term'},{t:c.def,i,k:'def'}]));const g=el('div','grid');
items.forEach(it=>{const b=el('button','card',it.t);b.onclick=()=>{if(b.classList.contains('done'))return;
if(!sel){sel={it,b};b.classList.add('sel');msg.textContent='Now find its pair.';return}
if(sel.b===b){b.classList.remove('sel');sel=null;return}
if(sel.it.i===it.i&&sel.it.k!==it.k){sel.b.classList.add('done');b.classList.add('done');done++;msg.textContent=done===Math.min(8,cards.length)?'Finished! Misses: '+miss:'Correct! '+done+'/'+Math.min(8,cards.length)}
else{miss++;msg.textContent='Not a pair. Misses: '+miss}
sel.b.classList.remove('sel');sel=null};g.appendChild(b)});stage.appendChild(g)}
function climb(){stage.innerHTML='';let step=0,q=0;const deck=sh(cards);
const stairs=el('div','stairs');const sts=[];
for(let i=0;i<8;i++){const d=el('div','st',String(i+1));d.style.height=(18+i*11)+'%';if(i===7){const f=el('span','flag','summit');d.appendChild(f)}sts.push(d);stairs.appendChild(d)}
const paint=()=>sts.forEach((d,i)=>{d.className='st'+(i<step?' lit':'')+(i===step-1||(step===0&&i===0)?' here':'')});
const qq=el('p','q'),g=el('div','grid');
const ask=()=>{const cur=deck[q%deck.length];paint();msg.textContent='Climb: step '+step+'/8 — right answers climb, wrong drops two.';
qq.textContent='Which term means '+cur.def+'?';g.innerHTML='';
sh([cur,...sh(cards.filter(c=>c!==cur)).slice(0,3)]).forEach(c=>{const b=el('button','card',c.term);
b.onclick=()=>{if(c===cur){step=Math.min(8,step+1);msg.textContent=step===8?'Summit. All eight steps, on your own notes.':'Up you go.'}
else{step=Math.max(0,step-2);msg.textContent='That one was '+cur.term+'. Down two steps.'}q++;ask()};g.appendChild(b)})};
stage.append(stairs,qq,g);ask()}
function memory(){stage.innerHTML='';let open=[],done=new Set(),moves=0;msg.textContent='Memory: flip two cards. Find the pairs.';
const items=sh(cards.slice(0,6).flatMap((c,i)=>[{t:c.term,i},{t:c.def,i}]));const g=el('div','grid');
items.forEach((it,idx)=>{const b=el('button','flip');const inn=el('span','flip-in');
inn.append(el('span','face back','n—g'),el('span','face front',it.t));b.appendChild(inn);
b.onclick=()=>{if(open.includes(idx)||done.has(it.i)||open.length===2)return;open.push(idx);b.classList.add('show');
if(open.length===2){moves++;const[a,c]=open;
if(items[a].i===items[c].i){done.add(it.i);g.children[a].classList.add('done');g.children[c].classList.add('done');open=[];
msg.textContent=done.size===Math.min(6,cards.length)?'Perfect memory run in '+moves+' moves.':'Pair found. '+done.size+'/'+Math.min(6,cards.length)}
else{msg.textContent='No match. Moves: '+moves;setTimeout(()=>{g.children[a].classList.remove('show');g.children[c].classList.remove('show');open=[]},900)}}};
g.appendChild(b)});stage.appendChild(g)}
const modes={match,climb,memory};
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.classList.toggle('on',x===b));modes[b.dataset.m]()});
match();`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safeTitle} — notes-to-game</title><style>${css}</style></head><body><h1>${safeTitle}</h1><p class="sub">Three games from the same notes — Match, Climb, Memory. Works offline, nothing leaves this device. Made with notes-to-game.</p><div class="tabs"><button data-m="match" class="on">Match</button><button data-m="climb">Climb</button><button data-m="memory">Memory</button></div><div id="msg" aria-live="polite"></div><div id="stage"></div><script>${js}<\/script></body></html>`;
}
