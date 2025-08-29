document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('dateForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const input = document.getElementById('dateInput').value.trim();
        const jourP = document.getElementById('jour');
        const moisP = document.getElementById('mois');
        const anneeP = document.getElementById('annee');
        const diffP = document.getElementById('difference');
        if (!input) {
            jourP.textContent = '';
            moisP.textContent = ''; 
            anneeP.textContent = '';
            diffP.textContent = 'Veuillez sélectionner une date.';
            return;
        }
        // input est au format AAAA-MM-JJ
        const parts = input.split('-');
        if (parts.length !== 3) {
            jourP.textContent = '';
            moisP.textContent = '';
            anneeP.textContent = '';
            diffP.textContent = 'Format invalide. Veuillez sélectionner une date.';
            return;
        }
        const [aaaa, mm, jj] = parts;
        const dateSaisie = new Date(parseInt(aaaa), parseInt(mm) - 1, parseInt(jj));
        if (isNaN(dateSaisie.getTime())) {
            jourP.textContent = '';
            moisP.textContent = '';
            anneeP.textContent = '';
            diffP.textContent = 'Date invalide.';
            return;
        }
    // Tableaux pour les noms des jours et des mois
    const joursSemaine = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    const moisAnnee = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'];
    jourP.textContent = 'Jour : ' + joursSemaine[dateSaisie.getDay()] + ' (' + dateSaisie.getDate() + ')';
    moisP.textContent = 'Mois : ' + moisAnnee[dateSaisie.getMonth()] + ' (' + (dateSaisie.getMonth() + 1) + ')';
    anneeP.textContent = 'Année : ' + dateSaisie.getFullYear();
        // Calcul de la différence en jours
        const aujourdHui = new Date();
        aujourdHui.setHours(0,0,0,0);
        dateSaisie.setHours(0,0,0,0);
        const diffMs = aujourdHui - dateSaisie;
        const diffJours = Math.round(diffMs / (1000 * 60 * 60 * 24));
        diffP.textContent = 'Différence en jours avec aujourd\'hui : ' + diffJours;
    });
});