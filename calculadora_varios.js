function calculadoraVariosNumeros() {
  var op = prompt("Escolha a operação:\n1 - Soma\n2 - Subtração\n3 - Multiplicação");

  if (op != "1" && op != "2" && op != "3") {
    alert("Opção inválida!");
    return;
  }

  var quantidade = parseInt(prompt("Quantos números deseja usar?"));

  if (isNaN(quantidade) || quantidade < 2) {
    alert("Informe ao menos 2 números!");
    return;
  }

  var resultado = parseFloat(prompt("Digite o número 1:"));
  var numerosUsados = "Número 1: " + resultado;

  for (var i = 2; i <= quantidade; i++) {
    var n = parseFloat(prompt("Digite o número " + i + ":"));
    numerosUsados += "\nNúmero " + i + ": " + n;

    if (op == "1") {
      resultado = resultado + n;
    } else if (op == "2") {
      resultado = resultado - n;
    } else if (op == "3") {
      resultado = resultado * n;
    }
  }

  var operacaoNome;
  if (op == "1") operacaoNome = "Soma";
  if (op == "2") operacaoNome = "Subtração";
  if (op == "3") operacaoNome = "Multiplicação";

  alert(
    "=== " + operacaoNome.toUpperCase() + " ===\n" +
    numerosUsados + "\n\n" +
    "Resultado: " + resultado
  );
}
