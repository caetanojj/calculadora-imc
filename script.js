
const formulario = document.getElementById("formulario");

const pesoInput = document.getElementById("peso");
const alturaInput = document.getElementById("altura");

const resultado = document.getElementById("resultado");
const erro = document.getElementById("erro");

//---------------Limpa mensagem de erro ao corrigir os campos---------------//

pesoInput.addEventListener("input", function() {
    erro.textContent = "";
});

alturaInput.addEventListener("input", function() {
    erro.textContent = "";
});

//---------------Calcula o IMC---------------//

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    //---------------Converte vírgula em ponto---------------//

    const pesoTexto = pesoInput.value.trim().replace(",", ".");
    let alturaTexto = alturaInput.value.trim().replace(",", ".");

    const peso = Number(pesoTexto);
    let altura = Number(alturaTexto);

    resultado.textContent = "";
    erro.textContent = "";

    //---------------Verifica campos vazios---------------//

    if (pesoTexto === "" || alturaTexto === "") {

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
