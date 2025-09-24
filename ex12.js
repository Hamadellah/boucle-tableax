const prompt = require("prompt-sync")();
let numbers = [];

for (let i = 0; i < 10; i++) {
    let nbr = parseInt(prompt(`Entrez le nombre ${i + 1} :`), 10);
    while (isNaN(nbr)) {
       nbr = parseInt(prompt(`Valeur invalide. Entrez un entier pour le nombre ${i + 1} :`), 10);
    }
    numbers.push(nbr);
}
//let sum = numbers.reduce((acc, num) => acc + num, 0);
let sum=0
for (let i = 0; i < numbers.length; i++) {
    sum+=numbers[i];
    }
let moyenne = sum / numbers.length;

console.log("Tableau des nombres :", numbers);
console.log("Somme :", sum);
console.log("Moyenne :", moyenne);