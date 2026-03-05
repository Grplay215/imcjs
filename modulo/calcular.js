var resultado
var resultdoimc

const imcs = function (altura, peso) {
    let cm = altura
    let kilo = peso
    

    if (cm == '' || kilo =='') {
        resultado = console.log('ERRO: não deixe em branco')
    }else {
        let cm2x = cm * cm
        resultado = kilo / cm2x
    }
    
    return resultado

    
}

function resultadoIMC (){
   
    
   
    if (resultado <= 18.5) {
        resultdoimc = " abaixo do peso";
    } else if (resultado >= 18.6 && resultado <= 24.9) {
        resultdoimc = " peso ideal";
    } else if (resultado >= 25.0 && resultado <= 29.9) {
        resultdoimc = " levemente acima do peso";
    } else if (resultado >= 30.0 && resultado <= 34.9) {
        resultdoimc = " obesidade grau 1";
    } else if (resultado >= 35.0 && resultado <= 39.9) {
        resultdoimc = " obesidade grau 2 (severa)";
    } else if (resultado >= 40.0) {
        resultdoimc = " obesidade grau 3 (mórbida)";
    }

    return resultdoimc
}




module.exports = {
    
        imcs,
        resultadoIMC
}
