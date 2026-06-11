function calculadoraSimples() {
  var n1 = parseFloat(prompt("Digite o primeiro número:"));
  var n2 = parseFloat(prompt("Digite o segundo número:"));
  var op = prompt("Escolha a operação:\n1 - Soma\n2 - Subtração\n3 - Multiplicação\n4 - Divisão");

  var resultado;

  if (op == "1") {
    resultado = n1 + n2;
    alert("Soma: " + n1 + " + " + n2 + " = " + resultado);
  } else if (op == "2") {
    resultado = n1 - n2;
    alert("Subtração: " + n1 + " - " + n2 + " = " + resultado);
  } else if (op == "3") {
    resultado = n1 * n2;
    alert("Multiplicação: " + n1 + " × " + n2 + " = " + resultado);
  } else if (op == "4") {
    if (n2 == 0) {
      alert("Erro: divisão por zero não é permitida!");
    } else {
      resultado = n1 / n2;
      alert("Divisão: " + n1 + " ÷ " + n2 + " = " + resultado);
    }
  } else {
    alert("Opção inválida!");
  }
}
