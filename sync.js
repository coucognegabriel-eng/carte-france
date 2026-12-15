"use strict";
// Compte et synchronisation de la progression (Firebase).
// La carte marche toujours sans connexion : ici on ne fait que partager le meilleur score de chaque élément.
// Le service Firebase n'est chargé que si tu as déjà un compte ou si tu ouvres « Compte ».
(() => {
  const CONFIG = {
    apiKey:"AIzaSyDtHBeEjprWeUDruB1WEHOgxtfacXoYg1s",
    authDomain:"carte-france-f7ea3.firebaseapp.com",
    projectId:"carte-france-f7ea3",
    storageBucket:"carte-france-f7ea3.firebasestorage.app",
    messagingSenderId:"531227302546",
    appId:"1:531227302546:web:f856285a0853550f49244b"
  };
  const BASE = "https://www.gstatic.com/firebasejs/13.5.1/";
  const ADRESSE = "https://coucognegabriel-eng.github.io/carte-france/";
  const CLE_COMPTE = "terroirs.compte", CLE_RAZ = "terroirs.raz";
  const bouton = document.querySelector("#compte");
  const enLigneOk = location.protocol === "https:" || location.hostname === "localhost";
  const echap = t => String(t).replace(/[&<>"]/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;" }[c]));
  const lireLocal = cle => { try { return localStorage.getItem(cle); } catch (e) { return null; } };
  const ecrireLocal = (cle, v) => { try { v === null ? localStorage.removeItem(cle) : localStorage.setItem(cle, v); } catch (e) {} };
  const compteConnu = () => !!lireLocal(CLE_COMPTE);
  const razLocal = () => Number(lireLocal(CLE_RAZ)) || 0;

  let sdk = null, auth = null, db = null, user = null, chargement = null;
  let statut = "", minuteur = 0, derniere = 0;

  const MESSAGES = {
    "auth/invalid-credential":"E-mail ou mot de passe incorrect.",
    "auth/wrong-password":"E-mail ou mot de passe incorrect.",
    "auth/user-not-found":"E-mail ou mot de passe incorrect.",
    "auth/invalid-email":"Adresse e-mail invalide.",
    "auth/missing-password":"Écris ton mot de passe.",
    "auth/email-already-in-use":"Un compte existe déjà avec cet e-mail : touche « Se connecter ».",
    "auth/weak-password":"Mot de passe trop court : 6 caractères minimum.",
    "auth/network-request-failed":"Pas de connexion à Internet.",
    "auth/too-many-requests":"Trop d'essais : attends un peu avant de réessayer."
  };
  const messageErreur = e => MESSAGES[e && e.code] || (e && e.code ? "Erreur : " + e.code : "Pas de connexion à Internet.");

  function charger() {
    if (!chargement) chargement = (async () => {
      const [app, a, f] = window.__sdkTest
        ? [window.__sdkTest.app, window.__sdkTest.a, window.__sdkTest.f]
        : await Promise.all([import(BASE + "firebase-app.js"), import(BASE + "firebase-auth.js"), import(BASE + "firebase-firestore-lite.js")]);
      const application = app.initializeApp(CONFIG);
      auth = a.getAuth(application);
      db = f.getFirestore(application);
      sdk = { a, f };
      a.onAuthStateChanged(auth, u => {
        const avant = !!user;
        user = u;
        ecrireLocal(CLE_COMPTE, u ? u.email : null);
        majBouton();
        if (avant !== !!u) rendrePanneau();
        if (u) synchroniser();
      });
      return sdk;
    })().catch(e => { chargement = null; throw e; });
    return chargement;
  }

  async function synchroniser() {
    if (!user || !sdk) return;
    if (!navigator.onLine) { dire("Hors ligne : la progression sera envoyée au retour du réseau."); return; }
    dire("Synchronisation…");
    try {
      const { f } = sdk, ref = f.doc(db, "progress", user.uid), snap = await f.getDoc(ref);
      const d = snap.exists() ? snap.data() : {}, dist = d.scores || {};
      const razDist = Number(d.raz) || 0;
      if (razDist > razLocal()) { Terroirs.effacer(); ecrireLocal(CLE_RAZ, String(razDist)); }   // effacé depuis un autre appareil
      Terroirs.fusionner(dist);
      const local = Terroirs.lire();
      if (!snap.exists() || Object.keys(local).some(k => (Number(dist[k]) || 0) < local[k]))
        await f.setDoc(ref, { scores:local, raz:razLocal(), t:Date.now() });
      derniere = Date.now();
      dire("Synchronisé à " + new Date().toLocaleTimeString("fr-FR", { hour:"2-digit", minute:"2-digit" }) + ".");
    } catch (e) {
      dire("Pas de connexion : la progression sera envoyée plus tard.");
    }
  }

  async function effacerDistant() {
    await charger();
    if (auth.authStateReady) await auth.authStateReady();
    if (!user) return;
    const raz = Date.now();
    await sdk.f.setDoc(sdk.f.doc(db, "progress", user.uid), { scores:{}, raz, t:raz });
    ecrireLocal(CLE_RAZ, String(raz));
  }

  /* ---------- affichage ---------- */
  function majBouton() { bouton.classList.toggle("ok", !!user || compteConnu()); }
  function dire(t) { statut = t; const e = document.querySelector("#etat-sync"); if (e) e.textContent = t; }
  function erreur(t) { const e = document.querySelector("#erreur-sync"); if (e) e.textContent = t; }

  function panneau() {
    const entete = "<h2>Compte</h2>";
    if (!enLigneOk) return `<div id="panneau-compte">${entete}<p class="accroche">La synchronisation fonctionne depuis la version en ligne de la carte :</p><p><a class="lien" href="${ADRESSE}">${ADRESSE}</a></p><p class="etat">Ici, ta progression reste sur cet appareil.</p></div>`;
    if (user) return `<div id="panneau-compte">${entete}<p class="sous">Connecté : ${echap(user.email)}</p>
      <p class="accroche">Ta progression est partagée entre tes appareils. La carte reste utilisable sans connexion : les changements partent dès que le réseau revient et que la carte est ouverte.</p>
      <p class="etat" id="etat-sync">${echap(statut)}</p>
      <button class="principal" data-sync="maintenant">Synchroniser maintenant</button>
      <button class="secondaire" data-sync="deconnexion">Me déconnecter</button>
      <p class="erreur" id="erreur-sync"></p></div>`;
    return `<div id="panneau-compte">${entete}
      <p class="accroche">Connecte-toi pour retrouver ta progression sur ton iPhone et sur ton PC. Sans compte, la carte marche très bien : la progression reste simplement sur cet appareil.</p>
      <form id="form-compte" autocomplete="on">
        <input class="champ" id="mail-sync" type="email" inputmode="email" autocomplete="username" placeholder="Adresse e-mail" required>
        <input class="champ" id="mdp-sync" type="password" autocomplete="current-password" placeholder="Mot de passe (6 caractères minimum)" required>
        <button class="principal" type="submit" data-sync="connexion">Se connecter</button>
      </form>
      <button class="secondaire" data-sync="creer">Créer mon compte</button>
      <button class="lien" data-sync="oubli" style="margin-top:12px">Mot de passe oublié ?</button>
      <p class="erreur" id="erreur-sync"></p>
      <p class="etat">Ton adresse e-mail et ta progression (scores seulement) sont enregistrées chez Google (service Firebase, base de données à Paris). Personne d'autre ne voit ta progression.</p></div>`;
  }
  function rendrePanneau() { if (document.querySelector("#panneau-compte")) Terroirs.afficher(panneau()); }
  function ouvrir() {
    document.querySelector("#fiche").classList.add("grand");
    Terroirs.afficher(panneau());
    if (enLigneOk && !sdk) charger().catch(() => erreur("Pas de connexion : le service de compte n'a pas pu se charger."));
  }

  async function agir(action, b) {
    const mail = (document.querySelector("#mail-sync") || {}).value, mdp = (document.querySelector("#mdp-sync") || {}).value;
    erreur("");
    b.disabled = true;
    try {
      await charger();
      const { a } = sdk;
      if (action === "connexion") { if (!mail || !mdp) return erreur("Écris ton adresse e-mail et ton mot de passe."); await a.signInWithEmailAndPassword(auth, mail.trim(), mdp); }
      else if (action === "creer") {
        if (!mail || !mdp) return erreur("Écris ton adresse e-mail et choisis un mot de passe.");
        if (mdp.length < 6) return erreur(MESSAGES["auth/weak-password"]);
        await a.createUserWithEmailAndPassword(auth, mail.trim(), mdp);
      }
      else if (action === "oubli") {
        if (!mail) return erreur("Écris d'abord ton adresse e-mail ci-dessus.");
        await a.sendPasswordResetEmail(auth, mail.trim());
        erreur("Si un compte existe avec cette adresse, un e-mail pour changer le mot de passe vient d'être envoyé.");
      }
      else if (action === "deconnexion") { await a.signOut(auth); }
      else if (action === "maintenant") { await synchroniser(); }
    } catch (e) {
      erreur(messageErreur(e));
    } finally { b.disabled = false; }
  }

  document.querySelector("#contenu").addEventListener("click", ev => {
    const b = ev.target.closest("button[data-sync]");
    if (!b) return;
    ev.preventDefault();
    agir(b.dataset.sync, b);
  });
  document.querySelector("#contenu").addEventListener("submit", ev => {
    if (ev.target.id !== "form-compte") return;
    ev.preventDefault();
    agir("connexion", ev.target.querySelector("button[type=submit]"));
  });
  bouton.addEventListener("click", ouvrir);

  /* ---------- déclencheurs ---------- */
  const reveiller = () => { if (enLigneOk && compteConnu()) (user ? synchroniser() : charger().catch(() => {})); };
  window.addEventListener("terroirs:change", () => { clearTimeout(minuteur); minuteur = setTimeout(reveiller, 1500); });
  window.addEventListener("online", reveiller);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && Date.now() - derniere > 60000) reveiller(); });
  majBouton();
  if (enLigneOk && compteConnu() && navigator.onLine) setTimeout(() => charger().catch(() => {}), 800);

  window.Sync = { connecte: () => compteConnu(), effacerDistant, ouvrir };
})();
