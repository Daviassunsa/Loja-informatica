
const { lerProdutos } = require('../dados/arquivo');

function listarProdutos(categoria) {
  const produtos = lerProdutos();

  if (categoria) {
    return produtos.filter(
      (produto) => produto.categoria.toLowerCase() === categoria.toLowerCase()
    );
  }

  return produtos;
}

module.exports = listarProdutos;
