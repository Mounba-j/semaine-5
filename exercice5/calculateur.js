const montantInput = document.getElementById("montant");
const dureeInput = document.getElementById("duree");
const tauxInput = document.getElementById("taux");
const calculerButton = document.getElementById("calculer");
const resultatParagraph = document.getElementById("resultat");

calculerButton.addEventListener("click", function() {
    const montant = parseFloat(montantInput.value); // P
    const dureeAnnees = parseFloat(dureeInput.value); // durée en années
    const tauxAnnuel = parseFloat(tauxInput.value); // taux annuel en %
    const r = tauxAnnuel / 100 / 12; // taux mensuel en décimal

    if (isNaN(montant) || isNaN(dureeAnnees) || isNaN(r)) {
        resultatParagraph.textContent = "Veuillez remplir tous les champs.";
        return;
    }

    // Conversion de la durée en mois
    const n = dureeAnnees * 12; // nombre total de paiements (en mois)
    // Formule : M = P * (r * (1 + r)^n) / ((1 + r)^n - 1)
    const M = montant * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    resultatParagraph.textContent = "Le paiement mensuel est de : " + M.toFixed(2) + " €";
});