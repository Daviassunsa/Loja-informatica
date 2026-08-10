

const fs = require('fs');
const path = require('path');

const caminhoArquivo = path.join(__dirname, 'produtos.json');


function lerProdutos() {
  const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');
  return JSON.parse(conteudo);
}


function gravarProdutos(produtos) {
  const conteudoJSON = JSON.stringify(produtos, null, 2);
  fs.writeFileSync(caminhoArquivo, conteudoJSON, 'utf-8');
}

module.exports = {
  lerProdutos,
  gravarProdutos
};
