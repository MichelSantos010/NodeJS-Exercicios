const operacoes = require("./utils/operacoes");
const validacoes = require("./utils/validacoes");

const a = 67;
const b = 67;

if(validacoes.isNumero(a) && validacoes.isNumero(b)){
    console.log("Soma: ", operacoes.somar(a, b));
    console.log("Subtração: ", operacoes.subtracao(a, b));
    console.log("Multiplicação: ", operacoes.multiplicar(a, b));
    console.log("Divisão: ", operacoes.divisao(a,b));
} else {
    console.log("Os valores informados nao sao numeros");
}
