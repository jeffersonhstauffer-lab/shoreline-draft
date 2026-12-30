// Shoreline Construction site: kind tiles and photo grid, three projects with
// detail marks and views, and a full-screen viewer with zoom.

// Marks are placed as percentages of the photo's width (x) and height (y).
// Titles, notes and captions describe what the photos show.
const PROJECTS = [
  {
    kicker: 'New home',
    title: 'A gambrel home in cedar shingles',
    note: 'White trim, copper roofing and a covered front porch on stone posts.',
    views: [
      { file: 'gambrel-house-finished.jpg', cap: 'The finished home from the front walk', marks: [
        { x: 43, y: 49, label: 'Oval spoked window' },
        { x: 66, y: 57, label: 'Standing-seam copper roofing' },
        { x: 27, y: 83, label: 'Stone porch posts' },
        { x: 51, y: 83, label: 'Patterned porch rail' },
      ] },
      { file: 'gambrel-house.jpg', cap: 'The same home as construction wrapped up' },
    ],
  },
  {
    kicker: 'Outdoor living',
    title: 'A curved pergola and deck by the water',
    note: 'On a shingled waterfront home, the pergola, deck and steps all follow the same curve.',
    views: [
      { file: 'pergola-deck.jpg', cap: 'The pergola and deck from the patio', marks: [
        { x: 41, y: 31, label: 'Rafters fanned along a curved beam' },
        { x: 18, y: 70, label: 'Shingled column bases' },
        { x: 67, y: 75, label: 'Curved deck steps' },
      ] },
      { file: 'pergola-detail.jpg', cap: 'Looking up through the rafters' },
    ],
  },
  {
    kicker: 'Kitchen',
    title: 'An oak kitchen that opens to the deck',
    note: 'Oak cabinetry around a blue stone island, open to the dining area and out to a new deck.',
    views: [
      { file: 'oak-kitchen-island.jpg', cap: 'The island and range wall', marks: [
        { x: 70, y: 62, label: 'Blue stone island' },
        { x: 47, y: 40, label: 'Tiled range wall with pot filler' },
        { x: 9, y: 30, label: 'Oak cabinetry to the ceiling' },
      ] },
      { file: 'oak-kitchen-dining.jpg', cap: 'The island, open to the dining area' },
      { file: 'oak-kitchen-doors.jpg', cap: 'The kitchen and living space together' },
      { file: 'patio-doors.jpg', cap: 'Black-framed doors out to the new deck' },
    ],
  },
];

// Every photo, for the grid and the full-screen viewer
const ALL = [
  { file: 'gambrel-house-finished.jpg', type: 'exteriors', cap: 'Gambrel home in cedar shingles, with copper roofing and a stone-post porch' },
  { file: 'oak-kitchen-island.jpg', type: 'kitchens', cap: 'Oak kitchen with a blue stone island and tiled range wall' },
  { file: 'living-room.jpg', type: 'living', cap: 'Living room with a coffered ceiling, tiled fireplace and built-in oak bookcases' },
  { file: 'pergola-deck.jpg', type: 'exteriors', cap: 'Curved pergola and deck on a shingled waterfront home' },
  { file: 'craftsman-kitchen.jpg', type: 'kitchens', cap: 'Kitchen framed by oak columns, with a built-in breakfast nook' },
  { file: 'staircase.jpg', type: 'living', cap: 'Front stair with a dark-stained rail and paneled wainscot' },
  { file: 'curved-island-kitchen.jpg', type: 'kitchens', cap: 'Painted kitchen with a curved island and a rounded beadboard nook' },
  { file: 'pergola-detail.jpg', type: 'exteriors', cap: 'Pergola rafters fanned along a curved beam' },
  { file: 'oak-kitchen-dining.jpg', type: 'kitchens', cap: 'Island open to the dining area, with beadboard wainscot' },
  { file: 'patio-doors.jpg', type: 'living', cap: 'Black-framed patio doors out to a new deck' },
  { file: 'oak-kitchen-doors.jpg', type: 'kitchens', cap: 'Kitchen and living space, open to the deck' },
  { file: 'gambrel-house.jpg', type: 'exteriors', cap: 'The same gambrel home as construction wrapped up' },
];
const indexOfFile = f => ALL.findIndex(p => p.file === f);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

// Footer year
$('#yr').textContent = new Date().getFullYear();

// In-page links
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = document.getElementById(a.getAttribute('href').slice(1));
  if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
}));

// Featured projects
PROJECTS.forEach(p => {
  const first = p.views[0];
  const art = el('article', 'feature');
  art.innerHTML = `
    <div class="stage-col">
      <div class="stage">
        <button type="button" class="stage-open" aria-label="View full size"><img src="img/${first.file}" alt="${first.cap}" width="2016" height="1512" loading="lazy"></button>
        <button type="button" class="expand">Full size</button>
      </div>
      <div class="views" role="group" aria-label="Views of this project"></div>
    </div>
    <div class="feature-text">
      <span class="kicker">${p.kicker}</span>
      <h3>${p.title}</h3>
      <p>${p.note}</p>
      <ul class="details"></ul>
      <p class="viewcap"></p>
    </div>`;
  const stage = $('.stage', art), img = $('.stage-open img', art), views = $('.views', art);
  const details = $('.details', art), viewcap = $('.viewcap', art);
  let cur = 0;

  // marks on the first view, mirrored by the list beside the photo
  const pick = n => $$('[data-mark]', art).forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.mark) === n)));
  first.marks.forEach((m, n) => {
    const side = m.x < 28 ? ' left' : m.x > 72 ? ' right' : '';
    const b = el('button', 'mark' + side, `<span class="tip">${m.label}</span>`);
    b.type = 'button'; b.dataset.mark = n; b.style.left = m.x + '%'; b.style.top = m.y + '%';
    b.setAttribute('aria-label', m.label);
    stage.appendChild(b);
    const li = el('li', '', `<button type="button" data-mark="${n}">${m.label}</button>`);
    details.appendChild(li);
  });
  $$('[data-mark]', art).forEach(b => {
    const n = Number(b.dataset.mark);
    b.addEventListener('click', () => { setView(0); pick(n); });
    b.addEventListener('mouseenter', () => { if (cur === 0) pick(n); });
  });

  function setView(i) {
    if (i === cur) return;
    cur = i;
    const v = p.views[i];
    img.classList.add('swap');
    const next = new Image();
    next.onload = next.onerror = () => { img.src = next.src; img.alt = v.cap; img.classList.remove('swap'); };
    next.src = 'img/' + v.file;
    stage.classList.toggle('plain', i !== 0);
    viewcap.textContent = v.cap + '.';
    $$('button', views).forEach((b, n) => b.setAttribute('aria-current', String(n === i)));
  }
  p.views.forEach((v, i) => {
    const b = el('button', '', `<img src="img/thumb/${v.file}" alt="" width="900" height="675" loading="lazy">`);
    b.type = 'button'; b.setAttribute('aria-label', v.cap); b.setAttribute('aria-current', String(i === 0));
    b.addEventListener('click', () => setView(i));
    views.appendChild(b);
  });
  viewcap.textContent = first.cap + '.';
  pick(0);

  const open = () => openViewer(indexOfFile(p.views[cur].file), ALL.map((_, i) => i));
  $('.stage-open', art).addEventListener('click', open);
  $('.expand', art).addEventListener('click', open);
  $('#features').appendChild(art);
});

// Photo grid, filtered by the kind tiles
const grid = $('#grid');
let shown = ALL.map((_, i) => i);
ALL.forEach((p, i) => {
  const fig = el('figure', 'card',
    `<button type="button" aria-label="View full size: ${p.cap}"><img src="img/thumb/${p.file}" alt="${p.cap}" loading="lazy" width="900" height="675"></button>` +
    `<figcaption>${p.cap}</figcaption>`);
  fig.dataset.type = p.type;
  $('button', fig).addEventListener('click', () => openViewer(i, shown));
  grid.appendChild(fig);
});
function choose(kind) {
  shown = [];
  $$('.card', grid).forEach((c, i) => {
    const on = kind === 'all' || c.dataset.type === kind;
    c.hidden = !on;
    if (on) shown.push(i);
  });
  $$('[data-kind]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kind === kind)));
}
$$('[data-kind]').forEach(b => {
  const k = b.dataset.kind;
  $('i', b).textContent = (k === 'all' ? ALL.length : ALL.filter(p => p.type === k).length) + ' photos';
  b.addEventListener('click', () => choose(k));
});

// Full-screen viewer with zoom
const lb = $('#lightbox'), lbImg = $('#lb-img');
let at = 0, list = [];
function show(pos) {
  at = (pos + list.length) % list.length;
  const p = ALL[list[at]];
  lbImg.classList.remove('zoomed');
  lbImg.src = 'img/' + p.file;
  lbImg.alt = p.cap;
  $('#lb-cap').textContent = p.cap;
  $('#lb-count').textContent = `${at + 1} of ${list.length}`;
}
function openViewer(i, from) { list = from.slice(); show(Math.max(0, list.indexOf(i))); lb.showModal(); }
function aim(e) {
  const r = lbImg.getBoundingClientRect();
  if (lbImg.classList.contains('zoomed')) return; // origin is set before zooming
  lbImg.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
}
lbImg.addEventListener('click', e => { aim(e); lbImg.classList.toggle('zoomed'); });
lbImg.addEventListener('pointermove', e => {
  if (!lbImg.classList.contains('zoomed')) return;
  const box = lbImg.parentElement.getBoundingClientRect();
  const x = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
  const y = Math.min(1, Math.max(0, (e.clientY - box.top) / box.height));
  lbImg.style.transformOrigin = `${x * 100}% ${y * 100}%`;
});
$('#lb-prev').addEventListener('click', () => show(at - 1));
$('#lb-next').addEventListener('click', () => show(at + 1));
$('#lb-close').addEventListener('click', () => lb.close());
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-imgbox')) lb.close(); });
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
});
