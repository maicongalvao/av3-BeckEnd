let produtos = ["bolo", "frango", "farofa", "picanha", "batata", "carne moida", "pimenta", "açucar", "macarrão", "arroz"];
let precos = [   20,       15,      8.50,      74,        7,           25,        6.50,       5,        4.50,       25];

function mostrarEstoque() {
    console.log("\n--- ESTOQUE ATUAL ---");
    for (let i = 0; i < produtos.length; i++) {
        console.log(`${i}: ${produtos[i]} - R$ ${precos[i].toFixed(2)}`);
    }
}

function adicionarProduto(nome, preco) {
    produtos.push(nome);
    precos.push(preco);
    console.log(`\n[+] ${nome} adicionado com sucesso!`);
}

function removerProduto(indice) {
    let removido = produtos.splice(indice, 1);
    precos.splice(indice, 1);
    console.log(`\n[-] Produto ${removido} removido!`);
}


mostrarEstoque();

adicionarProduto("picanha", 74);

mostrarEstoque();

removerProduto(2);

mostrarEstoque();
