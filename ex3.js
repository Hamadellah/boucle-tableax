const prompt = require("prompt-sync")();
let somme = 0;
let max = 0;
let saisie;

do {
  saisie = parseInt(prompt("Entrez un nombre positif (< 100), ou 0 pour terminer :"));

  if (isNaN(saisie)) {
    console.log("Ce n'est pas un nombre valide.");
  } else if (saisie === 0) {
    break;
  } else if (saisie > 0 && saisie < 100) {
    somme += saisie;
    if (saisie > max) {
      max = saisie;
    }
  } else {
    console.log("Nombre ignoré (doit être < 100).");
  }
} while (true);

console.log("Somme des valeurs valides : " + somme + "\nMaximum des valeurs valides : " + max);