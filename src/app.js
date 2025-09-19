const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const todoRoutes = require('./routes/todo');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/todos', todoRoutes);

app.get('/', (req, res) => {
  res.send('API está rodando na nuvem!');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});