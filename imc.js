function calcularIMC() {
  var peso = parseFloat(prompt("Digite seu peso em kg (ex: 70.5):"));
  var altura = parseFloat(prompt("Digite sua altura em metros (ex: 1.75):"));

  var imc = peso / (altura * altura);
  var faixa;

  if (imc < 18.5) {
    faixa = "Abaixo do peso";
  } else if (imc < 25) {
    faixa = "Peso normal";
  } else if (imc < 30) {
    faixa = "Sobrepeso";
  } else if (imc < 35) {
    faixa = "Obesidade grau I";
  } else if (imc < 40) {
    faixa = "Obesidade grau II";
  } else {
    faixa = "Obesidade grau III (mórbida)";
  }

  alert(
    "=== RESULTADO IMC ===\n" +
    "Peso: " + peso + " kg\n" +
    "Altura: " + altura + " m\n" +
    "IMC: " + imc.toFixed(2) + "\n" +
    "Classificação: " + faixa
  );
}
