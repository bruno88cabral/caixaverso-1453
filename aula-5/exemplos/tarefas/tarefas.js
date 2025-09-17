const input = document.getElementById("tarefaInput");
const botao = document.getElementById("adicionarBtn");
const lista = document.getElementById("listaTarefas");

let tarefas = [];

function renderizarTarefas() {
  lista.innerHTML = "";

  for (let i = 0; i < tarefas.length; i++) {
    const li = document.createElement("li");
    li.textContent = tarefas[i];
    lista.appendChild(li);
  }
}

botao.addEventListener("click", function () {
  const descricao = input.value.trim();

  if (descricao !== "") {
    tarefas.push(descricao);

    renderizarTarefas();

    input.value = "";
    input.focus();
  }
});
