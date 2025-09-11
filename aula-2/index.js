// // FUNCOES

// function helloWord() {
//   console.log("executou a funcao");

//   return "Olá mundo!";
// }

// const helloGuys = () => {};

// // const result = helloWord()

// console.log(helloWord());

// const somarDoisNumeros = (numero1, numero2) => {
//   return numero1 + numero2;
// };

// const result = somarDoisNumeros(10, 3);
// const result2 = somarDoisNumeros(30, 50);

// console.log(result);
// console.log(result2);

// const sayHelloTo = function (name) {
//   console.log("Hello, " + name + "!");
// };

// sayHelloTo("Bruno");

// ARRAYS;

// const list = ["pedro", "tiago", "joao", "davi", "golias"];
// const index = list.length - 2;
// // const lastItem = list[-1];
// const lastItem = list.at(-2);

// console.log(lastItem);

// const removido = list.pop();
// console.log("lista:", list);
// console.log("removido:", removido);

// const newLength = list.push(["golias", "adao"]);
// console.log("lista:", list);
// console.log("newLength:", newLength);
// console.log("adao ->", list[5][1]);

// const length = list.unshift("jacó");
// console.log("lista:", list);
// console.log("length:", length);

// const have = list.includes("joao");
// console.log(have);

// console.log(list.includes());

// const usuario = {
//   nome: "Pedro",
//   idade: 34,
//   email: "pedro@email.com",
// };
// const key = "email";
// console.log(usuario[key]);

// usuario.turma = "1453";
// usuario.nome = "Tiago";
// delete usuario.idade;
// console.log(usuario);

// Precisamos calcular as médias do alunos Pedro, Tiago e João utilizando javascript!
// Pedro n1: 6.0, n2: 8.0, n3: 5.5
// Tiago  n1: 3.0, n2: 9.0, n3: 8.0
// João   n1: 8.0, n2: 7.0, n3: 5.0

// const alunos = [
//     [6,8,5.5],
//     [3,9,8],
//     [8,7,5]
// ];

// const alunos = [
//   {
//     nome: "Pedro",
//     notas: [6, 8, 5.5],
//   },
//   {
//     nome: "Tiago",
//     notas: [3, 9, 8],
//   },
//   {
//     nome: "Joao",
//     notas: [8, 7, 5],
//   },
// ];

// const printNameAndMedia = (nome, notas) => {
//   const somaDasNotas = notas[0] + notas[1] + notas[2];
//   const media = somaDasNotas / notas.length;

//   console.log(`nome: ${nome} média: ${media}`);
// };

// printNameAndMedia(alunos[0].nome, alunos[0].notas);
// printNameAndMedia(alunos[1].nome, alunos[1].notas);
// printNameAndMedia(alunos[2].nome, alunos[2].notas);

fn();
func();
function fn() {
  console.log("executou!!!");
}

const func = () => {
  console.log("executou tambem!");
};
