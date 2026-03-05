/*************************************************************************************
 *  Objetivo: projeto para realizar calculos para uma escola
 *  Autor: gabriel renato
 *  Data: 13/02/26
 *  Versão: 1.0
 * ***********************************************************************************/


const readline = require('readline')

const entradaDedados = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

entradaDedados.question('Qual a sua altura? ', function(altura){
    let tamanho = altura

    entradaDedados.question('Qual o seu peso? ', function(peso){
        let kilos = peso

        let imc = require('./modulo/calcular.js')
        let ÍndicedeMassaCorporal = imc.imcs(tamanho, kilos)
        let massatotal = imc.resultadoIMC()

        if (ÍndicedeMassaCorporal) {

            console.log(`Seu imc(Índice de massa corporal) é: ${ÍndicedeMassaCorporal.toFixed(1)} \nVocê está com:${massatotal}`)

            entradaDedados.close
            
        }

    })
})
