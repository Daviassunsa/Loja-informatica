
const express = require('express');
const rotasProdutos = require('./rotas/produtos');

const app = express();
const PORTA = 3000;


app.use(express.json());


app.get('/', (req, res) => {
  res.json({ mensagem: 'API da Loja de Informática está funcionando!' });
});


app.use('/produtos', rotasProdutos);


app.use((req, res) => {
  res.status(404).json({ mensagem: 'Rota não encontrada.' });
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
