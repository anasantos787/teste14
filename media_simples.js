function mediaSimples() {
  var nota1 = parseFloat(prompt("Digite a primeira nota (0 a 10):"));
  var nota2 = parseFloat(prompt("Digite a segunda nota (0 a 10):"));

  var media = (nota1 + nota2) / 2;

  if (media >= 7) {
    alert("Média: " + media.toFixed(2) + "\nSituação: APROVADO ✓");
  } else {
    alert("Média: " + media.toFixed(2) + "\nSituação: REPROVADO ✗");
  }
}
