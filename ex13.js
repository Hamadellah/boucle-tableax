const prompt = require("prompt-sync")();
let tableau = [];
for (i = 0; i < 3; i++) {
let jat = prompt("entrer les entier ");
let nombre = parseInt(jat);

 if (isNaN(nombre)) {
    console.log("Ce n'est pas un entier valide. Essayez encore.");
    i++; 
  } else {
    tableau.unshift(nombre);
  }
  
}
let d = prompt("entre le nombre que vou recherché :")
let t = false;
tableau.forEach( valeur , index )
if (valeur === d){
  console.log("le nombre ",d,"et a la place ",index);
  t= true;
}

