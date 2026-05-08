let peso = document.getElementById("peso");
let altura = document.getElementById("altura");
let botao = document.getElementById("botao");
let resultado = document.getElementById("total");

botao.onclick = () => {
    let IMC = Number(peso.value) / (altura.value * altura.value);

    let classificacao = " ";

    if (IMC < 18.5) {
        classificacao = "Abaixo do peso"
    }
    else if ((IMC >= 18.5) && (IMC < 24.9)) {
        classificacao = "Peso normal!"
    }
    else if ((IMC >= 24.9) && (IMC < 29.9)) {
        classificacao = "Sobrepeso!"
    }
    else if ((IMC >= 24.9) && (IMC < 34.9)) {
        classificacao = "Obesidade 1!"
    }
    else if ((IMC >= 34.9) && (IMC < 39.9)) {
        classificacao = "Obesidade 2!"
    }
    else {
        classificacao = "Obesidade 3!"
    }

    resultado.innerText =`Seu IMC é: ${IMC.toFixed(2)} \n Classificação: ${classificacao}`
}