# Loja API — Controle de Produtos

API REST simples para controle de produtos de uma loja de informática, com persistência em arquivo JSON (sem banco de dados), construída com Node.js + Express.

## Estrutura do projeto

```
loja-api/
│
├── app.js
├── package.json
│
├── dados/
│   ├── produtos.json   -> "banco de dados" em arquivo
│   └── arquivo.js      -> funções de leitura/gravação (fs, JSON.parse, JSON.stringify)
│
├── funcoes/
│   ├── listarProdutos.js
│   ├── buscarProduto.js
│   └── cadastrarProduto.js
│
└── rotas/
    └── produtos.js
```

## Como executar

1. Instale as dependências:
   ```
   npm install
   ```
2. Inicie o servidor:
   ```
   npm start
   ```
   ou
   ```
   node app.js
   ```
3. O servidor sobe em `http://localhost:3000`.

## Rotas disponíveis

| Método | Rota                        | Descrição                                              |
|--------|-----------------------------|---------------------------------------------------------|
| GET    | `/`                         | Mensagem de boas-vindas / verificação de status         |
| GET    | `/produtos`                 | Lista todos os produtos                                 |
| GET    | `/produtos?categoria=...`   | Filtra produtos por categoria (query string)             |
| GET    | `/produtos/:id`              | Retorna um produto específico pelo ID (404 se não achar) |
| POST   | `/produtos`                 | Cadastra um novo produto (valida campos obrigatórios)    |

### Exemplo de corpo para POST /produtos
```json
{
  "id": 5,
  "nome": "Webcam Full HD",
  "preco": 189.90,
  "categoria": "Periféricos",
  "estoque": 12
}
```

## Roteiro de testes (Thunder Client / Postman / Insomnia)

Execute e capture prints de cada um dos casos abaixo:

1. `GET http://localhost:3000/`
   → 200, mensagem de status da API.
2. `GET http://localhost:3000/produtos`
   → 200, array com os 4 produtos iniciais.
3. `GET http://localhost:3000/produtos/2`
   → 200, retorna o produto "Mouse Gamer".
4. `GET http://localhost:3000/produtos/999`
   → 404, `{ "mensagem": "Produto não encontrado." }`.
5. `GET http://localhost:3000/produtos?categoria=Periféricos`
   → 200, array apenas com produtos da categoria Periféricos.
6. `POST http://localhost:3000/produtos` com corpo válido (exemplo acima)
   → 201, `{ "mensagem": "Produto cadastrado com sucesso.", "produto": {...} }`.
   Confira em seguida que `dados/produtos.json` foi atualizado com o novo produto.
7. `POST http://localhost:3000/produtos` com campo obrigatório ausente, ex:
   ```json
   { "id": 6, "nome": "Headset" }
   ```
   → 400, `{ "mensagem": "Campos obrigatórios ausentes.", "camposFaltando": ["preco","categoria","estoque"] }`.

## Validação da lógica (feita neste ambiente)

Como este ambiente de geração não tem acesso à internet para baixar o pacote `express`
via npm, não foi possível subir o servidor HTTP real aqui. Em compensação, os módulos de
regra de negócio (`funcoes/listarProdutos.js`, `funcoes/buscarProduto.js`,
`funcoes/cadastrarProduto.js`), que não dependem do Express, foram executados e testados
diretamente com Node.js, confirmando que:

- `listarProdutos()` retorna os 4 produtos do arquivo;
- `listarProdutos('Periféricos')` filtra corretamente por categoria;
- `buscarProduto(2)` retorna o produto correto;
- `buscarProduto(999)` retorna `null` (tratado como 404 na rota);
- `validarProduto(...)` identifica corretamente campos obrigatórios ausentes;
- `cadastrarProduto(...)` grava corretamente o novo produto em `produtos.json`
  (persistência com `fs`, `JSON.parse` e `JSON.stringify` confirmada).

Rode `npm install && npm start` na sua máquina e siga o roteiro de testes acima com o
Thunder Client/Postman para gerar os prints exigidos na entrega.
