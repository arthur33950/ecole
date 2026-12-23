// Service hors connexion de l'école : tout est mis en cache à l'installation, fichier par fichier.
// FICHIERS = [chemin, empreinte courte du contenu]. À une nouvelle version, un fichier dont l'empreinte n'a pas changé
// est RECOPIÉ depuis l'ancien cache (en-tête x-empreinte) : seuls les fichiers changés sont téléchargés.
// Installation tolérante : un fichier qui manque est signalé (pages + CRÉDITS) ; l'installation n'échoue que si une
// page HTML manque.
const VERSION = "20261223-20d63091";
const CACHE = "ecole-" + VERSION;
const ETAT_CACHE = "etat-ecole";
const ETAT_CLE = new URL("etat-hors-connexion", self.registration.scope).href;
const FICHIERS = [
["./", "b9677b6685"],
["appli.js", "a15efd307b"],
["CONTROLES/examen_blanc/EXAMEN_BLANC.html", "dad9dd8cb1"],
["CONTROLES/examens_cas/C01_examen.html", "828712e862"],
["CONTROLES/examens_cas/C02_examen.html", "cd835b0c36"],
["CONTROLES/examens_cas/C03_examen.html", "bd6b47e53e"],
["CONTROLES/examens_cas/C04_examen.html", "58ec5d8383"],
["CONTROLES/examens_cas/C05_examen.html", "a4bf9b3a70"],
["CONTROLES/examens_cas/C06_examen.html", "f1eb4a40df"],
["CONTROLES/examens_cas/C07_examen.html", "f807dda253"],
["CONTROLES/examens_cas/C08_examen.html", "6ba02e4b3f"],
["CONTROLES/examens_cas/C09_examen.html", "e4578c7a4a"],
["CONTROLES/examens_cas/C11_examen.html", "d5d6064232"],
["CONTROLES/examens_cas/C12_examen.html", "bc8f1b1781"],
["CONTROLES/examens_cas/C13_examen.html", "3d4d4c955c"],
["CONTROLES/examens_cas/C14_examen.html", "2942275446"],
["CONTROLES/examens_cas/C15_examen.html", "52ce068815"],
["CONTROLES/examens_cas/C16_examen.html", "8ae63320be"],
["CONTROLES/examens_cas/C17_examen.html", "f023fb8582"],
["CONTROLES/examens_cas/C18_examen.html", "bc868b0b0d"],
["CONTROLES/examens_cas/C19_examen.html", "09a5de67c1"],
["CONTROLES/examens_cas/C20_examen.html", "be5f31d017"],
["CONTROLES/examens_cas/C21_examen.html", "dfabbcfee5"],
["CONTROLES/examens_cas/index.html", "d245dc3a34"],
["CONTROLES/GRILLE_NIVEAU.html", "7667fbe1cf"],
["CONTROLES/index.html", "596fe1a4c2"],
["CONTROLES/M00_questions.html", "72911c4ba7"],
["CONTROLES/M01_questions.html", "ad3ec74d75"],
["CONTROLES/M02_questions.html", "1980adb1ef"],
["CONTROLES/M03_questions.html", "698ab65c64"],
["CONTROLES/M04_questions.html", "5cff2786df"],
["CONTROLES/M05_questions.html", "6d04191cbf"],
["CONTROLES/M06_questions.html", "d4d56d38ed"],
["CONTROLES/M07_questions.html", "1477afb8af"],
["CONTROLES/M08_questions.html", "1caeedcfdd"],
["CONTROLES/M09_questions.html", "d551e455de"],
["CONTROLES/M10_questions.html", "00f382247e"],
["CONTROLES/M11_questions.html", "9bbc69caf1"],
["CONTROLES/M12_questions.html", "02e6e43c7b"],
["CONTROLES/M13_questions.html", "0d6fa30d88"],
["CONTROLES/M14_questions.html", "5af83addd2"],
["CONTROLES/M15_questions.html", "b6e796bce3"],
["CONTROLES/M16_questions.html", "486d0305a8"],
["CONTROLES/mon_suivi.html", "3b1e569417"],
["CONTROLES/S17_questions.html", "034b450f6b"],
["CONTROLES/SANS_LES_MAINS_ET_ETABLI.html", "f4314576b5"],
["COPILOTE_PROTOTYPE/copilote_prototype.html", "defdd78182"],
["credits.html", "9bdeb99be1"],
["ETABLI_VIRTUEL/index.html", "72f1d46eec"],
["EXERCICE_3D/carte_3d.html", "e4b7278d28"],
["EXERCICE_3D/lib/LICENCE_three_MIT.txt", "55157a1b21"],
["EXERCICE_3D/lib/three_ecole.js", "f30a0479b9"],
["EXERCICE_NOMMER/index.html", "5668f5a4fb"],
["EXERCICE_NOMMER/nommer_3080.html", "14a9105517"],
["EXERCICE_NOMMER/nommer_3090.html", "9e1c3f1d79"],
["EXERCICE_NOMMER/nommer_4060.html", "d3980fe5ec"],
["EXERCICE_NOMMER/nommer_4090.html", "fd5380c363"],
["EXERCICE_NOMMER/nommer_6800xt.html", "b6941bdbfd"],
["icons/icon-192.png", "aebee43b54"],
["icons/icon-512.png", "a4487c4910"],
["icons/maskable-512.png", "b2f3673baa"],
["index.html", "b9677b6685"],
["manifest.webmanifest", "5a9e10585b"],
["MODULES/M00_LA_CARTE_EN_IMAGES.html", "5a2167d1d2"],
["MODULES/M01_SECURITE_ET_POSTE.html", "97bbc08046"],
["MODULES/M02_LIRE_UNE_CARTE.html", "16c42f6102"],
["MODULES/M03_ELECTRICITE_ET_MULTIMETRE.html", "8aa688ad3d"],
["MODULES/M04_ETAGE_ALIMENTATION_ET_RAILS.html", "fe9a950332"],
["MODULES/M05_DIAGNOSTIC_A_FROID.html", "20317c16dc"],
["MODULES/M06_ALIMENTATION_LABO_INJECTION_THERMIQUE.html", "93e3c9a61f"],
["MODULES/M07_LOGICIELS_DE_TEST_ET_BANC.html", "f9a5508ac4"],
["MODULES/M08_MEMOIRE_VIDEO_ET_ARTEFACTS.html", "c8eb33de80"],
["MODULES/M09_THERMIQUE_ET_MECANIQUE.html", "e464845124"],
["MODULES/M10_SOUDURE_1_LE_FER.html", "a63139c531"],
["MODULES/M11_SOUDURE_2_AIR_CHAUD_ET_PETITS_COMPOSANTS.html", "70bf9bb38a"],
["MODULES/M12_PRISES_D_ALIMENTATION.html", "e068a5ad58"],
["MODULES/M13_LE_BIOS_DE_LA_CARTE.html", "4437b7423a"],
["MODULES/M14_PANNES_CLASSIQUES_NVIDIA.html", "e70453dd5f"],
["MODULES/M15_PANNES_CLASSIQUES_AMD_ET_PUCE_MORTE.html", "5c70358878"],
["MODULES/M16_DECIDER_ET_EXAMEN_BLANC.html", "827bfc9c43"],
["MODULES/S17_PREPARER_MAI.html", "c3e23662df"],
["VIDEOS_A_REGARDER.html", "c532d140de"],
["VISUELS/ECOLE_R1_circuit_zones_points_de_mesure.png", "9988a631ac"],
["VISUELS/ECOLE_R2_trajet_du_12V.png", "b1260a3dde"],
["VISUELS/ETROIT/ECOLE_R1_circuit_zones_points_de_mesure.png", "83d3ce9f85"],
["VISUELS/ETROIT/ECOLE_R2_trajet_du_12V.png", "a51ae3e798"],
["VISUELS/ETROIT/PIECE_condensateur_ceramique.png", "15dc7ef602"],
["VISUELS/ETROIT/PIECE_condensateur_polymere.png", "acc80fb684"],
["VISUELS/ETROIT/PIECE_connecteur_ventilateur.png", "095dde4f0a"],
["VISUELS/ETROIT/PIECE_controleur.png", "ad95b34a42"],
["VISUELS/ETROIT/PIECE_empreinte_vide.png", "c1fab87efb"],
["VISUELS/ETROIT/PIECE_mosfet.png", "68d8918441"],
["VISUELS/ETROIT/PIECE_peigne_pcie.png", "2886470677"],
["VISUELS/ETROIT/PIECE_phase_complete.png", "bd81a56628"],
["VISUELS/ETROIT/PIECE_prise_8_broches.png", "603b387330"],
["VISUELS/ETROIT/PIECE_puce_graphique.png", "5d68db4390"],
["VISUELS/ETROIT/PIECE_puces_memoire.png", "1407e7332e"],
["VISUELS/ETROIT/PIECE_refroidissement.png", "1ad3995f89"],
["VISUELS/ETROIT/PIECE_self.png", "9607665a25"],
["VISUELS/ETROIT/PIECE_sorties_video.png", "fc5dc029ce"],
["VISUELS/ETROIT/QUIZ_01.png", "7c88f0ced1"],
["VISUELS/ETROIT/QUIZ_02.png", "34c8a33b39"],
["VISUELS/ETROIT/QUIZ_03.png", "431391caca"],
["VISUELS/ETROIT/QUIZ_04.png", "69784baee9"],
["VISUELS/ETROIT/QUIZ_05.png", "62f828119d"],
["VISUELS/ETROIT/QUIZ_06.png", "9e4ed2432c"],
["VISUELS/ETROIT/QUIZ_07.png", "cfeacfca7a"],
["VISUELS/ETROIT/QUIZ_08.png", "9ed787664c"],
["VISUELS/ETROIT/QUIZ_09.png", "7da4aa1926"],
["VISUELS/ETROIT/QUIZ_10.png", "c88c56f4cc"],
["VISUELS/ETROIT/QUIZ_11.png", "d462d7063f"],
["VISUELS/ETROIT/QUIZ_12.png", "9e49d0b713"],
["VISUELS/ETROIT/QUIZ_13.png", "69b80bb930"],
["VISUELS/ETROIT/VUE_ENSEMBLE_circuit_nu.png", "528b4a397a"],
["VISUELS/ETROIT/VUE_ENSEMBLE_circuit_nu_2.png", "3872fcc5d2"],
["VISUELS/PHOTOS/circuit_imprime_1.jpg", "3852f01e7c"],
["VISUELS/PHOTOS/puce_graphique_1.jpg", "7a21eed1be"],
["VISUELS/PHOTOS/puces_memoire_1.jpg", "d93b44edc0"],
["VISUELS/PHOTOS/sorties_video_1.jpg", "0ef937248b"],
["VISUELS/PIECES/PIECE_condensateur_ceramique.png", "e0ccc7104a"],
["VISUELS/PIECES/PIECE_condensateur_polymere.png", "2507ceb327"],
["VISUELS/PIECES/PIECE_connecteur_ventilateur.png", "572f46c1dc"],
["VISUELS/PIECES/PIECE_controleur.png", "098b3622b2"],
["VISUELS/PIECES/PIECE_empreinte_vide.png", "2a4a784c18"],
["VISUELS/PIECES/PIECE_mosfet.png", "dded63961c"],
["VISUELS/PIECES/PIECE_peigne_pcie.png", "1791a58de2"],
["VISUELS/PIECES/PIECE_phase_complete.png", "2eda4bb9f8"],
["VISUELS/PIECES/PIECE_prise_8_broches.png", "991eb55715"],
["VISUELS/PIECES/PIECE_puce_graphique.png", "ce168f9482"],
["VISUELS/PIECES/PIECE_puces_memoire.png", "3c0956d150"],
["VISUELS/PIECES/PIECE_refroidissement.png", "0dfcf0a4d5"],
["VISUELS/PIECES/PIECE_self.png", "07b57efc8c"],
["VISUELS/PIECES/PIECE_sorties_video.png", "74a48bae74"],
["VISUELS/PIECES/QUIZ_01.png", "8afbd4a1cb"],
["VISUELS/PIECES/QUIZ_02.png", "59b1987f91"],
["VISUELS/PIECES/QUIZ_03.png", "6fd47dfdf6"],
["VISUELS/PIECES/QUIZ_04.png", "cf3dcede42"],
["VISUELS/PIECES/QUIZ_05.png", "87cd54ece1"],
["VISUELS/PIECES/QUIZ_06.png", "0444cd937c"],
["VISUELS/PIECES/QUIZ_07.png", "b7d7c1ec64"],
["VISUELS/PIECES/QUIZ_08.png", "76089d791e"],
["VISUELS/PIECES/QUIZ_09.png", "6a0a7fb685"],
["VISUELS/PIECES/QUIZ_10.png", "8e35d7b8c4"],
["VISUELS/PIECES/QUIZ_11.png", "7ab462cdba"],
["VISUELS/PIECES/QUIZ_12.png", "3f281d4046"],
["VISUELS/PIECES/QUIZ_13.png", "cee6ea772e"],
["VISUELS/PIECES/VUE_ENSEMBLE_circuit_nu.png", "c0f91237ef"],
["VISUELS/PIECES/VUE_ENSEMBLE_circuit_nu_2.png", "224b473fee"],
["VISUELS/SCHEMA_M01_alimentation_fermee.svg", "8832f44197"],
["VISUELS/SCHEMA_M01_poste_vu_de_dessus.svg", "b373afc553"],
["VISUELS/SCHEMA_M01_tapis_bracelet_terre.svg", "cb374f02eb"],
["VISUELS/SCHEMA_M03_analogie_eau.svg", "3cf42569a4"],
["VISUELS/SCHEMA_M03_cadran_multimetre.svg", "a6f87f17fb"],
["VISUELS/SCHEMA_M04_chaine_alimentation_blocs.svg", "d725ceb10b"],
["VISUELS/SCHEMA_M04_escalier_allumage.svg", "1ae0c1c831"],
["VISUELS/SCHEMA_M04_une_phase_deux_temps.svg", "6f4fd992bd"],
["VISUELS/SCHEMA_M05_arbre_A01.svg", "8f216971d2"],
["VISUELS/SCHEMA_M05_echelle_resistances.svg", "81a4255f7e"],
["VISUELS/SCHEMA_M06_injection_principe.svg", "59c5569766"],
["VISUELS/SCHEMA_M07_journal_carte_B.svg", "cd64d5bf0c"],
["VISUELS/SCHEMA_M08_familles_artefacts.svg", "7891d30244"],
["VISUELS/SCHEMA_M09_chemin_chaleur.svg", "54c7c4be38"],
["VISUELS/SCHEMA_M09_pate_trop_peu_juste.svg", "093ee16ab3"],
["VISUELS/SCHEMA_M10_coin_soudure.svg", "bd97f44870"],
["VISUELS/SCHEMA_M10_soudure_traversante.svg", "075f7adc80"],
["VISUELS/SCHEMA_M11_prechauffage_coupe.svg", "fed021445f"],
["VISUELS/SCHEMA_M12_prise_16_broches.svg", "ee0b6ddaf0"],
["VISUELS/SCHEMA_M13_montage_programmateur.svg", "c5873f432a"],
["VISUELS/SCHEMA_M13_puce_soic8.svg", "db0aed79f6"],
["VISUELS/SCHEMA_M14_silhouettes_pannes_NVIDIA.svg", "e4d4c96743"],
["VISUELS/SCHEMA_M15_arbre_reparable_donneuse.svg", "a6beda64a9"],
["VISUELS/SCHEMA_M15_puce_sur_billes.svg", "66fe3d1256"],
["VISUELS/SCHEMA_M16_arbre_decision.svg", "31e5f65b85"],
["VISUELS/SCHEMA_M16_feuille_examen_type.svg", "756585f9f1"],
["VISUELS/SCHEMA_S17_calendrier_mai.svg", "e317b50b23"],
["VISUELS/SCHEMA_S17_poste_final.svg", "4422dcd231"]
];
const PARALLELE = 6;

async function marquer(r, h) {
  const t = new Headers(r.headers);
  t.set("x-empreinte", h);
  return new Response(await r.blob(), { status: r.status, statusText: r.statusText, headers: t });
}
async function signaler(etat, garder) {
  if (garder) try {
    const c = await caches.open(ETAT_CACHE);
    await c.put(ETAT_CLE, new Response(JSON.stringify(etat), { headers: { "content-type": "application/json" } }));
  } catch (x) {}
  const cs = await self.clients.matchAll({ includeUncontrolled: true });
  cs.forEach((cl) => cl.postMessage(Object.assign({ type: "etat" }, etat)));
}
async function installer() {
  const c = await caches.open(CACHE);
  const anciens = [];
  for (const k of await caches.keys()) if (k.startsWith("ecole-") && k !== CACHE) anciens.push(await caches.open(k));
  const file = FICHIERS.slice(), manquants = [];
  let recopies = 0, telecharges = 0, gardes = 0;
  async function un(f, h) {
    const deja = await c.match(f);
    if (deja && deja.headers.get("x-empreinte") === h) { gardes++; return; }
    for (const a of anciens) {
      const o = await a.match(f);
      if (o && o.headers.get("x-empreinte") === h) { await c.put(f, o); recopies++; return; }
    }
    try {
      const r = await fetch(new Request(f, { cache: "reload" }));
      if (!r.ok) throw new Error("HTTP " + r.status);
      await c.put(f, await marquer(r, h));
      telecharges++;
    } catch (err) { manquants.push(f); }
  }
  await Promise.all(Array.from({ length: PARALLELE }, async () => {
    while (file.length) { const [f, h] = file.shift(); await un(f, h); }
  }));
  const etat = { version: VERSION, total: FICHIERS.length, manquants: manquants.length, liste: manquants.slice(0, 50),
                 recopies, telecharges, gardes, le: new Date().toISOString() };
  const pages = manquants.filter((f) => f === "./" || f.endsWith(".html"));
  if (pages.length) {
    // installation refusée : le cache partiel est effacé, la version en place (s'il y en a une) reste
    await caches.delete(CACHE);
    etat.echec = true;
    await signaler(etat, false);
    throw new Error("pages manquantes : " + pages.join(", "));
  }
  await signaler(etat, true);
}
self.addEventListener("install", (e) => {
  e.waitUntil(installer().then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k.startsWith("ecole-") && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("message", (e) => {
  if (!e.source) return;
  if (e.data === "version") e.source.postMessage({ version: VERSION, fichiers: FICHIERS.length });
  if (e.data === "etat") caches.open(ETAT_CACHE).then((c) => c.match(ETAT_CLE)).then((r) => r ? r.json() : null)
    .then((d) => e.source.postMessage(Object.assign({ type: "etat" }, d || { version: VERSION, manquants: null })));
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    let r = await c.match(req, { ignoreSearch: true });
    if (r) return r;
    // un dossier (« /x/ ») : son index.html
    if (req.mode === "navigate" && url.pathname.endsWith("/")) {
      r = await c.match(new URL("index.html", url).href);
      if (r) return r;
    }
    try { return await fetch(req); }
    catch (err) {
      // page inconnue hors connexion : retour à l'accueil (redirection : jamais une page servie sous une autre adresse)
      if (req.mode === "navigate") return Response.redirect(new URL("index.html", self.registration.scope).href, 302);
      return Response.error();
    }
  })());
});
