// Bike repair content: step-by-step guides and a symptom decision tree.
// Static data only, no network or AI needed.
// Torque figures are common defaults. The spec printed on a part always wins.

const GUIDES = {
  "rear-derailleur": {
    title: "Rear derailleur",
    sub: "Limits, indexing, B-tension",
    tools: ["2.5 / 3 mm hex or #1 Phillips", "5 mm hex (cable clamp)", "Bike stand or a helper"],
    steps: [
      { p: "rdSetup", t: "Set up", d: "Put the bike in a stand. Shift to the big front ring and the smallest rear cog.", tip: "You need to turn the cranks freely while you work." },
      { p: "rdHanger", t: "Check the hanger", d: "Look from behind. The derailleur cage should hang straight below the cogs, not tilted in.", tip: "A bent hanger ruins indexing. Fix it before going on." },
      { p: "rdSlack", t: "Slacken the cable", d: "Shift to the smallest cog, then loosen the cable clamp bolt so the derailleur moves freely.", tip: "Skip this if shifting only needs a small tweak: go to step 7." },
      { p: "rdH", t: "H limit screw", d: "Turn the H screw until the top jockey wheel lines up exactly under the smallest cog.", tip: "Clockwise moves it inward. Chain should not rattle or drop off." },
      { p: "rdClamp", t: "Re-clamp cable", d: "Screw the barrel adjuster fully in, then back 1 turn. Pull the cable snug and tighten the clamp.", tip: "Clamp torque about 5-7 Nm." },
      { p: "rdL", t: "L limit screw", d: "Push the derailleur in by hand to the biggest cog. Set the L screw so it stops right under it.", tip: "Too far in sends the chain into the spokes. Err on the safe side." },
      { p: "rdIndex1", t: "Index: shift up one", d: "Shift from smallest to second cog while pedaling. Slow or no move? Turn the barrel adjuster out (counter-clockwise).", tip: "A quarter turn at a time." },
      { p: "rdIndex2", t: "Index: fine tune", d: "If it jumps two cogs or chatters, turn the barrel adjuster in (clockwise).", tip: "Hesitates going bigger: more tension. Overshoots: less." },
      { p: "rdAll", t: "Run all gears", d: "Shift through every cog both ways. Shifts should be quick and quiet.", tip: "Noise in the middle cogs only? A quarter turn more tension." },
      { p: "rdB", t: "B-tension", d: "On the biggest cog, set the B screw so the top jockey wheel sits about 5-6 mm below the cog teeth.", tip: "Too close and it clatters. Too far and shifts feel slow." },
      { p: "rdTest", t: "Test ride", d: "Ride and shift under light load. Re-check after the first ride: new cables stretch.", tip: "Done." }
    ]
  },

  "front-derailleur": {
    title: "Front derailleur",
    sub: "Height, angle, limits",
    tools: ["2.5 / 3 mm hex or #1 Phillips", "5 mm hex"],
    steps: [
      { p: "fdHeight", t: "Height", d: "Outer cage plate should clear the big ring's teeth by 1-3 mm.", tip: "Loosen the clamp bolt to slide it up or down." },
      { p: "fdAngle", t: "Angle", d: "The outer cage plate should run parallel to the chainrings, seen from above.", tip: "Tighten the clamp bolt, about 5 Nm." },
      { p: "fdLow", t: "Low limit", d: "Shift to small ring and biggest rear cog. Set the L screw so the inner plate just clears the chain.", tip: "Clockwise moves the cage outward." },
      { p: "fdCable", t: "Cable", d: "Pull the cable snug and clamp it, about 5-6 Nm. No slack, no tension pulling the cage.", tip: "" },
      { p: "fdUp", t: "Shift up", d: "Shift to the big ring. Slow to climb? Add cable tension with the barrel adjuster.", tip: "" },
      { p: "fdHigh", t: "High limit", d: "On big ring and smallest cog, set the H screw so the outer plate just clears the chain.", tip: "Too loose and the chain drops off the outside." },
      { p: "fdTest", t: "Trim and test", d: "Run every gear. Light rub in cross-gears is fine if your shifter has a trim click.", tip: "Done." }
    ]
  },

  "headset": {
    title: "Headset preload",
    sub: "Threadless, adjust and tighten",
    tools: ["5 mm hex (top cap)", "4 or 5 mm hex (stem bolts)", "Torque wrench"],
    steps: [
      { p: "hsPlay", t: "Check for play", d: "Hold the front brake and rock the bike back and forth. A knock or clunk means it's loose.", tip: "Feel with fingers around the top cup while rocking." },
      { p: "hsBind", t: "Check binding", d: "Lift the front wheel and turn the bars. They should swing freely, no notches.", tip: "Notchy even when loose? Bearings are worn. Replace them." },
      { p: "hsLoosen", t: "Loosen stem", d: "Loosen the stem's side pinch bolts a couple of turns each.", tip: "Never adjust preload with the stem bolts tight." },
      { p: "hsGap", t: "Check the gap", d: "Steerer top must sit 2-3 mm below the top of the stem or spacer. Otherwise the cap can't preload.", tip: "No gap? Add a 2-5 mm spacer above the stem." },
      { p: "hsPreload", t: "Preload", d: "Tighten the top cap bolt a quarter turn at a time until the knock is gone.", tip: "Only snug, about 1-2 Nm. It sets preload, it doesn't hold anything." },
      { p: "hsRecheck", t: "Re-check", d: "Rock again with the front brake on, then turn the bars. No play, no drag.", tip: "Drag means too tight: back off a little." },
      { p: "hsAlign", t: "Align the stem", d: "Straddle the front wheel and line the stem up with the tire.", tip: "" },
      { p: "hsTighten", t: "Tighten stem", d: "Tighten the pinch bolts evenly, alternating, to the stem's spec.", tip: "Usually 5-6 Nm. Carbon steerer: use the printed torque." },
      { p: "hsFinal", t: "Final check", d: "Rock test one last time and check bars won't twist against the wheel.", tip: "Done." }
    ]
  },

  "cassette": {
    title: "Install a cassette",
    sub: "Shimano / SRAM HG freehub",
    tools: ["Cassette lockring tool", "Chain whip", "Large wrench", "Torque wrench", "Grease"],
    steps: [
      { p: "csWheel", t: "Remove wheel", d: "Shift to the smallest cog, open the axle and take the rear wheel out.", tip: "" },
      { p: "csLock", t: "Remove old lockring", d: "Chain whip on a big cog, lockring tool in the lockring. Turn the tool counter-clockwise.", tip: "Expect a loud crack. That's normal." },
      { p: "csClean", t: "Clean freehub", d: "Slide the old cassette off. Wipe the splines clean and add a thin film of grease.", tip: "Check for deep notches: they can cause creaks." },
      { p: "csSpacer", t: "Check spacer", d: "11-speed road cassettes on 11-speed MTB hubs need a 1.85 mm spacer behind the cassette.", tip: "12-speed and 8-10 speed: follow the cassette's instructions." },
      { p: "csSpline", t: "Find the wide spline", d: "Every cog has one wider spline. Line it up with the wide groove on the freehub.", tip: "Only fits one way. Don't force it." },
      { p: "csSlide", t: "Slide cogs on", d: "Slide on cogs and spacers in order, biggest first. Keep the logos facing out.", tip: "Loose cogs keep their spacers in between." },
      { p: "csRing", t: "Lockring", d: "Thread the lockring on by hand, clockwise. It should start smooth with no grinding.", tip: "Cross-threading here is easy. Go slow." },
      { p: "csTorque", t: "Torque", d: "Tighten with the lockring tool to about 40 Nm (Shimano range 30-50).", tip: "The ridges click as it seats. No chain whip needed." },
      { p: "csRefit", t: "Reinstall wheel", d: "Put the wheel back in, chain on smallest cog, and close the axle.", tip: "" },
      { p: "csShift", t: "Check shifting", d: "Run through all gears. Any noise? Do the rear derailleur indexing guide.", tip: "Done." }
    ]
  }
};

// Decision tree. Each node is a question with options.
// An option leads to another node ("go") or to a result ("fix").
// A fix can point at a guide and a step number (1-based).
const DIAG = {
  start: {
    q: "What's wrong?",
    opts: [
      { a: "Shifting is bad", go: "shift" },
      { a: "Chain falls off", go: "drop" },
      { a: "Front end knocks", go: "knock" },
      { a: "Steering feels off", go: "steer" },
      { a: "Cassette is loose", fix: { r: "Lockring is loose or cassette is mis-installed.", g: "cassette", s: 7 } }
    ]
  },
  shift: {
    q: "Which derailleur?",
    opts: [
      { a: "Rear", go: "rearShift" },
      { a: "Front", go: "frontShift" }
    ]
  },
  rearShift: {
    q: "What happens?",
    opts: [
      { a: "Slow to bigger cogs", fix: { r: "Too little cable tension. Turn barrel adjuster out.", g: "rear-derailleur", s: 7 } },
      { a: "Slow to smaller cogs", fix: { r: "Too much tension, or sticky cable housing.", g: "rear-derailleur", s: 8 } },
      { a: "Skips or chatters", go: "skip" },
      { a: "Won't reach end cog", fix: { r: "Limit screw is too tight.", g: "rear-derailleur", s: 4 } },
      { a: "Clatters on big cog", fix: { r: "B-tension too low. Jockey wheel hits cog.", g: "rear-derailleur", s: 10 } }
    ]
  },
  skip: {
    q: "When does it skip?",
    opts: [
      { a: "Some gears, no load", fix: { r: "Indexing off. Fine tune the barrel adjuster.", g: "rear-derailleur", s: 8 } },
      { a: "Under hard pedaling", fix: { r: "Likely a worn chain or cassette. Check chain wear. New cassette? See guide.", g: "cassette", s: 1 } },
      { a: "After a crash", fix: { r: "Bent hanger likely. Check it first.", g: "rear-derailleur", s: 2 } }
    ]
  },
  frontShift: {
    q: "What happens?",
    opts: [
      { a: "Slow to big ring", fix: { r: "Add cable tension, or check height.", g: "front-derailleur", s: 5 } },
      { a: "Chain rubs cage", fix: { r: "Limit or trim set wrong.", g: "front-derailleur", s: 3 } },
      { a: "Won't drop to small", fix: { r: "Low limit too tight or too much cable tension.", g: "front-derailleur", s: 3 } }
    ]
  },
  drop: {
    q: "Where does it fall?",
    opts: [
      { a: "Rear, into spokes", fix: { r: "Rear L limit too loose. Fix now, it's dangerous.", g: "rear-derailleur", s: 6 } },
      { a: "Rear, off small cog", fix: { r: "Rear H limit too loose.", g: "rear-derailleur", s: 4 } },
      { a: "Front, outside", fix: { r: "Front H limit too loose.", g: "front-derailleur", s: 6 } },
      { a: "Front, inside", fix: { r: "Front L limit too loose.", g: "front-derailleur", s: 3 } }
    ]
  },
  knock: {
    q: "Brake on, rock bike. Clunk?",
    opts: [
      { a: "Yes, at the headset", fix: { r: "Headset is loose. Adjust preload.", g: "headset", s: 1 } },
      { a: "No, at the fork", fix: { r: "Check fork, axle and brake mounts. Not the headset." } }
    ]
  },
  steer: {
    q: "How does it feel?",
    opts: [
      { a: "Stiff or slow", fix: { r: "Preload too tight. Back off the top cap.", g: "headset", s: 3 } },
      { a: "Clicks to center", fix: { r: "Worn or pitted bearings. Replace them, then set preload.", g: "headset", s: 2 } },
      { a: "Bars twist off-line", fix: { r: "Stem misaligned or bolts loose.", g: "headset", s: 7 } }
    ]
  }
};
