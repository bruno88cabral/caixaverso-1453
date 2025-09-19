const input = document.getElementById("tarefaInput");
const botao = document.getElementById("adicionarBtn");
const botaoRemover = document.getElementById("removerBtn");
const inputRemover = document.getElementById("removerTarefaInput");
const ul = document.getElementById("listaTarefas");

let tarefas = [];

function renderizarTarefas() {
  ul.innerHTML = "";

  tarefas.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });
}

botao.addEventListener("click", function () {
  const descricao = input.value;

  if (descricao !== "") {
    tarefas.push(descricao);

    renderizarTarefas();

    input.value = "";
    input.focus();
  }
});

botaoRemover.addEventListener("click", () => {
  const remover = inputRemover.value;

  const listaFiltrada = tarefas.filter((item) => item !== remover);
  tarefas = listaFiltrada;

  renderizarTarefas();
});
