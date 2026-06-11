function parOuImpar() {
  var numero = parseInt(prompt("Digite um número inteiro:"));

  if (isNaN(numero)) {
    alert("Valor inválido! Digite um número inteiro.");
  } else if (numero % 2 == 0) {
    alert("O número " + numero + " é PAR.");
  } else {
    alert("O número " + numero + " é ÍMPAR.");
  }
}
