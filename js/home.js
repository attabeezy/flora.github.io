const $ = id => document.getElementById(id);
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
// Ignore case and accents, and let "abe" find "Abɛ".
const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ɛ/g, "e").replace(/ɔ/g, "o");

let type = "All";

function card(p, i) {
  const a = el("a", "card");
  a.href = "plant.html?id=" + p.id;
  const frame = el("span", "frame");
  const img = new Image(720, 900);
  if (i > 7) img.loading = "lazy";
  img.alt = "";
  img.src = `images/${p.id}/cover.webp`;
  frame.append(img);
  const meta = el("span", "meta");
  meta.append(el("span", "latin", p.latin), el("span", "", p.photos.length + " photos"));
  a.append(frame, el("span", "name", p.name), meta);
  const li = el("li");
  li.append(a);
  return li;
}

function render() {
  const q = plain($("search").value.trim());
  const shown = PLANTS.filter(p => (type === "All" || p.type === type) &&
    plain(p.name + " " + p.latin + " " + p.local).includes(q));
  $("grid").replaceChildren(...shown.map(card));
  $("empty").hidden = shown.length > 0;
}

["All", ...new Set(PLANTS.map(p => p.type))].forEach(t => {
  const b = el("button", "", t);
  b.setAttribute("aria-pressed", t === type);
  b.onclick = () => {
    type = t;
    [...$("filters").children].forEach(c => c.setAttribute("aria-pressed", c === b));
    render();
  };
  $("filters").append(b);
});

$("search").oninput = render;
render();
