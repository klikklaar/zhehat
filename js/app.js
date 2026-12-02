{
  const PHONE = "9647501317262";

  // The boots. Photos are in img/p/<id>-1.jpg, -2.jpg, ...
  // To add a boot: put its photos in img/p and add a line here.
  const BOOTS = [
    { id: "phantom6-low-red", brand: "Nike", name: "Phantom 6 Low Elite", colour: "Red and black", cut: "Low", photos: 10, isNew: true },
    { id: "phantom6-high-blue", brand: "Nike", name: "United Phantom 6 High Elite", colour: "Blue", cut: "High", photos: 7, isNew: true },
    { id: "phantom-high-red", brand: "Nike", name: "Phantom 6 High Elite", colour: "Red and black", cut: "High", photos: 2 },
    { id: "phantom6-low-white", brand: "Nike", name: "Phantom 6 Low Elite", colour: "White and teal", cut: "Low", photos: 1 },
    { id: "phantom-high-white", brand: "Nike", name: "Phantom 6 High Elite", colour: "White and teal", cut: "High", photos: 2 },
    { id: "phantom-high-skyblue", brand: "Nike", name: "Phantom 6 High Elite", colour: "Light blue and orange", cut: "High", photos: 2 },
    { id: "phantom-low-pink", brand: "Nike", name: "Phantom 6 Low Elite", colour: "Pink and white", cut: "Low", photos: 1 },
    { id: "phantom-blue", brand: "Nike", name: "Phantom Low", colour: "Blue, white and pink", cut: "Low", photos: 1 },
    { id: "adidas-predator-demonskin", fill: true, brand: "Adidas", name: "Predator Demonskin", colour: "Black and pink", cut: "High", photos: 1 },
    { id: "puma-ultra-black", fill: true, brand: "Puma", name: "Ultra", colour: "Black and yellow", cut: "Low", photos: 1 },
    { id: "puma-ultra-white", fill: true, brand: "Puma", name: "Ultra", colour: "White and yellow", cut: "Low", photos: 1 },
    { id: "puma-future-yellow", fill: true, brand: "Puma", name: "Future", colour: "Yellow and grey", cut: "High", photos: 1 }
  ];

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = (b, n) => `img/p/${b.id}-${n}.jpg`;
  const waLink = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
  const askText = (b) => `Hi Zhehat, I saw the ${b.brand} ${b.name} (${b.colour.toLowerCase()}) on your website. Do you have it in size ...?`;

  // General WhatsApp buttons get a friendly first message.
  document.querySelectorAll("[data-wa]").forEach((a) => {
    a.href = waLink("Hi Zhehat, I found you on your website. I'm looking for football boots.");
  });

  // Grid
  const grid = document.getElementById("grid");
  const card = (b) => `
    <article class="card${b.fill ? " fill" : ""}" data-brand="${esc(b.brand)}">
      <button type="button" class="pic" data-open="${esc(b.id)}" aria-label="See photos of ${esc(b.brand + " " + b.name + ", " + b.colour)}">
        <img src="${src(b, 1)}" alt="${esc(b.brand + " " + b.name + ", " + b.colour)}" loading="lazy" width="800" height="800">
        ${b.isNew ? '<span class="tag">New</span>' : ""}
        ${b.photos > 1 ? `<span class="count">${b.photos} photos</span>` : ""}
      </button>
      <div class="body">
        <span class="b">${esc(b.brand)}</span>
        <h3>${esc(b.name)}</h3>
        <span class="c">${esc(b.colour)} · ${esc(b.cut)} collar</span>
        <span class="gap"></span>
        <a class="btn btn-wa" href="${waLink(askText(b))}">Ask on WhatsApp</a>
      </div>
    </article>`;
  grid.innerHTML = BOOTS.map(card).join("");

  // Filter
  const chips = document.querySelectorAll(".chip");
  chips.forEach((c) => c.addEventListener("click", () => {
    const f = c.dataset.f;
    chips.forEach((x) => { x.classList.toggle("on", x === c); x.setAttribute("aria-pressed", x === c); });
    grid.querySelectorAll(".card").forEach((el) => { el.hidden = f !== "all" && el.dataset.brand !== f; });
  }));

  // Photo viewer
  const dlg = document.getElementById("viewer");
  const track = document.getElementById("v-track");
  const thumbs = document.getElementById("v-thumbs");
  const prev = document.getElementById("v-prev");
  const next = document.getElementById("v-next");
  let count = 0;
  const current = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
  const go = (i) => {
    i = Math.max(0, Math.min(count - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: "smooth" });
  };
  const mark = () => {
    const i = current();
    thumbs.querySelectorAll("button").forEach((t, n) => t.classList.toggle("on", n === i));
    prev.hidden = i === 0 || count < 2;
    next.hidden = i >= count - 1 || count < 2;
  };
  const open = (id) => {
    const b = BOOTS.find((x) => x.id === id);
    if (!b) return;
    count = b.photos;
    document.getElementById("v-brand").textContent = b.brand;
    document.getElementById("v-title").textContent = b.name;
    document.getElementById("v-col").textContent = `${b.colour} · ${b.cut} collar`;
    document.getElementById("v-wa").href = waLink(askText(b));
    const alt = `${b.brand} ${b.name}, ${b.colour}`;
    let imgs = "", th = "";
    for (let n = 1; n <= b.photos; n++) {
      imgs += `<img src="${src(b, n)}" alt="${esc(alt)}, photo ${n}" width="800" height="800">`;
      th += `<button type="button" aria-label="Photo ${n}"><img src="${src(b, n)}" alt="" loading="lazy"></button>`;
    }
    track.innerHTML = imgs;
    thumbs.innerHTML = b.photos > 1 ? th : "";
    thumbs.querySelectorAll("button").forEach((t, n) => t.addEventListener("click", () => go(n)));
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    track.scrollLeft = 0;
    mark();
  };
  const close = () => { if (dlg.open) dlg.close(); };
  grid.addEventListener("click", (e) => { const p = e.target.closest("[data-open]"); if (p) open(p.dataset.open); });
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
