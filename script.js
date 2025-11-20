/*
===========================================================
📌 Desafio: Calculadora de Partidas Rankeadas
===========================================================

🛠 O que deve ser utilizado:
- Variáveis
- Operadores
- Laços de repetição
- Estruturas de decisões
- Funções

🎯 Objetivo:
Crie uma função que recebe como parâmetro a quantidade de vitórias e derrotas de um jogador.
Depois disso, retorne o resultado para uma variável. 
O saldo de Rankeadas deve ser feito através do cálculo: (vitórias - derrotas).

📊 Regras de classificação:
- Se vitórias < 10 → Ferro
- Se vitórias entre 11 e 20 → Bronze
- Se vitórias entre 21 e 50 → Prata
- Se vitórias entre 51 e 80 → Ouro
- Se vitórias entre 81 e 90 → Diamante
- Se vitórias entre 91 e 100 → Lendário
- Se vitórias >= 101 → Imortal

🖥 Saída esperada:
Ao final deve se exibir uma mensagem no formato:
"O Herói tem de saldo de {saldoVitorias} está no nível de {nivel}"

===========================================================
Bons estudos 😉
===========================================================
*/
let totalWinQuantity = 0
let totalLoseQuantity = 0
let saldoVitorias = 0

function calcRank(winQuantity, loseQuantity){
    totalWinQuantity = winQuantity;
    totalLoseQuantity = loseQuantity;
    saldoVitorias = totalWinQuantity - totalLoseQuantity;

    let level = ""

    if ( winQuantity <= 10){
        level = "Ferro";
    }else if(winQuantity >= 11 && winQuantity <= 20){
        level = "Bronze";
    }else if(winQuantity >= 21 && winQuantity <= 50){
        level = "Prata";
    }else if(winQuantity >= 51 && winQuantity <= 80){
        level = "Ouro";
    }else if(winQuantity >= 81 && winQuantity <= 90){
        level = "Diamante";
    }else if(winQuantity >= 91 && winQuantity <= 100){
        level = "Lendario";
    }else if(winQuantity >= 101 ){
        level = "Imortal";
    }else{
        console.log("Digite um valor valido")
    }

    return `O heroi tem o saldo de ${saldoVitorias} e está no nivel ${level}`
}


console.log(calcRank(10, 3)); 
