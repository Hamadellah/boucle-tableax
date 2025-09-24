const prompt = require("prompt-sync")();
let somme = 0;
let compteur = 0;

while (compteur < 10) {
  let input = prompt("Entrez le nombre #" + (compteur + 1) + " :");
  let nombre = parseFloat(input);

  if (isNaN(nombre)) {
    console.log("Ce n'est pas un nombre valide. Essayez encore.");
    continue; 
  }

  if (nombre >= 0) {
    somme += nombre;
  }

  compteur++;
}

console.log("La somme des nombres valides (positifs ou nuls) est : " + somme);