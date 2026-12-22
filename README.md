<div align="center">

![notes-to-game](docs/hero-banner.webp)

# notes—to—game

**Paste your notes. Play them in 10 seconds.**

[![CI](https://github.com/scorpioboyznex/notes-to-game/actions/workflows/ci.yml/badge.svg)](https://github.com/scorpioboyznex/notes-to-game/actions/workflows/ci.yml)
![License: MIT](https://img.shields.io/badge/license-MIT-0ea5e9)
![No account](https://img.shields.io/badge/account-none-22d3ee)
![No upload](https://img.shields.io/badge/upload-never-22d3ee)

**[▶ Play it live](https://notes-to-game.vercel.app)** · [Mirror (GitHub Pages)](https://scorpioboyznex.github.io/notes-to-game/) · [Banner video](docs/banner-10s-480p.mp4)

</div>

![The study desk at 11pm — notes on paper, game cards on the desk](docs/qc-desktop.png)

Paste a word list or short notes. Tap once. You are playing a study game — on your phone, in your browser, with **no account, no API key, no upload, no ads**.

## Three games, one deck

| Mode | How it plays |
|---|---|
| **Match** | Pair every term with its definition against the clock |
| **Climb** | Answer right to climb 8 paper steps — wrong answer drops you |
| **Memory** | Flip-card pairs, fewest moves wins |

Plus 3 built-in sample decks (Spanish basics, Science sprint, World capitals) so the first 10 seconds work before you paste anything.

## Input formats

```text
hola: hello
Japan — Tokyo
- cell: smallest living unit of an organism
Q: What pulls masses together? A: Gravity
```

A deterministic parser turns **your own material** into cards. No AI invents facts — the game only teaches what you pasted.

## 📤 Export one offline file

One click downloads a **single self-contained HTML file** with your game inside. Send it to a class or study group; it plays offline, no account for anyone. Pasted text is escaped in the export and the file makes zero external requests.

## 🔒 Private by design

Everything runs in your browser. Notes never leave your device; the last deck is kept in localStorage only. No server, no tracking, no child data collected.

## 🚀 Run it yourself

```bash
git clone https://github.com/scorpioboyznex/notes-to-game.git && cd notes-to-game && npm install && npm run dev
```

## 🧭 Honest scope

v1 is a practice game from your own notes — not a lesson generator and not a learning-outcome guarantee. No AI question generation, no PDF import, no multiplayer, no accounts. That is the point: instant, private, never wrong about your material.

## 🙏 Inspiration & licence

Built clean-room by **Scorpio Boyz Nex** (*Silent. Loyal. Next.*), inspired by the learning-game wave around [HKUDS/Game-Anything](https://github.com/HKUDS/Game-Anything) (MIT) — no code, assets, or skills copied. Our modification: your own notes in, one tap in any browser, one offline file out.

MIT © 2026 Scorpio Boyz Nex
