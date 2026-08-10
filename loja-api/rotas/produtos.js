// rotas/produtos.js
// Define todas as rotas relacionadas a /produtos

const express = require('express');
const router = express.Router();

const listarProdutos = require('../funcoes/listarProdutos');
const buscarProduto = require('../funcoes/buscarProduto');
const { cadastrarProduto, validarProduto } = require('../funcoes/cadastrarProduto');

// GET /produtos
// GET /produtos?categoria=...
router.get('/', (req, res) => {
  const { categoria } = req.query;
  const produtos = listarProdutos(categoria);
  res.json(produtos);
});

// GET /produtos/:id
router.get('/:id', (req, res) => {
  const { id } = req.params;
  const produto = buscarProduto(id);

  if (!produto) {
    return res.status(404).json({ mensagem: 'Produto não encontrado.' });
  }

  res.json(produto);
});

// POST /produtos
router.post('/', (req, res) => {
  const novoProduto = req.body;

  const { valido, camposFaltando } = validarProduto(novoProduto);

  if (!valido) {
    return res.status(400).json({
      mensagem: 'Campos obrigatórios ausentes.',
      camposFaltando
    });
  }

  const resultado = cadastrarProduto(novoProduto);

  if (resultado.erro) {
    return res.status(400).json({ mensagem: resultado.erro });
  }

  res.status(201).json({
    mensagem: 'Produto cadastrado com sucesso.',
    produto: resultado.produto
  });
});

module.exports = router;
