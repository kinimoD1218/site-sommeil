const bouton = document.getElementById("calculer");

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