function initApropos() {
  const consultation = document.getElementById("prix-consultation");
  if (!consultation) return;

  consultation.textContent = texteDuPrix(prixDuType("Consultation"));
  document.getElementById("prix-controle").textContent = texteDuPrix(prixDuType("Contrôle"));

  const creneaux = creneauxDuMatin();
  document.getElementById("horaires").textContent =
    "Matin : " + creneaux[0] + " - 12h00";
  document.getElementById("detail-horaires").textContent =
    creneaux.length + " créneaux de " + DUREE_CONSULTATION + " minutes";
}

initApropos();