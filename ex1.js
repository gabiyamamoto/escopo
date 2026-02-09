 /* Exercício 1: O Cupom de Desconto
 Situação: Um sistema de mercado aplica um desconto se o valor for alto.
 Tarefa: Analise o código abaixo e responda:
 O console vai conseguir mostrar o valor do desconto? Por quê? */

if (true) {
    let desconto = 10;
}
console.log(desconto); 

/* Resposta: Não, o console não vai conseguir mostrar o valor do desconto. Porque o valor de let foi declarado dentro do condicional if, e como let possui escopo de bloco, ela não pode usada fora do if porque é "invisível". */