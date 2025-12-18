/* =============================
   CERCLE TECHNO - 5 ÉTAPES
   ============================= */

document.addEventListener("DOMContentLoaded", () => {
  // 👉 Mets ici tes 5 images (noms de fichiers ou chemins)
  const imagesCercle = [
    "Images/cercle1.png",
    "Images/cercle2.png",
    "Images/cercle3.png",
    "Images/cercle4.png",
    "Images/cercle5.png"
  ];

  // Récupération des éléments
  const cercle = document.getElementById("cercleTechno");
  const points = document.querySelectorAll(".techno-indicateurs span");

  // Sécurité si un élément manque
  if (!cercle || points.length === 0) return;

  let index = 0;

  // Met à jour l'image + les points actifs
  function afficherEtape(n) {
    index = n;

    // Change l'image du cercle
    cercle.src = imagesCercle[index];

    // Met à jour l'état "actif" des points
    points.forEach((p, i) => {
      if (i === index) p.classList.add("actif");
      else p.classList.remove("actif");
    });
  }

  // 1) Clic sur le cercle -> étape suivante
  cercle.addEventListener("click", () => {
    const suivant = (index + 1) % imagesCercle.length;
    afficherEtape(suivant);
  });

  // 2) Clic sur un point -> va à l'étape correspondante
  points.forEach((p, i) => {
    p.addEventListener("click", () => afficherEtape(i));
  });

  // Initialise l'affichage sur la première image
  afficherEtape(0);
});