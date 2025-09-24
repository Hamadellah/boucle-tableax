const prompt = require("prompt-sync")();
let input = prompt("Entrez un entier :");
if (isNaN(input)) {
  console.log("Ce n'est pas un entier valide.");
} else {
  let inversé = "";
  for (let i = input.length - 1; i >= 0; i--) {
    inversé += input[i];
  }

  console.log("Nombre inversé : " + inversé);
}

