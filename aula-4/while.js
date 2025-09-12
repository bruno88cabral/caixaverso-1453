// let n = 1;
// while (n <= 5) {
//   console.log(n);
//   n++;
// }

let senha = "";

while (senha !== "1234") {
  let inputSenha = prompt("digite a senha");
  senha = inputSenha;
}

console.log("acertou a senha");
