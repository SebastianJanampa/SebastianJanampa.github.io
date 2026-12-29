// Small behaviours shared by every page. The site is readable without them.
(() => {
  const all = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const say = (text) => { document.getElementById("say").textContent = text; }; // spoken by screen readers, not shown

  // Where the browser can animate --x itself, the divider is one moving value: the line cannot leave the edge of the drawing
  try {
    CSS.registerProperty({ name: "--x", syntax: "<percentage>", inherits: true, initialValue: "0%" });
    root.classList.add("one");
  } catch (e) { /* an older browser: the line and the drawing each keep their own transition */ }

  // Light and dark
  document.querySelector(".theme").addEventListener("click", () => {
    const now = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    root.dataset.theme = now === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* private mode */ }
  });

  // Topic filter. The address remembers the choice (/projects/#line-detection), so project pages can link to it.
  const chips = all("[data-filter]"), cards = all(".card");
  const filter = (topic) => {
    const chip = chips.find((c) => c.dataset.filter === topic) || chips[0];
    chips.forEach((c) => c.setAttribute("aria-pressed", c === chip));
    // On a phone the row of topics scrolls sideways: bring the chosen one to the middle of the row. The page stays put.
    const row = chip.parentElement, a = chip.getBoundingClientRect(), b = row.getBoundingClientRect();
    row.scrollBy({ left: a.left - b.left - (b.width - a.width) / 2 });
    cards.forEach((c) => { c.hidden = chip !== chips[0] && c.dataset.topic !== chip.dataset.filter; });
    return cards.filter((c) => !c.hidden).length;
  };
  chips.forEach((c) => c.addEventListener("click", () => {
    const topic = c.getAttribute("aria-pressed") === "true" ? "all" : c.dataset.filter; // a second press clears the filter
    const n = filter(topic);
    say(n === 1 ? "1 project shown" : `${n} projects shown`);
    history.replaceState(null, "", topic === "all" ? location.pathname : "#" + topic);
  }));
  // Only an address that names a topic is a filter. #main and #publications are ordinary places on the page.
  const fromAddress = () => {
    const topic = location.hash.slice(1);
    if (!topic) filter("all");
    else if (chips.some((c) => c.dataset.filter === topic)) filter(topic);
  };
  if (chips.length) {
    if (location.hash) fromAddress();
    addEventListener("hashchange", fromAddress);
  }

  // Project pictures in the list: Input and Output wipe between the photo and what the model found
  all(".io").forEach((io) => io.addEventListener("click", (e) => {
    const chosen = e.target.closest("button");
    if (!chosen) return;
    all("button", io).forEach((b) => b.setAttribute("aria-pressed", b === chosen));
    io.previousElementSibling.style.setProperty("--x", chosen === io.lastElementChild ? "0%" : "100%");
  }));

  // Until the photos of a picture have arrived, what is drawn over it stays hidden, and so does its Input and Output switch
  all(".ba").forEach((ba) => {
    const due = new Set(all(":scope > img", ba).filter((img) => !img.complete)); // the photo, and the output where that is a photo too
    if (!due.size) return;
    ba.classList.add("wait");
    due.forEach((img) => {
      const arrived = () => { if (due.delete(img) && !due.size) ba.classList.remove("wait"); };
      img.addEventListener("load", arrived, { once: true });
      img.addEventListener("error", arrived, { once: true });
    });
  });

  // Input against output on a project page. Left of the divider is the photo, right of it the model output.
  // A range input over each picture gives keyboard and screen-reader control; mouse and finger are handled here.
  all(".demos").forEach((stage) => {
    const demos = all(".demo", stage), ranges = all("input", stage), thumbs = all(".thumbs button", stage);
    let x = 50; // where the divider stands, from 0 (all output) to 100 (all input)
    const set = (to) => {
      x = Math.round(Math.max(0, Math.min(100, to)) * 10) / 10;
      stage.style.setProperty("--x", x + "%");
      ranges.forEach((r) => {
        r.value = Math.min(Math.max(x, x > 0 ? 5 : 0), x < 100 ? 95 : 100); // steps of 5; it says "at the end" only when the divider is there, so the keys can always reach both ends
        r.setAttribute("aria-valuetext", `${Math.round(x)}% input, ${100 - Math.round(x)}% output`);
      });
    };
    set(x);
    ranges.forEach((r) => {
      r.addEventListener("input", () => set(+r.value));
      r.addEventListener("keydown", (e) => {
        stage.classList.remove("pointer"); // the keyboard is in use: show the focus ring
        // An arrow key goes to the next multiple of 5 from where the divider stands, which after a drag is not where the range input is
        const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        if (!d || e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        set(d > 0 ? Math.floor(x / 5) * 5 + 5 : Math.ceil(x / 5) * 5 - 5);
      });
      r.addEventListener("blur", () => { if (document.hasFocus()) stage.classList.remove("pointer"); }); // not when it is the window that loses focus
    });

    demos.forEach((demo) => {
      const ba = demo.querySelector(".ba");
      let held = null, // the pointer that is down on the picture
        tap = null;    // where a finger tapped, until the browser confirms that it was a tap
      const at = (e) => { // the divider position that puts it under the pointer, keeping the grip
        const box = ba.getBoundingClientRect();
        // At both ends the handle is drawn inside the edge: taken there, the line catches up with it over the first pixels of travel
        const s = Math.sign(held.slack), back = s * Math.min(Math.abs(held.slack), Math.max(0, (e.clientX - held.x) * s));
        return ((e.clientX + held.grip + back - box.left) / box.width) * 100;
      };
      const drop = () => {
        held = null;
        stage.classList.remove("drag", "held");
        stage.style.removeProperty("--glide");
      };
      ba.addEventListener("pointerdown", (e) => {
        if (e.button) return;
        tap = null;
        if (held && held.id !== e.pointerId) return drop(); // a second finger: a pinch, not the slider
        const box = ba.getBoundingClientRect(), bar = box.left + (x / 100) * box.width;
        const knob = Math.max(box.left + 22, Math.min(box.right - 22, bar)); // the handle is drawn whole at both ends
        const label = e.target.closest(".side"); // a press on the visible part of "Input" or "Output" shows that side
        const handle = !label && (Math.abs(e.clientX - bar) <= 24 || Math.abs(e.clientX - knob) <= 22); // took hold of the divider: it must not jump
        held = {
          id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === "touch", moved: false,
          handle, grip: handle ? bar - e.clientX : 0,
          slack: handle && Math.abs(e.clientX - knob) < Math.abs(e.clientX - bar) ? knob - bar : 0, // took the handle where it is drawn inside the edge
          to: label ? (label.classList.contains("in") ? 100 : 0) : null,
          from: handle ? -Infinity : e.timeStamp, // when the divider set off towards the pointer
        };
        ba.setPointerCapture(e.pointerId);
        stage.classList.add("held");
        if (held.touch) return; // a finger may be about to scroll the page: wait for it to move sideways or lift
        e.preventDefault();
        stage.classList.add("pointer"); // focus is moved for a mouse: no focus ring
        ba.querySelector("input").focus({ preventScroll: true }); // so the arrow keys work straight after a click
        if (!handle && !label) set(at(e)); // a press elsewhere on the picture: the divider glides there; a label acts on release
      });
      ba.addEventListener("pointermove", (e) => {
        if (!held || held.id !== e.pointerId) return;
        if (!held.touch && !e.buttons) return drop(); // the release was missed, for example outside the window
        const dx = Math.abs(e.clientX - held.x), dy = Math.abs(e.clientY - held.y);
        if (!held.moved) {
          // A finger that sets off up or down is scrolling the page, not moving the divider
          const slop = held.to === null ? 0 : 6; // on a label an unsteady press is still a press
          if (held.touch ? dx < 6 + slop || dx <= dy : dx + dy < 2 + slop) return;
          held.moved = true;
          if ((held.touch || held.to !== null) && !held.handle) held.from = e.timeStamp; // under a finger, or from a label, the divider only sets off now
        }
        // The handle sticks to the pointer at once. From elsewhere the divider has a quarter of a second to reach the
        // pointer, and every move uses only what is left of it: it arrives without a jump and then sticks.
        const left = Math.max(0, 250 - (e.timeStamp - held.from));
        stage.style.setProperty("--glide", left + "ms");
        stage.classList.toggle("drag", !left);
        set(at(e));
      });
      ba.addEventListener("pointerup", (e) => {
        // A tap with a finger is remembered here and acted on when the browser calls it a click,
        // which it does not when the tap only stopped the page from scrolling
        if (!held || held.id !== e.pointerId || held.moved) return;
        const near = held.to === null ? 8 : 14;
        if (!held.touch) { if (held.to !== null) set(held.to); } // the mouse was released on a label
        else if (Math.abs(e.clientX - held.x) < near && Math.abs(e.clientY - held.y) < near) tap = held.to ?? at(e);
      });
      ba.addEventListener("click", () => {
        if (tap !== null) set(tap);
        tap = null;
      });
      for (const end of ["pointerup", "pointercancel"]) ba.addEventListener(end, (e) => {
        if (held && held.id === e.pointerId) drop();
      });
    });

    // Example photos: one press puts another photo on the stage; the divider stays where it is
    thumbs.forEach((b, i) => b.addEventListener("click", () => {
      demos.forEach((d, j) => d.classList.toggle("on", i === j));
      thumbs.forEach((t, j) => t.setAttribute("aria-pressed", i === j));
    }));
  });

  // Copy BibTeX or an install command, print the CV
  all("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    const code = b.parentElement.querySelector("pre, code");
    b.dataset.label ??= b.textContent;
    b.style.minWidth ||= b.offsetWidth + "px"; // the button keeps its width while its label changes
    try { await navigator.clipboard.writeText(code.textContent.trim()); b.textContent = "Copied"; }
    catch (e) { getSelection().selectAllChildren(code); b.textContent = "Selected"; } // the browser refused: the text is ready to copy by hand
    say(b.textContent);
    clearTimeout(b.timer);
    b.timer = setTimeout(() => { b.textContent = b.dataset.label; say(""); }, 2000);
  }));
  all("[data-print]").forEach((b) => b.addEventListener("click", () => print()));

  // Current GitHub stars. The number in the page is the fallback.
  const stars = all("[data-repo]");
  if (stars.length) (async () => {
    try {
      let map = JSON.parse(sessionStorage.getItem("stars") || "null");
      if (!map) {
        const r = await fetch("https://api.github.com/users/SebastianJanampa/repos?per_page=100");
        if (!r.ok) return;
        map = Object.fromEntries((await r.json()).map((x) => [x.name, x.stargazers_count]));
        sessionStorage.setItem("stars", JSON.stringify(map));
      }
      stars.forEach((s) => { if (map[s.dataset.repo] !== undefined) s.querySelector("b").textContent = map[s.dataset.repo]; });
    } catch (e) { /* offline or rate limited: keep the fallback */ }
  })();
})();
