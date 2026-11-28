const calcular = document.getElementById("calcular").addEventListener("click", function() {
    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    const imc = peso / (altura * altura);
    const resultado = document.getElementById("resultado");

    if (imc < 18.5) {
        resultado.textContent = "Abaixo do peso";
    } else if (imc >= 18.5 && imc <= 24.9) {
        resultado.textContent = "Peso normal";
    } else if (imc > 24.9 && imc <= 29.9) {
        resultado.textContent = "Sobrepeso";
    } else if (imc > 29.9 && imc <= 34.9) {
        resultado.textContent = "Obesidade Grau I";
    } else if (imc > 34.9 && imc <= 39.9) {
        resultado.textContent = "Obesidade Grau II";
    } else {
        resultado.textContent = "Obesidade Grau III";
    }
});