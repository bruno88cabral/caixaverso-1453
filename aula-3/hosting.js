normal();
arrow();

const arrow = () => {
  console.log("executou a arrow function");
};

function normal() {
  console.log("executou a normal function");
}

((nome) => {
  console.log("auto executavel" + nome);
})("tiago");
