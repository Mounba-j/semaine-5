const racine = document.getElementById("racine");
const bouton = document.getElementById("calculer");
const resultat = document.getElementById("resultat");
const resultatArrondi = document.getElementById("resultatArrondi");

bouton.addEventListener("click", function() {
    const valeur = parseFloat(racine.value);
    if (!isNaN(valeur)) {
        const racineCarree = Math.sqrt(valeur);
        resultat.textContent = "La racine carrée de " + valeur + " est: " + racineCarree;
        resultatArrondi.textContent = "Arrondi à l'entier le plus proche : " + Math.round(racineCarree);
    } else {
        resultat.textContent = "Veuillez entrer un nombre valide.";
    }
});
const boutonAleas = document.getElementById("generer");
const nombresAleatoires = document.getElementById("nombresAleatoires");
// fonction nombre aléatoire
boutonAleas.addEventListener("click", function() {
    const nombresMin = 0;
    const nombresMax = 100;
    const nombres = [];
    for (let i = 0; i < 1; i++) {
        nombres.push(Math.floor(Math.random() * (nombresMax - nombresMin + 1)) + nombresMin);
    }
    nombresAleatoires.textContent = nombres.join(", ");
});
