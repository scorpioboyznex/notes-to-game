"use client";
import { useEffect, useMemo, useState } from "react";
import { parseNotes, shuffle, exportHtml, SAMPLES, Card } from "@/lib/deck";
import { motion, MotionConfig } from "motion/react";
type Mode = "match" | "climb" | "memory";
const MODES: { id: Mode; n: string; label: string }[] = [
  { id: "match", n: "01", label: "Match" },
  { id: "climb", n: "02", label: "Climb" },
  { id: "memory", n: "03", label: "Memory" },
];
const TILT = [-1.4, 0.9, -0.6, 1.5, -1.1, 0.5, 1.2, -0.8, 0.7, -1.5, 1.0, -0.4, 1.3, -0.9, 0.6, -1.2];
function beep(ok: boolean, on: boolean) { if (!on) return; try { const C = new (window.AudioContext || (window as any).webkitAudioContext)(); const o = C.createOscillator(), g = C.createGain(); o.frequency.value = ok ? 880 : 180; o.type = "sine"; g.gain.setValueAtTime(.1, C.currentTime); g.gain.exponentialRampToValueAtTime(.001, C.currentTime + .25); o.connect(g).connect(C.destination); o.start(); o.stop(C.currentTime + .25); } catch {} }
const Icon = ({ d }: { d: string }) => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
export default function Page() {
  const [text, setText] = useState(SAMPLES.spanish.text);
  const [mode, setMode] = useState<Mode>("match");
  const [seed, setSeed] = useState(1);
  const [sound, setSound] = useState(true);
  const [motionOn, setMotion] = useState(true);
  const cards = useMemo(() => parseNotes(text), [text]);
  useEffect(() => { const saved = localStorage.getItem("ntg-notes"); if (saved) setText(saved); if (matchMedia("(prefers-reduced-motion: reduce)").matches) setMotion(false); const m = new URLSearchParams(location.search).get("mode"); if (m === "climb" || m === "memory" || m === "match") setMode(m); }, []);
  useEffect(() => { localStorage.setItem("ntg-notes", text); }, [text]);
  const download = () => { const blob = new Blob([exportHtml(cards, "My study game")], { type: "text/html" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "notes-to-game.html"; a.click(); URL.revokeObjectURL(a.href); };
  return <MotionConfig reducedMotion={motionOn ? "user" : "always"}><main className={motionOn ? "" : "still"}>
    <header>
      <div className="brand">notes<span>—to—</span>game</div>
      <nav>
        <a href="#play">Play</a>
        <a href="https://github.com/scorpioboyznex/notes-to-game">GitHub</a>
        <button className="textbtn" onClick={() => setMotion(!motion)} aria-pressed={!motionOn}>{motionOn ? "Pause motion" : "Resume motion"}</button>
      </nav>
    </header>
    <section className="hero">
      <h1><span className="line">Paste your notes.</span><span className="line"><em>Play</em> them in ten seconds.</span></h1>
      <div className="hero-meta">
        <p>Your own words become three games — Match, Climb, Memory. No account, no upload: nothing leaves this device. Export one HTML file and send it to your whole class.</p>
        <a className="paste-cta" href="#notes-sheet">Paste yours</a>
        <p className="hero-note">A deterministic parser reads your lines. No AI invents facts — the game only teaches what you pasted.</p>
      </div>
    </section>
    <section className="stage" id="play">
      <div className="sheet-wrap" id="notes-sheet">
        <div className="sheet">
          <div className="tape" aria-hidden="true" />
          <label htmlFor="notes">your notes <small>one per line — term: definition · click the paper, paste over it</small></label>
          <textarea id="notes" value={text} onChange={e => setText(e.target.value)} rows={9} spellCheck={false} />
          <div className="samples"><span>Try a deck</span>{Object.entries(SAMPLES).map(([k, v]) => <button key={k} onClick={() => { setText(v.text); setSeed(s => s + 1); }}>{v.label}</button>)}</div>
          <div className="sheet-foot">
            <p className={cards.length >= 4 ? "count ok" : "count warn"}>{cards.length} cards on the desk{cards.length < 4 ? " — add at least 4 lines to play well" : ""}</p>
            <button className="export" disabled={cards.length < 2} onClick={download}><Icon d="M12 3v12m0 0 4-4m-4 4-4-4M4 21h16" /> Export one offline HTML file</button>
          </div>
        </div>
      </div>
      <div className="arena">
        <div className="tabs" role="tablist" aria-label="Game mode">
          {MODES.map(m => <button key={m.id} role="tab" aria-selected={mode === m.id} className={mode === m.id ? "tab active" : "tab"} onClick={() => setMode(m.id)}>{mode === m.id && <motion.span className="tab-bg" layoutId="tab-bg" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}<span className="tab-label"><small>{m.n}</small>{m.label}</span></button>)}
          <span className="tab-tools">
            <button className="textbtn" onClick={() => setSeed(s => s + 1)}><Icon d="M4 4v6h6M20 20v-6h-6M20 9a8 8 0 0 0-14-4L4 7M4 15a8 8 0 0 0 14 4l2-2" /> Shuffle</button>
            <button className="textbtn" onClick={() => setSound(!sound)} aria-pressed={sound} aria-label={sound ? "Sound on" : "Sound off"}><Icon d={sound ? "M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7" : "M11 5 6 9H3v6h3l5 4zM16 9l6 6M22 9l-6 6"} />{sound ? "Sound" : "Muted"}</button>
          </span>
        </div>
        {cards.length < 2 ? <p className="empty">Paste at least two lines like <code>hola: hello</code> and your game appears here.</p> :
          mode === "match" ? <Match key={seed + text} cards={cards.slice(0, 8)} sound={sound} seed={seed} /> :
          mode === "climb" ? <Climb key={seed + text} cards={cards} sound={sound} seed={seed} /> :
          <Memory key={seed + text} cards={cards.slice(0, 6)} sound={sound} seed={seed} />}
      </div>
    </section>
    <footer>
      <p className="foot-line">Paste a word list, Q&amp;A, or bullet notes — play three real game modes from the same deck, then share one offline HTML file. No account for anyone, ever.</p>
      <p className="foot-brand">Scorpio Boyz Nex · Silent. Loyal. Next. · Open source MIT · Built clean-room — your notes only.</p>
    </footer>
  </main></MotionConfig>;
}
function Hud({ items, msg }: { items: string[]; msg: string }) {
  return <div className="hudrow"><p className="hud">{items.join("  ·  ")}</p><p className="msg" aria-live="polite">{msg}</p></div>;
}
function Match({ cards, sound, seed }: { cards: Card[]; sound: boolean; seed: number }) {
  const items = useMemo(() => shuffle(cards.flatMap((c, i) => [{ t: c.term, i, k: "term" }, { t: c.def, i, k: "def" }]), seed * 7919 + cards.length), [cards, seed]);
  const [sel, setSel] = useState<number | null>(null); const [done, setDone] = useState<Set<number>>(new Set()); const [miss, setMiss] = useState(0); const [sec, setSec] = useState(0); const [wrong, setWrong] = useState<number[]>([]); const [msg, setMsg] = useState("Pick a card, then find its pair.");
  useEffect(() => { if (done.size === cards.length) return; const id = setInterval(() => setSec(s => s + 1), 1000); return () => clearInterval(id); }, [done, cards.length]);
  const pick = (idx: number) => { const it = items[idx]; if (done.has(it.i) || wrong.length) return; if (sel === null) { setSel(idx); return; } if (sel === idx) { setSel(null); return; } const a = items[sel]; if (a.i === it.i && a.k !== it.k) { const d = new Set(done); d.add(it.i); setDone(d); beep(true, sound); setMsg(d.size === cards.length ? `Finished in ${sec}s, ${miss} misses. The desk is yours.` : "Correct. Keep going."); setSel(null); } else { setMiss(m => m + 1); beep(false, sound); setMsg("Not a pair — try again."); setWrong([sel, idx]); setTimeout(() => { setWrong([]); setSel(null); }, 450); } };
  const clock = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
  return <div><Hud items={[`TIME ${clock}`, `PAIRS ${done.size}/${cards.length}`, `MISSES ${miss}`]} msg={msg} />
    <div className="grid">{items.map((it, idx) => <button key={idx} style={{ "--r": `${TILT[idx % TILT.length]}deg`, "--d": `${idx * 40}ms` } as React.CSSProperties} className={`card ${it.k} ${sel === idx ? "sel" : ""} ${done.has(it.i) ? "done" : ""} ${wrong.includes(idx) ? "wrong" : ""}`} onClick={() => pick(idx)}><span className="idx">{String(idx+1).padStart(2,"0")}</span>{it.t}{done.has(it.i) && <span className="tick" aria-hidden="true">✓</span>}</button>)}</div></div>;
}
function Climb({ cards, sound, seed }: { cards: Card[]; sound: boolean; seed: number }) {
  const deck = useMemo(() => shuffle(cards, seed * 104729 + 3), [cards, seed]); const [step, setStep] = useState(0); const [q, setQ] = useState(0); const [msg, setMsg] = useState("Answer right to climb. A wrong answer drops you two steps.");
  const cur = deck[q % deck.length]; const opts = useMemo(() => shuffle([cur, ...shuffle(cards.filter(c => c !== cur), seed + q * 31).slice(0, 3)], seed + q * 57), [cur, cards, seed, q]);
  const answer = (c: Card) => { if (c === cur) { const s = Math.min(step + 1, 8); setStep(s); beep(true, sound); setMsg(s === 8 ? "Summit. All eight steps, on your own notes." : "Up you go."); } else { setStep(s => Math.max(0, s - 2)); beep(false, sound); setMsg(`That one was “${cur.term}”. Down two steps.`); } setQ(q + 1); };
  return <div><Hud items={[`STEP ${step}/8`]} msg={msg} />
    <div className="stairs" aria-hidden="true">{Array.from({ length: 8 }).map((_, i) => <div key={i} className={`step ${i < step ? "lit" : ""} ${i === step - 1 || (step === 0 && i === 0) ? "here" : ""}`} style={{ height: `${18 + i * 11}%` }}><span>{i + 1}</span>{i === 7 && <span className="summit">summit</span>}{(i === step - 1 || (step === 0 && i === 0)) && <motion.span className="climber" layoutId="climber" transition={{ type: "spring", stiffness: 300, damping: 24 }} />}</div>)}</div>
    <p className="question">Which term means <em>{cur.def}</em>?</p>
    <div className="grid two">{opts.map((c, i) => <button key={q + "-" + i} style={{ "--r": `${TILT[i]}deg`, "--d": `${i * 40}ms` } as React.CSSProperties} className="card term" onClick={() => answer(c)}>{c.term}</button>)}</div></div>;
}
function Memory({ cards, sound, seed }: { cards: Card[]; sound: boolean; seed: number }) {
  const items = useMemo(() => shuffle(cards.flatMap((c, i) => [{ t: c.term, i }, { t: c.def, i }]), seed * 15485863 + 7), [cards, seed]);
  const [open, setOpen] = useState<number[]>([]); const [done, setDone] = useState<Set<number>>(new Set()); const [moves, setMoves] = useState(0);
  const flip = (idx: number) => { if (open.includes(idx) || done.has(items[idx].i) || open.length === 2) return; const o = [...open, idx]; setOpen(o); if (o.length === 2) { setMoves(m => m + 1); if (items[o[0]].i === items[o[1]].i) { const d = new Set(done); d.add(items[idx].i); setDone(d); beep(true, sound); setOpen([]); } else { beep(false, sound); setTimeout(() => setOpen([]), 900); } } };
  return <div><Hud items={[`PAIRS ${done.size}/${cards.length}`, `MOVES ${moves}`]} msg={done.size === cards.length ? "Perfect memory run." : "Flip two cards. Find the pairs."} />
    <div className="grid">{items.map((it, idx) => { const show = open.includes(idx) || done.has(it.i); return <button key={idx} style={{ "--r": `${TILT[idx % TILT.length]}deg`, "--d": `${idx * 40}ms` } as React.CSSProperties} className={`flip ${show ? "show" : ""} ${done.has(it.i) ? "done" : ""}`} onClick={() => flip(idx)} aria-label={show ? it.t : "hidden card"}><span className="flip-in"><span className="face back">n—g</span><span className="face front">{it.t}</span></span></button>; })}</div></div>;
}
