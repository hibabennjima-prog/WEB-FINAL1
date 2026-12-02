/* ========== Catalogue — JS ========== */

const grille = document.getElementById("grilleAnimaux");

const champRecherche   = document.getElementById("recherche");
const filtreEspece     = document.getElementById("filtreEspece");
const filtreAge        = document.getElementById("filtreAge");
const filtreTaille     = document.getElementById("filtreTaille");
const filtreStatut     = document.getElementById("filtreStatut");
const triAge           = document.getElementById("triAge");

// Fonction principale d'affichage (applique tous les filtres)
function afficherAnimaux() {
  // 1. Récupérer les valeurs saisies
  const recherche = champRecherche.value.toLowerCase().trim();
  const espece    = filtreEspece.value;
  const ageRange  = filtreAge.value;
  const taille    = filtreTaille.value;
  const statut    = filtreStatut.value;

  // 2. Filtrer le tableau
  let resultat = ANIMAUX.filter(a => {
    // Recherche par nom
    if (recherche && !a.nom.toLowerCase().includes(recherche)) return false;
    // Espèce
    if (espece && a.espece !== espece) return false;
    // Taille
    if (taille && a.taille !== taille) return false;
    // Statut
    if (statut && a.statut !== statut) return false;
    // Âge
    if (ageRange === "0-2" && (a.age < 0 || a.age > 2)) return false;
    if (ageRange === "3-5" && (a.age < 3 || a.age > 5)) return false;
    if (ageRange === "6+"  && a.age < 6) return false;
    return true;
  });

  // 3. Tri par âge
  if (triAge.value === "asc")  resultat.sort((a, b) => a.age - b.age);
  if (triAge.value === "desc") resultat.sort((a, b) => b.age - a.age);

  // 4. Vider la grille puis afficher
  grille.innerHTML = "";

  if (resultat.length === 0) {
    grille.innerHTML = "<p style='grid-column:1/-1;text-align:center'>Aucun animal ne correspond à votre recherche.</p>";
    return;
  }

  resultat.forEach(animal => {
    const carte = document.createElement("div");
    carte.className = "carte";

    // Badge statut
    const badgeClasse = animal.statut === "disponible" ? "dispo" : "adopte";
    const badgeTexte  = animal.statut === "disponible" ? "Disponible" : "Adopté";

    // Bouton favori (cœur)
    const estFav = estFavori(animal.id);
    const coeur = estFav ? "❤️" : "🤍";

    carte.innerHTML = `
      <span class="badge ${badgeClasse}">${badgeTexte}</span>
      <button class="fav-btn" data-id="${animal.id}" title="Ajouter aux favoris">${coeur}</button>
      <img src="../${animal.photos[0]}" alt="${animal.nom}">
      <div class="infos">
        <h3>${animal.nom}</h3>
        <p>${animal.espece} • ${animal.race}</p>
        <p>${animal.age} an(s) • ${animal.taille} • ${animal.sexe}</p>
        <p>📍 ${animal.localisation}</p>
        <a href="fiche.html?id=${animal.id}" class="btn">Voir la fiche</a>
      </div>
    `;

    // Clic sur le cœur
    carte.querySelector(".fav-btn").addEventListener("click", () => {
      toggleFavori(animal.id);
      afficherAnimaux(); // rafraîchit pour changer le cœur
    });

    grille.appendChild(carte);
  });
}

// Écouter les changements sur les filtres
champRecherche.addEventListener("input", afficherAnimaux);
filtreEspece.addEventListener("change", afficherAnimaux);
filtreAge.addEventListener("change", afficherAnimaux);
filtreTaille.addEventListener("change", afficherAnimaux);
filtreStatut.addEventListener("change", afficherAnimaux);
triAge.addEventListener("change", afficherAnimaux);

// Premier affichage
afficherAnimaux();