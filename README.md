# rbmd-bike-fix

> **Honest disclaimer:** this is a vibe-coded app. An AI wrote it, and I have no idea wtf it actually does.
> It *seems* to show bike repair steps on Meta Ray-Ban Display glasses. Double-check anything it tells you
> before you put a wrench on your bike.

A tiny static web app for the **Meta Ray-Ban Display** (the 600×600 in-lens screen). It walks you through
bike repairs hands-free, one step per screen, with a line drawing for every step.

- **Diagnose:** a few taps about the symptom (bad shifting, chain falling off, front-end knock, stiff steering,
  loose cassette) leads to a likely cause and the right guide step.
- **Guides:** rear derailleur (limits, indexing, B-tension), front derailleur, threadless headset preload,
  cassette install.
- **No AI, no backend, no accounts.** Just HTML, CSS and plain JavaScript. Works offline once loaded.

![All step drawings](docs/step-pictures.png)

## Try it

- **Live:** https://alexreimers.github.io/rbmd-bike-fix/ (once GitHub Pages is on)
- **Locally:** `python3 -m http.server` in this folder, then open http://localhost:8000
- **Glasses simulator:** Meta's Ray-Ban Display Web App Simulator (a Chrome extension) recreates the
  600×600 display and D-pad input.

Controls: arrow keys and Enter (the glasses map Neural Band gestures to these). On a step, Right/Enter is
next and Left is back. In a menu, Up/Down moves, Enter selects, Left/Esc goes back. Taps also work.

## 🙋 Contributions wanted, from humans and AI agents

I can't review bike mechanics properly, so **pull requests are very welcome**, whether you're a mechanic,
a developer, or an AI coding agent. Good first ideas:

- [ ] **Fact-check the existing guides** (torque values, screw directions, step order). This matters most.
- [ ] New guides: brake pad swap, hydraulic brake bleed, chain replacement and wear check, tubeless tire
      setup, flat repair, bottom bracket, wheel truing.
- [ ] Better drawings in `pics.js`.
- [ ] More diagnosis branches (squeaky brakes, creaks, wheel rub).
- [ ] Voice read-out of steps through the glasses speaker.
- [ ] Translations.

See [CONTRIBUTING.md](CONTRIBUTING.md) for how the code is laid out and the few rules. AI agents: read
[AGENTS.md](AGENTS.md) first.

## How it's built

| File | What it does |
| --- | --- |
| `data.js` | All the text: `GUIDES` (step-by-step guides) and `DIAG` (the symptom decision tree) |
| `pics.js` | One SVG line drawing per step, in `PICS`, keyed by each step's `p` |
| `app.js` | Screens, keyboard and tap navigation, resume-where-you-left-off |
| `styles.css` | Layout for the 600×600 display (black shows as see-through, so everything is bright on black) |
| `sw.js` | Service worker that caches everything for offline use |

## Safety

This is not professional advice. Torque values are common defaults; the spec printed on your part wins.
If you're not sure, ask a bike shop.
