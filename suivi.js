let minuteur = null;

function afficherRappel(heure) {
  const rappel = document.getElementById("rappel");
  rappel.textContent = "Rappel : votre rendez-vous est à " + heure + ". Préparez-vous, il reste moins de 30 minutes.";
  rappel.classList.remove("cache");
}

function surveillerRappel(rdv) {
  if (minuteur) clearInterval(minuteur);
  function verifier() {
    const reste = heureEnMinutes(rdv.heure) - minutesMaintenant();
    if (reste >= 0 && reste <= 30) {
      afficherRappel(rdv.heure);
    }
  }
  verifier();
  minuteur = setInterval(verifier, 30000);
}

function initSuivi() {
  const form = document.getElementById("form-suivi");
  if (!form) return;

  const message = document.getElementById("message-suivi");
  const resultat = document.getElementById("resultat");
  const rappel = document.getElementById("rappel");
  let rdvActuel = null;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const tel = document.getElementById("tel-suivi").value.trim();

    message.textContent = "";
    resultat.classList.add("cache");
    rappel.classList.add("cache");

    if (!/^[0-9]{8}$/.test(tel)) {
      message.textContent = "Le téléphone doit contenir 8 chiffres.";
      return;
    }

    // La file : tous les rendez-vous encore actifs, triés par heure
    const file = lireRendezVous()
      .filter(function (r) { return r.etat === "En attente" || r.etat === "Confirmé"; })
      .sort(function (a, b) { return heureEnMinutes(a.heure) - heureEnMinutes(b.heure); });

    const index = file.findIndex(function (r) { return r.telephone === tel; });

    if (index === -1) {
      message.textContent = "Aucun rendez-vous actif trouvé pour ce numéro.";
      return;
    }

    const r = file[index];
    rdvActuel = r;

    // Heure estimée : on part de maintenant (ou de l'heure du 1er rendez-vous)
    const debut = Math.max(minutesMaintenant(), heureEnMinutes(file[0].heure));
    const estimee = Math.max(debut + index * DUREE_CONSULTATION, heureEnMinutes(r.heure));

    const type = r.type || "Consultation";
    const prix = (r.prix !== undefined) ? r.prix : prixDuType(type);

    document.getElementById("s-numero").textContent = index + 1;
    document.getElementById("s-avant").textContent = index;
    document.getElementById("s-heure-rdv").textContent = r.heure;
    document.getElementById("s-estimee").textContent = minutesEnHeure(estimee);
    document.getElementById("s-type").textContent = type;
    document.getElementById("s-prix").textContent = texteDuPrix(prix);
    document.getElementById("s-etat").textContent = r.etat;

    resultat.classList.remove("cache");
    surveillerRappel(r);
  });

  document.getElementById("btn-test").addEventListener("click", function () {
    if (rdvActuel) afficherRappel(rdvActuel.heure);
  });
}

initSuivi();