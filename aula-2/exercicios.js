const criarPessoa = (nome, idade) => {
  const pessoa = {
    nome: nome,
    idade: idade,
  };

  return pessoa;
};

const pessoas = [
  criarPessoa("tiago", 34),
  criarPessoa("mateus", 40),
  criarPessoa("Joao", 60),
];

console.log(pessoas);
