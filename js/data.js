/* =========================================================
   data.js — Jeu de données fictives de PetConnect
   Ce fichier est chargé par TOUTES les pages.
   ========================================================= */

// Tableau d'objets : chaque objet = un animal
const ANIMAUX = [
  {
    id: 1,
    nom: "Rex",
    espece: "Chien",
    race: "Berger allemand",
    age: 3,
    taille: "Grande",
    sexe: "Mâle",
    localisation: "Sousse",
    statut: "disponible",
    temperament: "Doux, protecteur, obéissant",
    besoins: "Grand jardin, promenades quotidiennes",
    photos: ["images/chien1.jpg", "images/chien2.jpg"],
    description: "Rex est un chien calme et fidèle, parfait pour une famille active."
  },
  {
    id: 2,
    nom: "Mina",
    espece: "Chat",
    race: "Européen",
    age: 2,
    taille: "Petite",
    sexe: "Femelle",
    localisation: "Tunis",
    statut: "disponible",
    temperament: "Câline, indépendante",
    besoins: "Appartement calme, griffoir",
    photos: ["images/chat1.jpg", "images/chat2.jpg"],
    description: "Mina adore les câlins et cherche une famille patiente."
  },
  {
    id: 3,
    nom: "Bella",
    espece: "Chien",
    race: "Labrador",
    age: 5,
    taille: "Grande",
    sexe: "Femelle",
    localisation: "Monastir",
    statut: "adopté",
    temperament: "Joueuse, affectueuse",
    besoins: "Espace extérieur, activité physique",
    photos: ["images/chien3.jpg"],
    description: "Bella est déjà adoptée, mais retrouvez d'autres compagnons !"
  },
  {
    id: 4,
    nom: "Milo",
    espece: "Chat",
    race: "Siamois",
    age: 1,
    taille: "Petite",
    sexe: "Mâle",
    localisation: "Sousse",
    statut: "disponible",
    temperament: "Curieux, bavard",
    besoins: "Présence fréquente, jeux",
    photos: ["images/chat3.jpg"],
    description: "Milo est un chaton très sociable qui adore jouer."
  },
  {
    id: 5,
    nom: "Nina",
    espece: "Lapin",
    race: "Nain bélier",
    age: 2,
    taille: "Petite",
    sexe: "Femelle",
    localisation: "Sfax",
    statut: "disponible",
    temperament: "Calme, timide",
    besoins: "Cage spacieuse, foin frais",
    photos: ["images/lapin1.jpg"],
    description: "Nina est une lapine douce qui apprécie la tranquillité."
  },
  {
    id: 6,
    nom: "Coco",
    espece: "Oiseau",
    race: "Perruche",
    age: 1,
    taille: "Petite",
    sexe: "Mâle",
    localisation: "Tunis",
    statut: "disponible",
    temperament: "Vif, chanteur",
    besoins: "Cage adaptée, interaction",
    photos: ["images/oiseau1.jpg"],
    description: "Coco enchante la maison par ses chants joyeux."
  },
  {
    id: 7,
    nom: "Luna",
    espece: "Chien",
    race: "Husky",
    age: 4,
    taille: "Grande",
    sexe: "Femelle",
    localisation: "Bizerte",
    statut: "disponible",
    temperament: "Énergique, sociable",
    besoins: "Grand espace, longues promenades",
    photos: ["images/chien4.jpg"],
    description: "Luna a besoin d'une famille sportive et présente."
  },
  {
    id: 8,
    nom: "Simba",
    espece: "Chat",
    race: "Persan",
    age: 3,
    taille: "Petite",
    sexe: "Mâle",
    localisation: "Sousse",
    statut: "adopté",
    temperament: "Tranquille, affectueux",
    besoins: "Brossage régulier",
    photos: ["images/chat4.jpg"],
    description: "Simba est déjà adopté, merci à sa nouvelle famille !"
  },
  {
    id: 9,
    nom: "Tina",
    espece: "Chien",
    race: "Caniche",
    age: 6,
    taille: "Petite",
    sexe: "Femelle",
    localisation: "Nabeul",
    statut: "disponible",
    temperament: "Intelligente, câline",
    besoins: "Appartement, soins réguliers",
    photos: ["images/chien2.jpg"],
    description: "Tina est une petite chienne parfaite pour la vie en appartement."
  },
  {
    id: 10,
    nom: "Tweety",
    espece: "Oiseau",
    race: "Canari",
    age: 2,
    taille: "Petite",
    sexe: "Mâle",
    localisation: "Sfax",
    statut: "disponible",
    temperament: "Chanteur, calme",
    besoins: "Cage lumineuse, graines",
    photos: ["images/oiseau2.jpg"],
    description: "Tweety est un canari joyeux au chant mélodieux."
  },
  {
    id: 11,
    nom: "Flocon",
    espece: "Lapin",
    race: "Angora",
    age: 1,
    taille: "Petite",
    sexe: "Mâle",
    localisation: "Tunis",
    statut: "disponible",
    temperament: "Doux, curieux",
    besoins: "Brossage, espace sécurisé",
    photos: ["images/lapin2.jpg"],
    description: "Flocon est un lapin très doux avec sa fourrure soyeuse."
  },
  {
    id: 12,
    nom: "Oscar",
    espece: "Chien",
    race: "Beagle",
    age: 2,
    taille: "Moyenne",
    sexe: "Mâle",
    localisation: "Sousse",
    statut: "disponible",
    temperament: "Joueur, gourmand",
    besoins: "Jardin, activité quotidienne",
    photos: ["images/chien1.jpg"],
    description: "Oscar est un beagle joyeux qui adore courir."
  }
];

/* ---------- Utilitaires Favoris (LocalStorage) ---------- */
// Récupère le tableau des IDs favoris (ou tableau vide)
function getFavoris() {
  const data = localStorage.getItem("favoris");
  return data ? JSON.parse(data) : [];
}

// Ajoute ou retire un favori
function toggleFavori(id) {
  let favoris = getFavoris();
  if (favoris.includes(id)) {
    favoris = favoris.filter(f => f !== id); // retire
  } else {
    favoris.push(id); // ajoute
  }
  localStorage.setItem("favoris", JSON.stringify(favoris));
}

// Vérifie si un animal est favori
function estFavori(id) {
  return getFavoris().includes(id);
}

// Retourne un animal par son id
function getAnimalById(id) {
  return ANIMAUX.find(a => a.id === Number(id));
}