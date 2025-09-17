const form = document.getElementById("formAluno");
const resultado = document.getElementById("resultado");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const idade = document.getElementById("idade").value;
  const nota1 = Number(document.getElementById("nota1").value);
  const nota2 = Number(document.getElementById("nota2").value);
  const nota3 = Number(document.getElementById("nota3").value);

  const media = (nota1 + nota2 + nota3) / 3;

  document.getElementById("resultado").innerHTML = `
    <p>Aluno: ${nome}</p>
    <p>Idade: ${idade}</p>
    <p>Media: ${media}</p>
  `;
});
