// Precisamos descobrizr quais alunos passaram de ano sendo que a média para
// ser aprovado é 6.0.

// Pedro n1: 6.0, n2: 8.0, n3: 5.5
// Tiago  n1: 3.0, n2: 9.0, n3: 8.0
// João   n1: 8.0, n2: 7.0, n3: 5.0
// Lucas n1: 2.0, n2: 8.0, n3: 7.0

const alunos = [
  {
    nome: "Pedro",
    notas: [6, 8, 5.5],
  },
  {
    nome: "Tiago",
    notas: [3, 9, 8],
  },
  {
    nome: "Joao",
    notas: [8, 7, 5],
  },
  {
    nome: "Lucas",
    notas: [6, 9, 2],
  },
];

const calcMedia = (notas) => {
  const somaDasNotas = notas[0] + notas[1] + notas[2];
  const media = somaDasNotas / notas.length;

  return media.toFixed(2);
};

const verificaStatus = (aluno) => {
  const mediaDoAluno = calcMedia(aluno.notas);
  const mediaMinima = 6;

  //   if (mediaDoAluno >= mediaMinima) {
  //     return `${aluno.nome} passou de ano, sua média foi: ${mediaDoAluno}`;
  //   } else {
  //     return `${aluno.nome} ta de recuperacao, sua média foi: ${mediaDoAluno}`;
  //   }
  const passouDeAno = mediaDoAluno >= mediaMinima;

  return passouDeAno
    ? `${aluno.nome} passou de ano, sua média foi: ${mediaDoAluno}`
    : `${aluno.nome} ta de recuperacao, sua média foi: ${mediaDoAluno}`;
};

console.log(verificaStatus(alunos.at(-1)));
