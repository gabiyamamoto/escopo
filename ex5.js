/* Exercício 5: O Desafio do Hoisting
Situação: Em uma entrevista técnica, pediram para você prever o comportamento deste código:

Tarefa: Sem rodar no navegador primeiro, escreva o que aparecerá no console em cada linha e o porquê:

console.log(setor); → Aparecerá "Manutenção", pois nesse caso o var tem escopo global e "vaza" o valor. Portanto, não faz diferença declarar ela depois ou antes de usa-lá.
var setor = "Manutenção";

console.log(maquina); → O códio retornará erro. Porque é preciso declarar ela antes de usa-lá.
let maquina = "Torno CNC";


Dica SENAI: No trabalho real, o Hoisting com var causa bugs difíceis de encontrar. O que acontece com o let nesse caso? */