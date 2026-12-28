// Small behaviours shared by every page. The site is readable without them.
(() => {
  const all = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;

  // Light and dark
  document.querySelector(".theme").addEventListener("click", () => {
    const now = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    root.dataset.theme = now === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* private mode */ }
  });

  // Detections draw themselves when a card comes into view, and again on hover
  const cards = all(".draws");
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("drawn"); seen.unobserve(e.target); }
  }), { threshold: 0.35 });
  cards.forEach((c) => {
    seen.observe(c);
    c.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      c.classList.remove("drawn");
      c.getBoundingClientRect(); // restart the transition
      c.classList.add("drawn");
    });
  });

  // Topic filter
  const chips = all("[data-filter]");
  chips.forEach((b) => b.addEventListener("click", () => {
    chips.forEach((x) => x.setAttribute("aria-pressed", x === b));
    all(".card").forEach((c) => { c.hidden = b.dataset.filter !== "all" && c.dataset.topic !== b.dataset.filter; });
  }));

  // Before and after slider
  all(".ba").forEach((ba) => ba.querySelector("input").addEventListener("input", (e) => ba.style.setProperty("--x", e.target.value + "%")));

  // Copy BibTeX, print CV
  all("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
    const pre = b.parentElement.querySelector("pre");
    try { await navigator.clipboard.writeText(pre.textContent); b.textContent = "Copied"; }
    catch (e) { getSelection().selectAllChildren(pre); b.textContent = "Press Ctrl+C to copy"; }
    setTimeout(() => { b.textContent = "Copy BibTeX"; }, 2000);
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
