const exo = document.querySelector('.exo');
const exo2 = document.querySelector('.exo2');
const entrer = document.querySelector('#entrer');
const valeurs = entrer.value;
exo.innerHTML = valeurs.length;



entrer.addEventListener('input', () => {
    const valeurs = entrer.value;
    exo.innerHTML = valeurs.length;
    exo2.innerHTML = valeurs.substring(0, 3);
});