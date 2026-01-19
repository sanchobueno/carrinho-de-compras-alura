function adicionar() {
    //recuperar valores, nome do produto, quantidade, valor
    let produto = document.getElementById("produto").value;
    let nomeProduto = produto.split('-')[0];
    let valorUnitario = produto.split('R$')[1];
    let quantidade = document.getElementById("quantidade").value;

    //calcular o subtotal
    let preco = quantidade * valorUnitario;
    let carrinho = document.getElementById("lista-produtos");

    //adicionar produto no carrinho
    carrinho.innerHTML = carrinho.innerHTML +
        `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nomeProduto} <span class="texto-azul">R$${preco}</span>
        </section>`;

    //atualizar o total
}

function limpar(){
    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";
}