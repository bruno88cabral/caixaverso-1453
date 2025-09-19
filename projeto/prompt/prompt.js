let lista = [];

function adicionar() {
  const promptItem = prompt("Item:");

  if (promptItem) {
    lista.push(promptItem);
  }

  console.log(`lista apos adicionar o item ${promptItem}`, lista);
}

function remover() {
  const promptItem = prompt("Remover:");

  lista = lista.filter((listItem) => listItem !== promptItem);

  console.log(`lista apos remover o item ${promptItem}`, lista);
}

function editar() {
  const antigo = prompt("Item atual:");
  const novo = prompt("Novo nome:");

  lista = lista.map((item) => (item === antigo ? novo : item));

  console.log(lista);
}

function listar() {
  console.log(lista);
}

function menu() {
  const promptOpcao = prompt(`
    Digite o número da opção:

    1-Adicionar 
    2-Remover 
    3-Editar 
    4-Listar
    `);

  switch (promptOpcao) {
    case "1":
      adicionar();
      break;
    case "2":
      remover();
      break;
    case "3":
      editar();
      break;
    case "4":
      listar();
      break;
    default:
      menu();
      break;
  }
}

menu();
