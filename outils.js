const CLE = "queuemed_rendezvous";
const DUREE_CONSULTATION = 15;
const PRIX_CONSULTATION = 70;
function lireRendezVous() {
  const texte = localStorage.getItem(CLE);
  return texte ? JSON.parse(texte) : [];
}
function enregistrerRendezVous(liste) {
  localStorage.setItem(CLE, JSON.stringify(liste));
}

function creneauxDuMatin() {
  const creneaux = [];
  for (let h = 8; h < 12; h++) {
    for (let m = 0; m < 60; m += 15) {
      creneaux.push(h + "h" + String(m).padStart(2, "0"));
    }
  }
  return creneaux;
}

function heureEnMinutes(texte) {
  const p = texte.split("h");
  return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
}

function minutesEnHeure(total) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h + "h" + String(m).padStart(2, "0");
}
function minutesMaintenant() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}
function creneauxLibres(sauf) {
  const pris = lireRendezVous()
    .filter(function (r) { return r.etat !== "Refusé" && r.id !== sauf; })
    .map(function (r) { return r.heure; });
  return creneauxDuMatin().filter(function (c) { return !pris.includes(c); });
}

function prixDuType(type) {
  return type === "Contrôle" ? 0 : PRIX_CONSULTATION;
}
function texteDuPrix(prix) {
  return prix === 0 ? "Gratuit" : prix + " DT";
}