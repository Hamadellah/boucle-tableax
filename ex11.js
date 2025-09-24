const prompt = require("prompt-sync")();
let tableau = [];

for (let i = 0; i < 3; i++) {
  let input = prompt("Entrez l'entier #" + (i + 1) + " :");
  let nombre = parseInt(input);

  if (isNaN(nombre)) {
    console.log("Ce n'est pas un entier valide. Essayez encore.");
    i--; 
  } else {
    tableau.unshift(nombre);
  }
}

console.log("Les entiers dans l'ordre inverse :");
for (let i = tableau.length - 1; i >= 0; i--) {
  console.log(tableau[i]);
}