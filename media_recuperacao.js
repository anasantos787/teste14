function mediaComRecuperacao() {
  var nota1 = parseFloat(prompt("Digite a primeira nota (0 a 10):"));
  var nota2 = parseFloat(prompt("Digite a segunda nota (0 a 10):"));

  var media = (nota1 + nota2) / 2;

  if (media >= 7) {
    alert(
      "Média: " + media.toFixed(2) + "\n" +
      "Situação: APROVADO ✓"
    );
  } else {
    alert(
      "Média: " + media.toFixed(2) + " Situação: EM RECUPERAÇÃO " +  "Você precisa fazer a prova de recuperação."
    );

    var notaRecuperacao = parseFloat(prompt("Digite a nota da recuperação (0 a 10):"));

    if (notaRecuperacao >= 5) {
      alert(
        "Nota da recuperação: " + notaRecuperacao.toFixed(2) + "\n" +
        "Situação: RECUPERADO ✓"
      );
    } else {
      alert(
        "Nota da recuperação: " + notaRecuperacao.toFixed(2) + "\n" +
        "Situação: REPROVADO ✗"
      );
    }
  }
}
