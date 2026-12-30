const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

/* ---------- Message bref ---------- */
const toast = $(".toast");
let toastTimer;
function notify(text) {
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
}

/* Fonctions à brancher : tout élément [data-soon] (bouton ou formulaire). */
document.addEventListener("click", (e) => {
  const el = e.target.closest("button[data-soon]");
  if (el) notify(el.dataset.soon);
});
$$("form[data-soon]").forEach((form) =>
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    notify(form.dataset.soon);
  }),
);

/* ---------- Thème clair / sombre (sombre par défaut) ---------- */
/* Un script en ligne dans le <head> applique déjà le choix enregistré avant le premier affichage. */
const root = document.documentElement;
function setTheme(theme) {
  root.dataset.theme = theme;
  $(".theme").setAttribute("aria-pressed", theme === "light");
  $("meta[name=theme-color]").content = getComputedStyle(root).getPropertyValue("--bg").trim();
}
$(".theme").addEventListener("click", () => {
  const theme = root.dataset.theme === "light" ? "dark" : "light";
  localStorage.setItem("prime-geek-theme", theme);
  setTheme(theme);
});
/* pageshow couvre aussi le retour arrière, où la page est restaurée telle quelle. */
addEventListener("pageshow", () => setTheme(localStorage.getItem("prime-geek-theme") ?? "light"));

/* ---------- Menu mobile ---------- */
const burger = $(".burger");
const links = $(".links");
function toggleMenu(open) {
  links.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
}
burger.addEventListener("click", () => toggleMenu(!links.classList.contains("open")));
links.addEventListener("click", () => toggleMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && links.classList.contains("open")) {
    toggleMenu(false);
    burger.focus();
  }
});

/* ---------- Panier (compteur seul, 2 articles comme sur la maquette) ---------- */
const readCart = () => Number(sessionStorage.getItem("cart") ?? 2);
function showCart() {
  $(".count").textContent = readCart();
  $(".cart").setAttribute("aria-label", `Panier, ${readCart()} articles`);
}
showCart();
$$(".add").forEach((btn) =>
  btn.addEventListener("click", () => {
    sessionStorage.setItem("cart", readCart() + 1);
    showCart();
    notify(`${btn.dataset.name} ajouté au panier`);
    const use = $("use", btn);
    btn.classList.add("done");
    use.setAttribute("href", "#check");
    setTimeout(() => {
      btn.classList.remove("done");
      use.setAttribute("href", "#plus");
    }, 1200);
  }),
);

/* ---------- Boutique : recherche, filtres, tri ---------- */
const shop = $(".shop");
if (shop) {
  const list = $(".products");
  const products = $$(".product");
  const chips = $$(".chips button");
  const boxes = $$(".filters input");
  const search = $("#recherche");
  const sort = $("#tri");
  const universes = new Set();
  const plain = (s) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  const checked = (name) => boxes.filter((b) => b.name === name && b.checked).map((b) => b.value);

  function render() {
    const words = plain(search.value).split(/\s+/).filter(Boolean);
    const stock = checked("dispo");
    const prices = checked("prix").map((v) => v.split("-").map(Number));
    const brands = checked("licence");
    let shown = 0;

    for (const p of products) {
      const price = Number(p.dataset.price);
      const text = plain(`${p.textContent} ${p.dataset.brand}`);
      const ok =
        words.every((w) => text.includes(w)) &&
        (!universes.size || universes.has(p.dataset.cat)) &&
        (!stock.length || stock.some((s) => p.dataset.stock.split(" ").includes(s))) &&
        (!prices.length || prices.some(([min, max]) => price >= min && price < max)) &&
        (!brands.length || brands.includes(p.dataset.brand));
      p.hidden = !ok;
      shown += ok;
    }

    const dir = { asc: 1, desc: -1 }[sort.value];
    list.append(...(dir ? products.toSorted((a, b) => dir * (a.dataset.price - b.dataset.price)) : products));

    for (const c of chips) c.setAttribute("aria-pressed", c.value ? universes.has(c.value) : !universes.size);
    for (const b of boxes) if (b.name === "univers") b.checked = universes.has(b.value);
    const active = universes.size + stock.length + prices.length + brands.length;
    const filtered = active > 0 || words.length > 0;
    $(".filter-count").textContent = active;
    $(".showing").textContent = filtered ? `${shown} produit${shown > 1 ? "s" : ""}` : "1–6 sur 480 produits";
    $(".pager ul").hidden = filtered;
    $(".empty").hidden = shown > 0;
  }

  chips.forEach((c) =>
    c.addEventListener("click", () => {
      universes.clear();
      if (c.value) universes.add(c.value);
      render();
    }),
  );
  boxes.forEach((b) =>
    b.addEventListener("change", () => {
      if (b.name === "univers") universes[b.checked ? "add" : "delete"](b.value);
      render();
    }),
  );
  search.addEventListener("input", render);
  sort.addEventListener("change", render);
  $(".empty button").addEventListener("click", () => {
    universes.clear();
    boxes.forEach((b) => (b.checked = false));
    search.value = "";
    render();
  });
  $(".filter-toggle").addEventListener("click", (e) => {
    const open = $(".filters").classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded", open);
  });

  const wanted = new URLSearchParams(location.search).get("univers");
  if (chips.some((c) => c.value && c.value === wanted)) universes.add(wanted);
  const focusSearch = () => location.hash === "#recherche" && search.focus();
  addEventListener("hashchange", focusSearch);
  focusSearch();
  render();
}

/* ---------- Réservations : récapitulatif ---------- */
const booking = $("#reservation");
if (booking) {
  const euros = (n) => `${n.toFixed(2).replace(".", ",")} €`;
  const clock = (min) => {
    const h = String(Math.floor(min / 60) % 24).padStart(2, "0");
    return min % 60 ? `${h}h${min % 60}` : `${h}h`;
  };
  const set = (name, text) => ($(`[data-out="${name}"]`).textContent = text);

  function update() {
    const pick = Object.fromEntries(new FormData(booking));
    const minutes = Number(pick.duree);
    const start = Number(pick.heure) * 60;
    const duration = $("[name=duree]:checked");
    const row = pick.poste[0];
    const duo = pick.joueurs === "2";
    const base = Number(duration.dataset.price);

    set("date", pick.date);
    set("heure", `${clock(start)} – ${clock(start + minutes)}`);
    set("duree", duration.dataset.label);
    set("poste", `${row}-${pick.poste.slice(1).padStart(2, "0")} · rangée ${row}`);
    set("joueurs", duo ? "2 joueurs" : "1 joueur");
    set("session", `Session ${duration.dataset.label}`);
    set("base", euros(base));
    set("extra", duo ? euros(3) : "—");
    set("total", euros(base + (duo ? 3 : 0)));
    set("rangee", `Rangée ${row}`);
    $("[data-wall]").hidden = row !== "B";
  }
  booking.addEventListener("change", update);
  update();
}
