const listaDeMercado = [
  "Sabonete",
  "Shampoo",
  "Pasta de dente",
  "Amaciante",
  "Bucha",
  "Sabão",
];

const ListaSemShampoo = listaDeMercado.filter((item) => item !== "Shampoo");

console.log(ListaSemShampoo);
