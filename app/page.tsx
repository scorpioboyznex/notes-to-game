"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { parseNotes, shuffle, exportHtml, SAMPLES, Card } from "@/lib/deck";
type Mode = "match" | "climb" | "memory";
function beep(ok: boolean, on: boolean) { if (!on) return; try { const C = new (window.AudioContext || (window as any).webkitAudioContext)(); const o = C.createOscillator(), g = C.createGain(); o.frequency.value = ok ? 880 : 180; o.type = "sine"; g.gain.setValueAtTime(.12, C.currentTime); g.gain.exponentialRampToValueAtTime(.001, C.currentTime + .25); o.connect(g).connect(C.destination); o.start(); o.stop(C.currentTime + .25); } catch {} }
export default function Page() {
  const [text, setText] = useState(SAMPLES.spanish.text);
  const [mode, setMode] = useState<Mode>("match");
  const [seed, setSeed] = useState(1);
  const [sound, setSound] = useState(true);
  const [motion, setMotion] = useState(true);
  const cards = useMemo(() => parseNotes(text), [text]);
  useEffect(() => { const saved = localStorage.getItem("ntg-notes"); if (saved) setText(saved); if (matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion(false); }, []);
  useEffect(() => { localStorage.setItem("ntg-notes", text); }, [text]);
  const download = () => { const blob = new Blob([exportHtml(cards, "My study game")], { type: "text/html" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "notes-to-game.html"; a.click(); URL.revokeObjectURL(a.href); };
  return <main className={motion ? "" : "still"}>
    <header><div className="brand">⚡ notes-to-game</div><nav><a href="#play">Play</a><a href="https://github.com/scorpioboyznex/notes-to-game">GitHub</a><button className="ghost" onClick={() => setMotion(!motion)}>{motion ? "Pause motion" : "Resume motion"}</button></nav></header>
    <section className="hero"><p className="kicker">NO ACCOUNT · NO UPLOAD · NO ADS</p><h1>Paste your notes.<br /><span>Play them in 10 seconds.</span></h1><p className="sub">Your words become a game — Match, Climb, Memory. Nothing leaves this device. Export one HTML file and send it to your class.</p></section>
    <section className="stage" id="play">
      <div className="console">
        <label htmlFor="notes">Your notes <small>one per line — term: definition</small></label>
        <textarea id="notes" value={text} onChange={e => setText(e.target.value)} rows={10} spellCheck={false} />
        <div className="samples">{Object.entries(SAMPLES).map(([k, v]) => <button key={k} onClick={() => { setText(v.text); setSeed(s => s + 1); }}>{v.label}</button>)}</div>
        <p className={cards.length >= 4 ? "ok" : "warn"}>{cards.length} cards detected{cards.length < 4 ? " — add at least 4 lines to play well." : " — ready to play."}</p>
        <button className="export" disabled={cards.length < 2} onClick={download}>⬇ Export one offline HTML file</button>
        <p className="fine">Deterministic parser. No AI invents facts — the game only teaches what you pasted.</p>
      </div>
      <div className="game">
        <div className="tabs" role="tablist">{(["match", "climb", "memory"] as Mode[]).map(m => <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? "active" : ""} onClick={() => setMode(m)}>{m === "match" ? "🎯 Match" : m === "climb" ? "🧗 Climb" : "🃏 Memory"}</button>)}
          <button className="ghost" onClick={() => setSeed(s => s + 1)}>↻ Shuffle</button><button className="ghost" onClick={() => setSound(!sound)}>{sound ? "🔊" : "🔇"}</button></div>
        {cards.length < 2 ? <p className="empty">Paste at least two lines like <code>hola: hello</code> and your game appears here.</p> :
          mode === "match" ? <Match key={seed + text} cards={cards.slice(0, 8)} sound={sound} /> :
          mode === "climb" ? <Climb key={seed + text} cards={cards} sound={sound} /> :
          <Memory key={seed + text} cards={cards.slice(0, 6)} sound={sound} />}
      </div>
    </section>
    <section className="how"><div><b>1 · Paste</b><p>Word list, Q&amp;A, or bullet notes from any subject.</p></div><div><b>2 · Play</b><p>Three real game modes from the same deck, on phone or desktop.</p></div><div><b>3 · Share</b><p>One offline HTML file. No account for anyone, ever.</p></div></section>
    <footer>Scorpio Boyz Nex · Silent. Loyal. Next. · Open source MIT · Inspired by the learning-game wave — built clean-room, your notes only.</footer>
  </main>;
}
function Match({ cards, sound }: { cards: Card[]; sound: boolean }) {
  const items = useMemo(() => shuffle(cards.flatMap((c, i) => [{ t: c.term, i, k: "term" }, { t: c.def, i, k: "def" }])), [cards]);
  const [sel, setSel] = useState<number | null>(null); const [done, setDone] = useState<Set<number>>(new Set()); const [miss, setMiss] = useState(0); const [sec, setSec] = useState(0); const [msg, setMsg] = useState("Pick a card, then find its pair.");
  useEffect(() => { if (done.size === cards.length) return; const id = setInterval(() => setSec(s => s + 1), 1000); return () => clearInterval(id); }, [done, cards.length]);
  const pick = (idx: number) => { const it = items[idx]; if (done.has(it.i)) return; if (sel === null) { setSel(idx); return; } const a = items[sel]; if (a.i === it.i && a.k !== it.k) { const d = new Set(done); d.add(it.i); setDone(d); beep(true, sound); setMsg(d.size === cards.length ? `🏆 Finished in ${sec}s with ${miss} misses!` : "Correct! Keep going."); } else { setMiss(m => m + 1); beep(false, sound); setMsg("Not a pair — try again."); } setSel(null); };
  return <div><p className="hud">⏱ {sec}s · ✅ {done.size}/{cards.length} · ❌ {miss}</p><p className="msg" aria-live="polite">{msg}</p><div className="grid">{items.map((it, idx) => <button key={idx} className={`tile ${it.k} ${sel === idx ? "sel" : ""} ${done.has(it.i) ? "done" : ""}`} onClick={() => pick(idx)}>{it.t}</button>)}</div></div>;
}
function Climb({ cards, sound }: { cards: Card[]; sound: boolean }) {
  const deck = useMemo(() => shuffle(cards), [cards]); const [step, setStep] = useState(0); const [q, setQ] = useState(0); const [msg, setMsg] = useState("Answer right to climb. Wrong answer drops you!");
  const cur = deck[q % deck.length]; const opts = useMemo(() => shuffle([cur, ...shuffle(cards.filter(c => c !== cur)).slice(0, 3)]), [cur, cards]);
  const answer = (c: Card) => { if (c === cur) { const s = Math.min(step + 1, 8); setStep(s); beep(true, sound); setMsg(s === 8 ? "🏁 Summit! You climbed all 8 steps." : "Up you go!"); } else { setStep(s => Math.max(0, s - 2)); beep(false, sound); setMsg(`Ouch — that was “${cur.term}”. You drop 2 steps.`); } setQ(q + 1); };
  return <div><div className="climb">{Array.from({ length: 8 }).map((_, i) => <div key={i} className={`rung ${i < step ? "lit" : ""}`} style={{ marginLeft: `${i * 9}%` }}>{i === step - 1 || (step === 0 && i === 0) ? "🧗" : i === 7 ? "🚩" : ""}</div>).reverse()}</div><p className="msg" aria-live="polite">{msg}</p><p className="question">Which term means: <b>{cur.def}</b>?</p><div className="grid two">{opts.map((c, i) => <button key={i} className="tile term" onClick={() => answer(c)}>{c.term}</button>)}</div></div>;
}
function Memory({ cards, sound }: { cards: Card[]; sound: boolean }) {
  const items = useMemo(() => shuffle(cards.flatMap((c, i) => [{ t: c.term, i }, { t: c.def, i }])), [cards]);
  const [open, setOpen] = useState<number[]>([]); const [done, setDone] = useState<Set<number>>(new Set()); const [moves, setMoves] = useState(0);
  const flip = (idx: number) => { if (open.includes(idx) || done.has(items[idx].i) || open.length === 2) return; const o = [...open, idx]; setOpen(o); if (o.length === 2) { setMoves(m => m + 1); if (items[o[0]].i === items[o[1]].i) { const d = new Set(done); d.add(items[idx].i); setDone(d); beep(true, sound); setOpen([]); } else { beep(false, sound); setTimeout(() => setOpen([]), 900); } } };
  return <div><p className="hud">🃏 Pairs {done.size}/{cards.length} · Moves {moves}{done.size === cards.length ? " · 🏆 Perfect memory run!" : ""}</p><div className="grid">{items.map((it, idx) => { const show = open.includes(idx) || done.has(it.i); return <button key={idx} className={`tile memory ${show ? "show" : ""} ${done.has(it.i) ? "done" : ""}`} onClick={() => flip(idx)} aria-label={show ? it.t : "hidden card"}>{show ? it.t : "?"}</button>; })}</div></div>;
}
