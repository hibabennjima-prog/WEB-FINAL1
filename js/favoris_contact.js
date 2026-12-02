/* ========== Favoris + Contact — JS ========== */

/* ---------- PARTIE 1 : FAVORIS ---------- */
const listeFavoris = document.getElementById("listeFavoris");

function afficherFavoris() {
  const ids = getFavoris();
  listeFavoris.innerHTML = "";

  if (ids.length === 0) {
    listeFavoris.innerHTML = "<p class='vide'>Aucun favori pour le moment. Explorez le catalogue pour en ajouter !</p>";
    return;
  }

  ids.forEach(id => {
    const animal = getAnimalById(id);
    if (!animal) return; // sécurité

    const carte = document.createElement("div");
    carte.className = "carte";
    carte.innerHTML = `
      <img src="../${animal.photos[0]}" alt="${animal.nom}">
      <div class="infos">
        <h3>${animal.nom}</h3>
        <p>${animal.espece} • ${animal.age} an(s)</p>
        <p>📍 ${animal.localisation}</p>
        <a href="fiche.html?id=${animal.id}" class="btn">Voir</a>
        <button class="btn btn-retirer" data-id="${animal.id}">Retirer</button>
      </div>
    `;

    // Bouton retirer
    carte.querySelector(".btn-retirer").addEventListener("click", () => {
      toggleFavori(animal.id);
      afficherFavoris();
    });

    listeFavoris.appendChild(carte);
  });
}

afficherFavoris();

/* ---------- PARTIE 2 : FAQ ACCORDÉON ---------- */
const questions = document.querySelectorAll(".faq-question");
questions.forEach(q => {
  q.addEventListener("click", () => {
    const reponse = q.nextElementSibling;
    reponse.classList.toggle("ouvert");
    // changer le + en −
    const span = q.querySelector("span");
    span.textContent = reponse.classList.contains("ouvert") ? "−" : "+";
  });
});

/* ---------- PARTIE 3 : FORMULAIRE CONTACT ---------- */
const formContact = document.getElementById("formContact");
const confirmationContact = document.getElementById("confirmationContact");

formContact.addEventListener("submit", (e) => {
  e.preventDefault();

  const nom = document.getElementById("cNom");
  const email = document.getElementById("cEmail");
  const message = document.getElementById("cMessage");

  let valide = true;

  // Nom
  if (nom.value.trim().length < 2) {
    nom.classList.add("erreur-champ");
    document.getElementById("errCNom").textContent = "Nom invalide.";
    valide = false;
  } else {
    nom.classList.remove("erreur-champ");
    document.getElementById("errCNom").textContent = "";
  }

  // Email
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email.value.trim())) {
    email.classList.add("erreur-champ");
    document.getElementById("errCEmail").textContent = "Email invalide.";
    valide = false;
  } else {
    email.classList.remove("erreur-champ");
    document.getElementById("errCEmail").textContent = "";
  }

  // Message
  if (message.value.trim().length < 10) {
    message.classList.add("erreur-champ");
    document.getElementById("errCMessage").textContent = "Message trop court (min 10 caractères).";
    valide = false;
  } else {
    message.classList.remove("erreur-champ");
    document.getElementById("errCMessage").textContent = "";
  }

  if (!valide) {
    confirmationContact.innerHTML = "";
    return;
  }

  // Sauvegarde locale (simulation)
  const msg = {
    nom: nom.value.trim(),
    email: email.value.trim(),
    message: message.value.trim(),
    date: new Date().toLocaleString("fr-FR")
  };
  localStorage.setItem("dernierContact", JSON.stringify(msg));

  confirmationContact.textContent = "✅ Message enregistré localement. Merci " + msg.nom + " ! (simulation)";
  formContact.reset();
});