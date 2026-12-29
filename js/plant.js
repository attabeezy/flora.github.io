const $ = id => document.getElementById(id);
const index = PLANTS.findIndex(p => p.id === new URLSearchParams(location.search).get("id"));
const LICENCES = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC-BY": "https://creativecommons.org/licenses/by/4.0/",
  "CC-BY-SA": "https://creativecommons.org/licenses/by-sa/4.0/",
  "CC-BY-NC": "https://creativecommons.org/licenses/by-nc/4.0/",
  "CC-BY-NC-SA": "https://creativecommons.org/licenses/by-nc-sa/4.0/"
};

function link(text, href) {
  const a = document.createElement("a");
  a.textContent = text;
  a.href = href;
  return a;
}
const where = s => [s.place === "Ghana" ? s.place : s.place + ", Ghana", s.year].filter(Boolean).join(", ");
const credit = s => [
  link(s.by, "https://www.inaturalist.org/photos/" + s.id), ", ", link(s.licence.replace("CC-", "CC "), LICENCES[s.licence])
];

if (index < 0) {
  $("missing").hidden = false;
} else {
  const p = PLANTS[index];
  const src = i => `images/${p.id}/${String(i + 1).padStart(2, "0")}`;
  let current = 0;

  document.title = `${p.name} (${p.latin}) | Flora`;
  $("name").textContent = p.name;
  $("latin").textContent = p.latin;
  $("local").textContent = p.local;
  $("about").textContent = p.about;

  p.photos.forEach((s, i) => {
    const b = document.createElement("button");
    b.className = "shot";
    b.style.setProperty("--r", (s.w / s.h).toFixed(4));
    b.setAttribute("aria-label", `Open photo ${i + 1} of ${p.photos.length}`);
    const img = new Image(s.w, s.h);
    if (i > 3) img.loading = "lazy";
    img.alt = `${p.name}, ${where(s)}`;
    img.src = src(i) + "-thumb.webp";
    b.append(img);
    b.onclick = () => { show(i); $("viewer").showModal(); };
    $("gallery").append(b);

    const li = document.createElement("li");
    li.append(...credit(s), ". " + where(s));
    $("credits").append(li);
  });

  const total = PLANTS.length;
  [["Previous plant", PLANTS[(index - 1 + total) % total]], ["Next plant", PLANTS[(index + 1) % total]]].forEach(([label, q]) => {
    const a = link("", "plant.html?id=" + q.id);
    const small = document.createElement("small");
    small.textContent = label;
    a.append(small, q.name);
    $("pager").append(a);
  });

  function show(i) {
    current = (i + p.photos.length) % p.photos.length;
    const s = p.photos[current];
    const img = new Image(s.w, s.h);
    img.alt = `${p.name}, ${where(s)}`;
    img.src = src(current) + ".webp";
    $("full").replaceChildren(img);
    const title = document.createElement("strong");
    title.textContent = `${p.name}, ${current + 1} of ${p.photos.length}`;
    $("caption").replaceChildren(title, document.createElement("br"), where(s) + ". Photo: ", ...credit(s));
    new Image().src = src((current + 1) % p.photos.length) + ".webp";
  }

  $("prev").onclick = () => show(current - 1);
  $("next").onclick = () => show(current + 1);
  $("close").onclick = () => $("viewer").close();
  $("viewer").onkeydown = e => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  };
  let startX = null;
  $("full").ontouchstart = e => { startX = e.touches.length === 1 ? e.touches[0].clientX : null; };
  $("full").ontouchend = e => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  };
  $("full").onclick = e => { if (e.target === $("full")) $("viewer").close(); };
  $("page").hidden = false;
}
