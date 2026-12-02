/* ========== Demande d'adoption — JS ========== */

const form = document.getElementById("formAdoption");
const choixAnimal = document.getElementById("choixAnimal");
const messageConfirmation = document.getElementById("messageConfirmation");
const recap = document.getElementById("recap");

/* ---- 1. Remplir la liste des animaux disponibles ---- */
const animauxDispo = ANIMAUX.filter(a => a.statut === "disponible");
animauxDispo.forEach(a => {
  const opt = document.createElement("option");
  opt.value = a.id;
  opt.textContent = `${a.nom} (${a.espece}) — ${a.localisation}`;
  choixAnimal.appendChild(opt);
});

/* ---- 2. Pré-sélection depuis l'URL (?id=3) ---- */
const params = new URLSearchParams(window.location.search);
const idPreselect = params.get("id");
if (idPreselect) choixAnimal.value = idPreselect;

/* ---- 3. Fonction de validation ---- */
function afficherErreur(idChamp, idErreur, message) {
  document.getElementById(idChamp).classList.add("erreur-champ");
  document.getElementById(idErreur).textContent = message;
}
function effacerErreur(idChamp, idErreur) {
  document.getElementById(idChamp).classList.remove("erreur-champ");
  document.getElementById(idErreur).textContent = "";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  let valide = true;

  // --- Choix animal ---
  if (!choixAnimal.value) { valide = false; alert("Veuillez choisir un animal."); }

  // --- Nom ---
  const nom = document.getElementById("nom").value.trim();
  if (nom.length < 2) { afficherErreur("nom", "errNom", "Nom invalide (min 2 caractères)."); valide = false; }
  else effacerErreur("nom", "errNom");

  // --- Email ---
  const email = document.getElementById("email").value.trim();
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexEmail.test(email)) { afficherErreur("email", "errEmail", "Email invalide."); valide = false; }
  else effacerErreur("email", "errEmail");

  // --- Téléphone (8 chiffres) ---
  const tel = document.getElementById("tel").value.trim();
  if (!/^\d{8}$/.test(tel)) { afficherErreur("tel", "errTel", "Téléphone invalide (8 chiffres)."); valide = false; }
  else effacerErreur("tel", "errTel");

  // --- Logement ---
  const logement = document.getElementById("logement").value;
  if (!logement) { afficherErreur("logement", "errLogement", "Choisissez un logement."); valide = false; }
  else effacerErreur("logement", "errLogement");

  // --- Expérience ---
  const experience = document.getElementById("experience").value.trim();
  if (experience.length < 5) { afficherErreur("experience", "errExperience", "Décrivez votre expérience (min 5 caractères)."); valide = false; }
  else effacerErreur("experience", "errExperience");

  // --- Motivation ---
  const motivation = document.getElementById("motivation").value.trim();
  if (motivation.length < 10) { afficherErreur("motivation", "errMotivation", "Motivation trop courte (min 10 caractères)."); valide = false; }
  else effacerErreur("motivation", "errMotivation");

  // --- Engagements ---
  const engagement = document.getElementById("engagement").checked;
  if (!engagement) { afficherErreur("engagement", "errEngagement", "Vous devez accepter les engagements."); valide = false; }
  else effacerErreur("engagement", "errEngagement");

  if (!valide) {
    messageConfirmation.innerHTML = "<p style='color:#dc2626;text-align:center;margin-top:15px'>Merci de corriger les erreurs.</p>";
    return;
  }

  // --- Tout est valide : construire le récapitulatif ---
  const animalChoisi = getAnimalById(choixAnimal.value);
  const reference = "PC-" + Date.now(); // référence fictive unique

  // Enregistrement local
  const demande = {
    reference, animalId: animalChoisi.id, animalNom: animalChoisi.nom,
    nom, email, tel, logement, experience, motivation,
    date: new Date().toLocaleString("fr-FR")
  };
  localStorage.setItem("derniereDemande", JSON.stringify(demande));

  // Affichage récapitulatif
  recap.innerHTML = `
    <div class="recap-carte">
      <h3>✅ Demande enregistrée localement</h3>
      <p><strong>Animal :</strong> ${animalChoisi.nom} (${animalChoisi.espece})</p>
      <p><strong>Nom :</strong> ${nom}</p>
      <p><strong>Email :</strong> ${email}</p>
      <p><strong>Téléphone :</strong> ${tel}</p>
      <p><strong>Logement :</strong> ${logement}</p>
      <p><strong>Date :</strong> ${demande.date}</p>
      <p class="ref">Référence : ${reference}</p>
      <p style="margin-top:10px;font-size:.85rem;color:#888">⚠️ Ceci est une simulation pédagogique, aucune donnée n'est transmise à un serveur.</p>
    </div>
  `;

  messageConfirmation.innerHTML = "";
  form.reset();
  recap.scrollIntoView({ behavior: "smooth" });
});