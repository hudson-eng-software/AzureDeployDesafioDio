# ToDo API ☁️

API simples de gerenciamento de tarefas, pronta para **deploy na nuvem (Azure)**.

## Funcionalidades ✅
- Listar tarefas
- Adicionar tarefas
- Atualizar tarefas
- Deletar tarefas

## Stack 🛠️
- Node.js 18+
- Express
- Body-parser
- CORS

## Rodando Localmente 💻
```bash
npm install
npm run dev
```
Acesse: [http://localhost:3000](http://localhost:3000)

## Deploy na Nuvem 🌐
1. Criar App Service no Azure
2. Configurar GitHub Actions ou deploy via Azure CLI
3. Testar a API na URL do App Service

## Rotas 📡
- GET /api/todos - Listar todas as tarefas
- POST /api/todos - Criar nova tarefa
- PUT /api/todos/:id - Atualizar tarefa
- DELETE /api/todos/:id - Deletar tarefa

## Autor ✍️
Hudson Amorim