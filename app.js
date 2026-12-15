"use strict";
const $ = s => document.querySelector(s);
const NS = "http://www.w3.org/2000/svg";
const echap = t => String(t).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const simple = t => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[-'’]/g, " ");

/* ---------- données ---------- */
const nomDep = {};
GEO.deps.features.forEach(f => nomDep[f.properties.code] = f.properties.nom);
const dep = {};
DEPTS.forEach(d => { d.nom = nomDep[d.code]; dep[d.code] = d; });
const vin = {}; VINS.forEach(v => vin[v.id] = v);
const fromage = {}; FROMAGES.forEach(f => fromage[f.id] = f);
const vinDuDep = {}; VINS.forEach(v => v.deps.forEach(c => vinDuDep[c] = v.id));

const TEINTES = { "11":"#8a6fa8", "24":"#7fa35a", "27":"#a8485a", "28":"#5f9e77", "32":"#4f7fa8", "44":"#c98b2e", "52":"#4e9a9a", "53":"#46688f", "75":"#b5623c", "76":"#c4573f", "84":"#6f8f4e", "93":"#d19a3a", "94":"#8c6b4f" };
const LAITS = { "vache":"#d9962b", "chèvre":"#5d8f5a", "brebis":"#7b5ea7", "brebis ou chèvre":"#7b5ea7" };

const COUCHES = {
  regions: { titre:"Régions", intro:"Touche une région : ses villes, ses plats, ses produits.", un:"région", ids:Object.keys(REGIONS), nom:id => REGIONS[id].nom },
  departements: { titre:"Départements", intro:"96 départements : numéro, préfecture et une chose à goûter.", un:"département", ids:DEPTS.map(d => d.code), nom:id => dep[id].nom },
  vins: { titre:"Vins", intro:"Touche un vignoble pour voir ses appellations (zones simplifiées par départements).", un:"vignoble", ids:VINS.map(v => v.id), nom:id => vin[id].nom },
  fromages: { titre:"Fromages", intro:"Les fromages AOP, placés dans leur berceau. Zoome pour lire les noms.", un:"fromage", ids:FROMAGES.map(f => f.id), nom:id => fromage[id].nom }
};

/* ---------- progression ---------- */
const CLE = "terroirs.progres";
let progres = {};
try { progres = JSON.parse(localStorage.getItem(CLE)) || {}; } catch (e) { progres = {}; }
// anciennes sauvegardes : fromages repérés par leur rang (f0, f1…), l'ordre d'origine n'a pas changé
Object.keys(progres).forEach(k => {
  const m = /^fromages:f(\d+)$/.exec(k);
  if (!m || !FROMAGES[+m[1]]) return;
  progres["fromages:" + FROMAGES[+m[1]].id] = progres[k];
  delete progres[k];
  try { localStorage.setItem(CLE, JSON.stringify(progres)); } catch (e) {}
});
const score = (c, id) => progres[c + ":" + id] || 0;
function noter(c, id, s) {
  progres[c + ":" + id] = Math.max(score(c, id), s);
  try { localStorage.setItem(CLE, JSON.stringify(progres)); } catch (e) {}
  window.dispatchEvent(new Event("terroirs:change"));
}
const acquis = c => COUCHES[c].ids.filter(id => score(c, id) >= 1).length;

/* ---------- état ---------- */
let couche = "regions", choisi = null, quiz = null;

/* ---------- projection et dessin ---------- */
const K = Math.cos(46.5 * Math.PI / 180);
const xy = (lat, lon) => [(lon + 5.3) * K * 100, (51.2 - lat) * 100];
const anneaux = g => g.type === "Polygon" ? g.coordinates : g.coordinates.flat();
const chemin = g => anneaux(g).map(r => "M" + r.map(([lon, lat]) => xy(lat, lon).map(n => n.toFixed(1)).join(" ")).join("L") + "Z").join("");
function boite(geoms) {
  let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9;
  geoms.forEach(g => anneaux(g).forEach(r => r.forEach(([lon, lat]) => { const [x, y] = xy(lat, lon); x1 = Math.min(x1, x); y1 = Math.min(y1, y); x2 = Math.max(x2, x); y2 = Math.max(y2, y); })));
  return { x:x1, y:y1, w:x2 - x1, h:y2 - y1 };
}
const D = {}; GEO.deps.features.forEach(f => D[f.properties.code] = { g:f.geometry, d:chemin(f.geometry), b:boite([f.geometry]) });
const R = {}; GEO.regs.features.forEach(f => R[f.properties.code] = { g:f.geometry, d:chemin(f.geometry), b:boite([f.geometry]) });
const FRANCE = boite(GEO.regs.features.map(f => f.geometry));

const svg = $("#carte");
let vue = { ...FRANCE };
let etiquettes = [], points = [];

function el(nom, attrs, parent) {
  const e = document.createElementNS(NS, nom);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  (parent || svg).appendChild(e);
  return e;
}
const centre = b => [b.x + b.w / 2, b.y + b.h / 2];
// pixels écran par unité de carte
const echelle = () => Math.min(svg.clientWidth / vue.w, svg.clientHeight / vue.h) || 1;

function zone(d, id, teinte, opacite) {
  el("path", { d, class:"zone", fill:teinte, "fill-opacity":opacite, "data-id":id });
}
const opaciteDe = (c, id) => 0.45 + 0.55 * score(c, id);
function etiquette(x, y, texte, taille, seuil, dy) {
  const t = el("text", { x, y });
  t.textContent = texte;
  etiquettes.push({ t, y, taille, seuil:seuil || 0, dy:dy || 0 });
}
function point(lat, lon, r, teinte, id) {
  const [x, y] = xy(lat, lon);
  const c = el("circle", { cx:x, cy:y, fill:teinte });
  if (id) c.setAttribute("data-point", id); else c.style.pointerEvents = "none";
  points.push({ c, r });
  return [x, y];
}

function dessiner() {
  svg.textContent = "";
  etiquettes = []; points = [];
  const muet = quiz !== null;

  if (couche === "regions") {
    for (const id in R) zone(R[id].d, id, TEINTES[id], opaciteDe(couche, id));
    if (!muet) for (const id in R) {
      if (id === choisi) continue;
      const [x, y] = centre(R[id].b);
      etiquette(x, y, (score(couche, id) >= 1 ? "★ " : "") + REGIONS[id].nom, 11, id === "11" ? 1 : 0);
    }
  } else if (couche === "departements") {
    for (const c in D) zone(D[c].d, c, TEINTES[dep[c].reg], opaciteDe(couche, c));
    for (const id in R) el("path", { d:R[id].d, class:"contour" });
    if (!muet) for (const c in D) {
      const [x, y] = centre(D[c].b);
      const petit = ["75", "92", "93", "94"].includes(c);
      etiquette(x, y, c, 11, petit ? 4 : 0.55);
      etiquette(x, y, dep[c].nom, 10, petit ? 6 : 1.7, 12);
    }
  } else if (couche === "vins") {
    for (const c in D) {
      const v = vinDuDep[c];
      if (v) zone(D[c].d, v, vin[v].couleur, 0.4 + 0.6 * score(couche, v));
      else el("path", { d:D[c].d, fill:"var(--vierge)" });
    }
    if (!muet) VINS.forEach(v => {
      if (v.id === choisi) return;
      const b = boite(v.deps.slice(0, v.id === "sudouest" ? 6 : 99).map(c => D[c].g));
      const [x, y] = centre(b);
      etiquette(x, y, (score(couche, v.id) >= 1 ? "★ " : "") + v.nom, 11, 0);
    });
  } else {
    for (const id in R) zone(R[id].d, id, TEINTES[id], 0.18);
    for (const id in R) el("path", { d:R[id].d, class:"contour" });
  }

  if (choisi !== null && !muet) {
    if (couche === "regions") el("path", { d:R[choisi].d, class:"choisi" });
    if (couche === "departements") el("path", { d:D[choisi].d, class:"choisi" });
    if (couche === "vins") vin[choisi].deps.forEach(c => el("path", { d:D[c].d, class:"contour" }));
  }

  if (couche === "fromages" && !muet) FROMAGES.forEach(f => {
    const [x, y] = point(f.lat, f.lon, score(couche, f.id) >= 1 ? 8 : 6, LAITS[f.lait], f.id);
    if (f.id === choisi) points[points.length - 1].c.classList.add("choisi");
    etiquette(x, y, (score(couche, f.id) >= 1 ? "★ " : "") + f.nom, 11, f.id === choisi ? 0 : 2.2, -11);
  });
  if (couche === "regions" && choisi !== null && !muet) REGIONS[choisi].villes.forEach(([nom, lat, lon], i) => {
    const [x, y] = point(lat, lon, nom === REGIONS[choisi].chef ? 6 : 4, "var(--encre)");
    etiquette(x, y, nom, 11, i < 3 ? 0 : 1.8, -10);
  });
  if (couche === "departements" && choisi !== null && !muet) etiquette(...centre(D[choisi].b), dep[choisi].nom, 13, 0, -14);
  if (couche === "vins" && choisi !== null && !muet) vin[choisi].aoc.forEach(([nom, lat, lon], i) => {
    const [x, y] = point(lat, lon, 5, "var(--encre)", "a" + i);
    etiquette(x, y, nom, 11, i % 2 ? 2.4 : 0, -10);
  });
  ajuster();
  legende();
}

// garde textes et points à taille constante à l'écran
function ajuster() {
  svg.setAttribute("viewBox", `${vue.x} ${vue.y} ${vue.w} ${vue.h}`);
  const e = echelle();
  const niveau = e / (Math.min(svg.clientWidth / FRANCE.w, svg.clientHeight / FRANCE.h) || 1);
  etiquettes.forEach(({ t, y, taille, seuil, dy }) => {
    t.style.display = niveau >= seuil ? "" : "none";
    t.style.fontSize = taille / e + "px";
    t.style.strokeWidth = 3 / e + "px";
    t.setAttribute("y", y + dy / e);
  });
  points.forEach(p => p.c.setAttribute("r", p.r / e));
}

function legende() {
  const l = $("#legende");
  if (couche === "fromages") l.innerHTML = `<span><i style="background:${LAITS.vache}"></i>vache</span><span><i style="background:${LAITS["chèvre"]}"></i>chèvre</span><span><i style="background:${LAITS.brebis}"></i>brebis</span>`;
  else l.textContent = "Pâle : à découvrir · Vif : maîtrisé";
}

/* ---------- zoom et déplacement ---------- */
let anim = 0;
function aller(b, marge) {
  const m = marge === undefined ? 0.12 : marge;
  const but = { x:b.x - b.w * m, y:b.y - b.h * m, w:b.w * (1 + 2 * m), h:b.h * (1 + 2 * m) };
  cancelAnimationFrame(anim);
  const dep0 = { ...vue }, t0 = performance.now();
  const pas = t => {
    const p = Math.min(1, (t - t0) / 350), q = 1 - Math.pow(1 - p, 3);
    for (const k of ["x", "y", "w", "h"]) vue[k] = dep0[k] + (but[k] - dep0[k]) * q;
    ajuster();
    if (p < 1) anim = requestAnimationFrame(pas);
  };
  if (document.hidden) { vue = but; ajuster(); } else anim = requestAnimationFrame(pas);
}
const accueilCarte = () => aller(FRANCE, 0.03);

function versCarte(cx, cy) {
  const p = new DOMPoint(cx, cy).matrixTransform(svg.getScreenCTM().inverse());
  return [p.x, p.y];
}
function zoomer(f, cx, cy) {
  cancelAnimationFrame(anim);
  const r = svg.getBoundingClientRect();
  const [x, y] = versCarte(cx === undefined ? r.left + r.width / 2 : cx, cy === undefined ? r.top + r.height / 2 : cy);
  const w = Math.min(FRANCE.w * 1.6, Math.max(FRANCE.w / 25, vue.w / f));
  const k = w / vue.w;
  vue = { x:x - (x - vue.x) * k, y:y - (y - vue.y) * k, w, h:vue.h * k };
  ajuster();
}
const doigts = new Map();
let depart = null, bouge = false;
svg.addEventListener("pointerdown", ev => {
  svg.setPointerCapture(ev.pointerId);
  doigts.set(ev.pointerId, [ev.clientX, ev.clientY]);
  if (doigts.size === 1) { depart = { x:ev.clientX, y:ev.clientY, cible:ev.target }; bouge = false; }
  else bouge = true;
});
svg.addEventListener("pointermove", ev => {
  const avant = doigts.get(ev.pointerId);
  if (!avant) return;
  const apres = [ev.clientX, ev.clientY];
  if (doigts.size === 1) {
    if (!bouge && Math.hypot(apres[0] - depart.x, apres[1] - depart.y) < 7) return;
    bouge = true;
    cancelAnimationFrame(anim);
    const e = echelle();
    vue.x -= (apres[0] - avant[0]) / e;
    vue.y -= (apres[1] - avant[1]) / e;
    doigts.set(ev.pointerId, apres);
    ajuster();
  } else {
    const autre = [...doigts].find(([id]) => id !== ev.pointerId)[1];
    const d0 = Math.hypot(avant[0] - autre[0], avant[1] - autre[1]);
    const d1 = Math.hypot(apres[0] - autre[0], apres[1] - autre[1]);
    doigts.set(ev.pointerId, apres);
    if (d0 > 0) zoomer(d1 / d0, (apres[0] + autre[0]) / 2, (apres[1] + autre[1]) / 2);
  }
});
const lacher = ev => {
  if (!doigts.delete(ev.pointerId)) return;
  if (ev.type === "pointerup" && doigts.size === 0 && !bouge) toucher(depart.cible);
};
svg.addEventListener("pointerup", lacher);
svg.addEventListener("pointercancel", lacher);
svg.addEventListener("wheel", ev => { ev.preventDefault(); zoomer(ev.deltaY < 0 ? 1.2 : 1 / 1.2, ev.clientX, ev.clientY); }, { passive:false });
$("#plus").onclick = () => zoomer(1.5);
$("#moins").onclick = () => zoomer(1 / 1.5);
$("#tout").onclick = accueilCarte;

function toucher(cible) {
  const id = cible.getAttribute("data-id"), p = cible.getAttribute("data-point");
  if (quiz) { if (id) repondreCarte(id, cible); return; }
  if (couche === "fromages") { if (p) choisir(p, false); else if (id) fichesRegionFromages(id); return; }
  if (couche === "vins" && p) { const a = $("#" + p); if (a) { $("#fiche").classList.add("grand"); a.open = true; a.scrollIntoView({ block:"start", behavior:"smooth" }); } return; }
  if (id) choisir(id);
}

/* ---------- fiches ---------- */
function afficher(html) {
  const c = $("#contenu");
  c.innerHTML = html;
  c.scrollTop = 0;
}
const liste = t => `<ul class="liste">${t.map(x => `<li>${x}</li>`).join("")}</ul>`;
const puces = (c, ids) => `<div class="puces">${ids.map(id => `<button class="puce${score(c, id) >= 1 ? " ok" : ""}" data-voir="${c}:${id}">${score(c, id) >= 1 ? "★ " : ""}${echap(COUCHES[c].nom(id))}</button>`).join("")}</div>`;
function boutons(id) {
  const s = score(couche, id);
  return `<button class="principal" data-action="tester">${s >= 1 ? "Me retester" : "Je me teste (pour colorier)"}</button>
  <p class="etat">${s >= 1 ? "★ Maîtrisé" : s > 0 ? `Meilleur score : ${Math.round(s * 100)} %. Un sans-faute pour décrocher l'étoile.` : "Pas encore testé."}</p>`;
}

function ficheAccueil() {
  const C = COUCHES[couche];
  const total = Object.keys(COUCHES).reduce((n, c) => n + COUCHES[c].ids.length, 0);
  const faits = Object.keys(COUCHES).reduce((n, c) => n + acquis(c), 0);
  let groupes;
  if (couche === "departements") groupes = Object.keys(REGIONS).map(r => `<details><summary>${echap(REGIONS[r].nom)}</summary>${puces(couche, DEPTS.filter(d => d.reg === r).map(d => d.code))}</details>`).join("");
  else if (couche === "fromages") groupes = Object.keys(REGIONS).map(r => [r, FROMAGES.filter(f => f.reg === r)]).filter(([, l]) => l.length).map(([r, l]) => `<details><summary>${echap(REGIONS[r].nom)} (${l.length})</summary>${puces(couche, l.map(f => f.id))}</details>`).join("");
  else groupes = puces(couche, C.ids);
  afficher(`<h2>${C.titre}</h2><p class="accroche">${C.intro}</p>
    <button class="principal" data-action="defi">Lance-moi un défi</button>
    <p class="etat">${acquis(couche)} sur ${C.ids.length} sur cette carte · ${faits} sur ${total} en tout.</p>
    <h3>La liste</h3>${groupes}
    <button class="secondaire" data-action="effacer">Remettre ma progression à zéro</button>`);
}

function fiche(id) {
  let h = "";
  if (couche === "regions") {
    const r = REGIONS[id];
    h = `<h2>${echap(r.nom)}</h2><p class="sous">Chef-lieu : ${echap(r.chef)}</p><p class="accroche">${r.accroche}</p>${boutons(id)}
      <h3>Villes importantes</h3>${liste(r.villes.map(v => `<b>${v[0]}</b> — ${v[3]}`))}
      <h3>À table</h3>${liste(r.plats)}<h3>Produits du terroir</h3>${liste(r.produits)}
      <p class="savais"><b>Le savais-tu ?</b> ${r.savais}</p>
      <h3>Fromages AOP</h3>${puces("fromages", FROMAGES.filter(f => f.reg === id).map(f => f.id)) || ""}
      <h3>Départements</h3>${puces("departements", DEPTS.filter(d => d.reg === id).map(d => d.code))}`;
    if (!FROMAGES.some(f => f.reg === id)) h = h.replace(`<h3>Fromages AOP</h3><div class="puces"></div>`, "");
  } else if (couche === "departements") {
    const d = dep[id];
    h = `<h2>${echap(d.nom)} (${d.code})</h2><p class="sous">${echap(REGIONS[d.reg].nom)}</p>
      <h3>Préfecture</h3><p>${echap(d.pref)}</p><h3>À goûter</h3><p>${echap(d.gout)}</p>${boutons(id)}
      <h3>Sa région</h3>${puces("regions", [d.reg])}`;
  } else if (couche === "vins") {
    const v = vin[id];
    h = `<h2>${echap(v.nom)}</h2><p class="sous">Vignoble</p>${boutons(id)}
      <h3>Cépages</h3><p>${v.cepages}</p><h3>Accords</h3><p>${v.accord}</p>
      <h3>Appellations</h3>${v.aoc.map((a, i) => `<details id="a${i}"><summary><b>${a[0]}</b> <span class="sous">· ${a[3]}</span></summary><p>Cépages : ${a[4]}<br>${a[5]}</p></details>`).join("")}
      <p class="savais"><b>Le savais-tu ?</b> ${v.savais}</p>`;
  } else {
    const f = fromage[id];
    h = `<h2>${echap(f.nom)}</h2><p class="sous">Fromage AOP · ${echap(REGIONS[f.reg].nom)}</p>
      <h3>Lait</h3><p>${f.lait}</p><h3>Famille</h3><p>${f.famille}</p><h3>Avec quoi ?</h3><p>${f.accord}</p>
      <p class="savais"><b>À retenir.</b> ${f.retenir}</p>${boutons(id)}
      <h3>Sa région</h3>${puces("regions", [f.reg])}`;
  }
  afficher(h + `<button class="secondaire" data-action="retour">Retour à la liste</button>`);
}

function fichesRegionFromages(r) {
  const l = FROMAGES.filter(f => f.reg === r);
  choisi = null; dessiner(); aller(R[r].b);
  afficher(`<h2>${echap(REGIONS[r].nom)}</h2><p class="sous">${l.length ? l.length + " fromage(s) AOP" : "Pas de fromage AOP propre à cette région sur cette carte."}</p><h3>À découvrir</h3>${puces("fromages", l.map(f => f.id))}<button class="secondaire" data-action="retour">Retour à la liste</button>`);
}

function choisir(id, zoomerDessus = true) {
  choisi = id;
  $("#fiche").classList.remove("grand");
  dessiner();
  fiche(id);
  requestAnimationFrame(() => {
    if (couche === "regions") aller(R[id].b);
    else if (couche === "departements") aller(D[id].b, 0.9);
    else if (couche === "vins") aller(boite(vin[id].deps.map(c => D[c].g)));
    else if (zoomerDessus) { const [x, y] = xy(fromage[id].lat, fromage[id].lon); aller({ x:x - 90, y:y - 90, w:180, h:180 }, 0); }
    else ajuster();
  });
}

function changerCouche(c) {
  couche = c; choisi = null; quiz = null;
  $("#consigne").hidden = true;
  $("#fiche").classList.remove("grand");
  document.querySelectorAll("nav button").forEach(b => b.classList.toggle("actif", b.dataset.couche === c));
  dessiner(); accueilCarte(); jauge(); ficheAccueil();
}
function jauge() {
  const C = COUCHES[couche], n = acquis(couche);
  const somme = C.ids.reduce((t, id) => t + score(couche, id), 0);
  $("#barre").style.width = (100 * somme / C.ids.length) + "%";
  $("#compteur").textContent = `${n} / ${C.ids.length} ${C.un}${C.ids.length > 1 ? "s" : ""} maîtrisé${couche === "regions" ? "es" : "s"}`;
}

/* ---------- quiz ---------- */
// question à choix : la bonne réponse + 3 leurres différents
function choix(texte, bonne, autres) {
  const leurres = melange([...new Set(autres)].filter(a => a !== bonne)).slice(0, 3);
  return { texte, bonne, options:melange([bonne, ...leurres]) };
}
const surCarte = (texte, fond, cible, nom) => ({ texte, carte:fond, cible, nom });

function questions(id) {
  if (couche === "regions") {
    const r = REGIONS[id], autres = Object.keys(REGIONS).filter(k => k !== id).map(k => REGIONS[k]);
    const plat = melange(r.plats)[0], ville = melange(r.villes.filter(v => v[0] !== r.chef))[0];
    return [
      surCarte(`Touche la région : ${r.nom}`, "regions", id, r.nom),
      choix(`Quel est le chef-lieu de la région ${r.nom} ?`, r.chef, [...r.villes.map(v => v[0]), ...autres.map(a => a.chef)]),
      choix(`Quelle spécialité vient de la région ${r.nom} ?`, plat, autres.flatMap(a => a.plats)),
      choix(`Quelle ville se trouve dans la région ${r.nom} ?`, ville[0], autres.flatMap(a => a.villes.map(v => v[0])))
    ];
  }
  if (couche === "departements") {
    const d = dep[id], voisins = DEPTS.filter(x => x.reg === d.reg && x.code !== id);
    return [
      surCarte(`Touche le département : ${d.nom}`, "departements", id, d.nom),
      choix(`Quel est le numéro du département ${d.nom} ?`, d.code, melange(DEPTS).slice(0, 8).map(x => x.code)),
      choix(`Quelle est la préfecture du département ${d.nom} ?`, d.pref, [...voisins.map(x => x.pref), ...melange(DEPTS).slice(0, 4).map(x => x.pref)])
    ];
  }
  if (couche === "vins") {
    const v = vin[id], autres = VINS.filter(x => x.id !== id), a = melange(v.aoc);
    return [
      surCarte(`Touche le vignoble : ${v.nom}`, "vins", id, v.nom),
      choix(`Quelle appellation appartient au vignoble ${v.nom} ?`, a[0][0], autres.flatMap(x => x.aoc.map(y => y[0]))),
      choix(`Quels cépages pour l'appellation ${a[1][0]} ?`, a[1][4], VINS.flatMap(x => x.aoc.map(y => y[4]))),
      choix(`Que produit l'appellation ${a[a.length > 2 ? 2 : 0][0]} ?`, a[a.length > 2 ? 2 : 0][3], VINS.flatMap(x => x.aoc.map(y => y[3])))
    ];
  }
  const f = fromage[id];
  return [
    surCarte(`Dans quelle région naît ce fromage : ${f.nom} ? Touche-la.`, "regions", f.reg, REGIONS[f.reg].nom),
    choix(`${f.nom} : quel lait ?`, f.lait, ["vache", "chèvre", "brebis", "brebis ou chèvre"]),
    choix(`${f.nom} : quelle famille de pâte ?`, f.famille, FROMAGES.map(x => x.famille)),
    choix(`Quel fromage correspond : « ${f.retenir.replace(new RegExp(f.nom, "gi"), "…")} »`, f.nom, FROMAGES.map(x => x.nom))
  ];
}

function tester(id) {
  quiz = { id, liste:questions(id), n:0, bons:0, repondu:false };
  accueilCarte();
  poser();
}
function poser() {
  const q = quiz.liste[quiz.n];
  quiz.repondu = false;
  const tete = `<p class="sous">Question ${quiz.n + 1} sur ${quiz.liste.length}</p>`;
  const stop = `<button class="secondaire" data-action="stop">Arrêter</button>`;
  const consigne = $("#consigne");
  if (q.carte) {
    const vraie = couche;
    couche = q.carte; dessiner(); couche = vraie;
    consigne.textContent = q.texte; consigne.hidden = false;
    $("#legende").textContent = "";
    $("#fiche").classList.remove("grand");
    afficher(`${tete}<h2>${echap(q.texte)}</h2><p class="accroche">Tu peux zoomer et déplacer la carte.</p><div id="suite"></div>${stop}`);
  } else {
    dessiner(); consigne.hidden = true;
    $("#fiche").classList.add("grand");
    afficher(`${tete}<h2>${echap(q.texte)}</h2>${q.options.map((o, i) => `<button class="reponse" data-rep="${i}">${echap(o)}</button>`).join("")}<div id="suite"></div>${stop}`);
  }
}
function corriger(juste, message) {
  quiz.repondu = true;
  if (juste) quiz.bons++;
  $("#suite").innerHTML = `<p class="savais"><b>${juste ? "Bien joué !" : "Pas tout à fait."}</b> ${message}</p><button class="principal" data-action="suivant">${quiz.n + 1 < quiz.liste.length ? "Question suivante" : "Voir mon score"}</button>`;
  $("#suite").scrollIntoView({ block:"nearest" });
}
function repondreCarte(id, cible) {
  const q = quiz.liste[quiz.n];
  if (!q.carte || quiz.repondu) return;
  const juste = id === q.cible;
  const peindre = (cle, couleur) => svg.querySelectorAll(`path.zone[data-id="${cle}"]`).forEach(p => { p.style.fill = couleur; p.style.fillOpacity = 1; });
  if (!juste) peindre(id, "var(--faux)");
  peindre(q.cible, "var(--juste)");
  $("#consigne").hidden = true;
  $("#fiche").classList.add("grand");
  const touche = q.carte === "regions" ? REGIONS[id].nom : q.carte === "departements" ? dep[id].nom : vin[id].nom;
  corriger(juste, juste ? `C'est bien ${echap(q.nom)}.` : `Tu as touché ${echap(touche)}. La bonne réponse est en vert : ${echap(q.nom)}.`);
}
function repondreChoix(i) {
  const q = quiz.liste[quiz.n];
  if (quiz.repondu) return;
  const juste = q.options[i] === q.bonne;
  document.querySelectorAll(".reponse").forEach((b, k) => {
    b.disabled = true;
    if (q.options[k] === q.bonne) b.classList.add("juste");
    else if (k === i) b.classList.add("faux");
  });
  corriger(juste, juste ? "" : `La réponse : ${echap(q.bonne)}.`);
}
function suivant() {
  if (++quiz.n < quiz.liste.length) return poser();
  const { id, bons } = quiz, total = quiz.liste.length;
  noter(couche, id, bons / total);
  quiz = null; choisi = id;
  $("#consigne").hidden = true;
  dessiner(); jauge();
  const parfait = bons === total;
  afficher(`<h2>${bons} / ${total}</h2><p class="accroche">${parfait ? `★ ${echap(COUCHES[couche].nom(id))} : maîtrisé, ta carte se colorie !` : "Relis la fiche et réessaie : il faut un sans-faute pour l'étoile."}</p>
    <button class="principal" data-action="${parfait ? "defi" : "tester"}">${parfait ? "Défi suivant" : "Réessayer"}</button>
    <button class="secondaire" data-action="fiche">Relire la fiche</button>
    <button class="secondaire" data-action="retour">Retour à la liste</button>`);
}
// propose d'abord ce qui a été commencé, puis du nouveau
function defi() {
  const ids = COUCHES[couche].ids;
  const entames = ids.filter(id => score(couche, id) > 0 && score(couche, id) < 1);
  const neufs = ids.filter(id => !score(couche, id));
  const bassin = entames.length ? entames : neufs.length ? neufs : ids;
  const id = melange(bassin.filter(x => x !== choisi).concat(bassin))[0];
  choisi = id;
  tester(id);
}

$("#contenu").addEventListener("click", ev => {
  const b = ev.target.closest("button");
  if (!b) return;
  if (b.dataset.rep !== undefined) return repondreChoix(+b.dataset.rep);
  if (b.dataset.voir) {
    const [c, id] = b.dataset.voir.split(":");
    if (c !== couche) changerCouche(c);
    return choisir(id);
  }
  const a = b.dataset.action;
  if (a === "tester") tester(choisi);
  else if (a === "defi") defi();
  else if (a === "suivant") suivant();
  else if (a === "fiche") choisir(choisi);
  else if (a === "retour" || a === "stop") changerCouche(couche);
  else if (a === "effacer" && confirm("Effacer toute ta progression ?")) effacerTout();
});
async function effacerTout() {
  // connecté : on efface aussi en ligne, sinon la progression reviendrait depuis un autre appareil
  if (window.Sync && Sync.connecte()) {
    try { await Sync.effacerDistant(); }
    catch (e) { alert("Pas de connexion : impossible d'effacer aussi sur tes autres appareils. Réessaie avec du réseau."); return; }
  }
  Terroirs.effacer();
  changerCouche(couche);
}
$("#poignee").onclick = () => $("#fiche").classList.toggle("grand");

/* ---------- recherche ---------- */
const INDEX = [];
for (const id in REGIONS) {
  INDEX.push([REGIONS[id].nom, "région", "regions", id]);
  REGIONS[id].villes.forEach(v => INDEX.push([v[0], "ville", "regions", id]));
  REGIONS[id].plats.forEach(p => INDEX.push([p, "spécialité", "regions", id]));
}
DEPTS.forEach(d => {
  INDEX.push([`${d.nom} (${d.code})`, "département", "departements", d.code]);
  INDEX.push([d.pref, "préfecture", "departements", d.code]);
});
VINS.forEach(v => {
  INDEX.push([v.nom, "vignoble", "vins", v.id]);
  v.aoc.forEach(a => INDEX.push([a[0], "appellation", "vins", v.id]));
});
FROMAGES.forEach(f => INDEX.push([f.nom, "fromage", "fromages", f.id]));

const champ = $("#recherche"), res = $("#resultats");
champ.addEventListener("input", () => {
  const q = simple(champ.value.trim());
  const trouve = q.length < 2 ? [] : INDEX.map((e, i) => [e, i]).filter(([e]) => simple(e[0]).includes(q)).slice(0, 12);
  res.innerHTML = trouve.map(([e, i]) => `<li><button data-i="${i}">${echap(e[0])}<small>${e[1]}</small></button></li>`).join("");
  res.hidden = !trouve.length;
});
res.addEventListener("click", ev => {
  const b = ev.target.closest("button");
  if (!b) return;
  const [, , c, id] = INDEX[+b.dataset.i];
  res.hidden = true; champ.value = ""; champ.blur();
  changerCouche(c); choisir(id);
});

/* ---------- accroches pour la synchronisation (sync.js) ---------- */
const CLE_VALIDE = /^(regions|departements|vins|fromages):[a-z0-9-]+$/;
function actualiser() {
  if (quiz) return;
  dessiner(); jauge();
  if (!document.querySelector("#panneau-compte")) { if (choisi !== null) fiche(choisi); else ficheAccueil(); }
}
window.Terroirs = {
  lire: () => ({ ...progres }),
  // garde le meilleur score de chaque élément ; rien n'est jamais baissé
  fusionner(distant) {
    let change = false;
    for (const k in distant || {}) {
      const v = Number(distant[k]);
      if (CLE_VALIDE.test(k) && v > 0 && v <= 1 && v > (progres[k] || 0)) { progres[k] = v; change = true; }
    }
    if (change) { try { localStorage.setItem(CLE, JSON.stringify(progres)); } catch (e) {} actualiser(); }
    return change;
  },
  effacer() {
    progres = {};
    try { localStorage.removeItem(CLE); } catch (e) {}
    actualiser();
  },
  afficher
};

/* ---------- démarrage ---------- */
$("#onglets").innerHTML = Object.keys(COUCHES).map(c => `<button data-couche="${c}">${COUCHES[c].titre}</button>`).join("");
$("#onglets").addEventListener("click", ev => { const b = ev.target.closest("button"); if (b) changerCouche(b.dataset.couche); });
new ResizeObserver(() => ajuster()).observe(svg);
vue = { x:FRANCE.x - 15, y:FRANCE.y - 15, w:FRANCE.w + 30, h:FRANCE.h + 30 };
changerCouche("regions");
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("sw.js");
