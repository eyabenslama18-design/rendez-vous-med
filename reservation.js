function initReservation() {
  const form = document.getElementById("form-rdv");
  if (!form) return;
  const select = document.getElementById("heure");
  const message = document.getElementById("message");

  function remplirCreneaux() {
    select.innerHTML = "";
    creneauxLibres().forEach(function (c) {
      const option = document.createElement("option");
      option.value = c;
      option.textContent = c;
      select.appendChild(option);
    });
  }
  remplirCreneaux();

  const typeVisite = document.getElementById("type");
  const prixAffiche = document.getElementById("prix-affiche");
  function afficherPrix() {
    prixAffiche.textContent = "Prix : " + texteDuPrix(prixDuType(typeVisite.value));
  }
  typeVisite.addEventListener("change", afficherPrix);
  afficherPrix();

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const nom = document.getElementById("nom").value.trim();
    const telephone = document.getElementById("telephone").value.trim();
    const heure = select.value;
    const motif = document.getElementById("motif").value.trim();

    if (nom === "" || motif === "") {
      message.className = "erreur";
      message.textContent = "Remplissez le nom et le motif.";
      return;
    }
    if (!/^[0-9]{8}$/.test(telephone)) {
      message.className = "erreur";
      message.textContent = "Le téléphone doit contenir 8 chiffres.";
      return;
    }
    if (heure === "") {
      message.className = "erreur";
      message.textContent = "Plus aucun créneau libre ce matin.";
      return;
    }

    const liste = lireRendezVous();
    const prix = prixDuType(typeVisite.value);
    liste.push({
      id: Date.now(), nom: nom, telephone: telephone,
      heure: heure, motif: motif, etat: "En attente",
      type: typeVisite.value, prix: prix
    });
    enregistrerRendezVous(liste);

    form.reset();
    remplirCreneaux();
    afficherPrix();
    message.className = "succes";
    message.textContent = "Rendez-vous réservé à " + heure + " (" + texteDuPrix(prix) + "). En attente de confirmation.";
  });
}

initReservation();