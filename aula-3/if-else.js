// const number = 5;

// const isNumberEqualsTwo = number === 2;
// const isNumberMoreThanTwo = number > 2;

// if (isNumberEqualsTwo && isNumberMoreThanTwo) {
//   console.log("entrou no if");
// } else {
//   console.log("entrou no else");
// }

const alunos = ["James"];

const getAlunos = () => {};

const isClassEmpty1 = !alunos.length ? "classe vazia" : "classe nao vazia";

function isClassEmpty2() {
  if (!alunos.length) {
    return "classe vazia";
  } else {
    return "classe nao vazia";
  }
}

console.log(isClassEmpty1);
console.log(isClassEmpty2());
