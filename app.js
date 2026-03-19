const express = require('express');
const app = express();
app.use(express.json());

let produtos = [ 
    { id: 1, produtos: 'Base Líquida', preco: 'R$55,0', quantidade: '20 unid', categoria: 'Corredor B', local: 'Prateleira 1'}, 
    { id: 2, produtos: 'Batom Matte', preco: 'R$29,0', quantidade: '12 unid', categoria: 'Corredor B', local: 'Prateleira 3'},
    { id: 3, produtos: 'Paleta de Sombras', preco: 'R$89,0', quantidade: '30 unid', categoria: 'Corredor B', local: 'Prateleira 2'},
    { id: 4, produtos: 'Máscara de Cílios', preco: 'R$45,0', quantidade: '40 unid', categoria:'Corredor B', local: 'Prateleira 1'},
    { id: 5, produtos: 'Corretivo', preco: 'R$35,0', quantidade: '25 unid', categoria:'Corredor B', local: 'Prateleira 3'},
 ];

// Rota GET para buscar todos os usuários 
app.get('/produtos', (req, res) => { 
    res.json(produtos);  // Retorna os usuários em formato JSON 
}); 
// Rota GET para buscar um determinando usuário 
app.get('/produtos/:id', (req, res) => { 
// const { id } = req.params; // Extrai o índice da URL 
const produto = produto.find(i => i.id === parseInt(req.params.id));// Busca o usuário pelo ID 
if (!produto) return res.status(404).send('Produto não encontrado');  // Retorna 404 se o usuário não existir 
        res.json(produto); 
})  
// Rota POST para criar um novo usuário 
app.post('/produtos', (req, res) => { 
const newProduto = { id: produtos.length + 1, name: req.body.name };  // Cria um novo usuário 
produtos.push(newProduto);  // Adiciona o novo usuário à lista 
 res.status(201).json(newProduto);  // Retorna o novo usuário com o status 201 (Criado) 
}); 
 // Rota PUT para atualizar um usuário existente 
app.put('/produtos/:id', (req, res) => { 
  const produto = produtos.find(i => i.id === parseInt(req.params.id));  // Busca o usuário pelo ID 
  if (!produto) return res.status(404).send('Produto não encontrado');  // Retorna 404 se o usuário não existir 
  produto.name = req.body.name;  // Atualiza o nome do usuário 
   res.json(produto);})  // Retorna o usuário atualizado  }); 
// Rota DELETE para remover um usuário 
app.delete('/produtos/:id', (req, res) => { 
   const produtoIndex = produtos.findIndex(i => i.id === parseInt(req.params.id));  // Busca o usuário pelo ID 
   if (produtoIndex === -1) return res.status(404).send('Produto não encontrado');  // Retorna 404 se o usuário não existir 
  const deletedProduto = produtos.splice(produtoIndex, 1);  // Remove o usuário da lista 
  res.json(deletedProduto);  // Retorna o usuário removido 
});
// Inicia o servidor na porta 3000 
app.listen(3000), () => {
    console.log('Servidor rodando em http://localhost:3000/produtos'); 
}