const pessoas = [
  {
    nome: "Bruno",
    altura: 1.78,
    peso: 98,
  },
  {
    nome: "Tiago",
    altura: 1.48,
    peso: 60,
  },
  {
    nome: "Joao",
    altura: 1.88,
    peso: 89,
  },
  {
    nome: "Mateus",
    altura: 1.98,
    peso: 77,
  },
];

const algumMagro = pessoas.some((pessoa) => {
  const imc = pessoa.peso / (pessoa.altura * pessoa.altura);
  console.log(pessoa.nome, imc.toFixed(2));
  return imc < 18;
});

const saoTodosMagros = pessoas.every((pessoa) => {
  const imc = pessoa.peso / (pessoa.altura * pessoa.altura);
  console.log(pessoa.nome, imc.toFixed);
  return imc < 20;
});

console.log(saoTodosMagros);
