(async () => {
  // Run on https://wiki.harmoniaidle.com/grounds/ . Reads ground pages (items, rarity, monsters with health)
  // and item pages (which monsters drop each item), then downloads data.json.
  const TIERS = ["Always", "Very common", "Common", "Uncommon", "Semi-rare", "Rare", "Very rare"];
  const tierRe = new RegExp("^(" + TIERS.join("|") + ")\\b", "i");
  const num = (s) => { const n = parseInt(String(s).replace(/[^\d]/g, ""), 10); return isNaN(n) ? 0 : n; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const page = async (url) => {
    for (let k = 0; k < 3; k++) {
      try { const r = await fetch(url); if (r.ok) return new DOMParser().parseFromString(await r.text(), "text/html"); } catch (e) {}
      await sleep(800);
    }
    return null;
  };
  const idx = await (await fetch("/grounds/")).text();
  const slugs = [...new Set([...idx.matchAll(/href="(?:https:\/\/wiki\.harmoniaidle\.com)?\/grounds\/([a-z0-9-]+)\/?"/g)].map((m) => m[1]))].sort();
  console.log(slugs.length + " grounds found");
  const grounds = [], itemSlugs = new Set();
  for (let i = 0; i < slugs.length; i++) {
    const slug = slugs[i], doc = await page("/grounds/" + slug + "/");
    if (!doc) { console.warn("skipped " + slug); continue; }
    const name = (doc.querySelector("h1")?.textContent || slug).trim().replace(/\s+/g, " ");
    const pm = doc.body.textContent.match(/Premium\s*[:|]?\s*(Yes|No)/);
    const items = {}; let started = false, tier = null;
    const walk = (n) => {
      if (n.nodeType === 3) {
        const s = n.textContent.trim().replace(/\s+/g, " "); if (!s) return;
        if (/what you can find here/i.test(s)) { started = true; return; }
        if (!started) return;
        const m = s.match(tierRe); if (m && s.length < 40) tier = TIERS.findIndex((t) => t.toLowerCase() === m[1].toLowerCase());
      } else if (n.nodeName === "A") {
        const m = (n.getAttribute("href") || "").match(/^(?:https?:\/\/[^/]+)?\/items\/([^/]+)\/?$/);
        if (started && tier !== null && m) {
          const nm = (n.textContent.trim().replace(/\s+/g, " ") || m[1].replace(/-/g, " ")).toLowerCase();
          if (!(nm in items) || tier < items[nm].t) items[nm] = { t: tier, s: m[1] };
          itemSlugs.add(m[1]);
        }
      } else n.childNodes.forEach(walk);
    };
    walk(doc.body);
    const monsters = [];
    for (const tb of doc.querySelectorAll("table")) {
      const heads = [...tb.querySelectorAll("th")].map((h) => h.textContent.trim().toLowerCase());
      const ci = heads.findIndex((h) => /how many|count|number/.test(h)), hi = heads.findIndex((h) => /health/.test(h)), xi = heads.findIndex((h) => /^exp/.test(h));
      if (ci < 0 || hi < 0) continue;
      for (const tr of tb.querySelectorAll("tr")) {
        const a = tr.querySelector('a[href*="/monsters/"]'); if (!a) continue;
        const td = [...tr.children]; const ms = (a.getAttribute("href") || "").match(/\/monsters\/([^/]+)/);
        monsters.push({ n: a.textContent.trim().replace(/\s+/g, " "), s: ms ? ms[1] : "", c: num(td[ci]?.textContent), hp: num(td[hi]?.textContent), xp: xi >= 0 ? num(td[xi]?.textContent) : 0, img: ((tr.querySelector("img") || {}).getAttribute?.("src") || "").replace(/^https?:\/\/wiki\.harmoniaidle\.com/, "") });
      }
      if (monsters.length) break;
    }
    grounds.push({ name, slug, premium: !!pm && pm[1] === "Yes", items, monsters });
    console.log((i + 1) + "/" + slugs.length + " " + name + ": " + Object.keys(items).length + " items, " + monsters.length + " monsters");
    await sleep(250);
  }
  const list = [...itemSlugs], drops = {}; let done = 0;
  console.log(list.length + " items to read (which monsters drop them)");
  const work = async () => {
    while (list.length) {
      const s = list.pop(), doc = await page("/items/" + s + "/");
      if (doc) {
        const out = []; let on = false;
        const walk = (n) => {
          if (n.nodeType === 3) {
            const t = n.textContent.trim();
            if (/^dropped by$/i.test(t)) on = true; else if (on && /^(item details|where to find it|used for)/i.test(t)) on = false;
          } else if (n.nodeName === "A") {
            const m = (n.getAttribute("href") || "").match(/\/monsters\/([^/]+)/); if (on && m) out.push(m[1]);
          } else n.childNodes.forEach(walk);
        };
        walk(doc.body); drops[s] = [...new Set(out)];
      }
      if (++done % 100 === 0) console.log(done + " items read");
      await sleep(150);
    }
  };
  await Promise.all([work(), work(), work(), work()]);
  const data = { tiers: TIERS, retrieved: new Date().toISOString().slice(0, 10), grounds, drops };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
  a.download = "data.json"; document.body.appendChild(a); a.click(); a.remove();
  console.log("Done. data.json downloaded: " + grounds.length + " grounds, " + Object.keys(drops).length + " items.");
})();
