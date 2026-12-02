/* ========== Accueil — JS ========== */

// Afficher 4 animaux vedettes (disponibles) dans la section
const vedettes = ANIMAUX.filter(a => a.statut === "disponible").slice(0, 4);
const listeVedettes = document.getElementById("listeVedettes");

vedettes.forEach(animal => {
  const carte = document.createElement("div");
  carte.className = "carte";
  carte.innerHTML = `
    <img src="../${animal.photos[0]}" alt="${animal.nom}">
    <h3>${animal.nom}</h3>
    <p>${animal.espece} • ${animal.age} an(s) • ${animal.localisation}</p>
    <a href="fiche.html?id=${animal.id}" class="btn">Voir la fiche</a>
  `;
  listeVedettes.appendChild(carte);
});

// Diaporama simple
const images = ["images/hero.jpg", "images/chien1.jpg", "images/chat1.jpg", "images/lapin1.jpg", "images/oiseau1.jpg"];
let index = 0;
const slide = document.getElementById("slide");

setInterval(() => {
  index = (index + 1) % images.length;
  slide.src = "../" + images[index];
}, 3000);