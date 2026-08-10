

const { lerProdutos } = require('../dados/arquivo');

function buscarProduto(id) {
  const produtos = lerProdutos();
  const idNumero = Number(id);

  const produto = produtos.find((p) => p.id === idNumero);

  return produto || null;
}

module.exports = buscarProduto;
