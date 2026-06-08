const prompt = require('prompt-sync')();

let op = Number(prompt("1 - Data\n2 - olá\n3 - Soma\n4 - par ou impar\n5 - sair\nEscolha: "));

switch(op){
    case 1:
        console.log(new Date());
        break;

    case 2:
        console.log("Bem-vindos!");
        break;

    case 3:
        let a = Number(prompt("Número 1: "));
        let b = Number(prompt("Número 2: "));

        console.log("Soma: ", a+b);
        break;

    case 4:
        let n= Number(prompt("Digite um numero: "));

        if(n % 2 == 0){
            console.log("Par")
        }
        else{
            console.log("impar")
        }
        break;

    case 5:
        console.log("Fim")
        break;

    default:
        console.log("Opçao invalida")
}