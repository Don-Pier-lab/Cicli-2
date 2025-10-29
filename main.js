let sommaDispari = 0;
let contaDispari = 0;

for (let i = 1; i <= 20; i++) {

  // Se pari → stampo
  if (i % 2 === 0) {
    console.log(i);

  // Se dispari → li accumulo per la media
  } else {
    sommaDispari += i; 
    contaDispari++;
  }
}

let media = sommaDispari / contaDispari;
console.log("Media numeri dispari:", media);
