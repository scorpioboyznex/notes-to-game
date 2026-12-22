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
export function shuffle<T>(a: T[]): T[] { const x = [...a]; for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; }
export function exportHtml(cards: Card[], title: string): string {
  const data = JSON.stringify(cards).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
  const safeTitle = title.replace(/[<>&"]/g, "");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${safeTitle} — notes-to-game</title><style>body{margin:0;font-family:Georgia,serif;background:#07090f;color:#f4f1e8;padding:32px}h1{font-size:34px;font-weight:400}h1 em{font-style:italic}p{color:#9aa3b2;font-family:system-ui}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px}button{background:#f4f1e8;color:#16181f;border:0;border-radius:6px;padding:20px;cursor:pointer;font-size:16px;font-family:Georgia,serif;box-shadow:0 12px 24px rgba(0,0,0,.45)}button.on{box-shadow:0 0 0 2px #38bdf8,0 0 22px rgba(56,189,248,.4)}button.done{opacity:.4}#msg{font-size:20px;font-style:italic;margin:18px 0}</style></head><body><h1>${safeTitle}</h1><p>Match each term with its definition. Works offline. Made with notes-to-game.</p><div id="msg">Pick a term.</div><div class="grid" id="g"></div><script>const cards=${data};let sel=null,done=0,miss=0;const g=document.getElementById('g'),msg=document.getElementById('msg');const items=[];cards.forEach((c,i)=>{items.push({t:c.term,i,k:'term'});items.push({t:c.def,i,k:'def'})});items.sort(()=>Math.random()-.5);items.forEach(it=>{const b=document.createElement('button');b.textContent=it.t;b.onclick=()=>{if(b.classList.contains('done'))return;if(!sel){sel={it,b};b.classList.add('on');msg.textContent='Now find its pair.';return}if(sel.it.i===it.i&&sel.it.k!==it.k){sel.b.classList.add('done');b.classList.add('done');done++;msg.textContent=done===cards.length?'Finished! Misses: '+miss:'Correct! '+done+'/'+cards.length}else{miss++;msg.textContent='Not a pair. Misses: '+miss}sel.b.classList.remove('on');sel=null};g.appendChild(b)});<\/script></body></html>`;
}
