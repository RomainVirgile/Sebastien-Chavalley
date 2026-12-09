/* ==========================================================================
   app.js – builds the gallery from COLLECTIONS (js/works.js) and runs the
   fullscreen viewer. You normally don't need to edit this file.
   ========================================================================== */

const $ = (id) => document.getElementById(id);
const PLUS = "M12 4v16M4 12h16";
const MINUS = "M4 12h16";
const icon = (d) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

// Web-sized versions made by tools/optimize_images.py from your originals:
//   images/<folder>/thumb/<name>.webp  (gallery grid)
//   images/<folder>/full/<name>.webp   (fullscreen view)
// <name> is the file name written in works.js, without its extension.
const stem = (file) => file.replace(/\.[^.]+$/, "");
const imagePath = (collection, work, size) =>
  `images/${encodeURIComponent(collection.folder)}/${size}/${encodeURIComponent(stem(work.image))}.webp`;

/* ---------- Gallery ---------- */

$("y").textContent = new Date().getFullYear();
const root = $("sculptures");

COLLECTIONS.forEach((collection) => {
  const { label, folder, works } = collection;
  const isOpen = collection.open === true;

  const section = document.createElement("section");
  section.setAttribute("aria-labelledby", `year-${folder}`);
  section.innerHTML = `
    <div class="year band">
      <h2 id="year-${folder}" class="yr">${label}</h2>
      <button class="toggle" aria-expanded="${isOpen}" aria-controls="gallery-${folder}"
              aria-label="${isOpen ? "Masquer" : "Afficher"} les sculptures de ${label}">
        <span class="circle">${icon(isOpen ? MINUS : PLUS)}</span>
      </button>
    </div>
    <div class="collapse${isOpen ? "" : " closed"}" id="gallery-${folder}">
      <div class="collapse-inner"><div class="grid"></div></div>
    </div>`;

  const bar = section.querySelector(".year");
  const button = section.querySelector(".toggle");
  const collapse = section.querySelector(".collapse");
  const grid = section.querySelector(".grid");

  // Tiles (and their pictures) are only created when the gallery is first shown
  let filled = false;
  const fill = () => {
    if (filled) return;
    filled = true;
    works.forEach((_, index) => grid.append(createTile(collection, index)));
  };
  if (isOpen) fill();

  const setOpen = (open) => {
    if (open) fill();
    collapse.classList.toggle("closed", !open);
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", `${open ? "Masquer" : "Afficher"} les sculptures de ${label}`);
    button.querySelector(".circle").innerHTML = icon(open ? MINUS : PLUS);
  };

  // The whole year bar rolls the collection up / down
  bar.onclick = () => setOpen(collapse.classList.contains("closed"));

  root.append(section);
});

function createTile(collection, index) {
  const work = collection.works[index];
  const src = imagePath(collection, work, "thumb");

  const tile = document.createElement("button");
  tile.className = "tile";
  tile.setAttribute("aria-label", `Voir ${work.title}, ${work.year || collection.label}`);

  const img = new Image();
  img.alt = work.title;
  img.decoding = "async";                       // decode off the main thread
  img.loading = collection === COLLECTIONS[0] && index < 4 ? "eager" : "lazy";
  img.onload = () => img.classList.add("loaded"); // soft fade-in instead of popping in
  img.onerror = () => {
    tile.classList.add("missing");
    tile.dataset.path = src;
    console.warn("Image not found:", src, "– did you run tools/optimize_images.py?");
  };
  img.src = src;

  tile.append(img);
  tile.insertAdjacentHTML("beforeend", `<span class="badge">${icon(PLUS)}</span>`);
  tile.onclick = () => {
    if (!tile.classList.contains("missing")) openViewer(collection, index, tile);
  };
  return tile;
}

/* ---------- Fullscreen viewer ---------- */

const viewer = $("viewer");
let current = { collection: null, index: 0 };
let opener = null; // tile to give focus back to on close

function showWork() {
  const { collection, index } = current;
  const work = collection.works[index];
  showImage(collection, work);
  $("vy").textContent = work.year || collection.label;
  $("vp").textContent = work.price ? `CHF ${work.price}.–` : "";
  $("vcount").textContent = `${work.year || collection.label} / ${String(index + 1).padStart(2, "0")}`;
}

// Fullscreen picture: show the (already cached) gallery version instantly,
// then swap to the larger one as soon as it is decoded. Neighbours are preloaded.
let imageToken = 0;
function showImage(collection, work) {
  const token = ++imageToken;
  const big = imagePath(collection, work, "full");
  $("vimg").src = imagePath(collection, work, "thumb");
  $("vimg").alt = work.title;
  const loader = new Image();
  loader.src = big;
  loader.decode().then(() => { if (token === imageToken) $("vimg").src = big; }).catch(() => {});
}

function preloadNeighbours() {
  const { collection, index } = current;
  const total = collection.works.length;
  [index + 1, index - 1].forEach((i) => {
    new Image().src = imagePath(collection, collection.works[(i + total) % total], "full");
  });
}

function step(direction) {
  const total = current.collection.works.length;
  current.index = (current.index + direction + total) % total;
  showWork();
  preloadNeighbours();
}

function openViewer(collection, index, from) {
  current = { collection, index };
  opener = from;
  showWork();
  preloadNeighbours();
  viewer.classList.add("open");
  document.body.style.overflow = "hidden";
  viewer.focus();
}

function closeViewer() {
  viewer.classList.remove("open");
  document.body.style.overflow = "";
  if (opener) opener.focus();
}

$("vback").onclick = closeViewer;
$("vprev").onclick = () => step(-1);
$("vnext").onclick = () => step(1);

viewer.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeViewer();
  if (e.key === "ArrowRight") step(1);
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "Tab") { // keep keyboard focus inside the viewer
    const items = [...viewer.querySelectorAll("button")];
    const first = items[0], last = items[items.length - 1], active = document.activeElement;
    if (e.shiftKey && (active === first || active === viewer)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
  }
});
