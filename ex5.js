const prompt = require("prompt-sync")();
let input = prompt("Entrez un entier n :");
let n = parseInt(input);
if (isNaN(n) || n < 2) {
  console.log("Veuillez entrer un entier supérieur ou égal à 2.");
} else {
  let resultats = "Nombres premiers entre 2 et " + n + " :\n";
  for (let num = 2; num <= n; num++) {
    let estPremier = true;

    for (let i = 2; i < num; i++) {
      if (num % i === 0) {
        estPremier = false;
        break;
      }
    }

    if (estPremier) {
      resultats += num + " ";
    }
  }

  console.log(resultats);
}
