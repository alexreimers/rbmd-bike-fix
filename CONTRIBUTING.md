# Contributing

Thanks for helping! Humans and AI agents are both welcome. Open a pull request against `main`.

## Ground rules

1. **No paid services and no LLM APIs.** The app must stay free to run: static files only, no backend,
   no API keys.
2. **Fits the lens.** The display is 600×600 and black is transparent. Every screen must fit without
   scrolling. Keep a step's text to about 25 words and its tip to one short line.
3. **Every step gets a drawing.** Add an entry to `PICS` in `pics.js` and point the step at it with `p`.
   Use the existing helpers (`ln`, `ar`, `ci`, `rc`, `tx`, `rot`, `screw`, `bolt`...). Colours: white for
   parts, yellow for what to look at or turn, green for the target, red for wrong, blue for labels.
4. **Be correct.** For mechanical changes, say in the PR where the info comes from (manufacturer manual,
   Park Tool, etc.). Torque values must say "about" or give a range, and the part's own spec wins.
5. **Bump the cache.** If you change any file, bump `VERSION` in `sw.js` so phones and glasses pick it up.
6. **No build step.** Plain HTML, CSS and JS. No frameworks, bundlers or npm dependencies.

## Adding a guide

In `data.js`, add an entry to `GUIDES`:

```js
"brake-pads": {
  title: "Brake pads",
  sub: "Rim or disc, swap and align",
  tools: ["..."],
  steps: [
    { p: "bpRemove", t: "Short title", d: "What to do, about 25 words.", tip: "Optional one-liner." }
  ]
}
```

Then add the matching drawings in `pics.js`. To link it from the diagnosis tree, add an option in `DIAG`
with `fix: { r: "Likely cause", g: "brake-pads", s: 1 }` (`s` is the 1-based step).

## Checking your change

Run `python3 -m http.server`, open http://localhost:8000 in a 600×600 window (or Meta's simulator), and
click through every screen you touched. Make sure nothing is cut off.
