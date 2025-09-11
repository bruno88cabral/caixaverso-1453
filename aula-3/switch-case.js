function verificaDia(dia) {
  switch (dia) {
    case "segunda-feira":
      return "dia de semana";
      break;
    case "terça-feira":
      return "dia de semana";
      break;
    case "quarta-feira":
      return "dia de semana";
      break;
    case "quinta-feira":
      return "dia de semana";
      break;
    case "sexta-feira":
      return "dia de semana";
      break;
    case "Sábado":
      return "final de semana";
      break;
    case "Domingo":
      return "final de semana";
      break;

    default:
      return "dia não mapeado";
      break;
  }
}

function calculadora(n1, n2, operacao) {
  switch (operacao) {
    case "somar":
      const soma = n1 + n2;
      return soma;
      break;
    case "subtrair":
      const subtracao = n1 - n2;
      return subtracao;
      break;
    case "dividir":
      const divisao = n1 / n2;
      return divisao;
      break;
    case "multiplicar":
      const multiplacao = n1 * n2;
      return multiplacao;
      break;
  }
}

console.log(calculadora(5, 10, "multiplicar"));
