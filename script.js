const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const peso = parseFloat(document.getElementById("peso").value);
    let altura = parseFloat(document.getElementById("altura").value);

    const resultado = document.getElementById("resultado");
    const erro = document.getElementById("erro");

    resultado.textContent = "";
    erro.textContent = "";

    //---------------Verifica campos vazios---------------//
    if (document.getElementById("peso").value === "" ||
        document.getElementById("altura").value === "") {

        erro.textContent = "Preencha todos os campos!";
        return;
    }

    //---------------Verifica valores inválidos---------------//
    if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {

        erro.textContent = "Digite valores válidos para peso e altura!";
        return;
    }

    //---------------Converte centímetros para metros---------------//
    if (altura >= 3) {
        altura = altura / 100;
    }

    //---------------Verifica valores fora de uma faixa razoável---------------//
    if (altura < 0.5 || altura > 2.5 || peso < 10 || peso > 200) {

        erro.textContent = "Confira os valores informados!";
        return;
    }

    //---------------Calcula o IMC---------------//
    const imc = peso / (altura * altura);

    //---------------Classificação do IMC---------------//
    if (imc < 18.5) {
        resultado.textContent = "IMC: " + imc.toFixed(2) + " - Abaixo do peso";

    } else if (imc < 25) {
        resultado.textContent = "IMC: " + imc.toFixed(2) + " - Peso normal";

    } else if (imc < 30) {
        resultado.textContent = "IMC: " + imc.toFixed(2) + " - Sobrepeso";

    } else if (imc < 35) {
        resultado.textContent = "IMC: " + imc.toFixed(2) + " - Obesidade Grau I";

    } else if (imc < 40) {
        resultado.textContent = "IMC: " + imc.toFixed(2) + " - Obesidade Grau II";

    } else {
        resultado.textContent = "IMC: " + imc.toFixed(2) + " - Obesidade Grau III";
    }

});
