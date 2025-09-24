const prompt = require("prompt-sync")();
let baseInput = prompt("Entrez la base ( > 0 ) :");
let base = parseInt(baseInput);
let exposantInput = prompt("Entrez l'exposant ( ≥ 0 ) :");
let exposant = parseInt(exposantInput);
if (isNaN(base) || isNaN(exposant) || base <= 0 || exposant < 0) {
  console.log("Entrées invalides. La base doit être > 0 et l'exposant ≥ 0.");
} else {
  let resultat = 1;
  let compteur = 0;

  while (compteur < exposant) {
    resultat *= base;
    compteur++;
  }

  console.log(base + "^" + exposant + " = " + resultat);
}
