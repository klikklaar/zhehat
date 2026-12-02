{
  const PHONE = "9647501317262";

  // The boots. Photos: img/p/<id>-1.jpg, -2.jpg ...  Cut-out (optional): img/cut/<id>.webp
  // To add a boot: put its photos in img/p and add a line here. glow = the boot's main colour.
  const BOOTS = [
    { id: "phantom6-low-red", brand: "Nike", name: "Phantom 6 Low Elite", colour: "Red and black", cut: "Low", photos: 10, glow: "#ff3b2f", isNew: true, cutout: true },
    { id: "phantom6-high-blue", brand: "Nike", name: "United Phantom 6 High Elite", colour: "Blue", cut: "High", photos: 7, glow: "#2b8cff", isNew: true, cutout: true },
    { id: "phantom6-low-blackgreen", brand: "Nike", name: "Phantom 6 Low Elite", colour: "Black and green", cut: "Low", photos: 1, glow: "#22d66b", isNew: true, cutout: true },
    { id: "phantom-high-red", brand: "Nike", name: "Phantom 6 High Elite", colour: "Red and black", cut: "High", photos: 2, glow: "#ff3b2f", cutout: true },
    { id: "phantom-low-pink", brand: "Nike", name: "Phantom 6 Low Elite", colour: "Pink and white", cut: "Low", photos: 1, glow: "#ff2d8f", cutout: true },
    { id: "phantom-high-skyblue", brand: "Nike", name: "Phantom 6 High Elite", colour: "Light blue and orange", cut: "High", photos: 3, glow: "#ff7a2a", cutout: true },
    { id: "phantom6-low-white", brand: "Nike", name: "Phantom 6 Low Elite", colour: "White and teal", cut: "Low", photos: 1, glow: "#14c4c4", cutout: true },
    { id: "phantom-blue", brand: "Nike", name: "Phantom Low", colour: "Blue, white and pink", cut: "Low", photos: 1, glow: "#3b4bff", cutout: true },
    { id: "phantom-high-white", brand: "Nike", name: "Phantom 6 High Elite", colour: "White and teal", cut: "High", photos: 2, glow: "#14c4c4" },
    { id: "adidas-predator-demonskin", brand: "Adidas", name: "Predator Demonskin", colour: "Black and pink", cut: "High", photos: 1, glow: "#ff2d8f", cutout: true },
    { id: "puma-ultra-black", brand: "Puma", name: "Ultra", colour: "Black and yellow", cut: "Low", photos: 1, glow: "#d7f000" },
    { id: "puma-ultra-white", brand: "Puma", name: "Ultra", colour: "White and yellow", cut: "Low", photos: 1, glow: "#d7f000" },
    { id: "puma-future-yellow", brand: "Puma", name: "Future", colour: "Yellow and grey", cut: "High", photos: 1, glow: "#ffd400" }
  ];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = (b, n) => `img/p/${b.id}-${n}.jpg`;
  const waLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const askText = (b) => `Hi Zhehat, I saw the ${b.brand} ${b.name} (${b.colour.toLowerCase()}) on your website. Do you have it in size ...?`;
  const byId = (id) => BOOTS.find((x) => x.id === id);

  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink("Hi Zhehat, I found you on your website. I'm looking for football boots.");
  });
  const fb = document.getElementById("f-boots");
  if (fb) fb.textContent = BOOTS.length;

  // Grid
  const grid = document.getElementById("grid");
  const card = (b) => {
    const label = `${b.brand} ${b.name}, ${b.colour}`;
    const img = b.cutout
      ? `<img class="cut" src="img/cut/${b.id}.webp?v=4" alt="${esc(label)}" loading="lazy" width="900" height="380">`
      : `<img class="photo" src="${src(b, 1)}" alt="${esc(label)}" loading="lazy" width="800" height="1000">`;
    return `
    <article class="card" data-brand="${esc(b.brand)}" data-cut="${esc(b.cut)}" style="--glow:${esc(b.glow)}">
      <button type="button" class="pic${b.cutout ? "" : " is-photo"}" data-open="${esc(b.id)}" aria-label="See photos of ${esc(label)}">
        ${img}
        ${b.isNew ? '<span class="tag">New</span>' : ""}
        ${b.photos > 1 ? `<span class="count">${b.photos} photos</span>` : ""}
      </button>
      <div class="body">
        <span class="b">${esc(b.brand)}</span>
        <h3>${esc(b.name)}</h3>
        <div class="meta"><span><i class="sw"></i>${esc(b.colour)}</span><span>${esc(b.cut)} collar</span></div>
        <a class="btn btn-wa" href="${waLink(askText(b))}"><svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><use href="#wa"/></svg><span class="long">Ask on&nbsp;</span>WhatsApp</a>
      </div>
    </article>`;
  };
  grid.innerHTML = BOOTS.map(card).join("");
  // Soft glow colour without color-mix (older phones)
  const soft = (hex) => { const n = parseInt(hex.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},.42)`; };
  grid.querySelectorAll(".card").forEach((el, i) => el.style.setProperty("--glow-soft", soft(BOOTS[i].glow)));
  document.querySelectorAll("[data-count]").forEach((el) => {
    const k = el.dataset.count;
    el.textContent = k === "all" ? BOOTS.length : BOOTS.filter((b) => b.brand === k).length;
  });

  // Filters
  const state = { brand: "all", cut: "all" };
  const empty = document.getElementById("empty");
  const apply = () => {
    let shown = 0;
    grid.querySelectorAll(".card").forEach((el) => {
      const ok = (state.brand === "all" || el.dataset.brand === state.brand) && (state.cut === "all" || el.dataset.cut === state.cut);
      el.hidden = !ok;
      if (ok) shown++;
    });
    empty.hidden = shown > 0;
  };
  document.querySelectorAll(".seg").forEach((seg) => {
    seg.addEventListener("click", (e) => {
      const c = e.target.closest(".chip");
      if (!c) return;
      const key = c.dataset.brand ? "brand" : "cut";
      state[key] = c.dataset[key];
      seg.querySelectorAll(".chip").forEach((x) => { x.classList.toggle("on", x === c); x.setAttribute("aria-pressed", x === c); });
      apply();
      const top = document.getElementById("boots").getBoundingClientRect().top;
      if (top < -200) document.getElementById("grid").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Spotlight gallery
  const spot = byId("phantom6-low-red");
  const sImg = document.getElementById("spot-img");
  const sThumbs = document.getElementById("spot-thumbs");
  document.getElementById("spot-wa").href = waLink(askText(spot));
  let th = "";
  for (let n = 1; n <= spot.photos; n++) th += `<button type="button" aria-label="Photo ${n}"${n === 1 ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"'}><img src="${src(spot, n)}" alt="" loading="lazy" width="80" height="80"></button>`;
  sThumbs.innerHTML = th;
  sThumbs.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    const n = [...sThumbs.children].indexOf(b) + 1;
    sImg.style.opacity = 0;
    setTimeout(() => { sImg.src = src(spot, n); sImg.alt = `${spot.brand} ${spot.name}, ${spot.colour}, photo ${n}`; sImg.style.opacity = 1; }, 150);
    [...sThumbs.children].forEach((x) => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
  });

  // Floating WhatsApp button: show after the hero
  const fwa = document.querySelector(".float-wa");
  const hero = document.querySelector(".hero");
  if (fwa && hero && "IntersectionObserver" in window) {
    fwa.classList.add("off");
    new IntersectionObserver(([e]) => fwa.classList.toggle("off", e.isIntersecting), { threshold: 0.15 }).observe(hero);
  }

  // Photo viewer
  const dlg = document.getElementById("viewer");
  const track = document.getElementById("v-track");
  const thumbs = document.getElementById("v-thumbs");
  const prev = document.getElementById("v-prev");
  const next = document.getElementById("v-next");
  let count = 0;
  const current = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
  const go = (i) => { i = Math.max(0, Math.min(count - 1, i)); track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" }); };
  const mark = () => {
    const i = current();
    thumbs.querySelectorAll("button").forEach((t, n) => t.classList.toggle("on", n === i));
    prev.hidden = i === 0 || count < 2;
    next.hidden = i >= count - 1 || count < 2;
  };
  const open = (id) => {
    const b = byId(id);
    if (!b) return;
    count = b.photos;
    document.getElementById("v-brand").textContent = b.brand;
    document.getElementById("v-title").textContent = b.name;
    document.getElementById("v-col").textContent = `${b.colour} · ${b.cut} collar`;
    document.getElementById("v-wa").href = waLink(askText(b));
    const alt = `${b.brand} ${b.name}, ${b.colour}`;
    let imgs = "", t = "";
    for (let n = 1; n <= b.photos; n++) {
      imgs += `<img src="${src(b, n)}" alt="${esc(alt)}, photo ${n}" width="800" height="800">`;
      t += `<button type="button" aria-label="Photo ${n}"><img src="${src(b, n)}" alt="" loading="lazy"></button>`;
    }
    track.innerHTML = imgs;
    thumbs.innerHTML = b.photos > 1 ? t : "";
    thumbs.querySelectorAll("button").forEach((x, n) => x.addEventListener("click", () => go(n)));
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    document.body.classList.add("lock");
    track.scrollLeft = 0;
    mark();
  };
  const close = () => { if (dlg.open) dlg.close(); else dlg.removeAttribute("open"); document.body.classList.remove("lock"); };
  dlg.addEventListener("close", () => document.body.classList.remove("lock"));
  document.addEventListener("click", (e) => { const p = e.target.closest("[data-open]"); if (p) open(p.dataset.open); });
  document.getElementById("v-close").addEventListener("click", close);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
  prev.addEventListener("click", () => go(current() - 1));
  next.addEventListener("click", () => go(current() + 1));
  track.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(current() + 1);
    if (e.key === "ArrowLeft") go(current() - 1);
  });
}
