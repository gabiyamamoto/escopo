/* Exercício 4: Vazamento de Memória
Situação: Um programador iniciante esqueceu de declarar uma variável dentro de um loop.

Tarefa: No código abaixo, a variável i "vaza" para fora do loop?
Como você alteraria o código para garantir que o contador i só exista dentro do laço for?


for (var i = 0; i < 5; i++) {
    // processando...
}
console.log("O valor final de i é: " + i); */

/* Sim, a variável i "vaza" do loop. Porque variáveis declaradas com var tem escopo de função, e quando declaradas fora de funções viram de escopo global. */