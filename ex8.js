const prompt = require("prompt-sync")();
function estPremier(n) {
  if (n < 2) return false;
  for (let i = 2; i < n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

let input = prompt("Entrez le nombre de lignes :");
let lignes = parseInt(input);

if (isNaN(lignes) || lignes <= 0) {
  alert("Veuillez entrer un entier positif.");
} else {
  let nombre = 2; 
  let compteur = 0;

  while (compteur < lignes) {
    if (estPremier(nombre)) {
      let ligne = "";
      for (let i = 0; i < nombre; i++) {
        ligne += "*";
      }
      console.log(ligne);
      compteur++;
    }
    nombre++;
  }
}

