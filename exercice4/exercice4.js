let monTableau = [ "element1", "element2", "element3" ];

monTableau.push("élément 4");
let remove= monTableau.splice(0, 1);
const tab= document.querySelector(".tableau");
tab.textContent += monTableau.join(", ");
console.log(monTableau);