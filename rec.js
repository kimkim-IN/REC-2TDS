let nomeProduto = "Caderno Universitário 200 Folhas";
let marcaCaneta = "BIC Cristal Azul";
let precoCaderno = 24.90;
let quantidadeEstoque = 150;
let emPromocao = true;
let lojaAberta = false;

let quantidadeCompra = 3;
let desconto = 5.00;
let valorTotal = (precoCaderno * quantidadeCompra) - desconto;

let lista = [
    "Caderno Universitário 200 Folhas",
    "BIC Cristal Azul",
    "Borracha Branca",
    "Lápis Preto HB",
    "Apontador com Depósito",
    "Marca-texto Amarelo"
];

if (emPromocao === true) {
    console.log("Ok, desconto liberado.");
} else {
    console.log("Este produto não possui desconto.");
}

if (lojaAberta === true) {
    console.log("Loja aberta para retirada.");
} else {
    console.log("Loja fechada no momento.");
}

console.log("=== ETIQUETA DA SUPABASE ===");
console.log(`O produto ${nomeProduto} \nBrinde: ${marcaCaneta} \nCusta: R$ ${precoCaderno.toFixed(2)} \nEstoque: ${quantidadeEstoque} unidades \nPromoção ativa: ${emPromocao} \nLoja aberta: ${lojaAberta} \nValor Total (${quantidadeCompra} un. - desconto): R$ ${valorTotal.toFixed(2)}`);

console.log("=== ITENS DA LISTA ===");
console.log(lista.join("\n"));

console.log(`Item selecionado da lista: ${lista[2]}`); // Exibe "Borracha Branca"

