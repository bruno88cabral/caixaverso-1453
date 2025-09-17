// function printName(name) {
//   console.log(name);
//   return name;
// }

// let nome = printName("Alexandre");

// console.log("nome ->", nome);

function calculoIMC(peso, altura) {
  const alturaAoQuadrado = altura * altura;
  return peso / alturaAoQuadrado;
}

calculoIMC(98, 1.78);
