// // Lista de produtos
// const produtos = [
//     { id: 1, nome: "Notebook", preco: 3500 },
//     { id: 2, nome: "Mouse", preco: 150 },
//     { id: 3, nome: "Teclado", preco: 200 },
//     { id: 4, nome: "Monitor", preco: 1200 }
// ];

// let produtosCaros = produtos.filter(produto => produto.preco > 500);
// let mouse = produtos.find(produto => produto.nome === "Mouse");
// let nomesProdutos = produtos.map(produto => produto.nome);
// let totalPreco = produtos.reduce((acumulador, produto) => acumulador + produto.preco, 0);

// console.log(produtosCaros);
// console.log(mouse);
// console.log(nomesProdutos);
// console.log(totalPreco);


// Nível Basico



// 1. Lista Numerada

// let nomes = ["Lais", "Miguel", "Maria", "Lorenzo", "Lila"];

// for(let i = 0; i < nomes.length; i++){
//     console.log(i + " - " + nomes[i]);
// }


// 2. Exibir Posições

// let cores = ["Preto", "Branco", "Lilás", "Rosa"];

// for(let i = 0; i < cores.length; i++){
//     console.log("A cor " + cores[i] + " está na posição " + i);
// }


// 3.  Primeiro e Último

// let valores = [40, 20, 60, 120, 99];

// console.log("Primeiro valor:", valores[0]);
// console.log("Último valor:", valores[4]);


// 4. Contagem de Itens

// let frutas = ["Maçã", "Morango", "Uva", "Laranja", "Melão"];

// console.log("Quantidade de frutas:", frutas.length);



// Nível Intermediario 

// 1. Filtrar por Posição

let numeros = [10, 20, 30, 40, 50, 60];

for(let i = 0; i < numeros.length; i++){
    if(i % 2 == 0){
        console.log(numeros[i]);
    }
}