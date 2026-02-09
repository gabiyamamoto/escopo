/* Exercício 2: Escopo de Função vs. Global
Situação: Você tem uma variável que armazena o nome da cidade da unidade SENAI.

Tarefa:
1. Crie uma variável global unidade = "São Paulo".
2. Crie uma função chamada alterarUnidade.
3. Dentro da função, crie uma nova variável com o mesmo nome (unidade = "SBC") usando let.
4. Execute a função e, depois, dê um console.log na variável global.

O valor global mudou? Explique o resultado. */

let unidade = "São Paulo";

function alterarUnidade () {
    let unidade = "SBC";
}

console.log(unidade);

/* Resposta: Não, o valor global não mudou. Pois a variável let unidade = "São Paulo" tem escopo global e torna a variável let unidade = "SBC" invisível por terem o mesmo nome.*/