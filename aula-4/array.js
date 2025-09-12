// const frutas = ["maçã", "banana", "laranja", "uva"];

// for (let i = 0; i < frutas.length; i++) {
//   console.log("indice ", i);
//   console.log(frutas[i]);
// }

const alunos = [
  {
    nome: "Ana",
    ano: 1,
    notas: [8, 7.5, 9, 6.5, 4, 5],
  },
  {
    nome: "Bruno",
    ano: 2,
    notas: [7, 8, 7.5, 8.5, 7],
  },
  {
    nome: "Carla",
    ano: 1,
    notas: [9, 9.5, 8.5, 10],
  },
  {
    nome: "Diego",
    ano: 3,
    notas: [6, 7, 6.5, 7.5, 5, 8, 9, 1],
  },
  {
    nome: "Eduarda",
    ano: 2,
    notas: [8, 8.5, 9, 9.5],
  },
  {
    nome: "Ralph",
    ano: 2,
    notas: [8, 2, 9, 10],
  },
];

for (let i = 0; i < alunos.length; i++) {
  const listaNotas = alunos[i].notas;
  const nomeDoAluno = alunos[i].nome;
  let somaNotas = 0;

  for (let j = 0; j < listaNotas.length; j++) {
    somaNotas = somaNotas + listaNotas[j];
  }

  const media = somaNotas / listaNotas.length;
  console.log(`${nomeDoAluno} teve a média: ${media.toFixed(2)}`);
}
