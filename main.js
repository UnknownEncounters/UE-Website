// Scrolling banners: repeat the text until it covers the screen, then slide by exactly one copy.
(function () {
  const SPEED = 60; // pixels per second
  const tracks = [...document.querySelectorAll(".marquee")];
  const originals = tracks.map((t) => t.querySelector(".marquee-group").cloneNode(true));

  function fill() {
    tracks.forEach((track, i) => {
      track.replaceChildren(originals[i].cloneNode(true));
      const group = track.firstElementChild;
      const w = group.getBoundingClientRect().width;
      if (!w) return;
      const viewport = track.parentElement.clientWidth;
      const copies = Math.ceil(viewport / w) + 1;
      for (let c = 0; c < copies; c++) {
        const clone = originals[i].cloneNode(true);
        clone.setAttribute("aria-hidden", "true");
        track.appendChild(clone);
      }
      track.style.setProperty("--marquee-shift", w + "px");
      track.style.setProperty("--marquee-time", (w / SPEED) + "s");
    });
  }

  let timer;
  window.addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(fill, 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fill);
  fill();
})();

(function () {
  const PAGE_SIZE = 6;
  const list = document.getElementById("updates-list");
  const filtersEl = document.getElementById("filters");
  const moreBtn = document.getElementById("load-more");
  document.getElementById("year").textContent = new Date().getFullYear();

  const updates = (window.UE_UPDATES || [])
    .filter((u) => u && u.title)
    .map((u, i) => ({ ...u, _i: i, _date: parseDate(u.date) }))
    .sort((a, b) => (b.pinned === true) - (a.pinned === true) || b._date - a._date || a._i - b._i);

  let activeTag = "All";
  let shown = PAGE_SIZE;

  function parseDate(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || "").trim());
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : new Date(0);
  }

  function fmtDate(d) {
    if (!d.getTime()) return "";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function slug(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function youtubeId(v) {
    if (!v) return null;
    const s = String(v).trim();
    if (/^[\w-]{11}$/.test(s)) return s;
    const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/);
    return m ? m[1] : null;
  }

  function safeUrl(u) {
    try {
      const url = new URL(u, location.href);
      return ["http:", "https:"].includes(url.protocol) || url.origin === location.origin ? url.href : null;
    } catch { return null; }
  }

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function card(u) {
    const art = el("article", "update" + (u.pinned ? " pinned" : ""));
    art.id = "update-" + slug(u.date + "-" + u.title);

    const yt = youtubeId(u.youtube);
    if (yt) {
      const wrap = el("div", "media video");
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + yt;
      f.title = u.title;
      f.loading = "lazy";
      f.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture";
      f.allowFullscreen = true;
      wrap.appendChild(f);
      art.appendChild(wrap);
    } else if (u.image && safeUrl(u.image)) {
      const wrap = el("div", "media");
      const img = document.createElement("img");
      img.src = u.image;
      img.alt = u.title;
      img.loading = "lazy";
      wrap.appendChild(img);
      art.appendChild(wrap);
    }

    const body = el("div", "update-body");
    const meta = el("div", "meta");
    if (u.pinned) meta.appendChild(el("span", "chip chip-pin", "Pinned"));
    if (u.tag) meta.appendChild(el("span", "chip", u.tag));
    const t = el("time", null, fmtDate(u._date));
    t.dateTime = u.date || "";
    meta.appendChild(t);
    body.appendChild(meta);

    const h = el("h3");
    const a = el("a", null, u.title);
    a.href = "#" + art.id;
    h.appendChild(a);
    body.appendChild(h);

    String(u.body || "")
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean)
      .forEach((p) => body.appendChild(el("p", null, p)));

    if (u.link && u.link.url && safeUrl(u.link.url)) {
      const l = el("a", "update-link", (u.link.label || "Learn more") + " →");
      l.href = safeUrl(u.link.url);
      if (l.host !== location.host) { l.target = "_blank"; l.rel = "noopener"; }
      body.appendChild(l);
    }

    art.appendChild(body);
    return art;
  }

  function renderFilters() {
    const tags = ["All", ...new Set(updates.map((u) => u.tag).filter(Boolean))];
    filtersEl.innerHTML = "";
    if (tags.length < 3) return; // only "All" + one tag: filtering is pointless
    tags.forEach((tag) => {
      const b = el("button", "filter" + (tag === activeTag ? " active" : ""), tag);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", tag === activeTag);
      b.onclick = () => { activeTag = tag; shown = PAGE_SIZE; renderFilters(); render(); };
      filtersEl.appendChild(b);
    });
  }

  function render() {
    const items = updates.filter((u) => activeTag === "All" || u.tag === activeTag);
    list.innerHTML = "";
    if (!items.length) {
      list.appendChild(el("p", "empty", "No updates yet — check back soon."));
    }
    items.slice(0, shown).forEach((u) => list.appendChild(card(u)));
    moreBtn.hidden = items.length <= shown;
  }

  moreBtn.onclick = () => { shown += PAGE_SIZE; render(); };

  // If someone opens a link to a specific update that is past the first page, show everything.
  if (location.hash.startsWith("#update-")) shown = Infinity;

  renderFilters();
  render();

  if (location.hash.startsWith("#update-")) {
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }
})();
