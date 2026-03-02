/*******************************************************************************************
 * Objetivo: Estudando Variáveis + if e else
 * Data: 02/03/2026
 * Autor: Sthefany
 * Versão: 1.0
 *********************************************************************************************/ 

'use strict' //ajuda a não ter alguns erros

function teste() {


 //superior ou igual a 6

    // let nota = 5
    // let idade = 32
    // let periodo = 'manhã' 
    // let resultado 

    // if(nota >= 6 && periodo == 'manhã' && idade >= 18){
    //     return 'Aprovado'

    // }else if (idade < 18){ 
    //     return 'Reprovado por ser menor de idade'

    // }else if (periodo != 'manhã'){
    //     return 'Reprovado por não estudar de manhã'

    // }else return resultado = 'Reprovado por conta da nota'
        

    let numero = 25
    //menor que 50  Estiver entre 50 e 100  ou maior que 100

    if(numero < 50){
        return `O ${numero} é menor que 50`
    }else if(numero >=50 && numero <=100){
        return ' O ' + numero + ' está entre 50 e 100 '
    }else{
        return numero + ' é maior que 100 ' 
    } 


    //  let a = 10
    // const b = 20

    // if(a >= 5) {
    //  return true
    // } else {
    //     return false
    // }

     //Não pode mudar o valor
//      const b = 20
// console.log(b)
//      b = 30
//      console.log(b)
}
   
console.log(teste())

//Diferença entre || e && :
//&& - só entra no bloco se TODAS as condições forem verdadeiras.
//Já o || entra no bloco se uma das condições são verdadeiras. No minímo UMA
