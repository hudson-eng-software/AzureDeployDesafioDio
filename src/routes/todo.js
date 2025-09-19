const express = require('express');
const router = express.Router();

let todos = [
  { id: 1, task: 'Aprender Azure', done: false },
  { id: 2, task: 'Deploy de API', done: false }
];

router.get('/', (req, res) => res.json(todos));

router.post('/', (req, res) => {
  const newTodo = { id: Date.now(), task: req.body.task, done: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.task = req.body.task ?? todo.task;
    todo.done = req.body.done ?? todo.done;
    res.json(todo);
  } else {
    res.status(404).json({ message: 'Tarefa não encontrada' });
  }
});

router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(t => t.id !== id);
  res.json({ message: 'Tarefa deletada' });
});

module.exports = router;