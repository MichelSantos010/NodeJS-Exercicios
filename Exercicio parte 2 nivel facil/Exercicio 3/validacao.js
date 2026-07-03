function validarNome(nome){
    if(nome.length < 3){
       console.log(`Nome invalido, ${nome} tem menos de 3 letras`)
    }else{
        console.log(`Nome validado ${nome}`); 
    }
}
function validarIdade(idade){
    if(idade > 0){
        console.log(`Sua idade foi validada, tendo ${idade} anos`);
    } else{
        console.log("Erro, idade igual ou menor a 0");
    }
}

module.exports = {
    validarNome,
    validarIdade
}