/* ========== Fiche animal — JS ========== */

// Récupérer l'id depuis l'URL : fiche.html?id=3
const params = new URLSearchParams(window.location.search);
const id = params.get("id");
const animal = getAnimalById(id);
const container = document.getElementById("ficheContainer");

if (!animal) {
  container.innerHTML = "<p style='text-align:center'>Animal introuvable.</p>";
} else {
  afficherFiche(animal);
}

function afficherFiche(animal) {
  const badgeClasse = animal.statut === "disponible" ? "dispo" : "adopte";
  const badgeTexte  = animal.statut === "disponible" ? "Disponible" : "Adopté";
  const estFav      = estFavori(animal.id);

  // Bouton adopter désactivé si adopté
  const btnAdopter = animal.statut === "disponible"
    ? `<a href="adoption.html?id=${animal.id}" class="btn btn-primaire">Demander l'adoption</a>`
    : `<span class="btn btn-primaire desactive">Déjà adopté</span>`;

  // Galerie : photo principale + vignettes
  const photos = animal.photos;
  let vignettesHTML = "";
  photos.forEach((p, i) => {
    vignettesHTML += `<img src="../${p}" class="${i===0?'active':''}" data-index="${i}">`;
  });

  container.innerHTML = `
    <div class="fiche">
      <div class="galerie">
        <img class="photo-principale" id="photoPrincipale" src="../${photos[0]}" alt="${animal.nom}">
        <div class="vignettes">${vignettesHTML}</div>
      </div>
      <div class="details">
        <h1>${animal.nom}</h1>
        <span class="statut-badge ${badgeClasse}">${badgeTexte}</span>

        <p>${animal.description}</p>

        <ul>
          <li><strong>Espèce :</strong> ${animal.espece}</li>
          <li><strong>Race :</strong> ${animal.race}</li>
          <li><strong>Âge :</strong> ${animal.age} an(s)</li>
          <li><strong>Taille :</strong> ${animal.taille}</li>
          <li><strong>Sexe :</strong> ${animal.sexe}</li>
          <li><strong>Localisation :</strong> ${animal.localisation}</li>
          <li><strong>Tempérament :</strong> ${animal.temperament}</li>
          <li><strong>Besoins :</strong> ${animal.besoins}</li>
        </ul>

        <p><strong>Procédure d'adoption :</strong> remplissez le formulaire, nous vous contacterons pour une rencontre, puis finalisez l'adoption après validation.</p>

        <div class="actions">
          ${btnAdopter}
          <button class="btn btn-secondaire" id="btnFav">${estFav ? '❤️ Retirer des favoris' : '🤍 Ajouter aux favoris'}</button>
        </div>
      </div>
    </div>
  `;

  // Galerie interactive : clic sur vignette
  const vignettes = document.querySelectorAll(".vignettes img");
  const photoPrincipale = document.getElementById("photoPrincipale");
  vignettes.forEach(v => {
    v.addEventListener("click", () => {
      photoPrincipale.src = v.src;
      vignettes.forEach(x => x.classList.remove("active"));
      v.classList.add("active");
    });
  });

  // Bouton favori
  document.getElementById("btnFav").addEventListener("click", () => {
    toggleFavori(animal.id);
    afficherFiche(animal); // rafraîchit
  });
}