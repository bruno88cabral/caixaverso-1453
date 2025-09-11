function calcIMC(altura, peso) {
  const IMC = peso / (altura * altura);

  if (IMC < 18.5) {
    return "Abaixo do peso";
  } else if (IMC > 18.5 && IMC < 24.9) {
    return "peso ideal";
  } else if (IMC > 25 && IMC < 29.9) {
    return "sobrepeso";
  } else {
    return "obsidade 1";
  }
}
