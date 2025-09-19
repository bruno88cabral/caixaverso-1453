// Lista de Supermercado - Aplicação Console
let listaSupermercado = [];

function exibirMenu() {
  console.log("\n=== LISTA DE SUPERMERCADO ===");
  console.log("1 - Adicionar um item");
  console.log("2 - Remover um item");
  console.log("3 - Editar um item");
  console.log("4 - Listar todos os itens");
  console.log("5 - Sair");
  console.log("=============================");
}

function adicionarItem() {
  const novoItem = prompt("Digite o nome do item para adicionar:");

  if (novoItem && novoItem.trim() !== "") {
    listaSupermercado.push(novoItem.trim());
    console.log(`✅ Item "${novoItem}" adicionado com sucesso!`);
  } else {
    console.log("❌ Nome do item não pode estar vazio!");
  }
}

function removerItem() {
  if (listaSupermercado.length === 0) {
    console.log("❌ A lista está vazia! Não há itens para remover.");
    return;
  }

  console.log("Itens disponíveis:");
  listarItens();

  const itemParaRemover = prompt("Digite o nome do item para remover:");

  if (itemParaRemover) {
    const tamanhoAnterior = listaSupermercado.length;
    listaSupermercado = listaSupermercado.filter(
      (item) => item !== itemParaRemover
    );

    if (listaSupermercado.length < tamanhoAnterior) {
      console.log(`✅ Item "${itemParaRemover}" removido com sucesso!`);
    } else {
      console.log("❌ Item não encontrado na lista!");
    }
  } else {
    console.log("❌ Nome do item não pode estar vazio!");
  }
}

function editarItem() {
  if (listaSupermercado.length === 0) {
    console.log("❌ A lista está vazia! Não há itens para editar.");
    return;
  }

  console.log("Itens disponíveis:");
  listarItens();

  const itemParaEditar = prompt("Digite o nome do item que deseja editar:");

  if (itemParaEditar) {
    const indice = listaSupermercado.indexOf(itemParaEditar);

    if (indice !== -1) {
      const novoNome = prompt(`Digite o novo nome para "${itemParaEditar}":`);

      if (novoNome) {
        const nomeAntigo = listaSupermercado[indice];
        listaSupermercado[indice] = novoNome.trim();
        console.log(
          `✅ Item "${nomeAntigo}" alterado para "${novoNome}" com sucesso!`
        );
      } else {
        console.log("❌ O novo nome não pode estar vazio!");
      }
    } else {
      console.log("❌ Item não encontrado na lista!");
    }
  } else {
    console.log("❌ Nome do item não pode estar vazio!");
  }
}

function listarItens() {
  if (listaSupermercado.length === 0) {
    console.log("📋 A lista de supermercado está vazia!");
    return;
  }

  console.log("\n📋 LISTA DE SUPERMERCADO:");
  console.log("========================");

  listaSupermercado.forEach((item, indice) => {
    console.log(`${indice + 1}. ${item}`);
  });

  console.log("========================");
  console.log(`Total de itens: ${listaSupermercado.length}`);
}

function iniciarAplicacao() {
  let continuar = true;

  console.log("🛒 Bem-vindo à Lista de Supermercado!");

  while (continuar) {
    exibirMenu();

    const opcao = prompt("Escolha uma opção (1-5):");

    switch (opcao) {
      case "1":
        adicionarItem();
        break;
      case "2":
        removerItem();
        break;
      case "3":
        editarItem();
        break;
      case "4":
        listarItens();
        break;
      case "5":
        console.log("👋 Obrigado por usar a Lista de Supermercado!");
        continuar = false;
        break;
      default:
        console.log(
          "❌ Opção inválida! Por favor, escolha uma opção de 1 a 5."
        );
    }
  }
}

iniciarAplicacao();
