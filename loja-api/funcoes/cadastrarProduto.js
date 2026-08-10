
const { lerProdutos, gravarProdutos } = require('../dados/arquivo');

const CAMPOS_OBRIGATORIOS = ['id', 'nome', 'preco', 'categoria', 'estoque'];


function validarProduto(produto) {
  const camposFaltando = CAMPOS_OBRIGATORIOS.filter((campo) => {
    return produto[campo] === undefined || produto[campo] === null || produto[campo] === '';
  });

  return {
    valido: camposFaltando.length === 0,
    camposFaltando
  };
}

function cadastrarProduto(novoProduto) {
  const produtos = lerProdutos();

  
  const idJaExiste = produtos.some((p) => p.id === novoProduto.id);
  if (idJaExiste) {
    return { erro: 'Já existe um produto cadastrado com este ID.' };
  }

  produtos.push(novoProduto);
  gravarProdutos(produtos);

  return { produto: novoProduto };
}

module.exports = {
  cadastrarProduto,
  validarProduto
};
