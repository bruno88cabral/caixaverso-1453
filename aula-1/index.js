// Tipos

12;
("12");

const lista = [1, 2, 3];

lista[0];

const carro = {
  marca: "Toyota",
  modelo: "Corolla",
  ano: 2020,
  isElectric: false,
  years: [2020, 2021],
};

// variaveis e constantes

var ano = 2025;
console.log(ano);

ano = 2026;
console.log(ano);

const dia = 1;
console.log(dia);

dia = 2;
console.log(dia);

let mes = "abril";
console.log(mes);

mes = "agosto";
console.log(mes);

var nome = "Pedro";
console.log("dentro do escopo", nome);

{
  nome = "Tiago";
  console.log("fora do escopo", nome);
}

{
  let nome = "Pedro";
  console.log("dentro do escopo", nome);
}

console.log("fora do escopo", nome);

console.log(typeof String(true));

let contador = 1;
console.log(contador);

contador++;
contador++;
contador++;
contador++;
contador++;
console.log(contador);
contador--;
console.log(contador);
contador--;
contador--;
console.log(contador);

const isPar = 10 % 2 === 0;

console.log(isPar);

let nome = prompt("Digite seu nome");

let nota1 = prompt("Digite a a primeira nota");

let nota2 = prompt("Digite a a primeira nota");

let nota3 = prompt("Digite a a primeira nota");

let soma = Number(nota1) + Number(nota2) + Number(nota3);
console.log(soma);

let media = soma / 3;

console.log(media);

const n1 = 5;
const n2 = 6;
const n3 = 7;

const p1 = 2;
const p2 = 1;
const p3 = 3;

const somaDasNotas = n1 * p1 + n2 * p2 + n3 * p3;
const somaDospesos = p1 + p2 + p3;

const mediaPonderada = somaDasNotas / somaDospesos;
