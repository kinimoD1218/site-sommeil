// ===== Calculateur d'heure de coucher =====
const bouton = document.getElementById("calculer");

if (bouton) {
  bouton.addEventListener("click", function () {
    const reveil = document.getElementById("reveil").value;

    if (reveil === "") {
      document.getElementById("resultat").textContent = "Choisis d'abord une heure !";
      return;
    }

    const morceaux = reveil.split(":");
    let heure = Number(morceaux[0]) - 9;
    if (heure < 0) {
      heure = heure + 24;
    }

    document.getElementById("resultat").textContent =
      "Couche-toi à " + heure + "h" + morceaux[1] + " pour dormir 9 heures.";
  });
}

// ===== En-tête qui change de style quand on descend =====
const entete = document.querySelector(".entete");

window.addEventListener("scroll", function () {
  entete.classList.toggle("defile", window.scrollY > 40);
});

// ===== Menu sur téléphone =====
const menuBouton = document.querySelector(".menu-bouton");
const menu = document.querySelector(".menu");

menuBouton.addEventListener("click", function () {
  menu.classList.toggle("ouvert");
});

menu.querySelectorAll("a").forEach(function (lien) {
  lien.addEventListener("click", function () {
    menu.classList.remove("ouvert");
  });
});

// ===== Compteurs qui montent =====
function compter(element) {
  const fin = Number(element.dataset.compteur);
  let valeur = 0;
  const pas = Math.max(1, Math.ceil(fin / 40));
  const minuteur = setInterval(function () {
    valeur = Math.min(fin, valeur + pas);
    element.textContent = valeur;
    if (valeur === fin) {
      clearInterval(minuteur);
    }
  }, 30);
}

// ===== Apparition des éléments au défilement =====
const observateur = new IntersectionObserver(function (entrees) {
  entrees.forEach(function (entree) {
    if (entree.isIntersecting) {
      entree.target.classList.add("visible");
      const compteur = entree.target.querySelector("[data-compteur]");
      if (compteur) {
        compter(compteur);
      }
      observateur.unobserve(entree.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll(".apparait").forEach(function (element, index) {
  element.style.transitionDelay = (index % 4) * 0.1 + "s";
  observateur.observe(element);
});
