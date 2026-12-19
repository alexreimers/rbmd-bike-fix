// Screen state machine for the lens. Input: arrow keys + Enter
// (the glasses map Neural Band gestures to these), plus taps for phone testing.
{
  const lens = document.getElementById("lens");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Each screen: {type, ...}. history lets Back return to the previous screen.
  let screen = { type: "home" }, sel = 0, history = [];

  function go(next) { history.push({ screen, sel }); screen = next; sel = 0; render(); }
  function back() { if (!history.length) return; ({ screen, sel } = history.pop()); render(); }
  function home() { history = []; screen = { type: "home" }; sel = 0; render(); }

  // Menu items for list screens: [{label, small, act}]
  function items() {
    if (screen.type === "home") return [
      { label: "Diagnose a problem", small: "Answer a few questions", act: () => go({ type: "q", id: "start" }) },
      ...Object.entries(GUIDES).map(([id, g]) => ({ label: g.title, small: g.sub, act: () => go({ type: "tools", id }) }))
    ];
    if (screen.type === "q") return DIAG[screen.id].opts.map(o => ({
      label: o.a, act: () => go(o.go ? { type: "q", id: o.go } : { type: "fix", fix: o.fix })
    }));
    if (screen.type === "fix") {
      const f = screen.fix;
      return [
        ...(f.g ? [{ label: "Open guide", small: GUIDES[f.g].title + (f.s > 1 ? ", step " + f.s : ""), act: () => go({ type: "step", id: f.g, i: (f.s || 1) - 1 }) }] : []),
        { label: "Start over", act: home }
      ];
    }
    if (screen.type === "tools") return [{ label: "Start", act: () => go({ type: "step", id: screen.id, i: 0 }) }];
    return [];
  }

  function list(arr) {
    return `<ul class="list">${arr.map((it, i) =>
      `<li><button data-i="${i}" class="${i === sel ? "on" : ""}">${esc(it.label)}${it.small ? `<small>${esc(it.small)}</small>` : ""}</button></li>`).join("")}</ul>`;
  }

  function render() {
    const s = screen;
    let html = "";
    if (s.type === "home") html = `<h1>Bike fix</h1><h2>What do you need?</h2>${list(items())}`;
    else if (s.type === "q") html = `<h2>Diagnose</h2><h1>${esc(DIAG[s.id].q)}</h1><div style="height:14px"></div>${list(items())}`;
    else if (s.type === "fix") {
      const f = s.fix, pic = f.g ? PICS[GUIDES[f.g].steps[(f.s || 1) - 1].p] || "" : "";
      html = `<h2>Likely cause</h2><div class="fix"><p>${esc(f.r)}</p>${pic}</div><div style="margin-top:auto">${list(items())}</div>`;
    }
    else if (s.type === "tools") {
      const g = GUIDES[s.id];
      html = `<h2>${esc(g.title)}: tools</h2><ul class="tools">${g.tools.map(t => `<li>${esc(t)}</li>`).join("")}</ul><div style="margin-top:auto">${list(items())}</div>`;
    } else if (s.type === "step") {
      const g = GUIDES[s.id], st = g.steps[s.i], n = g.steps.length;
      html = `<div class="bar"><span>${esc(g.title)}</span><span>${s.i + 1} / ${n}</span></div>
        <div class="prog"><i style="width:${((s.i + 1) / n) * 100}%"></i></div>
        <div class="step"><h1>${esc(st.t)}</h1>${PICS[st.p] || ""}<p>${esc(st.d)}</p>${st.tip ? `<p class="tip">${esc(st.tip)}</p>` : ""}</div>
        <div class="nav"><button data-nav="prev">&larr; ${s.i ? "Back" : "Exit"}</button><button data-nav="next">${s.i + 1 < n ? "Next" : "Finish"} &rarr;</button></div>`;
    }
    lens.innerHTML = html;
    try { localStorage.setItem("bikefix", JSON.stringify({ screen, history })); } catch (e) {}
  }

  function stepMove(d) {
    const n = GUIDES[screen.id].steps.length, i = screen.i + d;
    if (i < 0) return back();
    if (i >= n) return home();
    screen = { ...screen, i }; render();
  }

  addEventListener("keydown", e => {
    const k = e.key;
    if (screen.type === "step") {
      if (k === "ArrowRight" || k === "ArrowDown" || k === "Enter" || k === " ") stepMove(1);
      else if (k === "ArrowLeft" || k === "ArrowUp") stepMove(-1);
      else if (k === "Escape" || k === "Backspace") back();
      else return;
    } else {
      const arr = items();
      if (k === "ArrowDown") sel = (sel + 1) % arr.length;
      else if (k === "ArrowUp") sel = (sel - 1 + arr.length) % arr.length;
      else if (k === "Enter" || k === " " || k === "ArrowRight") return e.preventDefault(), arr[sel]?.act();
      else if (k === "ArrowLeft" || k === "Escape" || k === "Backspace") back();
      else return;
      render();
    }
    e.preventDefault();
  });

  lens.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.nav) return stepMove(b.dataset.nav === "next" ? 1 : -1);
    sel = +b.dataset.i; items()[sel]?.act();
  });

  // Resume where the user left off (handy when the glasses sleep mid-repair).
  try {
    const saved = JSON.parse(localStorage.getItem("bikefix"));
    if (saved?.screen) { screen = saved.screen; history = saved.history || []; }
  } catch (e) {}
  render();

  // Offline: cache everything so guides work in a garage with no signal.
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
}
