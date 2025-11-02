const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// ✅ Mensagem inicial
app.get('/', (req, res) => {
  res.send('🚀 Task Manager API está rodando!');
});

// 🔹 Lista de tarefas (simulação em memória)
let tasks = [
  { id: 1, title: 'Estudar Cypress', done: false },
  { id: 2, title: 'Criar API com Node.js', done: true }
];

// 🔹 READ - Listar todas as tarefas
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// 🔹 CREATE - Adicionar nova tarefa
app.post('/tasks', (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'O campo "title" é obrigatório.' });
  }

  const newTask = {
    id: tasks.length + 1,
    title,
    done: false
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 🔹 UPDATE - Atualizar tarefa existente
app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { title, done } = req.body;

  const task = tasks.find(t => t.id === parseInt(id));
  if (!task) {
    return res.status(404).json({ error: 'Tarefa não encontrada.' });
  }

  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;

  res.json(task);
});

// 🔹 DELETE - Remover tarefa
app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const index = tasks.findIndex(t => t.id === parseInt(id));

  if (index === -1) {
    return res.status(404).json({ error: 'Tarefa não encontrada.' });
  }

  const deleted = tasks.splice(index, 1);
  res.json({ message: 'Tarefa removida com sucesso.', deleted });
});

// 🚀 Inicializa servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
});
curl -X POST http://localhost:3000/tasks -H "Content-Type: application/json" -d "{\"title\":\"Aprender testes E2E\"}"
