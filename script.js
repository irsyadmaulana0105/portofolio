// --- Filter ---
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => c.classList.toggle("active", c === chip));
    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.cat === filter;
      card.classList.toggle("hidden", !show);
    });
  });
});

// --- Story steps: turn each text flow into icons + labels ---
const ICONS = {
  upload: '<path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 17v3h16v-3"/>',
  scan: '<path d="M4 8V4h4"/><path d="M16 4h4v4"/><path d="M20 16v4h-4"/><path d="M8 20H4v-4"/><path d="M7 12h10"/>',
  cpu: '<rect x="7" y="7" width="10" height="10" rx="1"/><path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  box: '<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5"/><path d="M12 13v8"/>',
  clipboard: '<rect x="8" y="3" width="8" height="4" rx="1"/><path d="M8 5H5v16h14V5h-3"/><path d="M9 12h6M9 16h6"/>',
  file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 13h6M9 17h6"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 7l3 3"/>',
  card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',
  send: '<path d="M21 3L3 10l7 3 3 7z"/><path d="M10 13L21 3"/>',
  hash: '<path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M8 8a5.7 5.7 0 000 8M16 8a5.7 5.7 0 010 8M5 5a10 10 0 000 14M19 5a10 10 0 010 14"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
  text: '<path d="M4 6h16M4 10h16M4 14h10M4 18h7"/>',
  chart: '<path d="M4 4v16h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  message: '<path d="M4 5h16v11H9l-5 4z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  repeat: '<path d="M4 11a8 8 0 0114-4l2 2"/><path d="M20 5v4h-4"/><path d="M20 13a8 8 0 01-14 4l-2-2"/><path d="M4 19v-4h4"/>',
  server: '<rect x="3" y="4" width="18" height="7" rx="1.5"/><rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 7.5h.01M7 16.5h.01"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  truck: '<path d="M2 6h11v10H2z"/><path d="M13 9h5l3 3v4h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  type: '<path d="M5 6V4h14v2"/><path d="M12 4v16M9 20h6"/>',
  swap: '<path d="M4 8h15l-3-3"/><path d="M20 16H5l3 3"/>',
  book: '<path d="M4 4h6a2 2 0 012 2v14a2 2 0 00-2-2H4z"/><path d="M20 4h-6a2 2 0 00-2 2v14a2 2 0 012-2h6z"/>',
};

document.querySelectorAll(".flow[data-icons]").forEach((flow) => {
  const labels = flow.textContent.split(/\s*(?:→|⇄)\s*/).filter(Boolean);
  const names = flow.dataset.icons.split(",");
  if (labels.length !== names.length) return; // keep the plain text if they don't line up

  const list = document.createElement("ol");
  list.className = "steps";
  labels.forEach((label, i) => {
    const item = document.createElement("li");
    const ico = document.createElement("span");
    ico.className = "ico";
    ico.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[names[i]] || ICONS.check}</svg>`;
    const text = document.createElement("span");
    text.textContent = label;
    item.append(ico, text);
    list.append(item);
  });
  flow.replaceWith(list);
});

// --- Roblox-style avatar playground ---
(() => {
  const play = document.getElementById("play");
  const av = document.getElementById("avatar");
  const tip = document.getElementById("tip");
  if (!play || !av) return;
  const blocks = [...play.querySelectorAll(".blk")];
  let x = play.clientWidth * 0.06, target = null, vy = 0, y = 0, air = false;
  const keys = new Set();
  let last = performance.now(), idleT = 0, tipTimer;

  const jump = () => { if (air) return; air = true; av.classList.add("jump"); setTimeout(() => { air = false; av.classList.remove("jump"); }, 600); checkBump(); };
  function checkBump() {
    // puncak lompat (45% dari 600 ms): kepala menyentuh dasar kotak -> kotak terpantul
    setTimeout(() => {
      const ax = x;
      blocks.forEach((b) => {
        const bx = b.offsetLeft;
        if (Math.abs(ax - bx) < 38) {
          av.classList.remove("bonk"); void av.offsetWidth; av.classList.add("bonk");
          b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump", "used");
          tip.textContent = b.dataset.tip;
          tip.style.left = Math.min(Math.max(bx, 80), play.clientWidth - 80) + "px";
          tip.classList.add("show"); play.classList.add("has-tip");
          clearTimeout(tipTimer);
          tipTimer = setTimeout(() => { tip.classList.remove("show"); play.classList.remove("has-tip"); }, 1800);
        }
      });
    }, 270);
  }

  addEventListener("keydown", (e) => {
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (["a", "d", "arrowleft", "arrowright"].includes(k)) { keys.add(k); target = null; }
    if (e.code === "Space" && play.getBoundingClientRect().bottom > 0 && play.getBoundingClientRect().top < innerHeight) { e.preventDefault(); jump(); }
  });
  addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
  play.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".blk")) return;
    if (e.target.closest("#avatar")) { jump(); return; }
    target = e.clientX - play.getBoundingClientRect().left;
  });

  function frame(now) {
    const dt = Math.min((now - last) / 1000, .05); last = now;
    let dir = 0;
    if (keys.has("a") || keys.has("arrowleft")) dir = -1;
    if (keys.has("d") || keys.has("arrowright")) dir = 1;
    if (target !== null) { const d = target - x; if (Math.abs(d) < 6) target = null; else dir = Math.sign(d); }
    x = Math.min(Math.max(x + dir * 230 * dt, 30), play.clientWidth - 30);
    av.style.transform = `translateX(${x}px)`;
    av.classList.toggle("walk", dir !== 0);
    if (dir) { av.classList.toggle("face-l", dir < 0); idleT = 0; av.classList.remove("wave"); }
    else { idleT += dt; if (idleT > 4) { idleT = 0; av.classList.remove("wave"); void av.offsetWidth; av.classList.add("wave"); } }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  setTimeout(() => av.classList.add("wave"), 800);
})();

document.getElementById("year").textContent = new Date().getFullYear();

// --- Gallery lightbox: click a cover image to browse every screen of that project ---
(() => {
  const imgs = [...document.querySelectorAll(".shots img, .gallery img, .media > img")];
  if (!imgs.length || !window.HTMLDialogElement) return;

  // Imgs in the same card (home page) or the same gallery (case pages) form one group.
  const groupOf = (img) => {
    const box = img.closest(".card") || img.closest(".gallery, .media, .shots") || document;
    return [...box.querySelectorAll(".shots img, .gallery img, .media > img")];
  };

  const dlg = document.createElement("dialog");
  dlg.className = "lightbox";
  dlg.innerHTML = '<button type="button" class="lb-close" aria-label="Close">×</button>' +
    '<button type="button" class="lb-nav lb-prev" aria-label="Previous">‹</button>' +
    '<button type="button" class="lb-nav lb-next" aria-label="Next">›</button>' +
    '<span class="lb-count"></span><img alt="">';
  document.body.append(dlg);
  const big = dlg.querySelector("img"), count = dlg.querySelector(".lb-count");
  const prev = dlg.querySelector(".lb-prev"), next = dlg.querySelector(".lb-next");
  let group = [], idx = 0;

  const show = (n) => {
    idx = (n + group.length) % group.length;
    const im = group[idx];
    big.src = im.currentSrc || im.src;
    big.alt = im.alt;
    count.textContent = `${idx + 1} / ${group.length}`;
    const solo = group.length < 2;
    prev.hidden = next.hidden = count.hidden = solo;
  };
  const open = (img) => { group = groupOf(img); show(group.indexOf(img)); dlg.showModal(); };

  imgs.forEach((img) => {
    img.tabIndex = 0;
    img.setAttribute("role", "button");
    img.style.cursor = "zoom-in";
    img.addEventListener("click", () => open(img));
    img.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); } });
  });

  // Home page cards stay compact: screenshots open from a "View screens" button
  document.querySelectorAll(".grid .card").forEach((card) => {
    const first = card.querySelector(".shots img");
    if (!first) return;
    const all = groupOf(first);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "view-shots";
    btn.textContent = `View screens (${all.length})`;
    btn.addEventListener("click", () => first.click());
    const anchor = card.querySelector("details") || card.querySelector(".case-link") || card.querySelector(".tags");
    anchor.before(btn);
  });

  prev.addEventListener("click", (e) => { e.stopPropagation(); show(idx - 1); });
  next.addEventListener("click", (e) => { e.stopPropagation(); show(idx + 1); });
  dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
  big.addEventListener("click", (e) => { e.stopPropagation(); show(idx + 1); });
  dlg.addEventListener("click", () => dlg.close());
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(idx + 1);
    if (e.key === "ArrowLeft") show(idx - 1);
  });
})();

// ===================== TEMA ROBLOX: HUD, poster, animasi =====================
(() => {
  document.documentElement.classList.add("js");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- navbar: bilah loading + level + scrollspy
  const nav = document.querySelector(".nav");
  if (nav) {
    const bar = document.createElement("div"); bar.className = "nav-bar"; nav.append(bar);
    const links = [...nav.querySelectorAll('nav a[href*="#"]')];
    const secs = links.map((a) => document.getElementById(a.getAttribute("href").split("#")[1])).filter(Boolean);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(scrollY / max, 1) : 0;
      bar.style.width = (p * 100) + "%";
      let cur = null;
      secs.forEach((s) => { if (s.getBoundingClientRect().top < innerHeight * 0.35) cur = s.id; });
      links.forEach((a) => a.classList.toggle("on", a.getAttribute("href").endsWith("#" + cur)));
    };
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  // --- hero: blok melayang
  const hero = document.querySelector(".hero");
  if (hero && !reduce) {
    const cols = ["#00A2FF", "#02B757", "#E2231A", "#F59E0B", "#8B5CF6", "#FF7A00"];
    for (let k = 0; k < 9; k++) {
      const b = document.createElement("i"); b.className = "fb";
      const s = 26 + Math.random() * 40;
      b.style.cssText = `width:${s}px;height:${s}px;background:${cols[k % cols.length]};left:${k % 2 ? 1 + Math.random() * 8 : 89 + Math.random() * 8}%;top:${4 + Math.random() * 88}%;` +
        `--d:${7 + Math.random() * 6}s;--dl:${-Math.random() * 8}s;--r:${Math.random() * 40 - 20}deg`;
      hero.prepend(b);
    }
  }

  // --- poster kampanye di tiap kartu proyek
  const PAL = ["#00A2FF", "#02B757", "#E2231A", "#F59E0B", "#8B5CF6", "#FF7A00"];
  const CAT = { ai: "APPLIED AI", cv: "COMPUTER VISION", biz: "BUSINESS SYSTEMS", product: "PRODUCT" };
  document.querySelectorAll(".grid .card").forEach((card, n) => {
    const tags = [...card.querySelectorAll(".tags li")].map((t) => t.textContent.trim().toUpperCase());
    const title = (card.querySelector("h3")?.textContent || "").split(/[—:-]/)[0].trim().toUpperCase();
    const words = [title, ...tags].filter(Boolean);
    if (!words.length) return;
    card.style.setProperty("--pc", PAL[n % PAL.length]);
    const poster = document.createElement("div"); poster.className = "poster"; poster.setAttribute("aria-hidden", "true");
    const run = (words.concat(words, words)).map((w) => `<span>${w}</span>`).join("");
    poster.innerHTML = `<span class="poster-cat">${CAT[card.dataset.cat] || "PROJECT"}</span>` +
      `<div class="poster-track">${run}${run}</div>` +
      `<span class="poster-new">LEVEL ${String(n + 1).padStart(2, "0")}</span>` +
      `<i class="poster-blk" style="left:62%;top:14px"></i><i class="poster-blk" style="left:80%;top:46px;animation-delay:-2s"></i>`;
    card.prepend(poster);
  });

  // --- tilt 3D pada sampul (hanya pointer halus)
  if (!reduce && matchMedia("(hover:hover) and (pointer:fine)").matches) {
    document.querySelectorAll(".grid .card .shots").forEach((fig) => {
      const img = fig.querySelector("img"); if (!img) return;
      fig.addEventListener("pointermove", (e) => {
        const r = fig.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        img.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg) scale(1.02)`;
      });
      fig.addEventListener("pointerleave", () => { img.style.transform = ""; });
    });
  }

  // --- muncul saat scroll
  const targets = document.querySelectorAll(".card, .skills>div, .stats>div, .about>*, .case-section, .meta-grid, .profile, .decisions li");
  targets.forEach((t) => t.classList.add("reveal"));
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.style.animationDelay = (Math.random() * .12) + "s"; e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    targets.forEach((t) => io.observe(t));
  } else targets.forEach((t) => t.classList.add("in"));

  // --- hitung naik pada angka statistik
  document.querySelectorAll(".stats dt").forEach((dt) => {
    const m = dt.textContent.trim().match(/^(\d+)(\+?)$/); if (!m || reduce) return;
    const end = +m[1], suf = m[2]; dt.textContent = "0" + suf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      (function step(t) { const k = Math.min((t - t0) / 1100, 1); dt.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))) + suf; if (k < 1) requestAnimationFrame(step); })(t0);
    }); io.observe(dt);
  });
})();


// --- Contact: quick message opens email / WhatsApp with the text filled in ---
(() => {
  const f = document.getElementById("quick");
  if (!f) return;
  const body = () => {
    const d = new FormData(f);
    return `Hi Irsyad,\n\n${d.get("msg")}\n\n— ${d.get("name")} (${d.get("from")})`;
  };
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    location.href = "mailto:irsyadmaulana0105@gmail.com?subject=" + encodeURIComponent("Message from your portfolio") +
      "&body=" + encodeURIComponent(body());
  });
  document.getElementById("quick-wa").addEventListener("click", () => {
    if (!f.reportValidity()) return;
    window.open("https://wa.me/6285136880010?text=" + encodeURIComponent(body()), "_blank", "noopener");
  });
})();

// ===================== INTRO: layar "loading game" (sekali per sesi) =====================
// Gerbangnya ada di index.html (kelas html.intro-on). Di halaman lain bagian ini tidak melakukan apa-apa.
(() => {
  const root = document.documentElement;
  if (!root.classList.contains("intro-on")) return;
  try { sessionStorage.setItem("im-intro", "1"); } catch (e) { /* mode privat: tetap jalan */ }

  const PAL = ["#00A2FF", "#E2231A", "#F59E0B", "#02B757", "#8B5CF6", "#FF7A00"];
  let n = 0;
  const row = (w) => `<span class="intro-row">${[...w].map((ch) =>
    `<b style="--i:${n};--c:${PAL[n++ % PAL.length]};--r:${(n % 2 ? -1 : 1) * (8 + (n * 7) % 14)}deg">${ch}</b>`).join("")}</span>`;

  const el = document.createElement("div");
  el.className = "intro";
  el.innerHTML =
    `<div class="intro-grid" aria-hidden="true"></div>` +
    `<div class="intro-stage" aria-hidden="true">` +
      `<p class="intro-chip">Now loading</p>` +
      `<p class="intro-name">${row("IRSYAD")}${row("MAULANA")}</p>` +
      `<div class="intro-load">` +
        `<div class="intro-run"><div class="intro-av"><div class="b"><i class="lg l"></i><i class="lg r"></i><i class="ar l"></i><i class="ar r"></i><i class="to">IM</i><i class="hd"></i></div></div></div>` +
        `<div class="intro-bar"><div class="intro-fill"></div></div>` +
      `</div>` +
      `<p class="intro-meta"><span class="intro-status"></span><span class="intro-pct">0%</span></p>` +
    `</div>` +
    `<button type="button" class="intro-skip" aria-label="Skip intro">Skip &#9656;</button>` +
    `<p class="intro-hint" aria-hidden="true"><span class="k">Press any key to skip</span><span class="t">Tap anywhere to skip</span></p>`;

  // kisi blok untuk transisi keluar (kira-kira persegi, mengikuti ukuran layar)
  const grid = el.firstChild;
  const cols = Math.min(8, Math.max(4, Math.round(innerWidth / 190)));
  const rows = Math.min(9, Math.max(3, Math.round(innerHeight / (innerWidth / cols))));
  grid.style.gridTemplate = `repeat(${rows},1fr)/repeat(${cols},1fr)`;
  let cells = "";
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    cells += `<i style="--dl:calc(var(--xs,300ms) * ${((c + r) / (cols + rows - 2)).toFixed(3)} + ${Math.round(Math.random() * 50)}ms);--rot:${Math.round(Math.random() * 70 - 35)}deg"></i>`;
  }
  grid.innerHTML = cells;
  document.body.prepend(el);

  const status = el.querySelector(".intro-status"), pct = el.querySelector(".intro-pct"), run = el.querySelector(".intro-run");
  const LINES = [[0, "Loading Irsyad's world"], [26, "Assembling blocks"], [62, "Spawning projects"], [90, "Polishing pixels"]];
  let raf = 0, state = 0, timers = [], tOut = 0; // state: 0 jalan, 1 keluar, 2 selesai
  const T0 = performance.now(), T_DONE = 1620, T_LEAVE = 1960;
  // jam utama = requestAnimationFrame (seirama dengan animasi CSS); setTimeout di bawah hanya cadangan
  const tick = () => {
    const now = performance.now();
    if (state === 1) { if (now - tOut >= outMs) finish(); else raf = requestAnimationFrame(tick); return; }
    if (state) return;
    if (now - T0 >= T_LEAVE) { leave(false); return; }
    raf = requestAnimationFrame(tick);
    if (now - T0 >= T_DONE) { cheer(); return; }
    const w = run.offsetWidth || 1;
    const p = Math.max(0, Math.min(100, Math.round(new DOMMatrixReadOnly(getComputedStyle(run).transform).m41 / w * 100)));
    pct.textContent = p + "%";
    let line = LINES[0][1]; LINES.forEach((l) => { if (p >= l[0]) line = l[1]; });
    if (status.textContent !== line) status.textContent = line;
  };
  let outMs = 800;
  const cheer = () => {                          // 100%: avatar melompat, huruf bersorak
    if (state || el.classList.contains("is-done")) return;
    el.classList.add("is-done"); pct.textContent = "100%"; status.textContent = "Spawned. Have fun";
  };

  const finish = () => {
    if (state === 2) return; state = 2;
    timers.forEach(clearTimeout); cancelAnimationFrame(raf);
    removeEventListener("keydown", onKey, true);
    el.remove();
    root.classList.remove("intro-on", "intro-out");
  };
  const leave = (fast) => {
    if (state) return; state = 1;
    cancelAnimationFrame(raf); tOut = performance.now(); outMs = fast ? 520 : 800;
    if (fast) { el.style.setProperty("--xs", "140ms"); el.style.setProperty("--xd", ".3s"); }
    el.classList.add("is-out");
    root.classList.add("intro-out");             // lepas kunci scroll + mulai animasi masuk hero
    raf = requestAnimationFrame(tick);
    timers.push(setTimeout(finish, outMs + 60));
  };
  const onKey = (e) => {
    if (e.key === "Shift" || e.key === "Control" || e.key === "Alt" || e.key === "Meta") return;
    if (e.key !== "Tab" && !e.ctrlKey && !e.metaKey && !e.altKey) e.preventDefault();   // Tab tetap pindah fokus ke halaman
    e.stopPropagation();                         // jangan sampai avatar di hero ikut melompat
    leave(true);
  };
  addEventListener("keydown", onKey, true);
  el.addEventListener("click", () => leave(true));

  raf = requestAnimationFrame(tick);
  timers.push(setTimeout(cheer, T_DONE + 60), setTimeout(() => leave(false), T_LEAVE + 60));
})();
