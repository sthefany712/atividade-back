'use strict'

function obterDados() {
    let nome = 'João' 
    let dinheiro = 100
    let idade = 30

    validarDados(nome,dinheiro,idade)

}

function validarDados(nome,dinheiro,idade) {
    let carro = 200
    
    //e 18 maior valor maior ou igual o do carro
    if(idade >= 18){
        return `O cliente ${nome} não pode comprar o carro por ser menor de idade`

    }else if(dinheiro >= carro){
        return 'Não pode comprar pois o valor não está compativo'
    }
}

console.log(obterDados())