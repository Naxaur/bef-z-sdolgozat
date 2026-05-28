import input from 'input';
import fs from 'fs';

//1.feladat
let content = fs.readFileSync('uvegek.txt', 'utf-8');
const temp = content.split(',').trim();
const arr = temp.map(e => +e);

//2.feladat
const input = 35;

while (input > 200 || input <= 0) {
    console.log("Nem jo input");
}
console.log(`Mari néni lekvárja (dl): ${input}`);

//3.feladat
const biggest = arr[0]
const index = 0;
for (let i = 0; i < arr.length; i++) {
    if (biggest > arr[i]) {
        biggest === arr[i]
    }
}
console.log(`A legnagyobb üveg: ${biggest} dl és ${index + 1} a sorban.`);

//4.feladat
let osszes = 0;
if (input <= osszes) {
    console.log("Elegendő üveg volt");
}
else {
    console.log("Maradt lekvár");
}
