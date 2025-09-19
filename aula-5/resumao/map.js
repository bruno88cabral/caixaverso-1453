// const listaDeMercado = [
//   "1x Sabonete",
//   "1x Shampoo",
//   "2x Pasta de dente",
//   "1x Amaciante",
//   "3x Bucha",
//   "1x Sabão",
// ];

// Quero editar a lista de mercado, pois devo comprar 3 Sabão

// const listaAtualizada = listaDeMercado.map((item) => {
//   if (item.includes("Sabão")) {
//     return "3x Sabão";
//   }

//   return item;
// });

// console.log(listaAtualizada);

// const listaDeMercado = [
//   {
//     nome: "sabonete",
//     quantidade: 1,
//   },
//   {
//     nome: "Shampoo",
//     quantidade: 3,
//   },
//   {
//     nome: "Pasta de dente",
//     quantidade: 5,
//   },
//   {
//     nome: "Amaciante",
//     quantidade: 3,
//   },
//   {
//     nome: "Bucha",
//     quantidade: 1,
//   },
//   {
//     nome: "Sabão",
//     quantidade: 2,
//   },
// ];

// // Analisando a lista estava contemplando 15 dias, para 30 dias duplicar quantidade

// const listaDeMercadoMes = listaDeMercado.map((item) => {
//   return {
//     nome: item.nome,
//     quantidade: item.quantidade * 2,
//   };
// });

// const listaDeMercadoAno = listaDeMercadoMes.map((item) => {
//   return {
//     nome: item.nome,
//     quantidade: item.quantidade * 12,
//   };
// });

// console.log({ listaDeMercadoMes });
// console.log({ listaDeMercadoAno });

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

const pessoaComIMC = pessoas.map((pessoa) => {
  const imc = pessoa.peso / (pessoa.altura * pessoa.altura);

  return {
    nome: pessoa.nome,
    imc: imc,
  };
});

console.log(pessoaComIMC);
