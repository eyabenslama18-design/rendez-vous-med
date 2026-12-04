function changerEtat(id, etat) {
  const liste = lireRendezVous();
  liste.forEach(function (r) { if (r.id === id) r.etat = etat; });
  enregistrerRendezVous(liste);
  initAffichage();
}

function supprimerRdv(id) {
  if (!confirm("Supprimer ce rendez-vous ?")) return;
  enregistrerRendezVous(lireRendezVous().filter(function (r) { return r.id !== id; }));
  initAffichage();
}

function modifierRdv(id) {
  const liste = lireRendezVous();
  const r = liste.find(function (x) { return x.id === id; });
  if (!r) return;

  const libres = creneauxLibres(id);
  const heure = prompt("Nouvelle heure (créneaux libres : " + libres.join(", ") + ")", r.heure);
  if (heure === null) return;
  if (heure !== r.heure && !libres.includes(heure)) {
    alert("Heure non valide ou déjà prise.");
    return;
  }
  const motif = prompt("Motif :", r.motif);
  if (motif === null || motif.trim() === "") return;

  r.heure = heure;
  r.motif = motif.trim();
  enregistrerRendezVous(liste);
  initAffichage();
}

function creerBouton(texte, classe, action) {
  const b = document.createElement("button");
  b.textContent = texte;
  b.className = "btn-action " + classe;
  b.addEventListener("click", action);
  return b;
}

function initAffichage() {
  const corps = document.getElementById("liste-rdv");
  if (!corps) return;

  const liste = lireRendezVous().sort(function (a, b) {
    return heureEnMinutes(a.heure) - heureEnMinutes(b.heure);
  });
  corps.innerHTML = "";

  if (liste.length === 0) {
    const ligne = document.createElement("tr");
    const cellule = document.createElement("td");
    cellule.colSpan = 9;
    cellule.className = "vide";
    cellule.textContent = "Aucun rendez-vous pour le moment.";
    ligne.appendChild(cellule);
    corps.appendChild(ligne);
    return;
  }

  liste.forEach(function (r, index) {
    const ligne = document.createElement("tr");
    const type = r.type || "Consultation";
    const prix = (r.prix !== undefined) ? r.prix : prixDuType(type);
    [index + 1, r.nom, r.telephone, r.heure, type, texteDuPrix(prix), r.motif, r.etat].forEach(function (v) {
      const cellule = document.createElement("td");
      cellule.textContent = v;
      ligne.appendChild(cellule);
    });

    const actions = document.createElement("td");
    if (r.etat === "En attente") {
      actions.appendChild(creerBouton("Confirmer", "b-vert", function () { changerEtat(r.id, "Confirmé"); }));
      actions.appendChild(creerBouton("Refuser", "b-rouge", function () { changerEtat(r.id, "Refusé"); }));
    }
    if (r.etat === "Confirmé") {
      actions.appendChild(creerBouton("Terminé", "b-vert", function () { changerEtat(r.id, "Terminé"); }));
    }
    if (r.etat !== "Terminé") {
      actions.appendChild(creerBouton("Modifier", "b-bleu", function () { modifierRdv(r.id); }));
    }
    actions.appendChild(creerBouton("Supprimer", "b-rouge", function () { supprimerRdv(r.id); }));
    ligne.appendChild(actions);

    corps.appendChild(ligne);
  });
}

initAffichage();